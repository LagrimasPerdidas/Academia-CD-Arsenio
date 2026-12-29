/**
 * C.D. Arsénio Shotokan — Controlador Principal da Aplicação PWA
 * Integra:
 * - Navegação mobile em 4 abas (Início, Técnicas, Katas, Treino/Quiz)
 * - Movimento-assinatura sincronizado à rolagem (Lente de Alinhamento do Sensei)
 * - Biblioteca de Técnicas (SVG Correto/Erro + Lente interativa + Foto real com fallback)
 * - Estúdio de Katas (Taikyoku 1–5, Heian 1–5, Superiores: Vídeo, Mapa Embusen, Passos)
 * - Modo Instrutor (Dojo) em ecrã inteiro com alto contraste
 */

(function () {
  "use strict";

  var DATA = window.DOJO_DATA;
  if (!DATA) return;

  var state = {
    abaAtiva: "inicio",
    historicoAbas: [],
    grupoFiltro: "todas",
    buscaTexto: "",
    tecnicaAtivaId: DATA.TECNICAS[0].id,
    tecnicaModoMidia: "svg",   // "svg" | "foto"
    tecnicaModoPostura: "correto", // "correto" | "erro"
    lenteProgresso: 100,       // 0 (erro) -> 100 (correto)

    kataNivelFiltro: "todos",
    kataAtivoId: DATA.KATAS[0].id,
    kataSubAba: "embusen",     // "embusen" | "passos" | "video"
    kataPassoIdx: 0,
    kataVideoIdx: 0,
    kataAutoPlay: false,
    kataVelocidadeMs: 2200,
    kataContagemVoz: false,

    teoriaSubAba: "termos",    // "termos" | "numeracao" | "historia" | "estilos" | "dojokun" | "kata"
    teoriaBusca: "",
    teoriaKataBusca: "",

    instrutorTipo: "kata",     // "kata" | "tecnica"
    instrutorId: DATA.KATAS[0].id,
    instrutorPassoIdx: 0,
    instrutorModoPostura: "correto"
  };

  /* ========================================================================
     1. Estado de Ligação & Service Worker
     ======================================================================== */
  function atualizarStatusConexao() {
    var pill = document.getElementById("status-conexao");
    if (!pill) return;
    var online = navigator.onLine;
    pill.classList.toggle("is-offline", !online);
    var label = pill.querySelector(".status-label");
    if (label) label.textContent = online ? "Online" : "Offline";
  }

  var CHAVE_PWA_INSTALADO = "cd_arsenio_pwa_instalado";
  var URL_PRODUCAO = "https://cdarsenio.vercel.app";
  var VERSAO_APP_LOCAL = "cd-arsenio-shell-v39";
  var promptInstalacao = null;
  var swReg = null;
  var atualizacaoDisponivel = false;
  var versaoRemotaDetetada = "";
  var atualizandoAgora = false;

  function verificarSeAppInstalado() {
    if (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    ) {
      return true;
    }
    try {
      return localStorage.getItem(CHAVE_PWA_INSTALADO) === "1";
    } catch (e) {
      return false;
    }
  }

  var appInstalado = verificarSeAppInstalado();

  function mostrarBannerAtualizacao(versao) {
    if (!verificarSeAppInstalado()) return;
    var existente = document.getElementById("banner-atualizacao-app");
    if (existente) {
      existente.hidden = false;
      return;
    }
    var banner = document.createElement("div");
    banner.id = "banner-atualizacao-app";
    banner.className = "banner-atualizacao-app";
    banner.setAttribute("role", "status");
    banner.innerHTML =
      '<div class="banner-atualizacao-txt">' +
      "  <strong>Nova versão disponível online</strong>" +
      "  <span>Atualize a partir de cdarsenio.vercel.app" + (versao ? " (" + versao.replace("cd-arsenio-shell-", "") + ")" : "") + "</span>" +
      "</div>" +
      '<div class="banner-atualizacao-acoes">' +
      '  <button type="button" class="btn-atualizar-banner" id="btn-atualizar-banner">↻ Atualizar Agora</button>' +
      '  <button type="button" class="btn-fechar-banner" id="btn-fechar-banner" aria-label="Fechar aviso">✕</button>' +
      "</div>";
    document.body.appendChild(banner);

    var btnAt = document.getElementById("btn-atualizar-banner");
    if (btnAt) btnAt.addEventListener("click", executarAtualizacaoApp);
    var btnFechar = document.getElementById("btn-fechar-banner");
    if (btnFechar) btnFechar.addEventListener("click", function () { banner.hidden = true; });
  }

  function atualizarBotoesInstalar(msgTemporaria) {
    appInstalado = verificarSeAppInstalado();
    ["btn-instalar-hero", "btn-instalar-rodape"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.classList.toggle("is-instalado", appInstalado);
      btn.classList.toggle("is-atualizar", appInstalado);
      btn.classList.toggle("tem-nova-versao", appInstalado && atualizacaoDisponivel);
      btn.disabled = atualizandoAgora;

      if (msgTemporaria) {
        btn.textContent = msgTemporaria;
      } else if (atualizandoAgora) {
        btn.textContent = "↻ A atualizar...";
      } else if (appInstalado) {
        btn.textContent = atualizacaoDisponivel ? "↻ Atualizar App (Nova versão)" : "↻ Atualizar App";
      } else if (promptInstalacao) {
        btn.textContent = id === "btn-instalar-hero" ? "↓ Instalar App Agora" : "↓ Instalar App no Telemóvel";
      } else {
        btn.textContent = id === "btn-instalar-hero" ? "↓ Instalar App" : "↓ Instalar App no Telemóvel";
      }
    });
  }

  function verificarVersaoOnlineRemota() {
    if (!navigator.onLine || typeof fetch !== "function") return Promise.resolve(false);
    return fetch("./sw.js?vcheck=" + Date.now(), { cache: "no-store" })
      .then(function (res) {
        if (!res || !res.ok) return false;
        return res.text();
      })
      .then(function (codigo) {
        if (!codigo) return false;
        var m = codigo.match(/CACHE_SHELL\s*=\s*"([^"]+)"/);
        var vRemota = m ? m[1] : "";
        if (vRemota && vRemota !== VERSAO_APP_LOCAL) {
          versaoRemotaDetetada = vRemota;
          atualizacaoDisponivel = true;
          atualizarBotoesInstalar();
          mostrarBannerAtualizacao(vRemota);
          return true;
        }
        return false;
      })
      .catch(function () { return false; });
  }

  function limparCachesAntigasNoCliente() {
    if (!("caches" in window)) return Promise.resolve();
    return window.caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) { return k.indexOf("cd-arsenio-shell-") === 0; })
          .map(function (k) { return window.caches.delete(k); })
      );
    }).catch(function () { return null; });
  }

  function solicitarRefreshNoServiceWorker() {
    return new Promise(function (resolve) {
      if (!("serviceWorker" in navigator)) {
        resolve(false);
        return;
      }

      if (swReg && swReg.waiting) {
        try { swReg.waiting.postMessage({ type: "SKIP_WAITING" }); } catch (e) { /* noop */ }
      }

      var alvo = navigator.serviceWorker.controller || (swReg && (swReg.active || swReg.waiting || swReg.installing));
      if (!alvo) {
        resolve(false);
        return;
      }

      var concluido = false;
      var timer = setTimeout(function () {
        if (!concluido) {
          concluido = true;
          resolve(false);
        }
      }, 4500);

      try {
        var canal = new MessageChannel();
        canal.port1.onmessage = function () {
          if (!concluido) {
            concluido = true;
            clearTimeout(timer);
            resolve(true);
          }
        };
        alvo.postMessage({ type: "FORCAR_ATUALIZACAO" }, [canal.port2]);
      } catch (e) {
        clearTimeout(timer);
        resolve(false);
      }
    });
  }

  function comTimeout(promessa, ms, valorFallback) {
    return new Promise(function (resolve) {
      var terminado = false;
      var t = setTimeout(function () {
        if (!terminado) {
          terminado = true;
          resolve(valorFallback);
        }
      }, ms);
      Promise.resolve(promessa).then(
        function (res) {
          if (!terminado) {
            terminado = true;
            clearTimeout(t);
            resolve(res);
          }
        },
        function () {
          if (!terminado) {
            terminado = true;
            clearTimeout(t);
            resolve(valorFallback);
          }
        }
      );
    });
  }

  function executarAtualizacaoApp() {
    if (atualizandoAgora) return;
    if (!navigator.onLine) {
      atualizarBotoesInstalar("Sem internet para atualizar");
      setTimeout(function () { atualizarBotoesInstalar(); }, 2800);
      return;
    }

    atualizandoAgora = true;
    var origemHost = window.location.hostname === "cdarsenio.vercel.app" ? "cdarsenio.vercel.app" : "servidor online";
    atualizarBotoesInstalar("↻ A ligar a " + origemHost + "...");

    var passoUpdate = Promise.resolve();
    if (swReg && typeof swReg.update === "function") {
      passoUpdate = comTimeout(swReg.update(), 2500, null);
    } else if ("serviceWorker" in navigator && navigator.serviceWorker.getRegistration) {
      passoUpdate = comTimeout(
        navigator.serviceWorker.getRegistration().then(function (r) {
          if (r) {
            swReg = r;
            return comTimeout(r.update(), 2000, null);
          }
          return null;
        }),
        2500,
        null
      );
    }

    passoUpdate
      .then(function () {
        atualizarBotoesInstalar("↻ A descarregar versão recente...");
        return comTimeout(solicitarRefreshNoServiceWorker(), 3500, false);
      })
      .then(function (confirmadoPeloSw) {
        if (!confirmadoPeloSw) {
          return comTimeout(limparCachesAntigasNoCliente(), 1500, null);
        }
        return null;
      })
      .then(function () {
        // Garante leitura direta da versão mais recente no servidor antes de recarregar
        return comTimeout(fetch("./index.html?atualizado=" + Date.now(), { cache: "no-store" }), 2500, null);
      })
      .then(function () {
        atualizacaoDisponivel = false;
        atualizandoAgora = false;
        atualizarBotoesInstalar("✓ Versão atualizada! A abrir...");
        setTimeout(function () {
          window.location.reload();
        }, 350);
      })
      .catch(function () {
        atualizandoAgora = false;
        atualizarBotoesInstalar();
        window.location.reload();
      });
  }

  function abrirModalInstalar() {
    var modal = document.getElementById("modal-instalar");
    var titulo = document.getElementById("instalar-titulo");
    var statusBox = document.getElementById("instalar-status-box");
    var urlInput = document.getElementById("instalar-url-input");
    var avisoHttps = document.getElementById("instalar-aviso-https");
    if (!modal) return;

    appInstalado = verificarSeAppInstalado();
    if (titulo) {
      titulo.textContent = appInstalado ? "Atualizar App C.D. Arsénio" : "Instalar App C.D. Arsénio";
    }

    var urlAtual = window.location.href.split("#")[0];
    if (urlInput) urlInput.value = urlAtual;

    if (avisoHttps) {
      var ehLocal = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
      var ehHttps = window.location.protocol === "https:";
      avisoHttps.textContent = ehHttps
        ? "Ligação segura (HTTPS) ativa — este link pode ser partilhado com qualquer aluno para instalar no telemóvel."
        : ehLocal
          ? "Está em servidor local (localhost). Para instalar noutros telemóveis fora deste computador, publique a pasta num endereço HTTPS (ex.: Vercel, Netlify ou Cloudflare Pages)."
          : "Para o instalador nativo funcionar no Android/iOS, o link precisa estar publicado em HTTPS.";
    }

    if (statusBox) {
      if (appInstalado) {
        statusBox.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          "  <span><strong>✓ Aplicativo instalado!</strong> Atualize aqui dentro sem desinstalar nem baixar de novo.</span>" +
          '  <button type="button" class="btn-primario" id="btn-forcar-atualizacao-modal">↻ Atualizar App Agora</button>' +
          "</div>";
      } else if (promptInstalacao) {
        statusBox.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          "  <span><strong>Instalação direta disponível</strong> neste navegador.</span>" +
          '  <button type="button" class="btn-primario" id="btn-disparar-prompt-pwa">Instalar Agora →</button>' +
          "</div>";
      } else {
        statusBox.innerHTML =
          "<strong>Instale em 2 toques no seu navegador</strong> seguindo as instruções abaixo ou copie o link para abrir no telemóvel.";
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    var btnAtualizarModal = document.getElementById("btn-forcar-atualizacao-modal");
    if (btnAtualizarModal) {
      btnAtualizarModal.addEventListener("click", function () {
        fecharModalInstalar();
        executarAtualizacaoApp();
      });
    }

    var btnPrompt = document.getElementById("btn-disparar-prompt-pwa");
    if (btnPrompt) {
      btnPrompt.addEventListener("click", function () {
        if (!promptInstalacao) return;
        promptInstalacao.prompt();
        promptInstalacao.userChoice.then(function (choice) {
          if (choice && choice.outcome === "accepted") {
            try { localStorage.setItem(CHAVE_PWA_INSTALADO, "1"); } catch (e) { /* noop */ }
            appInstalado = true;
            promptInstalacao = null;
            atualizarBotoesInstalar();
            fecharModalInstalar();
          }
        });
      });
    }
  }

  function fecharModalInstalar() {
    var modal = document.getElementById("modal-instalar");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function iniciarInstalacaoPWA() {
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      promptInstalacao = e;
      if (!window.matchMedia("(display-mode: standalone)").matches && window.navigator.standalone !== true) {
        try { localStorage.removeItem(CHAVE_PWA_INSTALADO); } catch (err) { /* noop */ }
      }
      atualizarBotoesInstalar();
    });

    window.addEventListener("appinstalled", function () {
      try { localStorage.setItem(CHAVE_PWA_INSTALADO, "1"); } catch (err) { /* noop */ }
      appInstalado = true;
      promptInstalacao = null;
      atualizarBotoesInstalar();
      fecharModalInstalar();
    });

    var mqStandalone = window.matchMedia("(display-mode: standalone)");
    if (mqStandalone && mqStandalone.addEventListener) {
      mqStandalone.addEventListener("change", function () {
        atualizarBotoesInstalar();
      });
    }

    ["btn-instalar-hero", "btn-instalar-rodape"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        appInstalado = verificarSeAppInstalado();
        if (appInstalado) {
          executarAtualizacaoApp();
        } else if (promptInstalacao) {
          promptInstalacao.prompt();
          promptInstalacao.userChoice.then(function (choice) {
            if (choice && choice.outcome === "accepted") {
              try { localStorage.setItem(CHAVE_PWA_INSTALADO, "1"); } catch (err) { /* noop */ }
              appInstalado = true;
              promptInstalacao = null;
              atualizarBotoesInstalar();
            } else {
              abrirModalInstalar();
            }
          });
        } else {
          abrirModalInstalar();
        }
      });
    });

    var btnFechar = document.getElementById("btn-fechar-instalar");
    if (btnFechar) btnFechar.addEventListener("click", fecharModalInstalar);

    var modal = document.getElementById("modal-instalar");
    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) fecharModalInstalar();
      });
    }

    var btnCopiar = document.getElementById("btn-copiar-link-app");
    if (btnCopiar) {
      btnCopiar.addEventListener("click", function () {
        var input = document.getElementById("instalar-url-input");
        var texto = input ? input.value : window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(texto).catch(function () { /* noop */ });
        } else if (input) {
          input.select();
          document.execCommand("copy");
        }
        btnCopiar.textContent = "✓ Copiado!";
        setTimeout(function () { btnCopiar.textContent = "Copiar Link"; }, 2200);
      });
    }

    ["btn-pacote-offline", "btn-pacote-offline-modal"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener("click", descarregarPacoteOffline);
    });

    atualizarEstadoPacoteOffline();
    atualizarBotoesInstalar();
  }

  var CACHE_FOTOS_NOME = "cd-arsenio-fotos-v1";
  var baixandoPacoteOffline = false;

  function obterUrlsIlustracoes() {
    var mapa = Object.create(null);
    DATA.TECNICAS.forEach(function (t) {
      if (t.ilustracaoUrl) mapa[t.ilustracaoUrl] = true;
    });
    return Object.keys(mapa);
  }

  function atualizarUIEstadoOffline(textoBtn, textoModal, concluido, desativar) {
    ["btn-pacote-offline", "btn-pacote-offline-modal"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.textContent = textoBtn;
      btn.disabled = Boolean(desativar);
      btn.classList.toggle("is-pronto", Boolean(concluido));
    });
    var st = document.getElementById("offline-pacote-status");
    if (st && textoModal) st.textContent = textoModal;
  }

  function atualizarEstadoPacoteOffline() {
    var urls = obterUrlsIlustracoes();
    if (!("caches" in window)) {
      atualizarUIEstadoOffline("Offline indisponível", "Cache do navegador indisponível neste modo.", false, true);
      return Promise.resolve(0);
    }
    return window.caches.open(CACHE_FOTOS_NOME).then(function (cache) {
      return Promise.all(urls.map(function (u) { return cache.match(u); })).then(function (matches) {
        var emCache = matches.filter(Boolean).length;
        var total = urls.length;
        if (emCache >= total && total > 0) {
          atualizarUIEstadoOffline(
            "✓ Offline pronto (" + emCache + "/" + total + ")",
            "Todas as " + total + " ilustrações estão guardadas para uso sem internet.",
            true,
            false
          );
        } else {
          atualizarUIEstadoOffline(
            "↓ Guardar Offline (" + emCache + "/" + total + ")",
            emCache + " de " + total + " ilustrações guardadas neste dispositivo.",
            false,
            false
          );
        }
        return emCache;
      });
    }).catch(function () { return 0; });
  }

  function descarregarPacoteOffline() {
    if (baixandoPacoteOffline) return;
    if (!navigator.onLine) {
      atualizarUIEstadoOffline("Sem internet", "Ligue-se à internet para descarregar as ilustrações.", false, false);
      setTimeout(atualizarEstadoPacoteOffline, 2600);
      return;
    }
    if (!("caches" in window)) return;

    baixandoPacoteOffline = true;
    var urls = obterUrlsIlustracoes();
    var total = urls.length;

    window.caches.open(CACHE_FOTOS_NOME).then(function (cache) {
      var concluidas = 0;
      var fila = urls.slice();

      function processarProxima() {
        if (!fila.length) return Promise.resolve();
        var url = fila.shift();
        return cache.match(url).then(function (cached) {
          if (cached) {
            concluidas++;
            atualizarUIEstadoOffline(
              "A preparar " + concluidas + "/" + total + "...",
              "A verificar e guardar ilustrações (" + concluidas + " de " + total + ")...",
              false,
              true
            );
            return processarProxima();
          }
          return fetch(url).then(function (res) {
            if (res && res.ok) return cache.put(url, res);
            return null;
          }).catch(function () { return null; }).then(function () {
            concluidas++;
            atualizarUIEstadoOffline(
              "A guardar " + concluidas + "/" + total + "...",
              "A descarregar para o Dojo: " + concluidas + " de " + total + " ilustrações...",
              false,
              true
            );
            return processarProxima();
          });
        });
      }

      var workers = [];
      for (var i = 0; i < 6; i++) workers.push(processarProxima());
      return Promise.all(workers);
    }).then(function () {
      baixandoPacoteOffline = false;
      return atualizarEstadoPacoteOffline();
    }).catch(function () {
      baixandoPacoteOffline = false;
      atualizarEstadoPacoteOffline();
    });
  }

  function registrarServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
          .then(function (reg) {
            swReg = reg;
            if (reg.waiting) {
              atualizacaoDisponivel = true;
              atualizarBotoesInstalar();
              mostrarBannerAtualizacao(versaoRemotaDetetada);
            }
            reg.addEventListener("updatefound", function () {
              var nova = reg.installing;
              if (!nova) return;
              nova.addEventListener("statechange", function () {
                if (nova.state === "installed" && navigator.serviceWorker.controller) {
                  atualizacaoDisponivel = true;
                  atualizarBotoesInstalar();
                  mostrarBannerAtualizacao(versaoRemotaDetetada);
                }
              });
            });
          })
          .catch(function () {
            /* Em ambientes sem HTTPS/SW, o app segue funcionando normalmente */
          });

        if (navigator.onLine) {
          verificarVersaoOnlineRemota();
        }
      });

      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible" && navigator.onLine) {
          if (swReg) swReg.update().catch(function () { /* noop */ });
          verificarVersaoOnlineRemota();
        }
      });

      window.addEventListener("online", function () {
        if (swReg) swReg.update().catch(function () { /* noop */ });
        verificarVersaoOnlineRemota();
      });
    }
  }

  /* ========================================================================
     2. Navegação por Abas
     ======================================================================== */
  var NOMES_ABAS = {
    inicio: "Início",
    tecnicas: "Técnicas",
    katas: "Katas",
    teoria: "Teoria",
    treino: "Treino / Quiz"
  };

  function atualizarBotaoVoltar() {
    var destino = state.historicoAbas.length
      ? state.historicoAbas[state.historicoAbas.length - 1]
      : "inicio";
    var mostrar = state.abaAtiva !== "inicio" || state.historicoAbas.length > 0;
    var nomeDestino = NOMES_ABAS[destino] || "Início";

    var btnHeader = document.getElementById("btn-voltar-header");
    if (btnHeader) {
      btnHeader.hidden = !mostrar;
      btnHeader.setAttribute("aria-label", "Voltar para " + nomeDestino);
      btnHeader.setAttribute("title", "Voltar para " + nomeDestino);
    }

    document.querySelectorAll(".btn-voltar-aba").forEach(function (btn) {
      btn.hidden = !mostrar;
      btn.textContent = "← Voltar para " + nomeDestino;
    });
  }

  var navegandoViaHash = false;

  function gerarHashEstadoAtual() {
    if (state.abaAtiva === "tecnicas") {
      return "#tecnicas/" + encodeURIComponent(state.tecnicaAtivaId);
    }
    if (state.abaAtiva === "katas") {
      return "#katas/" + encodeURIComponent(state.kataAtivoId);
    }
    if (state.abaAtiva === "teoria") {
      return "#teoria/" + encodeURIComponent(state.teoriaSubAba || "termos");
    }
    if (state.abaAtiva === "treino") {
      return "#treino";
    }
    return "#inicio";
  }

  function sincronizarHashUrl(substituir) {
    if (navegandoViaHash || !window.history || typeof window.location === "undefined") return;
    var novoHash = gerarHashEstadoAtual();
    if (window.location.hash === novoHash) return;
    if (!window.location.hash && novoHash === "#inicio" && substituir) return;
    try {
      if (substituir && window.history.replaceState) {
        window.history.replaceState(null, "", novoHash);
      } else {
        window.location.hash = novoHash;
      }
    } catch (e) { /* noop */ }
  }

  function partilharOuCopiarLink(titulo, hashAlvo, btn) {
    var base = window.location.href.split("#")[0];
    var urlCompleta = base + hashAlvo;
    var textoOriginal = btn ? btn.textContent : "";

    var confirmarCopia = function () {
      if (!btn) return;
      btn.textContent = "✓ Link copiado!";
      setTimeout(function () {
        btn.textContent = textoOriginal || "🔗 Partilhar";
      }, 2000);
    };

    if (navigator.share) {
      navigator.share({ title: titulo + " · C.D. Arsénio Shotokan", url: urlCompleta })
        .catch(function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(urlCompleta).then(confirmarCopia).catch(function () { /* noop */ });
          }
        });
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(urlCompleta).then(confirmarCopia).catch(function () { /* noop */ });
    } else {
      window.prompt("Copie o link direto:", urlCompleta);
    }
  }

  function aplicarHashUrl() {
    var raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) return false;

    var aba = "inicio";
    var param = "";

    if (raw.indexOf("=") !== -1) {
      var kv = raw.split("=");
      var chave = kv[0].toLowerCase();
      var val = decodeURIComponent(kv.slice(1).join("="));
      if (chave === "tecnica" || chave === "tecnicas") { aba = "tecnicas"; param = val; }
      else if (chave === "kata" || chave === "katas") { aba = "katas"; param = val; }
      else if (chave === "teoria") { aba = "teoria"; param = val; }
      else if (chave === "aba") { aba = val; }
    } else {
      var partes = raw.split("/");
      aba = partes[0].toLowerCase();
      param = partes[1] ? decodeURIComponent(partes[1]) : "";
    }

    if (aba === "tecnica") aba = "tecnicas";
    if (aba === "kata") aba = "katas";
    if (!NOMES_ABAS[aba]) return false;

    navegandoViaHash = true;
    try {
      if (aba === "tecnicas" && param) {
        var tec = DATA.TECNICAS.find(function (t) { return t.id === param; });
        if (tec) {
          state.tecnicaAtivaId = tec.id;
          state.grupoFiltro = "todas";
          atualizarFiltrosTecnicasUI();
          renderTecnicas();
        }
      } else if (aba === "katas" && param) {
        var kata = DATA.KATAS.find(function (k) { return k.id === param; });
        if (kata) {
          state.kataAtivoId = kata.id;
          state.kataNivelFiltro = "todos";
          state.kataPassoIdx = 0;
          state.kataVideoIdx = 0;
          atualizarFiltrosKatasUI();
          renderKatas();
        }
      } else if (aba === "teoria" && param) {
        if (["termos", "numeracao", "historia", "estilos", "dojokun", "kata"].indexOf(param) !== -1) {
          state.teoriaSubAba = param;
          renderTeoria();
        }
      }
      irParaAba(aba, { semHistorico: true, semHash: true });
    } finally {
      navegandoViaHash = false;
    }
    return true;
  }

  function irParaAba(aba, opcoes) {
    var semHistorico = opcoes && opcoes.semHistorico;
    var semHash = opcoes && opcoes.semHash;
    if (!semHistorico && state.abaAtiva && state.abaAtiva !== aba) {
      state.historicoAbas.push(state.abaAtiva);
      if (state.historicoAbas.length > 15) state.historicoAbas.shift();
    }
    state.abaAtiva = aba;
    ["inicio", "tecnicas", "katas", "teoria", "treino"].forEach(function (id) {
      var sec = document.getElementById("view-" + id);
      if (sec) sec.hidden = id !== aba;
    });

    // Garante fundo tatame claro e tinta escura fora das cenas escuras do Início
    document.documentElement.style.setProperty("--fx-fundo", "#F3EDE0");
    document.documentElement.style.setProperty("--fx-tinta", "#191613");

    document.querySelectorAll(".bottom-nav .nav-item").forEach(function (btn) {
      var ativo = btn.getAttribute("data-nav-aba") === aba;
      btn.classList.toggle("is-active", ativo);
      if (ativo) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    atualizarBotaoVoltar();
    if (!semHash) sincronizarHashUrl(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (aba === "inicio") {
      window.dispatchEvent(new Event("resize"));
      window.dispatchEvent(new Event("scroll"));
    }
  }

  function voltarAbaAnterior() {
    var anterior = state.historicoAbas.length ? state.historicoAbas.pop() : "inicio";
    if (anterior === state.abaAtiva) anterior = "inicio";
    irParaAba(anterior, { semHistorico: true });
  }

  /* ========================================================================
     3. Aba Início — Grupos, Destaque & Movimento-Assinatura (Scroll Lente)
     ======================================================================== */
  function renderInicio() {
    var tecPermitidas = DATA.TECNICAS;
    var katasPermitidos = DATA.KATAS;

    var mGrupos = document.getElementById("inicio-metrica-grupos");
    var mTec = document.getElementById("inicio-metrica-tecnicas");
    var mKatas = document.getElementById("inicio-metrica-katas");
    var gruposAtivos = DATA.GRUPOS_TECNICOS;
    if (mGrupos) {
      mGrupos.setAttribute("data-fx-fim", String(gruposAtivos.length));
      mGrupos.textContent = String(gruposAtivos.length);
    }
    if (mTec) {
      mTec.setAttribute("data-fx-fim", String(tecPermitidas.length));
      mTec.textContent = String(tecPermitidas.length);
    }
    if (mKatas) {
      mKatas.setAttribute("data-fx-fim", String(katasPermitidos.length));
      mKatas.textContent = String(katasPermitidos.length);
    }

    var grid = document.getElementById("inicio-grupos-grid");
    if (grid) {
      grid.innerHTML = gruposAtivos.map(function (g) {
        var qtd = tecPermitidas.filter(function (t) { return t.grupo === g.id; }).length;
        return (
          '<button type="button" class="pilar-card" data-ir-grupo="' + g.id + '">' +
          '  <div>' +
          '    <div class="pilar-topo">' +
          '      <span class="rotulo-pequeno">' + qtd + ' técnicas</span>' +
          '      <span class="pilar-kanji" aria-hidden="true">' + g.kanji + "</span>" +
          "    </div>" +
          "    <h3>" + g.nome + "</h3>" +
          "    <p>" + g.resumo + "</p>" +
          "  </div>" +
          '  <span class="pilar-rodape">Ver ilustrações →</span>' +
          "</button>"
        );
      }).join("");

      grid.querySelectorAll("[data-ir-grupo]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.grupoFiltro = btn.getAttribute("data-ir-grupo");
          var primeira = DATA.TECNICAS.find(function (t) { return t.grupo === state.grupoFiltro; });
          if (primeira) state.tecnicaAtivaId = primeira.id;
          atualizarFiltrosTecnicasUI();
          renderTecnicas();
          irParaAba("tecnicas");
        });
      });
    }

    // Técnica em Destaque
    var destaque = document.getElementById("inicio-tecnica-destaque");
    if (destaque) {
      var t = DATA.TECNICAS[0]; // Kiba-dachi como destaque inicial
      var midiaDestaque = t.ilustracaoUrl
        ? '<img src="' + t.ilustracaoUrl + '" alt="Ilustração anatómica de ' + t.nome + '" class="destaque-ilustracao-img" decoding="async">'
        : t.svgCorreto;
      destaque.innerHTML =
        "<div>" +
        '  <span class="eyebrow eyebrow-ouro">Técnica em Destaque · ' + t.grupoLabel + "</span>" +
        "  <h3>" + t.nome + " <small style='font-size:16px;color:var(--ouro);'>(" + t.kanji + ")</small></h3>" +
        "  <p>" + t.execucao + "</p>" +
        '  <button type="button" class="btn-ouro-pequeno" data-abrir-tecnica="' + t.id + '">Abrir Ficha Completa →</button>' +
        "</div>" +
        '<div class="destaque-svg-wrap">' + midiaDestaque + "</div>";
    }
  }

  function iniciarMovimentoAssinaturaScroll() {
    var cena = document.getElementById("cena-pico-lente");
    var camadaErro = document.getElementById("lente-camada-erro");
    var camadaCorreta = document.getElementById("lente-camada-correta");
    var feixe = document.getElementById("lente-feixe");
    var pctEl = document.getElementById("pico-lente-pct");
    var barraEl = document.getElementById("pico-lente-barra");
    if (!cena || !camadaErro || !camadaCorreta || !feixe) return;

    var STORAGE_PICO = "cd_arsenio_pico_ultimo_v1";
    function obterPoolPico() {
      var comIlustracao = DATA.TECNICAS.filter(function (t) { return Boolean(t.ilustracaoUrl); });
      return comIlustracao.length ? comIlustracao : DATA.TECNICAS;
    }

    var ultimoId = "";
    try {
      ultimoId = localStorage.getItem(STORAGE_PICO) || "";
    } catch (e) {
      ultimoId = "";
    }

    function escolherTecnicaDiferente(anteriorId) {
      var pool = obterPoolPico();
      var candidatas = pool.filter(function (t) { return t.id !== anteriorId; });
      if (!candidatas.length) candidatas = pool;
      return candidatas[Math.floor(Math.random() * candidatas.length)];
    }

    var tecnicaAtual = escolherTecnicaDiferente(ultimoId);

    function aplicarTecnicaPico(t) {
      tecnicaAtual = t;
      try {
        localStorage.setItem(STORAGE_PICO, t.id);
      } catch (e) { /* noop */ }

      if (t.ilustracaoUrl) {
        var erroResumo = (t.guiaAlinhamento && t.guiaAlinhamento.erroNota) || (t.errosEvitar && t.errosEvitar[0]) || "";
        var corrResumo = (t.guiaAlinhamento && t.guiaAlinhamento.corretoNota) || (t.pontosChave && t.pontosChave[0]) || "";
        camadaErro.innerHTML =
          '<div class="lente-ilustracao-erro-wrap">' +
          '  <img src="' + t.ilustracaoUrl + '" alt="Referência para corrigir erro comum em ' + t.nome + '" class="lente-ilustracao-img lente-ilustracao-erro">' +
          '  <span class="lente-selo-erro">✕ Erro Comum</span>' +
          (erroResumo ? '  <span class="lente-dica-flutuante is-erro">' + erroResumo + "</span>" : "") +
          "</div>";
        camadaCorreta.innerHTML =
          '<div class="lente-ilustracao-correta-wrap">' +
          '  <img src="' + t.ilustracaoUrl + '" alt="Postura correta de ' + t.nome + '" class="lente-ilustracao-img">' +
          '  <span class="lente-selo-correto">✓ Postura Correta</span>' +
          (corrResumo ? '  <span class="lente-dica-flutuante is-correta">' + corrResumo + "</span>" : "") +
          "</div>";
      } else {
        camadaErro.innerHTML = t.svgErro;
        camadaCorreta.innerHTML = t.svgCorreto;
      }

      var nomeEl = document.getElementById("pico-tec-nome");
      var kanjiEl = document.getElementById("pico-tec-kanji");
      var angEl = document.getElementById("pico-tec-angulo");
      var btnAbrir = document.getElementById("btn-pico-abrir-tecnica");
      if (nomeEl) nomeEl.textContent = t.nome;
      if (kanjiEl) kanjiEl.textContent = t.kanji;
      if (angEl) angEl.textContent = t.guiaAlinhamento.anguloTexto;
      if (btnAbrir) btnAbrir.setAttribute("data-abrir-tecnica", t.id);

      var e1t = document.getElementById("pico-etapa-1-titulo");
      var e1p = document.getElementById("pico-etapa-1-texto");
      var e2t = document.getElementById("pico-etapa-2-titulo");
      var e2p = document.getElementById("pico-etapa-2-texto");
      var e3t = document.getElementById("pico-etapa-3-titulo");
      var e3p = document.getElementById("pico-etapa-3-texto");
      if (e1t) e1t.textContent = t.nome + " — Erro Comum";
      if (e1p) e1p.textContent = t.guiaAlinhamento.erroNota;
      if (e2t) e2t.textContent = t.guiaAlinhamento.titulo;
      if (e2p) e2p.textContent = t.pontosChave[0] || t.execucao;
      if (e3t) e3t.textContent = t.nome + " — Postura Correta";
      if (e3p) e3p.textContent = t.guiaAlinhamento.corretoNota;
    }

    aplicarTecnicaPico(tecnicaAtual);

    var btnTrocar = document.getElementById("btn-pico-trocar");
    if (btnTrocar) {
      btnTrocar.addEventListener("click", function () {
        aplicarTecnicaPico(escolherTecnicaDiferente(tecnicaAtual.id));
      });
    }

    function sincronizarLente() {
      var reduzido = document.documentElement.classList.contains("fx-reduzido");
      var prog = reduzido
        ? 1
        : parseFloat(getComputedStyle(cena).getPropertyValue("--progresso") || "0");
      if (isNaN(prog)) prog = 0;

      // Entre 0.12 e 0.84 do scroll da cena fixa, a lente varre do Erro (0%) para Correta (100%)
      var t = Math.max(0, Math.min(1, (prog - 0.12) / 0.72));
      var pct = Math.round(t * 100);
      camadaCorreta.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
      feixe.style.left = pct + "%";

      if (pctEl) pctEl.textContent = pct + "%";
      if (barraEl) barraEl.style.width = pct + "%";
    }

    window.addEventListener("scroll", function () {
      requestAnimationFrame(sincronizarLente);
    }, { passive: true });
    window.addEventListener("resize", sincronizarLente);
    sincronizarLente();
  }

  /* ========================================================================
     4. Aba Técnicas
     ======================================================================== */
  function atualizarFiltrosTecnicasUI() {
    document.querySelectorAll("#tecnicas-filtros .pill").forEach(function (pill) {
      pill.classList.toggle("is-active", pill.getAttribute("data-grupo") === state.grupoFiltro);
    });
  }

  function obterTecnicasFiltradas() {
    var termo = state.buscaTexto.trim().toLowerCase();
    return DATA.TECNICAS.filter(function (t) {
      var bateGrupo =
        state.grupoFiltro === "todas" ||
        (state.grupoFiltro === "sem-ilustracao" ? !t.ilustracaoUrl : t.grupo === state.grupoFiltro);
      if (!bateGrupo) return false;
      if (!termo) return true;
      var texto = (t.nome + " " + t.traducao + " " + t.execucao + " " + t.grupoLabel + " " + (t.katas || "")).toLowerCase();
      return texto.indexOf(termo) !== -1;
    });
  }

  function renderTecnicas() {
    var grid = document.getElementById("tecnicas-grid");
    if (!grid) return;

    var filtradas = obterTecnicasFiltradas();
    var resumoContEl = document.getElementById("tecnicas-resumo-contagem");
    if (resumoContEl) {
      var qtdIlust = filtradas.filter(function (t) { return Boolean(t.ilustracaoUrl); }).length;
      resumoContEl.textContent =
        filtradas.length + " técnicas exibidas · " + qtdIlust + " com ilustração anatómica · " +
        (filtradas.length - qtdIlust) + " em diagrama SVG";
    }

    if (!filtradas.length) {
      grid.innerHTML =
        '<div class="painel-card" style="grid-column:1/-1;"><p>Nenhuma técnica encontrada para “' +
        state.buscaTexto +
        '”. Tente outro termo ou limpe os filtros.</p></div>';
      return;
    }

    if (!filtradas.some(function (t) { return t.id === state.tecnicaAtivaId; })) {
      state.tecnicaAtivaId = filtradas[0].id;
    }

    grid.innerHTML = filtradas.map(function (t) {
      var sel = t.id === state.tecnicaAtivaId ? " is-selected" : "";
      var thumbHtml = t.ilustracaoUrl
        ? '<img src="' + t.ilustracaoUrl + '" alt="Ilustração anatómica de ' + t.nome + '" class="tecnica-card-img" loading="lazy" decoding="async">'
        : t.svgCorreto;
      return (
        '<button type="button" class="tecnica-card' + sel + '" data-tecnica-id="' + t.id + '">' +
        '  <div class="tecnica-card-thumb">' + thumbHtml + "</div>" +
        "  <div>" +
        '    <span class="rotulo-pequeno">' + t.grupoLabel + "</span>" +
        "    <h3>" + t.nome + "</h3>" +
        "    <small>" + t.traducao + "</small>" +
        "  </div>" +
        "</button>"
      );
    }).join("");

    grid.querySelectorAll("[data-tecnica-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.tecnicaAtivaId = btn.getAttribute("data-tecnica-id");
        renderTecnicas();
        if (state.abaAtiva === "tecnicas") sincronizarHashUrl(false);
        if (window.innerWidth <= 900) {
          document.getElementById("tecnica-detalhe").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    renderDetalheTecnica();
  }

  function renderDetalheTecnica() {
    var painel = document.getElementById("tecnica-detalhe");
    if (!painel) return;
    var filtradas = obterTecnicasFiltradas();
    var listaNav = filtradas.length ? filtradas : DATA.TECNICAS;
    var idxAtual = listaNav.findIndex(function (item) { return item.id === state.tecnicaAtivaId; });
    if (idxAtual < 0) idxAtual = 0;
    var t = listaNav[idxAtual];
    state.tecnicaAtivaId = t.id;

    var midiaHtml = "";
    if (state.tecnicaModoMidia === "foto") {
      midiaHtml =
        '<div class="midia-palco">' +
        '  <img src="' + t.fotoUrl + '" alt="Fotografia real de ' + t.nome + '" class="foto-real-img" onerror="this.hidden=true; this.nextElementSibling.hidden=false;">' +
        '  <div class="midia-fallback" hidden>' +
        "    <strong>Fotografia ainda não adicionada</strong>" +
        "    <p style='margin:0 auto;font-size:14px;color:var(--tinta-suave);'>Guarde a foto real da academia no caminho abaixo para vê-la aqui automaticamente (inclusive offline após carregar):</p>" +
        "    <code>" + t.fotoUrl + "</code>" +
        '    <div style="margin-top:12px;">' +
        '      <button type="button" class="btn-secundario" id="btn-voltar-svg">' + (t.ilustracaoUrl ? "Ver Ilustração" : "Ver Ilustração SVG") + "</button>" +
        "    </div>" +
        "  </div>" +
        "</div>";
    } else if (t.ilustracaoUrl) {
      var mostrarCorretoIlust = state.lenteProgresso >= 50;
      var pctLenteIlust = state.lenteProgresso;
      var notaLenteIlust = pctLenteIlust >= 55 ? t.guiaAlinhamento.corretoNota : t.guiaAlinhamento.erroNota;
      var erroNotaCurta = t.guiaAlinhamento.erroNota || (t.errosEvitar && t.errosEvitar[0]) || "";

      midiaHtml =
        '<div class="segmento-tabs" role="group" aria-label="Alternar Postura">' +
        '  <button type="button" class="seg-btn ' + (mostrarCorretoIlust ? "is-active" : "") + '" data-postura="correto">Postura Correta</button>' +
        '  <button type="button" class="seg-btn is-erro ' + (!mostrarCorretoIlust ? "is-active" : "") + '" data-postura="erro">Erro Comum</button>' +
        "</div>" +
        '<div class="midia-palco detalhe-lente-palco">' +
        '  <div class="lente-ilustracao-erro-wrap detalhe-lente-erro-camada">' +
        '    <img src="' + t.ilustracaoUrl + '" alt="Referência de erro comum em ' + t.nome + '" class="foto-real-img lente-ilustracao-erro" decoding="async">' +
        '    <span class="lente-selo-erro">✕ Erro Comum</span>' +
        (erroNotaCurta ? '    <span class="lente-dica-flutuante is-erro">' + erroNotaCurta + "</span>" : "") +
        "  </div>" +
        '  <div class="lente-ilustracao-correta-wrap detalhe-lente-correta-camada" id="detalhe-lente-correta-wrap" style="clip-path:inset(0 ' + (100 - pctLenteIlust) + '% 0 0);">' +
        '    <img src="' + t.ilustracaoUrl + '" alt="Ilustração anatómica de ' + t.nome + '" class="foto-real-img" decoding="async">' +
        '    <span class="lente-selo-correto">✓ Postura Correta</span>' +
        "  </div>" +
        '  <div class="lente-feixe-barra" id="detalhe-lente-feixe" style="left:' + pctLenteIlust + '%;" aria-hidden="true"></div>' +
        "</div>" +
        '<div class="lente-controle-box">' +
        '  <div class="lente-controle-topo">' +
        "    <span>Lente do Sensei: " + t.guiaAlinhamento.titulo + "</span>" +
        '    <span class="rotulo-pequeno" style="color:var(--ouro-texto);">' + t.guiaAlinhamento.anguloTexto + "</span>" +
        "  </div>" +
        '  <input type="range" min="0" max="100" value="' + pctLenteIlust + '" class="lente-slider" id="slider-lente-tecnica" aria-label="Deslizar entre Erro Comum e Postura Correta">' +
        '  <p class="lente-nota" id="lente-nota-tecnica">' + notaLenteIlust + "</p>" +
        "</div>";
    } else {
      // Modo SVG com Lente de Alinhamento do Sensei (sobreposição proporcional entre Erro e Correto)
      var opCorreto = (state.lenteProgresso / 100).toFixed(2);
      var opErro = (1 - state.lenteProgresso / 100).toFixed(2);
      var mostrarCorreto = state.tecnicaModoPostura === "correto";
      var notaLente = state.lenteProgresso >= 55 ? t.guiaAlinhamento.corretoNota : t.guiaAlinhamento.erroNota;

      midiaHtml =
        '<div class="segmento-tabs" role="group" aria-label="Alternar Postura">' +
        '  <button type="button" class="seg-btn ' + (mostrarCorreto ? "is-active" : "") + '" data-postura="correto">Postura Correta</button>' +
        '  <button type="button" class="seg-btn is-erro ' + (!mostrarCorreto ? "is-active" : "") + '" data-postura="erro">Erro Comum</button>' +
        "</div>" +
        '<div class="midia-palco" style="min-height:220px;">' +
        '  <div style="opacity:' + opErro + ';transition:opacity 0.2s;">' + t.svgErro + "</div>" +
        '  <div style="position:absolute;inset:0;opacity:' + opCorreto + ';transition:opacity 0.2s;">' + t.svgCorreto + "</div>" +
        "</div>" +
        '<div class="lente-controle-box">' +
        '  <div class="lente-controle-topo">' +
        "    <span>Lente do Sensei: " + t.guiaAlinhamento.titulo + "</span>" +
        '    <span class="rotulo-pequeno" style="color:var(--ouro-texto);">' + t.guiaAlinhamento.anguloTexto + "</span>" +
        "  </div>" +
        '  <input type="range" min="0" max="100" value="' + state.lenteProgresso + '" class="lente-slider" id="slider-lente-tecnica" aria-label="Deslizar entre Erro Comum e Postura Correta">' +
        '  <p class="lente-nota" id="lente-nota-tecnica">' + notaLente + "</p>" +
        "</div>";
    }

    painel.innerHTML =
      '<div class="detalhe-topo">' +
      "  <div>" +
      '    <span class="eyebrow">' + t.grupoLabel + " · " + t.faixa + "</span>" +
      "    <h2>" + t.nome + "</h2>" +
      "    <p style='margin:0;color:var(--tinta-suave);font-size:14px;'>" + t.traducao + "</p>" +
      "  </div>" +
      '  <div class="detalhe-topo-direita">' +
      '    <span class="detalhe-kanji">' + t.kanji + "</span>" +
      '    <button type="button" class="btn-partilhar-link" id="btn-partilhar-tecnica" title="Copiar ou partilhar link direto">🔗 Partilhar</button>' +
      "  </div>" +
      "</div>" +
      '<div class="segmento-tabs" role="group" aria-label="Modo de visualização">' +
      '  <button type="button" class="seg-btn ' + (state.tecnicaModoMidia === "svg" ? "is-active" : "") + '" data-midia="svg">' + (t.ilustracaoUrl ? "Ilustração Anatómica" : "Ilustração SVG") + "</button>" +
      '  <button type="button" class="seg-btn ' + (state.tecnicaModoMidia === "foto" ? "is-active" : "") + '" data-midia="foto">Fotografia Real</button>' +
      "</div>" +
      midiaHtml +
      '<div class="passos-controles">' +
      '  <button type="button" class="btn-secundario" id="btn-tec-ant" ' + (idxAtual === 0 ? "disabled" : "") + ">← Anterior</button>" +
      '  <strong class="tabular">' + (idxAtual + 1) + " / " + listaNav.length + "</strong>" +
      '  <button type="button" class="btn-secundario" id="btn-tec-prox" ' + (idxAtual >= listaNav.length - 1 ? "disabled" : "") + ">Próximo →</button>" +
      "</div>" +
      "<p><strong>Execução:</strong> " + t.execucao + "</p>" +
      (t.katas ? "<p style='font-size:13px;color:var(--ouro-texto);font-weight:600;'><strong>Presente nos Katas:</strong> " + t.katas + "</p>" : "") +
      '<h3 style="font-size:17px;">Pontos-Chave (Kyohan)</h3>' +
      '<ul class="lista-pontos">' +
      t.pontosChave.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
      "</ul>" +
      '<div class="bloco-erros">' +
      '  <strong style="color:var(--erro);font-size:14px;">Erros a Evitar:</strong>' +
      '  <ul class="lista-pontos" style="margin:6px 0 0;">' +
      t.errosEvitar.map(function (e) { return "<li>" + e + "</li>"; }).join("") +
      "  </ul>" +
      "</div>";

    painel.querySelectorAll("[data-midia]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.tecnicaModoMidia = btn.getAttribute("data-midia");
        renderDetalheTecnica();
      });
    });

    painel.querySelectorAll("[data-postura]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.tecnicaModoPostura = btn.getAttribute("data-postura");
        state.lenteProgresso = state.tecnicaModoPostura === "correto" ? 100 : 0;
        renderDetalheTecnica();
      });
    });

    var slider = document.getElementById("slider-lente-tecnica");
    if (slider) {
      slider.addEventListener("input", function () {
        state.lenteProgresso = parseInt(slider.value, 10);
        state.tecnicaModoPostura = state.lenteProgresso >= 50 ? "correto" : "erro";
        var wrapCorreta = document.getElementById("detalhe-lente-correta-wrap");
        var feixeDetalhe = document.getElementById("detalhe-lente-feixe");
        var notaEl = document.getElementById("lente-nota-tecnica");
        if (wrapCorreta && feixeDetalhe) {
          wrapCorreta.style.clipPath = "inset(0 " + (100 - state.lenteProgresso) + "% 0 0)";
          feixeDetalhe.style.left = state.lenteProgresso + "%";
          if (notaEl) {
            notaEl.textContent = state.lenteProgresso >= 55 ? t.guiaAlinhamento.corretoNota : t.guiaAlinhamento.erroNota;
          }
          painel.querySelectorAll("[data-postura]").forEach(function (b) {
            var p = b.getAttribute("data-postura");
            b.classList.toggle("is-active", (p === "correto" && state.lenteProgresso >= 50) || (p === "erro" && state.lenteProgresso < 50));
          });
        } else {
          renderDetalheTecnica();
        }
      });
    }

    var btnVoltarSvg = document.getElementById("btn-voltar-svg");
    if (btnVoltarSvg) {
      btnVoltarSvg.addEventListener("click", function () {
        state.tecnicaModoMidia = "svg";
        renderDetalheTecnica();
      });
    }

    var btnPartilharTec = document.getElementById("btn-partilhar-tecnica");
    if (btnPartilharTec) {
      btnPartilharTec.addEventListener("click", function () {
        partilharOuCopiarLink(t.nome, "#tecnicas/" + encodeURIComponent(t.id), btnPartilharTec);
      });
    }

    var btnTecAnt = document.getElementById("btn-tec-ant");
    var btnTecProx = document.getElementById("btn-tec-prox");
    if (btnTecAnt) {
      btnTecAnt.addEventListener("click", function () {
        if (idxAtual > 0) {
          state.tecnicaAtivaId = listaNav[idxAtual - 1].id;
          renderTecnicas();
          if (state.abaAtiva === "tecnicas") sincronizarHashUrl(false);
        }
      });
    }
    if (btnTecProx) {
      btnTecProx.addEventListener("click", function () {
        if (idxAtual < listaNav.length - 1) {
          state.tecnicaAtivaId = listaNav[idxAtual + 1].id;
          renderTecnicas();
          if (state.abaAtiva === "tecnicas") sincronizarHashUrl(false);
        }
      });
    }
  }

  /* ========================================================================
     5. Aba Katas (Taikyoku 1–5, Heian 1–5, Superiores)
     ======================================================================== */
  function atualizarFiltrosKatasUI() {
    var qtdIni = DATA.KATAS.filter(function (k) { return k.nivel === "iniciacao"; }).length;
    var qtdForm = DATA.KATAS.filter(function (k) { return k.nivel === "formacao"; }).length;
    var qtdSup = DATA.KATAS.filter(function (k) { return k.nivel === "superiores"; }).length;

    document.querySelectorAll("#katas-niveis .pill").forEach(function (pill) {
      var nv = pill.getAttribute("data-nivel");
      if (nv === "todos") {
        pill.textContent = "Todos (" + DATA.KATAS.length + ")";
      } else if (nv === "iniciacao") {
        pill.textContent = "Iniciação · Taikyoku (" + qtdIni + ")";
      } else if (nv === "formacao") {
        pill.textContent = "Formação · Heian (" + qtdForm + ")";
      } else if (nv === "superiores") {
        pill.textContent = "Superiores (" + qtdSup + ")";
        pill.hidden = false;
      }
      pill.classList.toggle("is-active", nv === state.kataNivelFiltro);
    });
  }

  function renderKatas() {
    var lista = document.getElementById("katas-lista");
    if (!lista) return;

    atualizarFiltrosKatasUI();

    var niveis = [
      { id: "iniciacao", titulo: "Iniciação · Série Taikyoku Completa (1 a 6)" },
      { id: "formacao", titulo: "Formação · Série Heian" },
      { id: "superiores", titulo: "Superiores · Sentei & Avançados (21 Katas)" }
    ];

    var katasVisiveis = DATA.KATAS.filter(function (k) {
      return state.kataNivelFiltro === "todos" || k.nivel === state.kataNivelFiltro;
    });

    if (!katasVisiveis.some(function (k) { return k.id === state.kataAtivoId; }) && katasVisiveis.length) {
      state.kataAtivoId = katasVisiveis[0].id;
      state.kataPassoIdx = 0;
      state.kataVideoIdx = 0;
    }

    var html = "";
    niveis.forEach(function (nv) {
      var grupo = katasVisiveis.filter(function (k) { return k.nivel === nv.id; });
      if (!grupo.length) return;
      html += '<div class="kata-grupo-titulo">' + nv.titulo + "</div>";
      grupo.forEach(function (k) {
        var sel = k.id === state.kataAtivoId ? " is-selected" : "";
        html +=
          '<button type="button" class="kata-item-card' + sel + '" data-kata-id="' + k.id + '">' +
          '  <div class="kata-item-topo">' +
          "    <h3>" + k.nome + "</h3>" +
          '    <span class="detalhe-kanji" style="font-size:16px;">' + k.kanji + "</span>" +
          "  </div>" +
          '  <div class="kata-meta">' + k.faixaRecomendada + " · " + k.movimentos + " mov. · " + k.kiais.length + " Kiais</div>" +
          '  <p class="kata-diferenca"><strong>Foco:</strong> ' + k.diferencaChave + "</p>" +
          "</button>";
      });
    });

    lista.innerHTML = html;
    lista.querySelectorAll("[data-kata-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pararAutoPlayKata();
        state.kataAtivoId = btn.getAttribute("data-kata-id");
        state.kataPassoIdx = 0;
        state.kataVideoIdx = 0;
        renderKatas();
        if (state.abaAtiva === "katas") sincronizarHashUrl(false);
        if (window.innerWidth <= 900) {
          document.getElementById("kata-detalhe").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    renderDetalheKata();
  }

  function construirSvgEmbusen(kata, passoAtualNum) {
    var pontosHtml = kata.embusen.pontos.map(function (pt) {
      var ativo = pt.passo === passoAtualNum;
      var raio = ativo ? 10 : pt.kiai ? 7 : 4.5;
      var fill = ativo ? "#F5C400" : pt.kiai ? "#E06D5E" : "#F3EDE0";
      var stroke = ativo ? "#FFFFFF" : "#161310";
      return (
        "<g>" +
        '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="' + raio + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
        (pt.kiai
          ? '<text x="' + pt.x + '" y="' + (pt.y - 13) + '" fill="#F5C400" font-size="10" font-weight="700" text-anchor="middle">KIAI (' + pt.passo + ")</text>"
          : "") +
        "</g>"
      );
    }).join("");

    return (
      '<svg viewBox="' + kata.embusen.viewBox + '" class="embusen-svg" role="img" aria-label="Mapa Embusen de ' + kata.nome + '">' +
      '<line x1="130" y1="20" x2="130" y2="200" stroke="rgba(243,237,224,0.12)" stroke-dasharray="4 4"/>' +
      '<line x1="25" y1="110" x2="235" y2="110" stroke="rgba(243,237,224,0.12)" stroke-dasharray="4 4"/>' +
      '<path d="' + kata.embusen.path + '" stroke="rgba(243,237,224,0.45)" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      pontosHtml +
      '<text x="130" y="210" fill="rgba(243,237,224,0.6)" font-size="10" text-anchor="middle">FRENTE (SHOMEN ↑)</text>' +
      "</svg>"
    );
  }

  function extrairYoutubeId(url) {
    if (!url || typeof url !== "string") return null;
    var m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  var timerKataAutoPlay = null;
  var kataAutoPlayDestino = null; // "kata" | "instrutor"

  var CONTAGEM_JAPONESA = [
    "", "Ichi", "Ni", "San", "Shi", "Go", "Roku", "Shichi", "Hachi", "Ku", "Ju",
    "Ju-ichi", "Ju-ni", "Ju-san", "Ju-shi", "Ju-go", "Ju-roku", "Ju-shichi", "Ju-hachi", "Ju-ku", "Ni-ju"
  ];

  function pararAutoPlayKata() {
    if (timerKataAutoPlay) {
      clearInterval(timerKataAutoPlay);
      timerKataAutoPlay = null;
    }
    state.kataAutoPlay = false;
    kataAutoPlayDestino = null;
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
    }
  }

  function pronunciarPassoKata(passo) {
    if (!state.kataContagemVoz || !passo || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      var num = passo.numero || 1;
      var palavraNum = num < CONTAGEM_JAPONESA.length ? CONTAGEM_JAPONESA[num] : String(num);
      var texto = palavraNum + (passo.kiai ? "! Kiai!" : "");
      var utter = new SpeechSynthesisUtterance(texto);
      utter.lang = "pt-PT";
      utter.rate = state.kataVelocidadeMs <= 1400 ? 1.15 : 0.95;
      window.speechSynthesis.speak(utter);
    } catch (e) { /* noop */ }
  }

  function alternarAutoPlayKata(destino) {
    if (state.kataAutoPlay) {
      pararAutoPlayKata();
      if (destino === "instrutor") renderModoInstrutor();
      else renderDetalheKata();
      return;
    }

    var alvoId = destino === "instrutor" ? state.instrutorId : state.kataAtivoId;
    var k = DATA.KATAS.find(function (item) { return item.id === alvoId; }) || DATA.KATAS[0];
    if (!k || !k.passos || !k.passos.length) return;

    if (destino === "instrutor" && state.instrutorPassoIdx >= k.passos.length - 1) {
      state.instrutorPassoIdx = 0;
    } else if (destino !== "instrutor" && state.kataPassoIdx >= k.passos.length - 1) {
      state.kataPassoIdx = 0;
    }

    state.kataAutoPlay = true;
    kataAutoPlayDestino = destino;
    var passoInicial = k.passos[destino === "instrutor" ? state.instrutorPassoIdx : state.kataPassoIdx];
    pronunciarPassoKata(passoInicial);

    timerKataAutoPlay = setInterval(function () {
      if (!state.kataAutoPlay) {
        pararAutoPlayKata();
        return;
      }
      var idxAtual = destino === "instrutor" ? state.instrutorPassoIdx : state.kataPassoIdx;
      if (idxAtual < k.passos.length - 1) {
        if (destino === "instrutor") {
          state.instrutorPassoIdx++;
          pronunciarPassoKata(k.passos[state.instrutorPassoIdx]);
          renderModoInstrutor();
        } else {
          state.kataPassoIdx++;
          pronunciarPassoKata(k.passos[state.kataPassoIdx]);
          renderDetalheKata();
        }
      } else {
        pararAutoPlayKata();
        if (destino === "instrutor") renderModoInstrutor();
        else renderDetalheKata();
      }
    }, state.kataVelocidadeMs);

    if (destino === "instrutor") renderModoInstrutor();
    else renderDetalheKata();
  }

  function construirChipsTecnicasDoPasso(passo) {
    if (!passo) return "";
    var textoPasso = ((passo.tecnica || "") + " " + (passo.base || "")).toLowerCase();
    var encontradas = [];
    var vistos = Object.create(null);

    for (var i = 0; i < DATA.TECNICAS.length; i++) {
      var t = DATA.TECNICAS[i];
      if (vistos[t.id]) continue;
      var nomeBase = t.nome.split("(")[0].split("/")[0].trim().toLowerCase();
      if (nomeBase.length < 4) continue;
      if (textoPasso.indexOf(nomeBase) !== -1) {
        vistos[t.id] = true;
        encontradas.push(t);
        if (encontradas.length >= 3) break;
      }
    }

    if (!encontradas.length) return "";
    return (
      '<div class="passo-tecnicas-links">' +
      '  <span class="passo-links-label">Ver técnica:</span>' +
      encontradas.map(function (tec) {
        return '<button type="button" class="btn-chip-tecnica" data-abrir-tecnica="' + tec.id + '">' + tec.nome + " →</button>";
      }).join("") +
      "</div>"
    );
  }

  function renderBarraAutoPlayKata(destino) {
    var ativo = state.kataAutoPlay && kataAutoPlayDestino === destino;
    var labelVel = state.kataVelocidadeMs === 3200 ? "Lento" : state.kataVelocidadeMs === 1350 ? "Exame" : "Normal";
    return (
      '<div class="kata-autoplay-bar">' +
      '  <button type="button" class="' + (destino === "instrutor" ? "btn-ouro-pequeno" : "btn-primario") + ' btn-autoplay-toggle" data-autoplay-destino="' + destino + '">' +
      (ativo ? "⏸ Pausar" : "▶ Reproduzir Passos") +
      "  </button>" +
      '  <button type="button" class="' + (destino === "instrutor" ? "btn-inst-modo" : "btn-secundario") + ' btn-autoplay-vel" data-ciclo-vel="' + destino + '">Ritmo: ' + labelVel + "</button>" +
      '  <button type="button" class="' + (destino === "instrutor" ? "btn-inst-modo" : "btn-secundario") + (state.kataContagemVoz ? " is-active" : "") + '" data-toggle-voz="' + destino + '">🔊 Contagem' + (state.kataContagemVoz ? " ON" : "") + "</button>" +
      "</div>"
    );
  }

  function ligarEventosAutoPlay(container, destino) {
    if (!container) return;
    var btnPlay = container.querySelector('[data-autoplay-destino="' + destino + '"]');
    if (btnPlay) {
      btnPlay.addEventListener("click", function () {
        alternarAutoPlayKata(destino);
      });
    }
    var btnVel = container.querySelector('[data-ciclo-vel="' + destino + '"]');
    if (btnVel) {
      btnVel.addEventListener("click", function () {
        state.kataVelocidadeMs = state.kataVelocidadeMs === 2200 ? 1350 : state.kataVelocidadeMs === 1350 ? 3200 : 2200;
        if (state.kataAutoPlay) {
          pararAutoPlayKata();
          alternarAutoPlayKata(destino);
          return;
        }
        if (destino === "instrutor") renderModoInstrutor();
        else renderDetalheKata();
      });
    }
    var btnVoz = container.querySelector('[data-toggle-voz="' + destino + '"]');
    if (btnVoz) {
      btnVoz.addEventListener("click", function () {
        state.kataContagemVoz = !state.kataContagemVoz;
        if (destino === "instrutor") renderModoInstrutor();
        else renderDetalheKata();
      });
    }
  }

  function renderDetalheKata() {
    var box = document.getElementById("kata-detalhe");
    if (!box) return;
    var k = DATA.KATAS.find(function (item) { return item.id === state.kataAtivoId; }) || DATA.KATAS[0];
    var passos = k.passos;
    if (state.kataPassoIdx >= passos.length) state.kataPassoIdx = 0;
    var passoAtual = passos[state.kataPassoIdx];

    var listaVideos = (k.videos && k.videos.length)
      ? k.videos
      : [{ titulo: "Execução e Explicação", url: k.videoUrl }];
    if (state.kataVideoIdx >= listaVideos.length) state.kataVideoIdx = 0;
    var videoAtual = listaVideos[state.kataVideoIdx];
    var urlVideoAtivo = videoAtual.url;

    var corpoSubAba = "";
    var ytId = extrairYoutubeId(urlVideoAtivo);
    var avisoOffline = !navigator.onLine
      ? '<p style="color:#ffd166;font-weight:700;margin:0 0 8px;">Sem ligação à internet neste momento.</p>'
      : "";

    if (state.kataSubAba === "video") {
      var kiaiRef = (k.kiais && k.kiais.length) ? k.kiais[0] : 1;
      var seletorVideosHtml = listaVideos.length > 1
        ? '<div class="video-modos-tabs" role="group" aria-label="Escolher tipo de vídeo do Kata">' +
          listaVideos.map(function (v, idx) {
            var ativo = idx === state.kataVideoIdx ? " is-active" : "";
            return (
              '<button type="button" class="btn-video-modo' + ativo + '" data-video-idx="' + idx + '">' +
              (idx === 0 ? "▶ " : "📖 ") + v.titulo +
              "</button>"
            );
          }).join("") +
          "</div>"
        : "";
      corpoSubAba =
        seletorVideosHtml +
        '<div class="midia-palco" id="kata-video-stage">' +
        '  <div class="kata-video-capa" id="kata-video-capa">' +
        '    <div class="kata-capa-bg-kanji" aria-hidden="true">' + k.kanji + "</div>" +
        '    <div class="kata-capa-embusen" aria-hidden="true">' +
        construirSvgEmbusen(k, kiaiRef) +
        "    </div>" +
        '    <div class="kata-capa-overlay">' +
        '      <span class="kata-capa-tag">' + k.nivelLabel + " · " + k.faixaRecomendada + "</span>" +
        '      <h3 class="kata-capa-titulo">' + k.nome + "</h3>" +
        '      <p class="kata-capa-meta">' + passos.length + " movimentos · " + videoAtual.titulo + "</p>" +
        '      <button type="button" class="btn-play-capa" id="btn-kata-play">' +
        '        <span class="play-triangulo" aria-hidden="true">▶</span>' +
        "        <span>Reproduzir " + videoAtual.titulo + "</span>" +
        "      </button>" +
        "    </div>" +
        "  </div>" +
        "</div>";
    } else if (state.kataSubAba === "passos") {
      corpoSubAba =
        renderBarraAutoPlayKata("kata") +
        '<div class="passos-controles">' +
        '  <button type="button" class="btn-secundario" id="btn-kata-ant" ' + (state.kataPassoIdx === 0 ? "disabled" : "") + ">← Anterior</button>" +
        '  <strong class="tabular">Passo ' + passoAtual.numero + " (" + (state.kataPassoIdx + 1) + "/" + passos.length + ")</strong>" +
        '  <button type="button" class="btn-secundario" id="btn-kata-prox" ' + (state.kataPassoIdx === passos.length - 1 ? "disabled" : "") + ">Próximo →</button>" +
        "</div>" +
        '<div class="passo-ativo-banner">' +
        "  <strong>" + passoAtual.tecnica + "</strong> · " + passoAtual.base +
        (passoAtual.kiai ? ' <span class="tag-kiai">KIAI!</span>' : "") +
        "  <div style='font-size:13px;color:var(--tinta-suave);margin-top:4px;'>Direção: " + passoAtual.direcao + "</div>" +
        construirChipsTecnicasDoPasso(passoAtual) +
        "</div>" +
        '<div class="passos-lista">' +
        passos.map(function (p, idx) {
          var active = idx === state.kataPassoIdx ? " is-active" : "";
          return (
            '<button type="button" class="passo-row' + active + '" data-passo-idx="' + idx + '">' +
            "  <span><strong>#" + p.numero + "</strong> · " + p.tecnica + " <small>(" + p.base + ")</small></span>" +
            (p.kiai ? '<span class="tag-kiai">KIAI</span>' : "") +
            "</button>"
          );
        }).join("") +
        "</div>";
    } else {
      // Embusen + passo ativo
      corpoSubAba =
        renderBarraAutoPlayKata("kata") +
        '<div class="embusen-box">' +
        construirSvgEmbusen(k, passoAtual.numero) +
        "</div>" +
        '<div class="passos-controles">' +
        '  <button type="button" class="btn-secundario" id="btn-kata-ant" ' + (state.kataPassoIdx === 0 ? "disabled" : "") + ">← Anterior</button>" +
        '  <strong class="tabular">Movimento #' + passoAtual.numero + "</strong>" +
        '  <button type="button" class="btn-secundario" id="btn-kata-prox" ' + (state.kataPassoIdx === passos.length - 1 ? "disabled" : "") + ">Próximo →</button>" +
        "</div>" +
        '<div class="passo-ativo-banner">' +
        "  <strong>" + passoAtual.tecnica + "</strong> — " + passoAtual.base +
        (passoAtual.kiai ? ' <span class="tag-kiai">KIAI!</span>' : "") +
        "  <div style='font-size:13px;color:var(--tinta-suave);margin-top:4px;'>" + passoAtual.direcao + "</div>" +
        construirChipsTecnicasDoPasso(passoAtual) +
        "</div>";
    }

    box.innerHTML =
      '<div class="detalhe-topo">' +
      "  <div>" +
      '    <span class="eyebrow">' + k.nivelLabel + " · " + k.faixaRecomendada + "</span>" +
      "    <h2>" + k.nome + "</h2>" +
      "    <p style='margin:0;color:var(--tinta-suave);font-size:14px;'>" + k.resumo + "</p>" +
      "  </div>" +
      '  <div class="detalhe-topo-direita">' +
      '    <span class="detalhe-kanji">' + k.kanji + "</span>" +
      '    <button type="button" class="btn-partilhar-link" id="btn-partilhar-kata" title="Copiar ou partilhar link direto">🔗 Partilhar</button>' +
      "  </div>" +
      "</div>" +
      '<div class="segmento-tabs" role="group" aria-label="Visualização do Kata">' +
      '  <button type="button" class="seg-btn ' + (state.kataSubAba === "embusen" ? "is-active" : "") + '" data-kata-sub="embusen">Mapa Embusen</button>' +
      '  <button type="button" class="seg-btn ' + (state.kataSubAba === "passos" ? "is-active" : "") + '" data-kata-sub="passos">Passos (' + passos.length + ")</button>" +
      '  <button type="button" class="seg-btn ' + (state.kataSubAba === "video" ? "is-active" : "") + '" data-kata-sub="video">Vídeo do Kata</button>' +
      "</div>" +
      corpoSubAba;

    box.querySelectorAll("[data-kata-sub]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var novaSub = btn.getAttribute("data-kata-sub");
        if (novaSub === "video") pararAutoPlayKata();
        state.kataSubAba = novaSub;
        renderDetalheKata();
      });
    });

    var btnPartilharKata = document.getElementById("btn-partilhar-kata");
    if (btnPartilharKata) {
      btnPartilharKata.addEventListener("click", function () {
        partilharOuCopiarLink(k.nome, "#katas/" + encodeURIComponent(k.id), btnPartilharKata);
      });
    }

    ligarEventosAutoPlay(box, "kata");

    var ant = document.getElementById("btn-kata-ant");
    var prox = document.getElementById("btn-kata-prox");
    if (ant) ant.addEventListener("click", function () {
      if (state.kataPassoIdx > 0) { state.kataPassoIdx--; renderDetalheKata(); }
    });
    if (prox) prox.addEventListener("click", function () {
      if (state.kataPassoIdx < passos.length - 1) { state.kataPassoIdx++; renderDetalheKata(); }
    });

    box.querySelectorAll("[data-passo-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.kataPassoIdx = parseInt(btn.getAttribute("data-passo-idx"), 10);
        renderDetalheKata();
      });
    });

    box.querySelectorAll("[data-video-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.kataVideoIdx = parseInt(btn.getAttribute("data-video-idx"), 10) || 0;
        renderDetalheKata();
      });
    });

    var btnPlayCapa = document.getElementById("btn-kata-play");
    var videoStage = document.getElementById("kata-video-stage");
    if (btnPlayCapa && videoStage) {
      btnPlayCapa.addEventListener("click", function () {
        if (ytId) {
          if (!navigator.onLine) {
            videoStage.innerHTML =
              '<div class="midia-fallback">' +
              avisoOffline +
              "  <strong>Vídeo indisponível offline</strong>" +
              "  <p style='margin:0 auto;font-size:14px;color:var(--tinta-suave);'>Conecte-se à internet para reproduzir o vídeo de <strong>" + k.nome + " (" + videoAtual.titulo + ")</strong> dentro do aplicativo. O Mapa Embusen e todos os " + passos.length + " passos continuam disponíveis offline.</p>" +
              '  <button type="button" class="btn-secundario" id="btn-kata-voltar-capa" style="margin-top:12px;">Voltar à capa</button>' +
              "</div>";
          } else {
            videoStage.innerHTML =
              '<div class="youtube-embed-wrap">' +
              '  <iframe src="https://www.youtube.com/embed/' + ytId + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="Vídeo do Kata ' + k.nome + " — " + videoAtual.titulo + '" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>' +
              "</div>" +
              '<div class="video-barra-link">' +
              "  <span>A reproduzir: " + videoAtual.titulo + "</span>" +
              '  <button type="button" class="link-acao" id="btn-kata-voltar-capa">Mostrar capa</button>' +
              "</div>";
          }
          var voltarBtn = document.getElementById("btn-kata-voltar-capa");
          if (voltarBtn) voltarBtn.addEventListener("click", renderDetalheKata);
        } else {
          videoStage.innerHTML =
            '<video controls playsinline autoplay preload="auto" class="kata-video-player" id="kata-video-el">' +
            '  <source src="' + urlVideoAtivo + '" type="video/mp4">' +
            "</video>" +
            '<div class="midia-fallback" id="kata-video-fallback" hidden>' +
            avisoOffline +
            "  <strong>Vídeo do Kata ainda não disponível</strong>" +
            "  <p style='margin:0 auto;font-size:14px;color:var(--tinta-suave);'>Adicione o ficheiro MP4 do kata na pasta abaixo (ou adicione o link do vídeo em js/data.js). O Embusen e os passos continuam 100% funcionais offline.</p>" +
            "  <code>" + urlVideoAtivo + "</code>" +
            '  <div><button type="button" class="btn-secundario" id="btn-kata-voltar-capa" style="margin-top:12px;">Voltar à capa</button></div>' +
            "</div>" +
            '<div class="video-barra-link" id="kata-video-bar">' +
            "  <span>A reproduzir: " + videoAtual.titulo + "</span>" +
            '  <button type="button" class="link-acao" id="btn-kata-voltar-capa-local">Mostrar capa</button>' +
            "</div>";

          var videoEl = document.getElementById("kata-video-el");
          var videoFb = document.getElementById("kata-video-fallback");
          var videoBar = document.getElementById("kata-video-bar");
          var voltarLocal = document.getElementById("btn-kata-voltar-capa-local");
          if (voltarLocal) voltarLocal.addEventListener("click", renderDetalheKata);

          if (videoEl && videoFb) {
            var sourceEl = videoEl.querySelector("source");
            var falhou = function () {
              videoEl.hidden = true;
              if (videoBar) videoBar.hidden = true;
              videoFb.hidden = false;
              var voltarFb = document.getElementById("btn-kata-voltar-capa");
              if (voltarFb) voltarFb.addEventListener("click", renderDetalheKata);
            };
            videoEl.addEventListener("error", falhou);
            if (sourceEl) sourceEl.addEventListener("error", falhou);
            if (!navigator.onLine) {
              fetch(urlVideoAtivo, { method: "HEAD" }).catch(falhou);
            }
          }
        }
      });
    }
  }

  /* ========================================================================
     6. Aba Teoria (Termos Japoneses, Numeração, História e Estilos)
     ======================================================================== */
  function renderTeoria() {
    var box = document.getElementById("teoria-conteudo");
    if (!box || !DATA.TEORIA) return;

    document.querySelectorAll("#teoria-subabas .pill").forEach(function (pill) {
      pill.classList.toggle("is-active", pill.getAttribute("data-teoria-aba") === state.teoriaSubAba);
    });

    if (state.teoriaSubAba === "numeracao") {
      var numData = DATA.TEORIA.numeracao;
      function montarTabelaNumeracao(titulo, subtitulo, linhas) {
        return (
          '<div class="painel-card numeracao-bloco">' +
          '  <span class="rotulo-pequeno">' + subtitulo + "</span>" +
          "  <h3>" + titulo + "</h3>" +
          '  <div class="tabela-wrap">' +
          '    <table class="tabela-dojo">' +
          "      <thead><tr><th>Nº</th><th>Kanji</th><th>Japonês</th><th>Pronúncia</th><th>Aplicação no Karaté</th></tr></thead>" +
          "      <tbody>" +
          linhas.map(function (n) {
            return (
              "<tr>" +
              '  <td class="tabular"><strong>' + n.num + "</strong></td>" +
              '  <td class="kanji-cel">' + n.kanji + "</td>" +
              "  <td><strong>" + n.romaji + "</strong></td>" +
              "  <td>" + n.pronuncia + "</td>" +
              "  <td>" + n.uso + "</td>" +
              "</tr>"
            );
          }).join("") +
          "      </tbody>" +
          "    </table>" +
          "  </div>" +
          "</div>"
        );
      }

      box.innerHTML =
        '<div class="painel-card" style="margin-bottom:16px;">' +
        '  <span class="rotulo-pequeno">Contagem Oficial do Dojo</span>' +
        "  <h2>Numeração Japonesa (1 a 1000)</h2>" +
        '  <p style="color:var(--tinta-suave);margin-bottom:0;">Contagem passo a passo de 1 a 30, dezenas até 100 (Hyaku), centenas até 1000 (Sen) e graus Kyu/Dan.</p>' +
        "</div>" +
        montarTabelaNumeracao("Contagem de 1 a 30", "Unidades e Dezenas Iniciais (Ichi a San-ju)", numData.ate30 || []) +
        montarTabelaNumeracao("Dezenas de 40 até 100", "Múltiplos de Dez (Yon-ju a Hyaku)", numData.dezenas100 || []) +
        montarTabelaNumeracao("Centenas de 200 até 1000", "Contagem Avançada (Ni-hyaku a Sen)", numData.centenas1000 || []) +
        montarTabelaNumeracao("Graus do Dojo (Kyu e Dan)", "Ordem das Faixas e Katas", numData.graus || []);
      return;
    }

    if (state.teoriaSubAba === "historia") {
      var fnk = DATA.TEORIA.funakoshi;
      var blocoFunakoshi = fnk
        ? '<div class="painel-card funakoshi-box" style="margin-bottom:18px;">' +
          '  <span class="rotulo-pequeno">' + fnk.subtitulo + "</span>" +
          "  <h2>" + fnk.titulo + "</h2>" +
          '  <p class="funakoshi-resumo">' + fnk.resumo + "</p>" +
          '  <div class="funakoshi-topicos">' +
          fnk.topicos.map(function (t) {
            return (
              '<article class="funakoshi-topico">' +
              "  <h3>" + t.titulo + "</h3>" +
              "  <p>" + t.texto + "</p>" +
              "</article>"
            );
          }).join("") +
          "  </div>" +
          '  <div class="preceitos-box">' +
          '    <span class="rotulo-pequeno">Filosofia Niju Kun</span>' +
          "    <h3>Destaques dos 20 Preceitos de Funakoshi</h3>" +
          '    <ul class="preceitos-lista">' +
          fnk.preceitosDestaque.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
          "    </ul>" +
          "  </div>" +
          "</div>"
        : "";

      box.innerHTML =
        blocoFunakoshi +
        '<div class="painel-card">' +
        '  <span class="rotulo-pequeno">De Okinawa ao Dojo Moderno</span>' +
        "  <h2>Linha do Tempo: História do Karaté Shotokan</h2>" +
        '  <div class="timeline-dojo">' +
        DATA.TEORIA.historiaShotokan.map(function (h) {
          return (
            '<article class="timeline-item">' +
            '  <span class="rotulo-pequeno" style="color:var(--ouro-texto);">' + h.periodo + "</span>" +
            "  <h3>" + h.titulo + "</h3>" +
            "  <p>" + h.texto + "</p>" +
            "</article>"
          );
        }).join("") +
        "  </div>" +
        "</div>";
      return;
    }

    if (state.teoriaSubAba === "estilos") {
      var est = DATA.TEORIA.estilos;
      box.innerHTML =
        '<div class="painel-card" style="margin-bottom:18px;">' +
        '  <span class="rotulo-pequeno">Linhagens e Federação Mundial (WKF)</span>' +
        "  <h2>Quantos Estilos de Karaté Existem?</h2>" +
        "  <p>" + est.resumoGeral + "</p>" +
        '  <div class="estilos-grid">' +
        est.quatroPrincipais.map(function (item) {
          return (
            '<article class="estilo-card">' +
            "  <h3>" + item.nome + "</h3>" +
            '  <small class="estilo-fundador">' + item.fundador + "</small>" +
            "  <p>" + item.foco + "</p>" +
            "</article>"
          );
        }).join("") +
        "  </div>" +
        "</div>" +
        '<div class="painel-card">' +
        '  <span class="rotulo-pequeno">Outras Escolas Históricas Reconhecidas</span>' +
        "  <h3>Linhagens Tradicionais e de Contato</h3>" +
        '  <ul class="lista-pontos">' +
        est.outrosNotaveis.map(function (o) { return "<li>" + o + "</li>"; }).join("") +
        "  </ul>" +
        "</div>";
      return;
    }

    if (state.teoriaSubAba === "dojokun" && DATA.TEORIA.dojoKun) {
      var dk = DATA.TEORIA.dojoKun;
      box.innerHTML =
        '<div class="painel-card dojo-kun-hero" style="margin-bottom:18px;">' +
        '  <div class="dojo-kun-cabecalho">' +
        "    <div>" +
        '      <span class="rotulo-pequeno">' + dk.subtitulo + "</span>" +
        "      <h2>" + dk.titulo + "</h2>" +
        "    </div>" +
        '    <span class="dojo-kun-kanji" aria-label="Dojo Kun em Kanji">' + dk.kanji + "</span>" +
        "  </div>" +
        '  <p style="margin:0 0 12px;color:var(--tinta-suave);line-height:1.55;">' + dk.intro + "</p>" +
        '  <div class="dojo-kun-nota">' + dk.regraOuro + "</div>" +
        "</div>" +
        '<div class="dojo-kun-lista">' +
        dk.preceitos.map(function (p) {
          return (
            '<article class="painel-card dojo-kun-card">' +
            '  <div class="dojo-kun-card-topo">' +
            '    <span class="dojo-kun-badge">' + p.ordem + "</span>" +
            '    <span class="dojo-kun-jp-kanji">' + p.kanji + "</span>" +
            "  </div>" +
            '  <h3 class="dojo-kun-traducao">' + p.traducao + "</h3>" +
            '  <p class="dojo-kun-romaji"><strong>Japonês:</strong> ' + p.japones + "</p>" +
            '  <p class="dojo-kun-pronuncia"><strong>Pronúncia:</strong> ' + p.pronuncia + "</p>" +
            '  <p class="dojo-kun-significado">' + p.significado + "</p>" +
            "</article>"
          );
        }).join("") +
        "</div>";
      return;
    }

    if (state.teoriaSubAba === "kata" && DATA.TEORIA.katasSignificados) {
      var ks = DATA.TEORIA.katasSignificados;
      var qk = state.teoriaKataBusca.trim().toLowerCase();
      var katasFiltradas = ks.lista.filter(function (item) {
        if (!qk) return true;
        return (item.nome + " " + item.kanji + " " + item.serie + " " + item.traducao + " " + item.significado).toLowerCase().indexOf(qk) !== -1;
      });

      box.innerHTML =
        '<div class="painel-card dojo-kun-hero" style="margin-bottom:16px;">' +
        '  <div class="dojo-kun-cabecalho">' +
        "    <div>" +
        '      <span class="rotulo-pequeno">' + ks.subtitulo + " (" + ks.lista.length + " katas)</span>" +
        "      <h2>" + ks.titulo + "</h2>" +
        "    </div>" +
        '    <span class="dojo-kun-kanji" aria-label="Kata em Kanji">' + ks.kanji + "</span>" +
        "  </div>" +
        '  <p style="margin:0 0 12px;color:var(--tinta-suave);line-height:1.55;">' + ks.intro + "</p>" +
        '  <div class="dojo-kun-nota">' + ks.sufixos + "</div>" +
        "</div>" +
        '<div class="barra-pesquisa-wrap">' +
        '  <label for="teoria-kata-busca-input" class="sr-only">Pesquisar kata por nome ou tradução</label>' +
        '  <input type="search" id="teoria-kata-busca-input" class="campo-busca" value="' + state.teoriaKataBusca.replace(/"/g, "&quot;") + '" placeholder="Pesquisar kata (ex.: Taikyoku, Heian, Jion, Andorinha, Garça, 54)...">' +
        "</div>" +
        '<div class="teoria-katas-grid">' +
        (katasFiltradas.length
          ? katasFiltradas.map(function (item) {
              var ref = DATA.KATAS.find(function (k) { return k.id === item.id; });
              var infoMov = ref ? ref.movimentos + " mov. · " + ref.kiais.length + " Kiais" : "";
              return (
                '<article class="painel-card teoria-kata-card">' +
                '  <div class="teoria-kata-topo">' +
                '    <span class="dojo-kun-badge">' + item.serie + "</span>" +
                '    <span class="teoria-kata-kanji">' + item.kanji + "</span>" +
                "  </div>" +
                '  <h3 class="teoria-kata-nome">' + item.nome + "</h3>" +
                '  <p class="teoria-kata-trad"><strong>Tradução:</strong> ' + item.traducao + "</p>" +
                '  <p class="teoria-kata-sig">' + item.significado + "</p>" +
                '  <div class="teoria-kata-rodape">' +
                '    <span class="tabular">' + infoMov + "</span>" +
                (ref
                  ? '<button type="button" class="link-acao" data-abrir-kata-teoria="' + item.id + '">Abrir no Estúdio →</button>'
                  : "") +
                "  </div>" +
                "</article>"
              );
            }).join("")
          : '<div class="painel-card"><p style="margin:0;color:var(--tinta-suave);">Nenhum kata encontrado com essa pesquisa.</p></div>') +
        "</div>";

      var inputKataBusca = document.getElementById("teoria-kata-busca-input");
      if (inputKataBusca) {
        inputKataBusca.addEventListener("input", function () {
          state.teoriaKataBusca = inputKataBusca.value;
          var pos = inputKataBusca.selectionStart;
          renderTeoria();
          var novo = document.getElementById("teoria-kata-busca-input");
          if (novo) {
            novo.focus();
            if (typeof pos === "number") novo.setSelectionRange(pos, pos);
          }
        });
      }

      box.querySelectorAll("[data-abrir-kata-teoria]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var kId = btn.getAttribute("data-abrir-kata-teoria");
          state.kataAtivoId = kId;
          state.kataPassoIdx = 0;
          state.kataNivelFiltro = "todos";
          irParaAba("katas");
          renderKatas();
        });
      });
      return;
    }

    // Sub-aba padrão: Termos Japoneses (com diagrama Kanji + busca)
    var q = state.teoriaBusca.trim().toLowerCase();
    var termosFiltrados = DATA.TEORIA.termos.filter(function (t) {
      if (!q) return true;
      return (t.termo + " " + t.traducao + " " + t.significado + " " + t.categoria).toLowerCase().indexOf(q) !== -1;
    });

    box.innerHTML =
      '<div class="barra-pesquisa-wrap">' +
      '  <label for="teoria-busca-input" class="sr-only">Pesquisar termo japonês</label>' +
      '  <input type="search" id="teoria-busca-input" class="campo-busca" value="' + state.teoriaBusca.replace(/"/g, "&quot;") + '" placeholder="Pesquisar termo japonês (ex.: Kime, Zanshin, Hikite, Rei)...">' +
      "</div>" +
      '<div class="termos-grid">' +
      termosFiltrados.map(function (t) {
        return (
          '<article class="termo-card">' +
          '  <div class="termo-selo" aria-label="Diagrama Kanji ' + t.termo + '">' +
          "    <span>" + t.kanji + "</span>" +
          "  </div>" +
          '  <div class="termo-info">' +
          '    <span class="rotulo-pequeno" style="color:var(--ouro-texto);">' + t.categoria + "</span>" +
          "    <h3>" + t.termo + "</h3>" +
          '    <p class="termo-trad"><strong>Tradução:</strong> ' + t.traducao + "</p>" +
          '    <p class="termo-sig">' + t.significado + "</p>" +
          "  </div>" +
          "</article>"
        );
      }).join("") +
      "</div>";

    var inputBusca = document.getElementById("teoria-busca-input");
    if (inputBusca) {
      inputBusca.addEventListener("input", function () {
        state.teoriaBusca = inputBusca.value;
        var pos = inputBusca.selectionStart;
        renderTeoria();
        var novo = document.getElementById("teoria-busca-input");
        if (novo) {
          novo.focus();
          if (typeof pos === "number") novo.setSelectionRange(pos, pos);
        }
      });
    }
  }

  /* ========================================================================
     7. Modo Instrutor (Dojo) — Alto Contraste em Ecrã Inteiro
     ======================================================================== */
  function abrirModoInstrutor() {
    pararAutoPlayKata();
    var modal = document.getElementById("modo-instrutor");
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    renderModoInstrutor();
  }

  function fecharModoInstrutor() {
    pararAutoPlayKata();
    var modal = document.getElementById("modo-instrutor");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderModoInstrutor() {
    var corpo = document.getElementById("instrutor-conteudo");
    if (!corpo) return;

    var katasDisp = DATA.KATAS;
    var tecDisp = DATA.TECNICAS;

    if (state.instrutorTipo === "kata" && !katasDisp.some(function (k) { return k.id === state.instrutorId; })) {
      state.instrutorId = katasDisp[0].id;
      state.instrutorPassoIdx = 0;
    }
    if (state.instrutorTipo === "tecnica" && !tecDisp.some(function (t) { return t.id === state.instrutorId; })) {
      state.instrutorId = tecDisp[0].id;
    }

    var opcoesKatas = katasDisp.map(function (k) {
      return '<option value="kata:' + k.id + '" ' + (state.instrutorTipo === "kata" && state.instrutorId === k.id ? "selected" : "") + ">Kata · " + k.nome + "</option>";
    }).join("");
    var opcoesTec = tecDisp.map(function (t) {
      return '<option value="tecnica:' + t.id + '" ' + (state.instrutorTipo === "tecnica" && state.instrutorId === t.id ? "selected" : "") + ">Técnica · " + t.nome + "</option>";
    }).join("");

    var palcoHtml = "";
    if (state.instrutorTipo === "kata") {
      var k = katasDisp.find(function (item) { return item.id === state.instrutorId; }) || katasDisp[0];
      if (state.instrutorPassoIdx >= k.passos.length) state.instrutorPassoIdx = 0;
      var p = k.passos[state.instrutorPassoIdx];
      var opcoesPassos = k.passos.map(function (passoItem, idx) {
        return '<option value="' + idx + '" ' + (idx === state.instrutorPassoIdx ? "selected" : "") + ">#" +
          passoItem.numero + " · " + passoItem.tecnica + (passoItem.kiai ? " (KIAI)" : "") + "</option>";
      }).join("");

      palcoHtml =
        '<div class="instrutor-palco">' +
        '  <div class="instrutor-info-col">' +
        '    <span class="eyebrow eyebrow-ouro">' + k.nivelLabel + "</span>" +
        '    <div class="instrutor-passo-grande">' + p.tecnica + "</div>" +
        '    <p class="instrutor-base-linha">Base: <strong>' + p.base + "</strong></p>" +
        '    <p class="instrutor-direcao-linha">' + p.direcao + (p.kiai ? ' · <span class="tag-kiai">KIAI!</span>' : "") + "</p>" +
        '    <div class="passos-controles instrutor-controles">' +
        '      <button type="button" class="btn-ouro-pequeno" id="inst-ant" ' + (state.instrutorPassoIdx === 0 ? "disabled" : "") + ">← Anterior</button>" +
        '      <strong class="tabular instrutor-contador">Passo #' + p.numero + " (" + (state.instrutorPassoIdx + 1) + "/" + k.passos.length + ")</strong>" +
        '      <button type="button" class="btn-ouro-pequeno" id="inst-prox" ' + (state.instrutorPassoIdx === k.passos.length - 1 ? "disabled" : "") + ">Próximo →</button>" +
        "    </div>" +
        renderBarraAutoPlayKata("instrutor") +
        '    <div class="instrutor-select-bar instrutor-select-passo">' +
        '      <select id="inst-passo-seletor" aria-label="Ir direto para o passo do Kata">' + opcoesPassos + "</select>" +
        "    </div>" +
        "  </div>" +
        '  <div class="instrutor-visual-col instrutor-embusen-col">' + construirSvgEmbusen(k, p.numero) + "</div>" +
        "</div>";
    } else {
      var idxTec = tecDisp.findIndex(function (item) { return item.id === state.instrutorId; });
      if (idxTec < 0) idxTec = 0;
      var t = tecDisp[idxTec];
      var mostraErro = state.instrutorModoPostura === "erro";
      var resumoErro = (t.guiaAlinhamento && t.guiaAlinhamento.erroNota)
        || (t.errosEvitar && t.errosEvitar[0])
        || "Postura desalinhada a corrigir no tatame.";
      var listaItens = mostraErro ? (t.errosEvitar || t.pontosChave || []) : (t.pontosChave || []);
      palcoHtml =
        '<div class="instrutor-palco">' +
        '  <div class="instrutor-info-col">' +
        '    <span class="eyebrow eyebrow-ouro">' + t.grupoLabel + " · " + t.kanji + "</span>" +
        '    <div class="instrutor-passo-grande">' + t.nome + "</div>" +
        '    <div class="instrutor-postura-tabs" role="group" aria-label="Alternar postura correta e erro comum">' +
        '      <button type="button" class="btn-inst-modo' + (!mostraErro ? " is-active" : "") + '" data-inst-postura="correto">✓ Postura Correta</button>' +
        '      <button type="button" class="btn-inst-modo is-erro-btn' + (mostraErro ? " is-active" : "") + '" data-inst-postura="erro">✕ Erro Comum</button>' +
        "    </div>" +
        '    <p class="instrutor-base-linha">' + (mostraErro ? "<strong>A evitar:</strong> " + resumoErro : t.execucao) + "</p>" +
        '    <ul class="lista-pontos instrutor-pontos">' +
        listaItens.map(function (pt) { return "<li>" + pt + "</li>"; }).join("") +
        "    </ul>" +
        '    <div class="passos-controles instrutor-controles">' +
        '      <button type="button" class="btn-ouro-pequeno" id="inst-tec-ant" ' + (idxTec === 0 ? "disabled" : "") + ">← Anterior</button>" +
        '      <strong class="tabular instrutor-contador">' + (idxTec + 1) + " / " + tecDisp.length + "</strong>" +
        '      <button type="button" class="btn-ouro-pequeno" id="inst-tec-prox" ' + (idxTec === tecDisp.length - 1 ? "disabled" : "") + ">Próximo →</button>" +
        "    </div>" +
        "  </div>" +
        '  <div class="instrutor-visual-col instrutor-tec-svg-box">' +
        (t.ilustracaoUrl
          ? '<div class="' + (mostraErro ? "instrutor-tec-erro-wrap" : "instrutor-tec-correto-wrap") + '">' +
            '  <img src="' + t.ilustracaoUrl + '" alt="Ilustração anatómica de ' + t.nome + '" class="instrutor-tec-img' + (mostraErro ? " is-erro" : "") + '">' +
            "</div>"
          : (mostraErro ? t.svgErro : t.svgCorreto)) +
        "</div>" +
        "</div>";
    }

    corpo.innerHTML =
      '<div class="instrutor-select-bar">' +
      '  <select id="inst-seletor" aria-label="Escolher conteúdo para projetar no Modo Dojo">' +
      opcoesKatas + opcoesTec +
      "  </select>" +
      "</div>" +
      palcoHtml;

    var seletor = document.getElementById("inst-seletor");
    if (seletor) {
      seletor.addEventListener("change", function () {
        pararAutoPlayKata();
        var partes = seletor.value.split(":");
        state.instrutorTipo = partes[0];
        state.instrutorId = partes[1];
        state.instrutorPassoIdx = 0;
        state.instrutorModoPostura = "correto";
        renderModoInstrutor();
      });
    }

    ligarEventosAutoPlay(corpo, "instrutor");

    corpo.querySelectorAll("[data-inst-postura]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.instrutorModoPostura = btn.getAttribute("data-inst-postura") || "correto";
        renderModoInstrutor();
      });
    });

    var tecAnt = document.getElementById("inst-tec-ant");
    var tecProx = document.getElementById("inst-tec-prox");
    if (tecAnt) tecAnt.addEventListener("click", function () {
      var i = tecDisp.findIndex(function (item) { return item.id === state.instrutorId; });
      if (i > 0) { state.instrutorId = tecDisp[i - 1].id; state.instrutorModoPostura = "correto"; renderModoInstrutor(); }
    });
    if (tecProx) tecProx.addEventListener("click", function () {
      var i = tecDisp.findIndex(function (item) { return item.id === state.instrutorId; });
      if (i >= 0 && i < tecDisp.length - 1) { state.instrutorId = tecDisp[i + 1].id; state.instrutorModoPostura = "correto"; renderModoInstrutor(); }
    });

    var seletorPasso = document.getElementById("inst-passo-seletor");
    if (seletorPasso) {
      seletorPasso.addEventListener("change", function () {
        state.instrutorPassoIdx = parseInt(seletorPasso.value, 10) || 0;
        renderModoInstrutor();
      });
    }

    var ant = document.getElementById("inst-ant");
    var prox = document.getElementById("inst-prox");
    if (ant) ant.addEventListener("click", function () {
      if (state.instrutorPassoIdx > 0) { state.instrutorPassoIdx--; renderModoInstrutor(); }
    });
    if (prox) prox.addEventListener("click", function () {
      var k = DATA.KATAS.find(function (item) { return item.id === state.instrutorId; }) || DATA.KATAS[0];
      if (state.instrutorPassoIdx < k.passos.length - 1) { state.instrutorPassoIdx++; renderModoInstrutor(); }
    });
  }

  /* ========================================================================
     7. Inicialização Geral
     ======================================================================== */
  function iniciarEventos() {
    document.addEventListener("click", function (ev) {
      var voltarBtn = ev.target.closest("[data-voltar-aba]");
      if (voltarBtn) {
        voltarAbaAnterior();
        return;
      }

      var nav = ev.target.closest("[data-nav-aba]");
      if (nav) {
        irParaAba(nav.getAttribute("data-nav-aba"));
        return;
      }

      var abrirTec = ev.target.closest("[data-abrir-tecnica]");
      if (abrirTec) {
        state.tecnicaAtivaId = abrirTec.getAttribute("data-abrir-tecnica");
        state.grupoFiltro = "todas";
        atualizarFiltrosTecnicasUI();
        renderTecnicas();
        irParaAba("tecnicas");
        return;
      }

      var navKataNivel = ev.target.closest("[data-nav-kata-nivel]");
      if (navKataNivel) {
        state.kataNivelFiltro = navKataNivel.getAttribute("data-nav-kata-nivel");
        atualizarFiltrosKatasUI();
        renderKatas();
        irParaAba("katas");
      }
    });

    var busca = document.getElementById("tecnicas-busca");
    if (busca) {
      busca.addEventListener("input", function () {
        state.buscaTexto = busca.value;
        renderTecnicas();
      });
    }

    document.querySelectorAll("#tecnicas-filtros .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.grupoFiltro = pill.getAttribute("data-grupo");
        atualizarFiltrosTecnicasUI();
        renderTecnicas();
      });
    });

    document.querySelectorAll("#katas-niveis .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.kataNivelFiltro = pill.getAttribute("data-nivel");
        atualizarFiltrosKatasUI();
        renderKatas();
      });
    });

    document.querySelectorAll("#teoria-subabas .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.teoriaSubAba = pill.getAttribute("data-teoria-aba");
        renderTeoria();
        if (state.abaAtiva === "teoria") sincronizarHashUrl(false);
      });
    });

    ["btn-abrir-instrutor-top", "btn-abrir-instrutor-fechamento"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener("click", abrirModoInstrutor);
    });

    var fecharInst = document.getElementById("btn-fechar-instrutor");
    if (fecharInst) fecharInst.addEventListener("click", fecharModoInstrutor);

    window.addEventListener("keydown", function (e) {
      var modal = document.getElementById("modo-instrutor");
      if (e.key === "Escape") {
        fecharModoInstrutor();
        fecharModalInstalar();
        return;
      }
      if (modal && !modal.hidden && state.instrutorTipo === "kata") {
        if (e.key === "ArrowRight") {
          var k = DATA.KATAS.find(function (item) { return item.id === state.instrutorId; }) || DATA.KATAS[0];
          if (state.instrutorPassoIdx < k.passos.length - 1) { state.instrutorPassoIdx++; renderModoInstrutor(); }
        } else if (e.key === "ArrowLeft") {
          if (state.instrutorPassoIdx > 0) { state.instrutorPassoIdx--; renderModoInstrutor(); }
        }
      }
    });

    window.addEventListener("hashchange", function () {
      if (!window.location.hash) {
        navegandoViaHash = true;
        irParaAba("inicio", { semHistorico: true, semHash: true });
        navegandoViaHash = false;
        return;
      }
      aplicarHashUrl();
    });

    window.addEventListener("online", atualizarStatusConexao);
    window.addEventListener("offline", atualizarStatusConexao);
  }

  document.addEventListener("DOMContentLoaded", function () {
    atualizarStatusConexao();
    registrarServiceWorker();
    iniciarInstalacaoPWA();

    renderInicio();
    renderTecnicas();
    renderKatas();
    renderTeoria();
    if (window.DOJO_QUIZ) window.DOJO_QUIZ.iniciar();
    iniciarEventos();
    aplicarHashUrl();
    iniciarMovimentoAssinaturaScroll();
  });
})();
