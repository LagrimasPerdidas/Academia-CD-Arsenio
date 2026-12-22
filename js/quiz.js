/**
 * C.D. Arsénio Shotokan — Treino: Checklist de Exame (localStorage) & Mini-Quiz Visual
 */

window.DOJO_QUIZ = (function () {
  "use strict";

  var STORAGE_KEY = "cd_arsenio_checklist_v1";
  var estadoChecklist = {};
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

  function obterResumoProgresso() {
    var itens = window.DOJO_DATA.CHECKLIST_INICIAL;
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

    var txtChk = document.getElementById("checklist-contador");
    var barraChk = document.getElementById("checklist-barra");
    if (txtChk) txtChk.textContent = resumo.marcados + " / " + resumo.total;
    if (barraChk) barraChk.style.width = resumo.pct + "%";
  }

  function renderChecklist() {
    var ul = document.getElementById("checklist-lista");
    if (!ul) return;
    ul.innerHTML = "";

    window.DOJO_DATA.CHECKLIST_INICIAL.forEach(function (item) {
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

  function gerarPergunta() {
    var acesso = window.DOJO_ACESSO;
    var tecnicas = (acesso && acesso.obterTecnicasPermitidas)
      ? acesso.obterTecnicasPermitidas()
      : window.DOJO_DATA.TECNICAS;
    var katas = (acesso && acesso.obterKatasPermitidos)
      ? acesso.obterKatasPermitidos()
      : window.DOJO_DATA.KATAS;
    if (!tecnicas.length) tecnicas = window.DOJO_DATA.TECNICAS;
    if (!katas.length) katas = window.DOJO_DATA.KATAS;
    var usarKata = katas.length >= 2 && Math.random() < 0.35;

    if (usarKata) {
      var alvoKata = katas[Math.floor(Math.random() * katas.length)];
      var erradasKata = embaralhar(
        katas.filter(function (k) { return k.id !== alvoKata.id; })
      ).slice(0, 3);
      var opcoesK = embaralhar([alvoKata].concat(erradasKata));

      return {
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

    var alvo = tecnicas[Math.floor(Math.random() * tecnicas.length)];
    var erradas = embaralhar(
      tecnicas.filter(function (t) { return t.id !== alvo.id; })
    ).slice(0, 3);
    var opcoes = embaralhar([alvo].concat(erradas));

    return {
      tipo: "tecnica",
      titulo: "Qual técnica Shotokan está representada nesta ilustração Kyohan?",
      dica: alvo.pontosChave[0],
      svgHtml: alvo.ilustracaoUrl
        ? '<img src="' + alvo.ilustracaoUrl + '" alt="Ilustração de ' + alvo.nome + '" class="foto-real-img" style="max-height:230px;">'
        : alvo.svgCorreto,
      corretaId: alvo.id,
      explicacao: alvo.nome + " (" + alvo.traducao + ") — " + alvo.execucao,
      opcoes: opcoes.map(function (t) { return { id: t.id, label: t.nome + " — " + t.traducao }; })
    };
  }

  function renderQuiz(nova) {
    var box = document.getElementById("quiz-container");
    if (!box) return;
    if (nova || !quizAtual) {
      quizAtual = gerarPergunta();
      quizAtual.escolhida = null;
    }

    var q = quizAtual;
    var html =
      '<div class="painel-card-topo">' +
      '  <div>' +
      '    <span class="rotulo-pequeno">Reconhecimento Visual</span>' +
      '    <h2 id="titulo-quiz">Mini-Quiz do Tatame</h2>' +
      "  </div>" +
      '  <div class="tabular" style="text-align:right;font-size:13px;">' +
      "    <strong>" + pontuacao + " / " + respondidas + "</strong><br>" +
      "    <span>Série: " + sequencia + "</span>" +
      "  </div>" +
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
        "<strong>" + (acertou ? "Oss! Resposta certa." : "Atenção ao detalhe.") + "</strong> " +
        q.explicacao +
        '<div style="margin-top:10px;">' +
        '<button type="button" class="btn-primario" id="btn-quiz-proxima">Próxima Pergunta →</button>' +
        "</div>" +
        "</div>";
    }

    box.innerHTML = html;

    box.querySelectorAll("[data-quiz-op]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (quizAtual.escolhida) return;
        quizAtual.escolhida = btn.getAttribute("data-quiz-op");
        respondidas += 1;
        if (quizAtual.escolhida === quizAtual.corretaId) {
          pontuacao += 1;
          sequencia += 1;
        } else {
          sequencia = 0;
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
    renderChecklist();
    renderQuiz(true);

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
    atualizarResumoGlobal: atualizarResumoGlobal,
    reiniciarQuiz: function () {
      pontuacao = 0;
      respondidas = 0;
      sequencia = 0;
      renderQuiz(true);
    }
  };
})();
