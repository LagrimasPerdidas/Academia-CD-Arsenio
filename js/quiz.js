/**
 * C.D. Arsénio Shotokan — Treino: Checklist de Exame (localStorage) & Mini-Quiz Visual
 */

window.DOJO_QUIZ = (function () {
  "use strict";

  var STORAGE_KEY = "cd_arsenio_checklist_v1";
  var STORAGE_ERROS = "cd_arsenio_quiz_erros_v1";
  var estadoChecklist = {};
  var errosQuiz = {};
  var filtroChecklist = "todos";
  var temaQuiz = "todos"; // "todos" | "dachi" | "ataques" | "defesas" | "katas" | "termos" | "revisao"
  var quizAtual = null;
  var pontuacao = 0;
  var respondidas = 0;
  var sequencia = 0;

  function carregarChecklist() {
    try {
      var salvo = localStorage.getItem(STORAGE_KEY);
      estadoChecklist = salvo ? JSON.parse(salvo) : {};
    } catch (e) {
      estadoChecklist = {};
    }
    return estadoChecklist;
  }

  function salvarChecklist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estadoChecklist));
    } catch (e) {
      /* fallback silencioso */
    }
  }

  function carregarErrosQuiz() {
    try {
      var salvo = localStorage.getItem(STORAGE_ERROS);
      errosQuiz = salvo ? JSON.parse(salvo) : {};
    } catch (e) {
      errosQuiz = {};
    }
  }

  function salvarErrosQuiz() {
    try {
      localStorage.setItem(STORAGE_ERROS, JSON.stringify(errosQuiz));
    } catch (e) {
      /* noop */
    }
  }

  function obterItensChecklistFiltrados() {
    var itens = window.DOJO_DATA.CHECKLIST_INICIAL || [];
    if (filtroChecklist === "todos") return itens;
    return itens.filter(function (it) { return it.nivel === filtroChecklist; });
  }

  function obterResumoProgresso() {
    var itens = window.DOJO_DATA.CHECKLIST_INICIAL || [];
    var marcados = itens.filter(function (item) {
      return Boolean(estadoChecklist[item.id]);
    }).length;
    var total = itens.length;
    var pct = total > 0 ? Math.round((marcados / total) * 100) : 0;
    return { marcados: marcados, total: total, pct: pct };
  }

  function atualizarResumoGlobal() {
    var resumo = obterResumoProgresso();
    var txtInicio = document.getElementById("inicio-progresso-texto");
    var barraInicio = document.getElementById("inicio-progresso-barra");
    if (txtInicio) txtInicio.textContent = resumo.marcados + " / " + resumo.total + " dominados";
    if (barraInicio) barraInicio.style.width = resumo.pct + "%";

    var visiveis = obterItensChecklistFiltrados();
    var marcadosVis = visiveis.filter(function (item) { return Boolean(estadoChecklist[item.id]); }).length;
    var totalVis = visiveis.length;
    var pctVis = totalVis > 0 ? Math.round((marcadosVis / totalVis) * 100) : 0;

    var txtChk = document.getElementById("checklist-contador");
    var barraChk = document.getElementById("checklist-barra");
    if (txtChk) txtChk.textContent = marcadosVis + " / " + totalVis;
    if (barraChk) barraChk.style.width = pctVis + "%";
  }

  function renderChecklist() {
    var ul = document.getElementById("checklist-lista");
    if (!ul) return;
    ul.innerHTML = "";

    document.querySelectorAll("#checklist-filtros [data-chk-nivel]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-chk-nivel") === filtroChecklist);
    });

    obterItensChecklistFiltrados().forEach(function (item) {
      var li = document.createElement("li");
      li.className = "checklist-item";

      var label = document.createElement("label");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(estadoChecklist[item.id]);
      cb.addEventListener("change", function () {
        estadoChecklist[item.id] = cb.checked;
        salvarChecklist();
        atualizarResumoGlobal();
      });

      var texto = document.createElement("span");
      texto.innerHTML =
        '<span class="checklist-cat">' + item.categoria + "</span>" +
        item.titulo;

      label.appendChild(cb);
      label.appendChild(texto);
      li.appendChild(label);
      ul.appendChild(li);
    });

    atualizarResumoGlobal();
  }

  function embaralhar(arr) {
    var copia = arr.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  function montarPerguntaKata(alvoKata, katasPool) {
    var erradasKata = embaralhar(
      katasPool.filter(function (k) { return k.id !== alvoKata.id; })
    ).slice(0, 3);
    var opcoesK = embaralhar([alvoKata].concat(erradasKata));

    return {
      chaveErro: "kata:" + alvoKata.id,
      tipo: "kata",
      titulo: "Identifique o Kata pelo nível e diferença técnica:",
      dica: alvoKata.diferencaChave,
      svgHtml:
        '<svg viewBox="0 0 260 220" class="embusen-svg" style="background:#161310;border-radius:12px;">' +
        '<path d="' + alvoKata.embusen.path + '" stroke="#F5C400" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        alvoKata.embusen.pontos.map(function (p) {
          return '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (p.kiai ? 8 : 5) + '" fill="' + (p.kiai ? "#F5C400" : "#F3EDE0") + '"/>';
        }).join("") +
        "</svg>",
      corretaId: alvoKata.id,
      explicacao: alvoKata.nome + " (" + alvoKata.nivelLabel + ") — " + alvoKata.movimentos + " movimentos.",
      opcoes: opcoesK.map(function (k) { return { id: k.id, label: k.nome + " (" + k.kanji + ")" }; })
    };
  }

  function montarPerguntaTermo(alvoTermo, termosPool) {
    var errados = embaralhar(
      termosPool.filter(function (t) { return t.termo !== alvoTermo.termo; })
    ).slice(0, 3);
    var opcoesT = embaralhar([alvoTermo].concat(errados));

    return {
      chaveErro: "termo:" + alvoTermo.termo,
      tipo: "termo",
      titulo: "Qual termo japonês corresponde a este significado?",
      dica: alvoTermo.significado,
      svgHtml:
        '<div class="quiz-termo-placa">' +
        '  <span class="quiz-termo-kanji">' + (alvoTermo.kanji || "道") + "</span>" +
        '  <strong class="quiz-termo-trad">"' + alvoTermo.traducao + '"</strong>' +
        '  <small>' + alvoTermo.categoria + "</small>" +
        "</div>",
      corretaId: alvoTermo.termo,
      explicacao: alvoTermo.termo + " (" + alvoTermo.traducao + ") — " + alvoTermo.significado,
      opcoes: opcoesT.map(function (t) { return { id: t.termo, label: t.termo + " (" + t.kanji + ")" }; })
    };
  }

  function montarPerguntaTecnica(alvo, tecnicasPool) {
    var erradas = embaralhar(
      tecnicasPool.filter(function (t) { return t.id !== alvo.id; })
    ).slice(0, 3);
    var opcoes = embaralhar([alvo].concat(erradas));

    return {
      chaveErro: "tecnica:" + alvo.id,
      tipo: "tecnica",
      titulo: "Qual técnica Shotokan está representada nesta ilustração Kyohan?",
      dica: alvo.pontosChave[0],
      svgHtml: alvo.ilustracaoUrl
        ? '<img src="' + alvo.ilustracaoUrl + '" alt="Ilustração de ' + alvo.nome + '" class="foto-real-img" style="max-height:230px;" decoding="async">'
        : alvo.svgCorreto,
      corretaId: alvo.id,
      explicacao: alvo.nome + " (" + alvo.traducao + ") — " + alvo.execucao,
      opcoes: opcoes.map(function (t) { return { id: t.id, label: t.nome + " — " + t.traducao }; })
    };
  }

  function gerarPergunta() {
    var tecnicas = window.DOJO_DATA.TECNICAS || [];
    var katas = window.DOJO_DATA.KATAS || [];
    var termos = (window.DOJO_DATA.TEORIA && window.DOJO_DATA.TEORIA.termos) || [];

    if (temaQuiz === "revisao") {
      var chavesErros = Object.keys(errosQuiz).filter(function (k) { return Boolean(errosQuiz[k]); });
      if (chavesErros.length) {
        var chave = chavesErros[Math.floor(Math.random() * chavesErros.length)];
        var partes = chave.split(":");
        var tipo = partes[0];
        var ident = partes.slice(1).join(":");
        if (tipo === "kata") {
          var kAlvo = katas.find(function (k) { return k.id === ident; });
          if (kAlvo) return montarPerguntaKata(kAlvo, katas);
        } else if (tipo === "termo") {
          var tmAlvo = termos.find(function (t) { return t.termo === ident; });
          if (tmAlvo) return montarPerguntaTermo(tmAlvo, termos);
        } else if (tipo === "tecnica") {
          var tcAlvo = tecnicas.find(function (t) { return t.id === ident; });
          if (tcAlvo) return montarPerguntaTecnica(tcAlvo, tecnicas);
        }
      } else {
        temaQuiz = "todos";
      }
    }

    if (temaQuiz === "katas") {
      return montarPerguntaKata(katas[Math.floor(Math.random() * katas.length)], katas);
    }

    if (temaQuiz === "termos" && termos.length >= 4) {
      return montarPerguntaTermo(termos[Math.floor(Math.random() * termos.length)], termos);
    }

    if (temaQuiz === "dachi" || temaQuiz === "defesas" || temaQuiz === "ataques") {
      var poolTema = tecnicas.filter(function (t) {
        if (temaQuiz === "dachi") return t.grupo === "dachi";
        if (temaQuiz === "defesas") return t.grupo === "defesas";
        return t.grupo === "ataques-bracos" || t.grupo === "ataques-pernas";
      });
      if (poolTema.length >= 4) {
        return montarPerguntaTecnica(poolTema[Math.floor(Math.random() * poolTema.length)], poolTema);
      }
    }

    var r = Math.random();
    if (r < 0.28 && katas.length >= 4) {
      return montarPerguntaKata(katas[Math.floor(Math.random() * katas.length)], katas);
    }
    if (r < 0.45 && termos.length >= 4) {
      return montarPerguntaTermo(termos[Math.floor(Math.random() * termos.length)], termos);
    }
    return montarPerguntaTecnica(tecnicas[Math.floor(Math.random() * tecnicas.length)], tecnicas);
  }

  function renderQuiz(nova) {
    var box = document.getElementById("quiz-container");
    if (!box) return;
    if (nova || !quizAtual) {
      quizAtual = gerarPergunta();
      quizAtual.escolhida = null;
    }

    var q = quizAtual;
    var qtdErros = Object.keys(errosQuiz).filter(function (k) { return Boolean(errosQuiz[k]); }).length;
    var temas = [
      { id: "todos", label: "Todos" },
      { id: "dachi", label: "Bases" },
      { id: "ataques", label: "Ataques" },
      { id: "defesas", label: "Defesas" },
      { id: "katas", label: "Katas" },
      { id: "termos", label: "Termos" }
    ];
    if (qtdErros > 0) {
      temas.push({ id: "revisao", label: "Revisar Erros (" + qtdErros + ")" });
    }

    var html =
      '<div class="painel-card-topo">' +
      '  <div>' +
      '    <span class="rotulo-pequeno">Reconhecimento Visual &amp; Terminologia</span>' +
      '    <h2 id="titulo-quiz">Mini-Quiz do Tatame</h2>' +
      "  </div>" +
      '  <div class="tabular" style="text-align:right;font-size:13px;">' +
      "    <strong>" + pontuacao + " / " + respondidas + "</strong><br>" +
      "    <span>Série: " + sequencia + "</span>" +
      "  </div>" +
      "</div>" +
      '<div class="filtros-pills quiz-temas-bar" role="group" aria-label="Filtrar tema do quiz">' +
      temas.map(function (tm) {
        return '<button type="button" class="pill ' + (temaQuiz === tm.id ? "is-active" : "") + '" data-quiz-tema="' + tm.id + '">' + tm.label + "</button>";
      }).join("") +
      "</div>" +
      '<p style="font-weight:600;margin-bottom:10px;">' + q.titulo + "</p>" +
      '<div class="quiz-svg-box">' + q.svgHtml + "</div>" +
      '<p style="font-size:13px;color:var(--tinta-suave);margin:0;"><strong>Pista:</strong> ' + q.dica + "</p>" +
      '<div class="quiz-opcoes">';

    q.opcoes.forEach(function (op) {
      var cls = "quiz-opcao-btn";
      if (q.escolhida) {
        if (op.id === q.corretaId) cls += " is-correta";
        else if (op.id === q.escolhida) cls += " is-errada";
      }
      html +=
        '<button type="button" class="' + cls + '" data-quiz-op="' + op.id + '" ' +
        (q.escolhida ? "disabled" : "") + ">" + op.label + "</button>";
    });

    html += "</div>";

    if (q.escolhida) {
      var acertou = q.escolhida === q.corretaId;
      html +=
        '<div class="quiz-feedback">' +
        "<strong>" + (acertou ? "Oss! Resposta certa." : "Atenção ao detalhe — adicionado à fila de revisão.") + "</strong> " +
        q.explicacao +
        '<div style="margin-top:10px;">' +
        '<button type="button" class="btn-primario" id="btn-quiz-proxima">Próxima Pergunta →</button>' +
        "</div>" +
        "</div>";
    }

    box.innerHTML = html;

    box.querySelectorAll("[data-quiz-tema]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        temaQuiz = btn.getAttribute("data-quiz-tema") || "todos";
        renderQuiz(true);
      });
    });

    box.querySelectorAll("[data-quiz-op]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (quizAtual.escolhida) return;
        quizAtual.escolhida = btn.getAttribute("data-quiz-op");
        respondidas += 1;
        if (quizAtual.escolhida === quizAtual.corretaId) {
          pontuacao += 1;
          sequencia += 1;
          if (quizAtual.chaveErro && errosQuiz[quizAtual.chaveErro]) {
            delete errosQuiz[quizAtual.chaveErro];
            salvarErrosQuiz();
          }
        } else {
          sequencia = 0;
          if (quizAtual.chaveErro) {
            errosQuiz[quizAtual.chaveErro] = true;
            salvarErrosQuiz();
          }
        }
        renderQuiz(false);
      });
    });

    var btnProx = document.getElementById("btn-quiz-proxima");
    if (btnProx) {
      btnProx.addEventListener("click", function () {
        renderQuiz(true);
      });
    }
  }

  function iniciar() {
    carregarChecklist();
    carregarErrosQuiz();
    renderChecklist();
    renderQuiz(true);

    document.querySelectorAll("#checklist-filtros [data-chk-nivel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filtroChecklist = btn.getAttribute("data-chk-nivel") || "todos";
        renderChecklist();
      });
    });

    var btnReset = document.getElementById("btn-reset-checklist");
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        estadoChecklist = {};
        salvarChecklist();
        renderChecklist();
      });
    }
  }

  return {
    iniciar: iniciar,
    atualizarResumoGlobal: atualizarResumoGlobal
  };
})();
