/**
 * C.D. Arsénio Shotokan — Base de Dados Técnica (Técnicas, Katas e Checklist)
 * Inspiração editorial: Karate-Do Kyohan · Dojo tradicional de madeira e tatame.
 *
 * Para adicionar fotografias reais ou vídeos locais, basta colocar os ficheiros
 * nas pastas assets/fotos/tecnicas/ e assets/videos/katas/ com os nomes abaixo.
 */

window.DOJO_DATA = (function () {
  "use strict";

  // Helper para montar SVG no estilo "Karate-Do Kyohan" (traço nanquim + destaque ouro/alerta)
  function criarSvg(conteudo, modo) {
    var corFundo = modo === "erro" ? "#FBF1EE" : "#FAF6EC";
    var corGrade = modo === "erro" ? "rgba(181, 56, 42, 0.10)" : "rgba(25, 22, 19, 0.07)";
    return (
      '<svg viewBox="0 0 320 240" class="kyohan-svg" role="img" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="320" height="240" rx="14" fill="' + corFundo + '"/>' +
      '<line x1="24" y1="204" x2="296" y2="204" stroke="' + corGrade + '" stroke-width="2"/>' +
      '<line x1="160" y1="20" x2="160" y2="216" stroke="' + corGrade + '" stroke-dasharray="4 4" stroke-width="1.2"/>' +
      conteudo +
      "</svg>"
    );
  }

  var GRUPOS_TECNICOS = [
    {
      id: "dachi",
      nome: "Bases (Dachi)",
      kanji: "立ち",
      resumo: "Raiz no tatame: centro de gravidade, alinhamento dos joelhos e pressão plantar."
    },
    {
      id: "ataques-bracos",
      nome: "Ataques de Braços",
      kanji: "突き・打ち",
      resumo: "Rotação da anca (koshi), trajeto reto do cotovelo e impacto em kime."
    },
    {
      id: "ataques-pernas",
      nome: "Ataques de Pernas",
      kanji: "蹴り",
      resumo: "Elevação do joelho (kake-ashi), controlo do eixo de apoio e recolha rápida."
    },
    {
      id: "defesas",
      nome: "Defesas (Uke)",
      kanji: "受け",
      resumo: "Desvio angular da força com rotação final do antebraço e guarda ativa."
    },
    {
      id: "movimentacoes",
      nome: "Movimentações & Dinâmica",
      kanji: "足捌き・腰",
      resumo: "Deslocamentos sem oscilação (Suri-ashi, Yori-ashi), pivô no eixo (Jiku-ashi), Tai-sabaki e rotação da anca."
    },
    {
      id: "zonas-pontos",
      nome: "Zonas & Pontos Vitais",
      kanji: "武器・急所",
      resumo: "Armas naturais do corpo (seiken, uraken, shuto, koshi, sokuto, hiza) e pontos vitais anteriores e posteriores."
    }
  ];

  var TECNICAS = [
    // ==================== BASES (DACHI) ====================
    {
      id: "kiba-dachi",
      nome: "Kiba-dachi",
      kanji: "騎馬立ち",
      traducao: "Base do Cavaleiro",
      grupo: "dachi",
      grupoLabel: "Bases (Dachi)",
      faixa: "Iniciante · Branca / Amarela",
      execucao: "Pés paralelos afastados a cerca de duas larguras de ombros; joelhos empurrados para fora sobre a linha dos dedos dos pés e coluna vertical.",
      fotoUrl: "assets/fotos/tecnicas/kiba-dachi.jpg",
      ilustracaoUrl: "assets/ilustracoes/bases/kiba-dachi.jpg",
      pontosChave: [
        "Bordos exteriores dos pés paralelos entre si, agarrando o tatame.",
        "Joelhos fletidos em ângulo próximo de 90° empurrando para fora.",
        "Bacia encaixada para a frente, tronco perfeitamente reto e ombros baixos."
      ],
      errosEvitar: [
        "Deixar os joelhos caírem para dentro (em X).",
        "Apontar os pés para fora (estilo Sumo/Shiko-dachi) ou inclinar o tronco à frente."
      ],
      guiaAlinhamento: {
        titulo: "Prumo Central e Abertura Lateral",
        eixo: "M160,34 L160,204",
        anguloTexto: "Joelhos 90° · Pés paralelos",
        corretoNota: "Coluna vertical alinhada ao centro; pressão nos bordos externos dos pés.",
        erroNota: "Joelhos colapsam para dentro e tronco inclina para a frente."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="160" cy="54" r="16" fill="#191613"/>' +
        '<line x1="160" y1="70" x2="160" y2="132"/>' +
        '<path d="M132 88 L160 88 L188 88"/>' +
        '<path d="M132 88 L124 114 L140 118"/>' +
        '<path d="M188 88 L196 114 L180 118"/>' +
        '<path d="M160 132 L106 144 L106 202"/>' +
        '<path d="M160 132 L214 144 L214 202"/>' +
        '<line x1="94" y1="202" x2="112" y2="202"/>' +
        '<line x1="208" y1="202" x2="226" y2="202"/>' +
        '</g>' +
        '<g stroke="#C89B00" stroke-width="2" stroke-dasharray="4 3" fill="none">' +
        '<line x1="106" y1="144" x2="106" y2="204"/>' +
        '<line x1="214" y1="144" x2="214" y2="204"/>' +
        '<circle cx="160" cy="132" r="6" fill="#F5C400" stroke="#191613" stroke-width="1.5"/>' +
        '</g>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="168" cy="64" r="16" fill="#3A312C"/>' +
        '<line x1="166" y1="80" x2="154" y2="136"/>' +
        '<path d="M136 96 L190 96"/>' +
        '<path d="M154 136 L124 166 L96 202"/>' +
        '<path d="M154 136 L186 166 L224 202"/>' +
        '<line x1="82" y1="202" x2="106" y2="202"/>' +
        '<line x1="214" y1="202" x2="238" y2="202"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="124" cy="166" r="11" stroke-dasharray="3 2"/>' +
        '<circle cx="186" cy="166" r="11" stroke-dasharray="3 2"/>' +
        '<path d="M108 166 L122 166 M212 166 L198 166"/>' +
        '</g>',
        "erro"
      )
    },
    {
      id: "zenkutsu-dachi",
      nome: "Zenkutsu-dachi",
      kanji: "前屈立ち",
      traducao: "Base Avançada",
      grupo: "dachi",
      grupoLabel: "Bases (Dachi)",
      faixa: "Iniciante · Branca",
      execucao: "60% do peso na perna da frente (joelho fletido sobre o peito do pé) e 40% na perna de trás estendida e firme no calcanhar.",
      fotoUrl: "assets/fotos/tecnicas/zenkutsu-dachi.jpg",
      ilustracaoUrl: "assets/ilustracoes/bases/zenkutsu-dachi.jpg",
      pontosChave: [
        "Largura dos pés igual à dos ombros para manter estabilidade lateral.",
        "Perna de trás completamente esticada com calcanhar colado ao tatame.",
        "Joelho da frente fletido até esconder os dedos do pé na visão do praticante."
      ],
      errosEvitar: [
        "Colocar os pés em linha reta (como na corda bamba), perdendo equilíbrio.",
        "Levantar o calcanhar de trás ou dobrar o joelho de trás."
      ],
      guiaAlinhamento: {
        titulo: "Distribuição 60/40 e Perna Traseira Firme",
        eixo: "M128,44 L128,204",
        anguloTexto: "Peso 60% frente · 40% trás",
        corretoNota: "Joelho dianteiro na vertical do tornozelo; perna traseira reta.",
        erroNota: "Calcanhar traseiro levantado e joelho dianteiro ultrapassa a ponta do pé."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="152" cy="52" r="16" fill="#191613"/>' +
        '<line x1="152" y1="68" x2="146" y2="128"/>' +
        '<path d="M134 86 L176 86 L194 106"/>' +
        '<path d="M146 128 L108 156 L104 202"/>' +
        '<path d="M146 128 L224 202"/>' +
        '<line x1="88" y1="202" x2="114" y2="202"/>' +
        '<line x1="214" y1="202" x2="236" y2="202"/>' +
        '</g>' +
        '<g stroke="#C89B00" stroke-width="2" stroke-dasharray="4 3" fill="none">' +
        '<line x1="106" y1="146" x2="106" y2="204"/>' +
        '<line x1="146" y1="128" x2="224" y2="202" stroke="#F5C400" stroke-width="2.5"/>' +
        '</g>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="134" cy="56" r="16" fill="#3A312C"/>' +
        '<line x1="136" y1="72" x2="144" y2="128"/>' +
        '<path d="M144 128 L94 158 L108 202"/>' +
        '<path d="M144 128 L194 166 L220 194"/>' +
        '<line x1="94" y1="202" x2="120" y2="202"/>' +
        '<line x1="214" y1="202" x2="232" y2="190"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="222" cy="196" r="11" stroke-dasharray="3 2"/>' +
        '<circle cx="194" cy="166" r="10" stroke-dasharray="3 2"/>' +
        '</g>',
        "erro"
      )
    },
    {
      id: "kokutsu-dachi",
      nome: "Kokutsu-dachi",
      kanji: "後屈立ち",
      traducao: "Base Recuada",
      grupo: "dachi",
      grupoLabel: "Bases (Dachi)",
      faixa: "Iniciante · Amarela / Laranja",
      execucao: "70% do peso recai sobre a perna de trás em L (pé traseiro a 90°), com o tronco ereto e pé da frente leve apontando em frente.",
      fotoUrl: "assets/fotos/tecnicas/kokutsu-dachi.jpg",
      ilustracaoUrl: "assets/ilustracoes/bases/kokutsu-dachi.jpg",
      pontosChave: [
        "Calcanhares alinhados na mesma linha (em forma de L).",
        "Joelho de trás bem fletido empurrado para fora sobre os dedos do pé.",
        "Peso atrás (70%), mantendo 30% à frente para defesa e avanço rápido."
      ],
      errosEvitar: [
        "Jogar o quadril para fora de lado, quebrando o alinhamento do tronco.",
        "Deixar o joelho da frente esticado demais ou empurrar o peso para a frente."
      ],
      guiaAlinhamento: {
        titulo: "Centro 70% Atrás e Linha dos Calcanhares",
        eixo: "M202,44 L202,204",
        anguloTexto: "Peso 30% frente · 70% trás",
        corretoNota: "Centro de gravidade sobre o pé traseiro; bacia encaixada.",
        erroNota: "Anca empinada atrás e peso dividido no meio (base alta)."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="196" cy="54" r="16" fill="#191613"/>' +
        '<line x1="196" y1="70" x2="196" y2="132"/>' +
        '<path d="M196 132 L116 158 L104 202"/>' +
        '<path d="M196 132 L216 164 L204 202"/>' +
        '<line x1="88" y1="202" x2="112" y2="202"/>' +
        '<line x1="194" y1="202" x2="218" y2="202"/>' +
        '</g>' +
        '<g stroke="#C89B00" stroke-width="2" stroke-dasharray="4 3" fill="none">' +
        '<line x1="204" y1="70" x2="204" y2="204"/>' +
        '<circle cx="196" cy="132" r="5" fill="#F5C400" stroke="#191613" stroke-width="1.5"/>' +
        '</g>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="174" cy="50" r="16" fill="#3A312C"/>' +
        '<line x1="176" y1="66" x2="206" y2="124"/>' +
        '<path d="M206 124 L112 158 L104 202"/>' +
        '<path d="M206 124 L204 202"/>' +
        '<line x1="88" y1="202" x2="112" y2="202"/>' +
        '<line x1="194" y1="202" x2="218" y2="202"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="206" cy="124" r="12" stroke-dasharray="3 2"/>' +
        '<line x1="158" y1="66" x2="158" y2="204" stroke-dasharray="4 3"/>' +
        '</g>',
        "erro"
      )
    },

    // ==================== ATAQUES DE BRAÇOS ====================
    {
      id: "oi-zuki",
      nome: "Oi-zuki",
      kanji: "追い突き",
      traducao: "Soco em Avanço",
      grupo: "ataques-bracos",
      grupoLabel: "Ataques de Braços",
      faixa: "Iniciante · Branca",
      execucao: "Passo à frente para Zenkutsu-dachi sincronizando a chegada do pé dianteiro com o impacto do punho do mesmo lado (chudan ou jodan).",
      fotoUrl: "assets/fotos/tecnicas/oi-zuki.jpg",
      ilustracaoUrl: "assets/ilustracoes/ataques/oi-zuki.jpg",
      pontosChave: [
        "O braço que soca e a perna que avança chegam juntos no instante do kime.",
        "Cotovelo roça as costelas durante o trajeto sem abrir para o lado.",
        "Punho oposto puxa firmemente até a anca (hikite) com o cotovelo apontado atrás."
      ],
      errosEvitar: [
        "Abrir o cotovelo antes de estender o soco (telegrafar o golpe).",
        "Subir o ombro ou inclinar o tronco para alcançar o alvo."
      ],
      guiaAlinhamento: {
        titulo: "Linha Reta Punho-Ombro e Hikite Firme",
        eixo: "M126,88 L244,88",
        anguloTexto: "Ombros relaxados · Braço alinhado",
        corretoNota: "Trajeto retilíneo do seiken no nível chudan com hikite firme na anca.",
        erroNota: "Ombro elevado, cotovelo aberto e tronco tombado para a frente."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="144" cy="52" r="15" fill="#191613"/>' +
        '<line x1="144" y1="68" x2="140" y2="128"/>' +
        '<path d="M144 86 L238 86"/>' +
        '<circle cx="242" cy="86" r="6" fill="#F5C400" stroke="#191613" stroke-width="2"/>' +
        '<path d="M142 86 L122 108 L138 118"/>' +
        '<path d="M140 128 L184 156 L184 202"/>' +
        '<path d="M140 128 L92 202"/>' +
        '</g>' +
        '<line x1="146" y1="86" x2="262" y2="86" stroke="#C89B00" stroke-width="2" stroke-dasharray="4 3"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="166" cy="56" r="15" fill="#3A312C"/>' +
        '<line x1="164" y1="70" x2="136" y2="130"/>' +
        '<path d="M162 80 L204 70 L238 92"/>' +
        '<path d="M136 130 L184 158 L184 202"/>' +
        '<path d="M136 130 L92 202"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="204" cy="70" r="10" stroke-dasharray="3 2"/>' +
        '<line x1="136" y1="130" x2="174" y2="54" stroke-dasharray="4 3"/>' +
        '</g>',
        "erro"
      )
    },
    {
      id: "gyaku-zuki",
      nome: "Gyaku-zuki",
      kanji: "逆突き",
      traducao: "Soco Contrário (Inverso)",
      grupo: "ataques-bracos",
      grupoLabel: "Ataques de Braços",
      faixa: "Iniciante · Amarela",
      execucao: "Em Zenkutsu-dachi, golpeia com o braço oposto à perna da frente aproveitando a rotação explosiva da anca (koshi).",
      fotoUrl: "assets/fotos/tecnicas/gyaku-zuki.jpg",
      ilustracaoUrl: "assets/ilustracoes/ataques/gyaku-zuki.jpg",
      pontosChave: [
        "Rotação máxima da anca de hanmi (diagonal) para shomen (frontal).",
        "O joelho dianteiro permanece fixo no lugar enquanto a anca gira.",
        "Calcanhar traseiro não gira nem levanta — ancora a potência no chão."
      ],
      errosEvitar: [
        "Deixar o joelho da frente balançar para dentro ao girar a anca.",
        "Socar apenas com o braço sem acionar a rotação do quadril."
      ],
      guiaAlinhamento: {
        titulo: "Rotação da Anca com Joelho Dianteiro Fixo",
        eixo: "M154,128 L244,86",
        anguloTexto: "Torque Koshi → Seiken",
        corretoNota: "Anca gira frontalmente mantendo a base firme; punho inverso estendido.",
        erroNota: "Anca travada de lado e joelho da frente cedendo para dentro."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="150" cy="52" r="15" fill="#191613"/>' +
        '<line x1="150" y1="68" x2="148" y2="128"/>' +
        '<path d="M148 86 L236 86"/>' +
        '<circle cx="240" cy="86" r="6" fill="#F5C400" stroke="#191613" stroke-width="2"/>' +
        '<path d="M152 86 L124 114 L142 120"/>' +
        '<path d="M148 128 L194 156 L194 202"/>' +
        '<path d="M148 128 L96 202"/>' +
        '</g>' +
        '<path d="M132 124 A24 10 0 0 0 168 124" stroke="#C89B00" stroke-width="2.5" fill="none"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="156" cy="56" r="15" fill="#3A312C"/>' +
        '<line x1="156" y1="72" x2="150" y2="130"/>' +
        '<path d="M154 88 L222 96"/>' +
        '<path d="M150 130 L176 164 L194 202"/>' +
        '<path d="M150 130 L102 184 L96 202"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="176" cy="164" r="10" stroke-dasharray="3 2"/>' +
        '<circle cx="102" cy="184" r="10" stroke-dasharray="3 2"/>' +
        '</g>',
        "erro"
      )
    },

    // ==================== ATAQUES DE PERNAS ====================
    {
      id: "mae-geri",
      nome: "Mae-geri",
      kanji: "前蹴り",
      traducao: "Chute Frontal",
      grupo: "ataques-pernas",
      grupoLabel: "Ataques de Pernas",
      faixa: "Iniciante · Branca / Amarela",
      execucao: "Eleva o joelho bem alto ao peito (kake-ashi), chicoteia a perna atingindo com a base dos dedos (koshi) e recolhe imediatamente.",
      fotoUrl: "assets/fotos/tecnicas/mae-geri.jpg",
      ilustracaoUrl: "assets/ilustracoes/ataques/mae-geri.jpg",
      pontosChave: [
        "Perna de apoio levemente fletida e calcanhar colado ao solo.",
        "Dedos dos pés puxados para trás expondo a almofada plantar (koshi).",
        "Recolha rápida (hiki-ashi) antes de pousar à frente ou atrás."
      ],
      errosEvitar: [
        "Balançar a perna esticada de baixo para cima sem dobrar o joelho antes.",
        "Inclinar o tronco demasiado para trás ao estender o chute."
      ],
      guiaAlinhamento: {
        titulo: "Elevação do Joelho e Tronco Vertical",
        eixo: "M122,42 L122,204",
        anguloTexto: "Joelho alto · Impacto Koshi",
        corretoNota: "Tronco direito sobre a perna de base; joelho guia o plano do chute.",
        erroNota: "Tronco tombado para trás e pé sem flexão dorsal (perigo nos dedos)."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="122" cy="48" r="15" fill="#191613"/>' +
        '<line x1="122" y1="64" x2="122" y2="126"/>' +
        '<path d="M122 86 L98 112 L114 118"/>' +
        '<path d="M122 86 L154 96 L146 114"/>' +
        '<path d="M122 126 L122 202"/>' +
        '<line x1="108" y1="202" x2="132" y2="202"/>' +
        '<path d="M122 126 L170 96 L236 96"/>' +
        '<line x1="236" y1="84" x2="236" y2="98" stroke="#F5C400" stroke-width="6"/>' +
        '</g>' +
        '<line x1="122" y1="36" x2="122" y2="204" stroke="#C89B00" stroke-width="2" stroke-dasharray="4 3"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="94" cy="60" r="15" fill="#3A312C"/>' +
        '<line x1="98" y1="74" x2="126" y2="130"/>' +
        '<path d="M126 130 L122 202"/>' +
        '<path d="M126 130 L216 122"/>' +
        '<line x1="216" y1="122" x2="226" y2="126"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<line x1="94" y1="60" x2="126" y2="130" stroke-dasharray="4 3"/>' +
        '<circle cx="222" cy="124" r="11" stroke-dasharray="3 2"/>' +
        '</g>',
        "erro"
      )
    },
    {
      id: "mawashi-geri",
      nome: "Mawashi-geri",
      kanji: "回し蹴り",
      traducao: "Chute Circular",
      grupo: "ataques-pernas",
      grupoLabel: "Ataques de Pernas",
      faixa: "Iniciante / Intermediário · Laranja",
      execucao: "Eleva o joelho em diagonal, gira o pé de apoio abrindo a anca na horizontal e chicoteia a canela em arco.",
      fotoUrl: "assets/fotos/tecnicas/mawashi-geri.jpg",
      ilustracaoUrl: "assets/ilustracoes/ataques/mawashi-geri.jpg",
      pontosChave: [
        "Pé de apoio pivota (cerca de 135°–180°) para proteger o joelho e liberar a anca.",
        "Joelho e canela ficam paralelos ao chão no momento do impacto.",
        "Guarda das mãos alta protegendo o tronco e o rosto."
      ],
      errosEvitar: [
        "Chutar de baixo para cima na diagonal sem girar o pé de apoio.",
        "Deixar os braços abrirem como asas ao rodar o quadril."
      ],
      guiaAlinhamento: {
        titulo: "Plano Horizontal da Anca e Pivô do Apoio",
        eixo: "M138,94 L244,94",
        anguloTexto: "Pivô no pé de base · Arco plano",
        corretoNota: "Anca virada e perna alinhada na horizontal; guarda fechada.",
        erroNota: "Pé de apoio travado para frente e trajetória ascendente descontrolada."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="118" cy="52" r="15" fill="#191613"/>' +
        '<line x1="118" y1="68" x2="122" y2="128"/>' +
        '<path d="M120 82 L144 74 L148 92"/>' +
        '<path d="M122 128 L116 202"/>' +
        '<line x1="98" y1="202" x2="122" y2="202"/>' +
        '<path d="M122 128 L174 96 L242 96"/>' +
        '</g>' +
        '<path d="M178 134 Q224 128 242 96" stroke="#F5C400" stroke-width="3" fill="none"/>' +
        '<circle cx="116" cy="202" r="7" stroke="#C89B00" stroke-width="2" fill="none"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="96" cy="64" r="15" fill="#3A312C"/>' +
        '<line x1="100" y1="78" x2="124" y2="132"/>' +
        '<path d="M104 92 L72 78"/>' +
        '<path d="M124 132 L124 202"/>' +
        '<path d="M124 132 L208 82"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="124" cy="200" r="10" stroke-dasharray="3 2"/>' +
        '<circle cx="74" cy="80" r="10" stroke-dasharray="3 2"/>' +
        '</g>',
        "erro"
      )
    },

    // ==================== DEFESAS (UKE) ====================
    {
      id: "age-uke",
      nome: "Age-uke",
      kanji: "上げ受け",
      traducao: "Defesa Ascendente (Alta)",
      grupo: "defesas",
      grupoLabel: "Defesas (Uke)",
      faixa: "Iniciante · Branca",
      execucao: "Antebraço sobe cruzando na frente do corpo e gira na altura acima da testa em ângulo inclinado para desviar golpes jodan.",
      fotoUrl: "assets/fotos/tecnicas/age-uke.jpg",
      ilustracaoUrl: "assets/ilustracoes/defesas/age-uke.jpg",
      pontosChave: [
        "Distância de um punho à frente da testa para absorver impacto sem bater no rosto.",
        "Antebraço inclinado (~45°) com o pulso mais alto que o cotovelo.",
        "Ombro permanece baixo enquanto o braço sobe com rotação no final."
      ],
      errosEvitar: [
        "Achatar o antebraço na horizontal em cima da cabeça.",
        "Colar o braço na testa ou subir o ombro até a orelha."
      ],
      guiaAlinhamento: {
        titulo: "Ângulo 45° do Antebraço e Distância da Testa",
        eixo: "M128,44 L196,34",
        anguloTexto: "Inclinação ~45° · Ombro baixo",
        corretoNota: "Antebraço em rampa protetora à frente da testa; cotovelo para dentro.",
        erroNota: "Braço horizontal colado na cabeça e ombro tensionado."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="152" cy="70" r="15" fill="#191613"/>' +
        '<line x1="152" y1="86" x2="148" y2="144"/>' +
        '<path d="M150 96 L186 72 L152 38"/>' +
        '<path d="M150 96 L124 122 L140 128"/>' +
        '<path d="M148 144 L190 170 L190 202"/>' +
        '<path d="M148 144 L106 202"/>' +
        '</g>' +
        '<line x1="142" y1="42" x2="200" y2="62" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="152" cy="74" r="15" fill="#3A312C"/>' +
        '<line x1="152" y1="90" x2="148" y2="144"/>' +
        '<path d="M150 92 L182 54 L132 54"/>' +
        '<path d="M148 144 L190 170 L190 202"/>' +
        '<path d="M148 144 L106 202"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<line x1="126" y1="54" x2="188" y2="54" stroke-dasharray="3 2"/>' +
        '<circle cx="152" cy="54" r="12" stroke-dasharray="3 2"/>' +
        '</g>',
        "erro"
      )
    },
    {
      id: "gedan-barai",
      nome: "Gedan-barai",
      kanji: "下段払い",
      traducao: "Defesa / Varredura Baixa",
      grupo: "defesas",
      grupoLabel: "Defesas (Uke)",
      faixa: "Iniciante · Branca",
      execucao: "Prepara o punho junto ao ombro oposto e desce em varredura firme até cerca de 15 cm acima do joelho da frente.",
      fotoUrl: "assets/fotos/tecnicas/gedan-barai.jpg",
      ilustracaoUrl: "assets/ilustracoes/defesas/gedan-barai.jpg",
      pontosChave: [
        "Braço termina firme, ligeiramente fletido, alinhado acima da coxa dianteira.",
        "Rotação completa do antebraço no último instante da descida.",
        "Anca acompanha em leve hanmi (45°) para ampliar alcance e proteção."
      ],
      errosEvitar: [
        "Bater o braço na própria perna ou deixá-lo frouxo muito longe do joelho.",
        "Inclinar o tronco para baixo durante a defesa."
      ],
      guiaAlinhamento: {
        titulo: "Alinhamento sobre a Coxa Dianteira",
        eixo: "M150,90 L194,146",
        anguloTexto: "~15 cm acima do joelho",
        corretoNota: "Descida diagonal firme com punho fechado acima do joelho da frente.",
        erroNota: "Braço encostado na perna ou muito aberto fora da linha do corpo."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="148" cy="54" r="15" fill="#191613"/>' +
        '<line x1="148" y1="70" x2="144" y2="128"/>' +
        '<path d="M148 88 L194 140"/>' +
        '<path d="M146 88 L122 114 L138 122"/>' +
        '<path d="M144 128 L192 156 L192 202"/>' +
        '<path d="M144 128 L96 202"/>' +
        '</g>' +
        '<path d="M132 68 Q170 98 194 140" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="164" cy="64" r="15" fill="#3A312C"/>' +
        '<line x1="160" y1="80" x2="144" y2="132"/>' +
        '<path d="M158 96 L176 164"/>' +
        '<path d="M144 132 L192 158 L192 202"/>' +
        '<path d="M144 132 L96 202"/>' +
        '</g>' +
        '<g stroke="#B5382A" stroke-width="2.2" fill="none">' +
        '<circle cx="176" cy="164" r="12" stroke-dasharray="3 2"/>' +
        '</g>',
        "erro"
      )
    },
    {
      id: "soto-uke",
      nome: "Soto-uke",
      kanji: "外受け",
      traducao: "Defesa de Fora para Dentro",
      grupo: "defesas",
      grupoLabel: "Defesas (Uke)",
      faixa: "Iniciante · Amarela",
      execucao: "Prepara o punho à altura da orelha e varre de fora para o centro do peito, travando o cotovelo a cerca de 90°.",
      fotoUrl: "assets/fotos/tecnicas/soto-uke.jpg",
      ilustracaoUrl: "assets/ilustracoes/defesas/soto-uke.jpg",
      pontosChave: [
        "Cotovelo fica a uma distância de cerca de um punho à frente das costelas.",
        "Punho termina na altura do ombro alinhado à linha central do corpo.",
        "Forte rotação do antebraço no impacto (kime)."
      ],
      errosEvitar: [
        "Cruzar o braço além do ombro oposto ou colar o cotovelo no corpo.",
        "Deixar o punho acima da cabeça ou abaixo do plexo."
      ],
      guiaAlinhamento: {
        titulo: "Ângulo de 90° e Linha Central",
        eixo: "M160,44 L160,180",
        anguloTexto: "Cotovelo 90° · Altura do ombro",
        corretoNota: "Punho na linha do ombro e cotovelo estável a 90°.",
        erroNota: "Braço fechado contra o peito ou punho baixo."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="152" cy="54" r="15" fill="#191613"/>' +
        '<line x1="152" y1="70" x2="148" y2="128"/>' +
        '<path d="M150 88 L178 106 L178 72"/>' +
        '<path d="M148 88 L122 114 L138 122"/>' +
        '<path d="M148 128 L190 156 L190 202"/>' +
        '<path d="M148 128 L104 202"/>' +
        '</g>' +
        '<path d="M196 64 Q192 98 178 72" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="152" cy="54" r="15" fill="#3A312C"/>' +
        '<line x1="152" y1="70" x2="148" y2="128"/>' +
        '<path d="M150 88 L156 112 L144 92"/>' +
        '<path d="M148 128 L190 156 L190 202"/>' +
        '<path d="M148 128 L104 202"/>' +
        '</g>' +
        '<circle cx="150" cy="100" r="14" stroke="#B5382A" stroke-width="2.2" stroke-dasharray="3 2" fill="none"/>',
        "erro"
      )
    },
    {
      id: "shuto-uke",
      nome: "Shuto-uke",
      kanji: "手刀受け",
      traducao: "Defesa com Faca da Mão",
      grupo: "defesas",
      grupoLabel: "Defesas (Uke)",
      faixa: "Iniciante / Formação · Laranja / Verde",
      execucao: "Executada tipicamente em Kokutsu-dachi: a mão aberta (faca da mão) defende na linha do ombro enquanto a outra protege o plexo.",
      fotoUrl: "assets/fotos/tecnicas/shuto-uke.jpg",
      ilustracaoUrl: "assets/ilustracoes/defesas/shuto-uke.jpg",
      pontosChave: [
        "Dedos juntos e esticados com o polegar firmemente fletido junto à palma.",
        "Mão de apoio repousa com a palma para cima na frente do plexo solar.",
        "Base Kokutsu-dachi firme com 70% do peso na perna de trás."
      ],
      errosEvitar: [
        "Abrir os dedos da mão ou deixar o polegar solto.",
        "Esticar demais o braço da frente perdendo o ângulo de defesa."
      ],
      guiaAlinhamento: {
        titulo: "Guarda Dupla e Kokutsu-dachi 70/30",
        eixo: "M194,48 L194,204",
        anguloTexto: "Shuto no ombro · Apoio no plexo",
        corretoNota: "Mão da frente firme em faca da mão; mão traseira protege o centro.",
        erroNota: "Dedos abertos, mão de apoio caída e peso avançado."
      },
      svgCorreto: criarSvg(
        '<g stroke="#191613" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="192" cy="54" r="15" fill="#191613"/>' +
        '<line x1="192" y1="70" x2="192" y2="132"/>' +
        '<path d="M192 88 L156 102 L126 84"/>' +
        '<path d="M192 88 L174 106 L154 108"/>' +
        '<path d="M192 132 L116 158 L108 202"/>' +
        '<path d="M192 132 L212 164 L200 202"/>' +
        '</g>' +
        '<line x1="126" y1="84" x2="126" y2="68" stroke="#F5C400" stroke-width="4" stroke-linecap="round"/>',
        "correto"
      ),
      svgErro: criarSvg(
        '<g stroke="#3A312C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
        '<circle cx="176" cy="54" r="15" fill="#3A312C"/>' +
        '<line x1="176" y1="70" x2="188" y2="132"/>' +
        '<path d="M178 88 L118 82"/>' +
        '<path d="M178 88 L194 120"/>' +
        '<path d="M188 132 L116 158 L108 202"/>' +
        '<path d="M188 132 L204 202"/>' +
        '</g>' +
        '<circle cx="118" cy="82" r="12" stroke="#B5382A" stroke-width="2.2" stroke-dasharray="3 2" fill="none"/>',
        "erro"
      )
    }
  ];

  // Gerador modular de SVG estilo Kyohan para as técnicas extraídas dos Katas
  function montarTecnicaKata(cfg) {
    var basesCorretas = {
      heisoku: '<line x1="160" y1="68" x2="160" y2="132"/><line x1="154" y1="132" x2="154" y2="202"/><line x1="166" y1="132" x2="166" y2="202"/><line x1="146" y1="202" x2="174" y2="202"/>',
      kosa: '<line x1="154" y1="68" x2="154" y2="132"/><path d="M154 132 L134 166 L156 202"/><path d="M154 132 L176 168 L142 202"/><line x1="132" y1="202" x2="166" y2="202"/>',
      fudo: '<line x1="156" y1="68" x2="152" y2="130"/><path d="M152 130 L110 156 L104 202"/><path d="M152 130 L206 162 L222 202"/><line x1="92" y1="202" x2="116" y2="202"/><line x1="212" y1="202" x2="234" y2="202"/>',
      hangetsu: '<line x1="156" y1="68" x2="152" y2="132"/><path d="M152 132 L120 160 L122 202"/><path d="M152 132 L192 162 L190 202"/><line x1="110" y1="202" x2="132" y2="202"/><line x1="180" y1="202" x2="202" y2="202"/>',
      neko: '<line x1="184" y1="68" x2="188" y2="132"/><path d="M188 132 L202 164 L194 202"/><path d="M188 132 L132 162 L120 198"/><line x1="184" y1="202" x2="206" y2="202"/><circle cx="120" cy="198" r="4" fill="#F5C400"/>',
      tsuru: '<line x1="156" y1="66" x2="156" y2="128"/><line x1="156" y1="128" x2="156" y2="202"/><line x1="142" y1="202" x2="170" y2="202"/><path d="M156 128 L184 114 L162 152"/>',
      sanchin: '<line x1="160" y1="68" x2="160" y2="132"/><path d="M160 132 L138 164 L140 202"/><path d="M160 132 L186 164 L184 202"/><line x1="128" y1="202" x2="150" y2="202"/><line x1="174" y1="202" x2="196" y2="202"/>',
      zenkutsu: '<line x1="148" y1="68" x2="144" y2="128"/><path d="M144 128 L192 156 L192 202"/><path d="M144 128 L96 202"/><line x1="86" y1="202" x2="108" y2="202"/><line x1="182" y1="202" x2="204" y2="202"/>',
      kokutsu: '<line x1="184" y1="68" x2="184" y2="130"/><path d="M184 130 L114 156 L106 202"/><path d="M184 130 L204 164 L192 202"/><line x1="94" y1="202" x2="118" y2="202"/><line x1="182" y1="202" x2="204" y2="202"/>',
      kiba: '<line x1="160" y1="68" x2="160" y2="132"/><path d="M160 132 L108 146 L108 202"/><path d="M160 132 L212 146 L212 202"/><line x1="96" y1="202" x2="118" y2="202"/><line x1="202" y1="202" x2="224" y2="202"/>',
      chute: '<line x1="126" y1="66" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/><line x1="112" y1="202" x2="138" y2="202"/>',
      salto: '<line x1="156" y1="48" x2="152" y2="104"/><path d="M152 104 L120 134 L132 162"/><path d="M152 104 L184 134 L172 162"/>'
    };

    var cxHead = cfg.pose === "neko" || cfg.pose === "kokutsu" ? 184 : cfg.pose === "chute" ? 126 : cfg.pose === "zenkutsu" ? 148 : 158;
    var cyHead = cfg.pose === "salto" ? 34 : 52;
    var grupoMap = {
      dachi: "Bases (Dachi)",
      "ataques-bracos": "Ataques de Braços",
      "ataques-pernas": "Ataques de Pernas",
      defesas: "Defesas (Uke)",
      movimentacoes: "Movimentações & Dinâmica",
      "zonas-pontos": "Zonas & Pontos Vitais"
    };

    var svgCorreto = cfg.svgCorreto || criarSvg(
      '<g stroke="#191613" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      '<circle cx="' + cxHead + '" cy="' + cyHead + '" r="14" fill="#191613"/>' +
      (cfg.baseCorreta || basesCorretas[cfg.pose] || basesCorretas.zenkutsu) +
      cfg.bracosCorretos +
      "</g>" +
      (cfg.guiaSvg || '<line x1="' + cxHead + '" y1="36" x2="' + cxHead + '" y2="204" stroke="#F5C400" stroke-width="2" stroke-dasharray="4 3"/>'),
      "correto"
    );

    var svgErro = cfg.svgErro || criarSvg(
      '<g stroke="#3A312C" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      '<circle cx="' + (cxHead + 8) + '" cy="' + (cyHead + 6) + '" r="14" fill="#3A312C"/>' +
      (cfg.baseErro || basesCorretas[cfg.pose] || basesCorretas.zenkutsu) +
      cfg.bracosErro +
      "</g>" +
      '<circle cx="' + (cfg.erroPonto ? cfg.erroPonto[0] : cxHead + 24) + '" cy="' + (cfg.erroPonto ? cfg.erroPonto[1] : 112) + '" r="13" stroke="#B5382A" stroke-width="2.2" stroke-dasharray="3 2" fill="none"/>',
      "erro"
    );

    return {
      id: cfg.id,
      nome: cfg.nome,
      kanji: cfg.kanji,
      traducao: cfg.traducao,
      grupo: cfg.grupo,
      grupoLabel: grupoMap[cfg.grupo],
      faixa: cfg.faixa,
      katas: cfg.katas,
      execucao: cfg.execucao,
      fotoUrl: cfg.fotoUrl || ("assets/fotos/tecnicas/" + cfg.id + ".jpg"),
      ilustracaoUrl: cfg.ilustracaoUrl || (cfg.grupo === "zonas-pontos" ? "assets/ilustracoes/zonas/" + cfg.id + ".jpg" : ""),
      pontosChave: cfg.pontosChave,
      errosEvitar: cfg.errosEvitar,
      guiaAlinhamento: cfg.guiaAlinhamento,
      svgCorreto: svgCorreto,
      svgErro: svgErro
    };
  }

  function criarSvgZona(forma, zonaHtml, erroHtml, modo) {
    var baseCor = modo === "correto" ? "#191613" : "#3A312C";
    var formas = {
      punho:
        '<g stroke="' + baseCor + '" stroke-width="4.5" stroke-linejoin="round" fill="rgba(25,22,19,0.06)">' +
        '<path d="M54 102 L126 102 L134 76 L216 74 C236 74 244 90 244 112 C244 134 234 148 214 148 L130 148 L124 136 L54 136"/>' +
        '<path d="M150 74 L150 116 M174 74 L174 118 M198 74 L198 118 M222 76 L222 118"/>' +
        '<path d="M138 116 C168 114 198 118 228 118 C228 134 206 142 152 138" fill="none"/>' +
        '</g>',
      maoAberta:
        '<g stroke="' + baseCor + '" stroke-width="4.5" stroke-linejoin="round" fill="rgba(25,22,19,0.06)">' +
        '<path d="M46 112 L120 110 C132 96 154 90 184 90 L248 92 C258 92 260 104 248 106 L256 108 C264 110 264 120 250 120 L246 122 C254 126 250 134 238 134 L176 138 C148 140 128 138 118 134 L46 136"/>' +
        '<path d="M138 96 C158 84 182 86 196 92" fill="none"/>' +
        '</g>',
      pulso:
        '<g stroke="' + baseCor + '" stroke-width="4.5" stroke-linejoin="round" fill="rgba(25,22,19,0.06)">' +
        '<path d="M56 118 L138 106 C154 102 164 88 184 92 L226 104 C242 110 242 128 228 136 L204 150 L180 138 C164 132 148 134 134 140 L56 146"/>' +
        '</g>',
      braco:
        '<g stroke="' + baseCor + '" stroke-width="4.5" stroke-linejoin="round" fill="rgba(25,22,19,0.06)">' +
        '<path d="M52 132 L138 132 L162 86 L236 86 L244 106 L176 110 L152 156 L52 156"/>' +
        '<circle cx="242" cy="96" r="14" fill="rgba(25,22,19,0.12)"/>' +
        '</g>',
      pe:
        '<g stroke="' + baseCor + '" stroke-width="4.5" stroke-linejoin="round" fill="rgba(25,22,19,0.06)">' +
        '<path d="M188 42 L176 112 L136 146 C112 162 94 166 78 158 C70 152 74 140 88 134 L132 114 L148 42"/>' +
        '<path d="M176 112 C188 132 184 154 166 164 C144 174 114 168 88 158" fill="none"/>' +
        '</g>',
      joelho:
        '<g stroke="' + baseCor + '" stroke-width="4.5" stroke-linejoin="round" fill="rgba(25,22,19,0.06)">' +
        '<path d="M240 120 L166 72 C142 58 118 68 114 96 L108 168 L144 170 L148 112 L222 156"/>' +
        '</g>',
      corpoFrente:
        '<g stroke="' + baseCor + '" stroke-width="3.2" stroke-linejoin="round" fill="rgba(25,22,19,0.05)">' +
        '<circle cx="160" cy="34" r="14"/>' +
        '<path d="M148 48 L122 58 L98 106 L112 112 L130 74 L134 128 L120 202 L136 202 L156 142 L164 142 L184 202 L200 202 L186 128 L190 74 L212 104 L238 78 L226 68 L206 86 L198 58 L172 48 Z"/>' +
        '</g>',
      corpoCostas:
        '<g stroke="' + baseCor + '" stroke-width="3.2" stroke-linejoin="round" fill="rgba(25,22,19,0.05)">' +
        '<circle cx="160" cy="34" r="14"/>' +
        '<path d="M148 48 L122 58 L98 106 L112 112 L130 74 L134 128 L120 202 L136 202 L156 142 L164 142 L184 202 L200 202 L186 128 L190 74 L208 112 L222 106 L198 58 L172 48 Z"/>' +
        '<line x1="160" y1="54" x2="160" y2="128" stroke-dasharray="3 3" stroke-width="2"/>' +
        '</g>'
    };
    return criarSvg((formas[forma] || formas.punho) + (modo === "correto" ? zonaHtml : erroHtml), modo);
  }

  var TECNICAS_KATAS = [
    // ==================== BASES EXTRAÍDAS DOS KATAS (+7 = 10) ====================
    {
      id: "heisoku-dachi",
      nome: "Heisoku-dachi",
      kanji: "閉足立ち",
      traducao: "Base de Pés Juntos",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/heisoku-dachi.jpg",
      faixa: "Iniciante / Formação",
      katas: "Heian Sandan, Heian Godan, Kanku Dai, Jion, Gankaku, Jitte, Chinte, Meikyo",
      execucao: "Pés totalmente unidos lado a lado, joelhos relaxados (sem travar para trás) e eixo da coluna alinhado no centro.",
      pose: "heisoku",
      bracosCorretos: '<path d="M160 88 L142 114 L156 122"/><path d="M160 88 L178 114 L164 122"/>',
      bracosErro: '<path d="M168 92 L134 116"/><path d="M168 92 L198 116"/>',
      baseErro: '<line x1="168" y1="74" x2="156" y2="134"/><line x1="150" y1="134" x2="146" y2="202"/><line x1="164" y1="134" x2="178" y2="202"/>',
      erroPonto: [164, 196],
      pontosChave: ["Bordos internos dos pés completamente encostados.", "Joelhos ligeiramente soltos para permitir explosão imediata."],
      errosEvitar: ["Afastar os pés ou travar os joelhos rígidos atrás."],
      guiaAlinhamento: { titulo: "Eixo Simétrico Vertical", eixo: "M160,36 L160,204", anguloTexto: "Pés unidos · Centro 50/50", corretoNota: "Pés unidos e coluna aprumada em linha única.", erroNota: "Pés separados e peso tombado para um lado." }
    },
    {
      id: "kosa-dachi",
      nome: "Kosa-dachi",
      kanji: "交差立ち",
      traducao: "Base Cruzada",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/kosa-dachi.jpg",
      faixa: "Formação / Avançado",
      katas: "Heian Yondan, Heian Godan, Tekki Shodan/Nidan/Sandan, Bassai Dai/Sho, Empi, Meikyo",
      execucao: "Perna de apoio firme com o joelho fletido; a outra perna cruza por trás apoiada apenas na ponta dos dedos (koshi) com joelhos juntos.",
      pose: "kosa",
      bracosCorretos: '<path d="M154 88 L192 108"/><path d="M154 88 L132 108 L146 118"/>',
      bracosErro: '<path d="M162 94 L196 122"/><path d="M162 94 L126 114"/>',
      baseErro: '<line x1="162" y1="74" x2="152" y2="132"/><path d="M152 132 L124 202"/><path d="M152 132 L192 202"/>',
      erroPonto: [192, 198],
      pontosChave: ["Centro de gravidade baixo com joelhos encaixados um atrás do outro.", "Pé de trás apoiado na almofada plantar (calcanhar levantado)."],
      errosEvitar: ["Apoiar o pé de trás inteiro no chão ou ficar com a base alta."],
      guiaAlinhamento: { titulo: "Encaixe dos Joelhos e Base Baixa", eixo: "M154,36 L154,204", anguloTexto: "Peso 80/20 · Calcanhar atrás alto", corretoNota: "Joelhos unidos e bacia baixa absorvendo o impacto.", erroNota: "Pernas separadas e perda de compactação." }
    },
    {
      id: "fudo-dachi",
      nome: "Fudo-dachi / Sochin-dachi",
      kanji: "不動立ち・壯鎭立ち",
      traducao: "Base Imóvel / Enraizada",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/fudo-dachi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Sochin, Chinte",
      execucao: "Híbrido sólido entre Zenkutsu e Kiba-dachi: 50/50 de peso, pés diagonais (45°), ambos os joelhos fletidos empurrados para fora.",
      pose: "fudo",
      bracosCorretos: '<path d="M154 88 L206 96"/><path d="M154 88 L134 62"/>',
      bracosErro: '<path d="M162 94 L204 114"/>',
      baseErro: '<line x1="164" y1="74" x2="154" y2="130"/><path d="M154 130 L114 202"/><path d="M154 130 L214 202"/>',
      erroPonto: [120, 168],
      pontosChave: ["Peso equilibrado 50% à frente e 50% atrás.", "Ambos os joelhos fletidos para baixo e para fora como mola carregada."],
      errosEvitar: ["Esticar a perna de trás transformando em Zenkutsu-dachi."],
      guiaAlinhamento: { titulo: "Equilíbrio 50/50 e Joelhos Fletidos", eixo: "M156,36 L156,204", anguloTexto: "Peso 50/50 · Pés a 45°", corretoNota: "Dupla flexão nos joelhos criando raiz inabalável.", erroNota: "Perna traseira esticada e centro avançado." }
    },
    {
      id: "hangetsu-dachi",
      nome: "Hangetsu-dachi",
      kanji: "半月立ち",
      traducao: "Base da Meia-Lua",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/hangetsu-dachi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Hangetsu",
      execucao: "Base média com ambos os pés virados ligeiramente para dentro em tensão isométrica (apertando os joelhos para o centro) para estabilidade interna.",
      pose: "hangetsu",
      bracosCorretos: '<path d="M156 88 L194 94 L184 74"/><path d="M156 88 L134 114 L152 120"/>',
      bracosErro: '<path d="M164 94 L198 106"/>',
      baseErro: '<line x1="164" y1="74" x2="156" y2="132"/><path d="M156 132 L106 164 L98 202"/><path d="M156 132 L212 164 L222 202"/>',
      erroPonto: [216, 194],
      pontosChave: ["Dedos dos pés apontam ligeiramente para dentro.", "Tensão interna das coxas protegendo a virilha e mantendo 50/50."],
      errosEvitar: ["Abrir demasiado a base ou apontar os pés para fora."],
      guiaAlinhamento: { titulo: "Tensão Interna e Arco Plantar", eixo: "M156,42 L156,204", anguloTexto: "Pés para dentro · 50/50", corretoNota: "Coxas comprimem para o eixo central sustentando a respiração Ibuki.", erroNota: "Base aberta sem tensão interna." }
    },
    {
      id: "neko-ashi-dachi",
      nome: "Neko-ashi-dachi",
      kanji: "猫足立ち",
      traducao: "Base do Gato",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/neko-ashi-dachi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Gojushiho Sho, Gojushiho Dai, Unsu",
      execucao: "90% do peso na perna de trás bem fletida; pé da frente leve tocando o tatame apenas com a ponta dos dedos (koshi) pronto para chutar.",
      pose: "neko",
      bracosCorretos: '<path d="M184 88 L142 96 L124 78"/><path d="M184 88 L160 108"/>',
      bracosErro: '<path d="M190 94 L132 82"/>',
      baseErro: '<line x1="168" y1="74" x2="164" y2="132"/><path d="M164 132 L120 202"/><path d="M164 132 L198 202"/>',
      erroPonto: [120, 200],
      pontosChave: ["Calcanhar dianteiro bem alto; apenas a ponta do pé toca o solo.", "90% do peso sentado na perna traseira."],
      errosEvitar: ["Apoiar o pé dianteiro inteiro ou inclinar o tronco para trás."],
      guiaAlinhamento: { titulo: "Centro 90% Atrás · Ponta Leve", eixo: "M192,42 L192,204", anguloTexto: "Peso 10% frente · 90% trás", corretoNota: "Perna da frente solta para Mae-geri instantâneo.", erroNota: "Calcanhar dianteiro no chão e peso dividido." }
    },
    {
      id: "tsuru-ashi-dachi",
      nome: "Tsuru-ashi-dachi",
      kanji: "鶴足立ち",
      traducao: "Base da Garça (Apoio Único)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/tsuru-ashi-dachi.jpg",
      faixa: "Superior · 2º Dan",
      katas: "Gankaku (Gankuku)",
      execucao: "Equilíbrio firme sobre uma única perna levemente fletida; o outro pé encaixa o peito do pé atrás da curva do joelho de apoio.",
      pose: "tsuru",
      bracosCorretos: '<path d="M156 88 L194 74"/><path d="M156 88 L130 122"/>',
      bracosErro: '<path d="M166 96 L204 114"/><path d="M166 96 L118 82"/>',
      baseErro: '<line x1="166" y1="72" x2="152" y2="128"/><line x1="152" y1="128" x2="148" y2="202"/><path d="M152 128 L196 168 L184 200"/>',
      erroPonto: [190, 178],
      pontosChave: ["Pé recolhido bem encostado atrás do joelho de apoio.", "Tronco ereto para não oscilar antes do Yoko-geri Kekomi."],
      errosEvitar: ["Deixar o pé solto longe do joelho ou esticar totalmente a perna de apoio."],
      guiaAlinhamento: { titulo: "Eixo Único Sobre o Pé de Base", eixo: "M156,34 L156,204", anguloTexto: "100% em 1 apoio · Joelho solto", corretoNota: "Pé encaixado no oco do joelho e coluna vertical.", erroNota: "Pé baixo e tronco desequilibrado." }
    },
    {
      id: "sanchin-dachi",
      nome: "Sanchin-dachi",
      kanji: "三戦立ち",
      traducao: "Base dos Três Pontos (Ampulheta)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/sanchin-dachi.jpg",
      faixa: "Superior · 2º–3º Dan",
      katas: "Nijushiho",
      execucao: "Base compacta à largura dos ombros, calcanhar dianteiro alinhado aos dedos do pé traseiro e pés virados para dentro fechando o quadril.",
      pose: "sanchin",
      bracosCorretos: '<path d="M160 88 L194 96 L184 74"/><path d="M160 88 L138 112"/>',
      bracosErro: '<path d="M166 94 L204 106"/>',
      baseErro: '<line x1="166" y1="72" x2="162" y2="132"/><path d="M162 132 L126 202"/><path d="M162 132 L202 202"/>',
      erroPonto: [138, 198],
      pontosChave: ["Dedos apontam para dentro; joelhos pressionam levemente para o eixo.", "Anca encaixada sem empinar atrás."],
      errosEvitar: ["Afastar demais os pés ou deixar a base frouxa."],
      guiaAlinhamento: { titulo: "Ampulheta Compacta e Bacia Encaixada", eixo: "M160,36 L160,204", anguloTexto: "Largura 1 ombro · Pés para dentro", corretoNota: "Compactação firme entre abdómen, joelhos e tatame.", erroNota: "Base frouxa e pés abertos para fora." }
    },

    // ==================== ATAQUES DE BRAÇOS EXTRAÍDOS DOS KATAS (+12 = 14) ====================
    {
      id: "kizami-zuki",
      nome: "Kizami-zuki",
      kanji: "刻み突き",
      traducao: "Soco Curto com Braço da Frente",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/kizami-zuki.jpg",
      faixa: "Iniciante / Superior",
      katas: "Unsu (Unso)",
      execucao: "Soco rápido em estocada usando o braço do mesmo lado da perna dianteira, girando o ombro e a anca para ganhar alcance.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L244 76"/><circle cx="248" cy="76" r="5" fill="#F5C400"/><path d="M148 86 L128 114"/>',
      bracosErro: '<path d="M156 90 L214 96"/>',
      erroPonto: [214, 96],
      pontosChave: ["Ombro da frente projeta para alcançar distância máxima sem inclinar a cabeça.", "Mão traseira protege o queixo/plexo."],
      errosEvitar: ["Telegrafar recuando o punho antes de esticar."],
      guiaAlinhamento: { titulo: "Extensão Máxima do Ombro Dianteiro", eixo: "M148,76 L252,76", anguloTexto: "Linha Jodan · Guarda ativa", corretoNota: "Alcance rápido mantendo o centro protegido.", erroNota: "Braço curto e guarda traseira caída." }
    },
    {
      id: "ura-zuki",
      nome: "Ura-zuki",
      kanji: "裏突き",
      traducao: "Soco Curto Invertido (Gancho Curto)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/ura-zuki.jpg",
      faixa: "Formação / Superior",
      katas: "Heian Nidan, Tekki Shodan/Nidan/Sandan, Hangetsu, Unsu",
      execucao: "Soco de curta distância com a palma voltada para cima, subindo do quadril em trajetória ascendente curta até o plexo ou queixo.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L178 114 L206 106"/><circle cx="210" cy="105" r="5" fill="#F5C400"/><path d="M160 88 L138 114"/>',
      bracosErro: '<path d="M168 94 L224 128"/>',
      erroPonto: [224, 128],
      pontosChave: ["Palma para cima no impacto; cotovelo mantém ângulo fechado junto ao corpo.", "Impulso vem do encaixe do quadril."],
      errosEvitar: ["Esticar o braço todo transformando em Oi-zuki."],
      guiaAlinhamento: { titulo: "Curto Alcance com Palma para Cima", eixo: "M160,105 L220,105", anguloTexto: "Cotovelo fechado · Impacto curto", corretoNota: "Soco compacto em gancho com kime no plexo.", erroNota: "Braço esticado sem ângulo de força." }
    },
    {
      id: "tate-zuki",
      nome: "Tate-zuki",
      kanji: "縦突き",
      traducao: "Soco com Punho Vertical",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/tate-zuki.jpg",
      faixa: "Formação / Superior",
      katas: "Heian Sandan, Bassai Dai, Bassai Sho",
      execucao: "Soco frontal ou curto em que o punho gira apenas 90° terminando na vertical (polegar para cima), ideal para média distância.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L226 86"/><line x1="226" y1="78" x2="226" y2="94" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 114"/>',
      bracosErro: '<path d="M156 92 L222 104"/>',
      erroPonto: [222, 104],
      pontosChave: ["Pulso reto e firme com os dois nós do indicador e médio alinhados.", "Cotovelo aponta para baixo, não para fora."],
      errosEvitar: ["Dobrar o pulso ou levantar o ombro."],
      guiaAlinhamento: { titulo: "Punho Vertical e Pulso Reto", eixo: "M148,86 L236,86", anguloTexto: "Rotação 90° · Pulso travado", corretoNota: "Punho vertical alinhado ao antebraço.", erroNota: "Punho torto e ombro elevado." }
    },
    {
      id: "kagi-zuki",
      nome: "Kagi-zuki",
      kanji: "鉤突き",
      traducao: "Soco em Gancho Lateral",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/kagi-zuki.jpg",
      faixa: "Superior · Faixa Castanha / Preta",
      katas: "Tekki Shodan, Tekki Nidan, Tekki Sandan, Empi, Jitte",
      execucao: "Executado tipicamente em Kiba-dachi: o punho cruza à frente do peito em ângulo de 90° golpeando lateralmente o plexo com apoio do antebraço.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L194 94 L164 98"/><circle cx="160" cy="98" r="5" fill="#F5C400"/><path d="M160 88 L136 114"/>',
      bracosErro: '<path d="M168 94 L216 98"/>',
      erroPonto: [216, 98],
      pontosChave: ["Cotovelo forma 90° na altura do plexo.", "O impacto ocorre no centro do corpo mantendo Kiba-dachi firme."],
      errosEvitar: ["Esticar o braço ou deixar o punho acima do ombro."],
      guiaAlinhamento: { titulo: "Gancho 90° na Linha Central", eixo: "M160,44 L160,148", anguloTexto: "Cotovelo 90° · Kiba-dachi", corretoNota: "Impacto fechado no eixo do plexo.", erroNota: "Braço aberto fora da linha do tronco." }
    },
    {
      id: "yama-zuki",
      nome: "Yama-zuki",
      kanji: "山突き",
      traducao: "Soco em Montanha (Duplo em U)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/yama-zuki.jpg",
      faixa: "Superior · Faixa Castanha / Preta",
      katas: "Bassai Dai, Jitte, Wankan",
      execucao: "Ataque simultâneo com os dois punhos: o superior soca Jodan com dorso para cima enquanto o inferior soca Gedan em Ura-zuki.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 82 L228 66"/><path d="M148 92 L228 118"/><circle cx="232" cy="66" r="5" fill="#F5C400"/><circle cx="232" cy="118" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M156 88 L220 88"/><path d="M156 96 L210 132"/>',
      erroPonto: [220, 88],
      pontosChave: ["Os dois punhos chegam juntos no mesmo plano vertical (forma a letra U lateral).", "Tronco mantém postura sem tombar à frente."],
      errosEvitar: ["Um braço chegar antes do outro ou abrir demais os cotovelos."],
      guiaAlinhamento: { titulo: "Sincronia Jodan + Gedan em Montanha", eixo: "M232,56 L232,130", anguloTexto: "Chegada simultânea · Eixo vertical", corretoNota: "Punho superior e inferior alinhados na mesma vertical.", erroNota: "Socos desalinhados e tronco curvado." }
    },
    {
      id: "awase-zuki",
      nome: "Awase-zuki / Morote-zuki",
      kanji: "合わせ突き・諸手突き",
      traducao: "Soco Duplo Simultâneo",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/awase-zuki.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Nijushiho, Tekki Shodan/Nidan, Gojushiho Dai, Wankan",
      execucao: "Os dois braços estendem-se ao mesmo tempo em paralelo na altura chudan ou jodan, concentrando o kime no eixo central.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 82 L232 82"/><path d="M148 94 L232 94"/><circle cx="236" cy="88" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M156 88 L216 74"/><path d="M156 98 L236 112"/>',
      erroPonto: [226, 108],
      pontosChave: ["Partida simultânea das duas ancas sem levantar os ombros.", "Punhos paralelos à largura do alvo."],
      errosEvitar: ["Subir os ombros ou socar assimétrico."],
      guiaAlinhamento: { titulo: "Paralelismo Duplo ao Alvo", eixo: "M148,88 L244,88", anguloTexto: "Dois punhos paralelos", corretoNota: "Projeção simultânea mantendo ombros baixos.", erroNota: "Punhos em alturas diferentes." }
    },
    {
      id: "age-zuki",
      nome: "Age-zuki",
      kanji: "上げ突き",
      traducao: "Soco Ascendente (Uppercut)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/age-zuki.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Empi, Kanku Sho, Tekki Sandan",
      execucao: "Soco ascendente de baixo para cima visando queixo ou plexo, nascendo da extensão rápida das pernas e da rotação do punho.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 92 L182 114 L218 66"/><circle cx="222" cy="62" r="5" fill="#F5C400"/><path d="M148 90 L128 116"/>',
      bracosErro: '<path d="M156 96 L228 88"/>',
      erroPonto: [220, 88],
      pontosChave: ["Trajetória diagonal ascendente com o cotovelo apontando para baixo.", "Força gerada pela subida da base."],
      errosEvitar: ["Abrir o cotovelo lateralmente ou bater reto sem subida."],
      guiaAlinhamento: { titulo: "Vetor Ascendente do Quadril ao Queixo", eixo: "M176,120 L226,56", anguloTexto: "Subida ~45° · Cotovelo baixo", corretoNota: "Trajeto ascendente protegido pelo antebraço.", erroNota: "Golpe horizontal sem impulso ascendente." }
    },
    {
      id: "tettsui-uchi",
      nome: "Tettsui-uchi",
      kanji: "鉄槌打ち",
      traducao: "Golpe com Punho em Martelo",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/tettsui-uchi.jpg",
      faixa: "Iniciante / Formação",
      katas: "Heian Shodan, Heian Nidan, Heian Sandan",
      execucao: "Bate com a base carnuda do punho fechado (lado do dedo mínimo) em chicote vertical, circular ou lateral usando o peso do antebraço.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L186 76 L216 112"/><circle cx="218" cy="116" r="5" fill="#F5C400"/><path d="M148 88 L128 114"/>',
      bracosErro: '<path d="M156 92 L222 104"/>',
      erroPonto: [222, 104],
      pontosChave: ["Impacto com o bordo lateral externo do punho bem fechado.", "Aceleração do cotovelo funcionando como eixo de martelo."],
      errosEvitar: ["Bater com os nós dos dedos ou deixar o pulso mole."],
      guiaAlinhamento: { titulo: "Arco de Martelo com Pulso Firme", eixo: "M186,74 L222,122", anguloTexto: "Impacto lateral do punho", corretoNota: "Chicote firme de cima para baixo ou lateral.", erroNota: "Braço esticado sem efeito de martelo." }
    },
    {
      id: "uraken-uchi",
      nome: "Uraken-uchi",
      kanji: "裏拳打ち",
      traducao: "Golpe com Dorso do Punho",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/uraken-uchi.jpg",
      faixa: "Formação · Faixa Laranja+",
      katas: "Heian Nidan, Heian Yondan, Gankaku, Kanku Sho",
      execucao: "Chicote explosivo do cotovelo atingindo o rosto ou têmpora com o dorso dos dois primeiros nós do punho e recolha rápida (hikite).",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L168 84 L216 58"/><circle cx="220" cy="56" r="5" fill="#F5C400"/><path d="M126 128 L194 108"/>',
      bracosErro: '<path d="M134 90 L218 82"/>',
      erroPonto: [218, 82],
      pontosChave: ["Cotovelo aponta para o alvo antes de estalar o antebraço.", "Recolha imediata após o impacto (snapping)."],
      errosEvitar: ["Balançar o braço esticado desde o ombro como tapa."],
      guiaAlinhamento: { titulo: "Chicote de Cotovelo e Recolha Rápida", eixo: "M168,84 L224,54", anguloTexto: "Eixo no cotovelo · Alvo Jodan", corretoNota: "Extensão e recolha elástica do dorso do punho.", erroNota: "Braço reto sem dobrar o cotovelo." }
    },
    {
      id: "empi-uchi",
      nome: "Empi-uchi",
      kanji: "猿臂打ち",
      traducao: "Golpe de Cotovelo (Cotovelada)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/empi-uchi.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Heian Sandan, Heian Yondan, Heian Godan, Bassai Dai, Sochin, Nijushiho, Tekki 1–2",
      execucao: "Golpe de curtíssima distância usando a ponta do cotovelo (frontal, lateral, para trás ou ascendente) com rotação total da anca.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L206 88 L178 106"/><circle cx="208" cy="88" r="6" fill="#F5C400"/><path d="M160 88 L134 114"/>',
      bracosErro: '<path d="M168 94 L196 116 L180 128"/>',
      erroPonto: [198, 116],
      pontosChave: ["Antebraço dobrado ao máximo colando o punho ao peito/ombro.", "Ombro relaxado para transmitir o peso da base."],
      errosEvitar: ["Deixar o braço aberto (ângulo > 90°) ou subir o ombro."],
      guiaAlinhamento: { titulo: "Fecho do Antebraço e Rotação da Anca", eixo: "M160,88 L216,88", anguloTexto: "Flexão fechada · Eixo horizontal", corretoNota: "Ponta do cotovelo penetra na linha do alvo.", erroNota: "Cotovelo caído e sem apoio do tronco." }
    },
    {
      id: "nukite",
      nome: "Nukite (Shihon / Nihon / Ippon)",
      kanji: "貫手",
      traducao: "Mão em Lança",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/nukite.jpg",
      faixa: "Formação / Superior",
      katas: "Taikyoku Godan, Heian Nidan, Heian Sandan, Kanku Dai, Kanku Sho, Chinte, Gojushiho Dai, Unsu",
      execucao: "Estocada penetrante com as pontas dos dedos firmemente unidos (4 dedos em Shihon, 2 em Nihon ou 1 em Ippon), apoiada pela mão oposta sob o cotovelo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L242 86"/><line x1="234" y1="86" x2="252" y2="86" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L186 106"/>',
      bracosErro: '<path d="M156 92 L226 78"/>',
      erroPonto: [228, 78],
      pontosChave: ["Dedos levemente fletidos na ponta e pressionados juntos para não lesionar.", "Mão de apoio em Osae-uke protege sob o cotovelo."],
      errosEvitar: ["Separar os dedos ou dobrar o pulso no impacto."],
      guiaAlinhamento: { titulo: "Lança Alinhada com Apoio de Guarda", eixo: "M148,86 L256,86", anguloTexto: "Dedos unidos · Pulso reto", corretoNota: "Linha única do ombro à ponta dos dedos.", erroNota: "Dedos abertos e punho quebrado." }
    },
    {
      id: "teisho-washide",
      nome: "Teisho-uchi & Washide-uchi",
      kanji: "掌底打ち・鷲手",
      traducao: "Base da Palma e Bico de Águia",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/teisho-washide.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Empi, Nijushiho, Wankan, Gojushiho Sho, Unsu, Chinte",
      execucao: "Golpes com a mão aberta estruturada: Teisho impacta com o calcanhar da palma (pulso fletido atrás); Washide une as 5 pontas dos dedos em bico.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L228 86"/><line x1="228" y1="74" x2="228" y2="92" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L222 98 L234 90"/>',
      erroPonto: [228, 94],
      pontosChave: ["Pulso bem fletido expondo a base dura da palma (Teisho).", "Dedos firmes sem frouxidão ao atingir."],
      errosEvitar: ["Bater com os dedos soltos em vez da base da palma."],
      guiaAlinhamento: { titulo: "Firmeza do Pulso e Projeção da Palma", eixo: "M148,86 L242,86", anguloTexto: "Base da palma exposta", corretoNota: "Impacto sólido pelo eixo do antebraço.", erroNota: "Mão frouxa sem flexão do pulso." }
    },

    // ==================== ATAQUES DE PERNAS EXTRAÍDOS DOS KATAS (+6 = 8) ====================
    {
      id: "yoko-geri-keage",
      nome: "Yoko-geri Keage",
      kanji: "横蹴り蹴上げ",
      traducao: "Chute Lateral Chicoteado (Ascendente)",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/yoko-geri-keage.jpg",
      faixa: "Formação · Faixa Laranja+",
      katas: "Heian Nidan, Heian Yondan, Kanku Dai",
      execucao: "Eleva o joelho alto à frente e chicoteia a perna em arco lateral para cima atingindo com a faca do pé (sokuto), recolhendo rápido.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L168 78"/><path d="M126 84 L104 110"/><path d="M126 128 L174 102 L228 66"/><line x1="222" y1="60" x2="234" y2="70" stroke="#F5C400" stroke-width="5"/>',
      bracosErro: '<path d="M134 128 L208 122"/>',
      baseErro: '<line x1="134" y1="72" x2="122" y2="128"/><line x1="122" y1="128" x2="122" y2="202"/>',
      erroPonto: [208, 122],
      pontosChave: ["Bordo externo do pé (sokuto) virado em ângulo de faca.", "Chicote rápido com retorno ao joelho elevado."],
      errosEvitar: ["Subir a perna esticada sem dobrar o joelho (chute de ballet)."],
      guiaAlinhamento: { titulo: "Elevação Lateral e Faca do Pé (Sokuto)", eixo: "M126,38 L126,204", anguloTexto: "Joelho alto · Sokuto firme", corretoNota: "Eixo vertical firme e chicote lateral limpo.", erroNota: "Perna baixa e tronco tombado." }
    },
    {
      id: "yoko-geri-kekomi",
      nome: "Yoko-geri Kekomi",
      kanji: "横蹴り蹴込み",
      traducao: "Chute Lateral Penetrante",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/yoko-geri-kekomi.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Bassai Dai, Gankaku (Gankuku), Nijushiho",
      execucao: "Chute em linha reta horizontal empurrando a anca para fora; atinge com o calcanhar e bordo externo (sokuto) mantendo o pé paralelo ao chão.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L168 84"/><path d="M126 84 L104 110"/><path d="M126 128 L234 112"/><line x1="234" y1="102" x2="234" y2="122" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L212 86"/>',
      baseErro: '<line x1="112" y1="74" x2="128" y2="128"/><line x1="128" y1="128" x2="128" y2="202"/>',
      erroPonto: [212, 86],
      pontosChave: ["Trajetória horizontal penetrante alinhando anca, joelho e calcanhar.", "Pé de base gira para trás abrindo o quadril."],
      errosEvitar: ["Deixar os dedos do pé apontados para cima (vira keage)."],
      guiaAlinhamento: { titulo: "Linha Horizontal da Anca ao Sokuto", eixo: "M126,114 L244,114", anguloTexto: "Empuxo horizontal · Pé paralelo", corretoNota: "Penetração reta na altura chudan mantendo o apoio firme.", erroNota: "Trajeto para cima e tronco caído." }
    },
    {
      id: "mikazuki-geri",
      nome: "Mikazuki-geri",
      kanji: "三日月蹴り",
      traducao: "Chute em Meia-Lua (Crescente)",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/mikazuki-geri.jpg",
      faixa: "Formação / Superior",
      katas: "Heian Godan, Sochin",
      execucao: "A perna sobe esticada em arco de fora para dentro (ou batendo a planta do pé na palma da mão oposta) para desviar ou golpear.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L196 86"/><path d="M126 128 L178 106 L202 88"/><circle cx="202" cy="88" r="7" stroke="#F5C400" stroke-width="2.5"/>',
      bracosErro: '<path d="M134 128 L178 156"/>',
      baseErro: '<line x1="134" y1="72" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [178, 156],
      pontosChave: ["Impacto com a planta interna do pé (teiasoku) encontrando o alvo no centro.", "Perna de apoio permanece estável sem girar o corpo."],
      errosEvitar: ["Baixar a mão até o pé em vez de subir o chute até a altura do peito."],
      guiaAlinhamento: { titulo: "Arco Crescente até o Centro", eixo: "M126,88 L214,88", anguloTexto: "Arco interno · Altura chudan", corretoNota: "Pé sobe ao encontro da guarda mantendo tronco ereto.", erroNota: "Chute baixo e corpo curvado." }
    },
    {
      id: "hiza-geri",
      nome: "Hiza-geri",
      kanji: "膝蹴り",
      traducao: "Joelhada",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/hiza-geri.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Yondan, Bassai Dai (Hiza-age)",
      execucao: "Projeta o joelho fortemente para cima e para a frente enquanto as mãos puxam o adversário em direção ao impacto.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L174 102 L154 122"/><path d="M126 128 L184 108 L156 156"/><circle cx="186" cy="108" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L166 154 L152 178"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [166, 154],
      pontosChave: ["Pé recolhido bem junto aos glúteos para expor a ponta do joelho.", "Puxão simultâneo dos braços aumentando o choque."],
      errosEvitar: ["Elevar o joelho baixo ou deixar a canela solta à frente."],
      guiaAlinhamento: { titulo: "Projeção do Joelho e Puxão Simultâneo", eixo: "M126,110 L196,110", anguloTexto: "Joelho acima da linha da anca", corretoNota: "Joelho alto em cunha e tronco firme.", erroNota: "Joelho baixo sem tração dos braços." }
    },
    {
      id: "fumikomi",
      nome: "Fumikomi",
      kanji: "踏み込み",
      traducao: "Pisão Lateral / Ataque Descendente",
      grupo: "ataques-pernas",
      faixa: "Formação / Superior",
      katas: "Heian Sandan, Heian Godan, Tekki 1–3, Bassai Sho, Nijushiho",
      execucao: "Eleva o joelho bem alto e pisa com toda a energia descendente no joelho/peito do pé do oponente caindo imediatamente em Kiba-dachi.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L194 114"/><path d="M160 88 L130 112"/><circle cx="212" cy="198" r="7" fill="#F5C400"/>',
      bracosErro: '<path d="M168 94 L196 122"/>',
      erroPonto: [212, 198],
      pontosChave: ["Elevar o joelho alto antes de esmagar para baixo com o bordo/calcanhar.", "Aterrissar diretamente na base Kiba-dachi estável."],
      errosEvitar: ["Apenas arrastar o pé no chão sem elevação prévia do joelho."],
      guiaAlinhamento: { titulo: "Queda Vertical do Joelho para Kiba-dachi", eixo: "M212,130 L212,204", anguloTexto: "Pisão vertical · Raiz firme", corretoNota: "Impacto pesado descendo o centro de gravidade.", erroNota: "Passo arrastado sem energia vertical." }
    },
    {
      id: "tobi-geri",
      nome: "Nidan-geri / Tobi-geri",
      kanji: "二段蹴り・飛び蹴り",
      traducao: "Chute Duplo e Chute em Salto",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/tobi-geri.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Kanku Dai, Kanku Sho, Unsu, Heian Godan, Chinte, Meikyo",
      execucao: "Impulso explosivo do tatame executando chute duplo sequencial (Nidan-geri) ou chute giratório de 360° no ar (Unsu) antes de pousar equilibrado.",
      pose: "salto",
      bracosCorretos: '<path d="M156 64 L196 64"/><path d="M156 64 L130 82"/><path d="M152 104 L224 88"/><circle cx="228" cy="88" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M164 70 L114 48"/><path d="M152 104 L204 148"/>',
      baseErro: '<line x1="164" y1="54" x2="152" y2="108"/><path d="M152 108 L136 168"/><path d="M152 108 L184 168"/>',
      erroPonto: [204, 148],
      pontosChave: ["Puxar bem os joelhos ao peito no ápice do salto.", "Aterrissagem amortecida com joelhos fletidos."],
      errosEvitar: ["Pousar com as pernas duras/esticadas ou abrir os braços no ar."],
      guiaAlinhamento: { titulo: "Compactação Aérea e Aterrissagem Segura", eixo: "M156,30 L156,172", anguloTexto: "Ápice do salto · Joelhos recolhidos", corretoNota: "Extensão limpa no ar com guarda fechada.", erroNota: "Pernas baixas e braços abertos." }
    },

    // ==================== DEFESAS EXTRAÍDAS DOS KATAS (+11 = 15) ====================
    {
      id: "uchi-uke",
      nome: "Uchi-uke",
      kanji: "内受け",
      traducao: "Defesa de Dentro para Fora",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/uchi-uke.jpg",
      faixa: "Iniciante / Formação",
      katas: "Taikyoku Sandan, Heian Nidan/Sandan/Godan, Tekki 1–3, Bassai Dai, Sochin, Hangetsu, Jitte",
      execucao: "O braço sai debaixo da axila oposta varrendo de dentro para fora à altura do ombro, rodando o antebraço no último instante.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L152 106 L142 74"/><circle cx="142" cy="72" r="5" fill="#F5C400"/><path d="M184 86 L204 114"/>',
      bracosErro: '<path d="M190 92 L134 94"/>',
      erroPonto: [138, 94],
      pontosChave: ["Cotovelo a um punho de distância das costelas.", "Punho termina alinhado ao ombro externo com palma voltada para o praticante."],
      errosEvitar: ["Passar o braço além da linha do ombro ou levantar o cotovelo."],
      guiaAlinhamento: { titulo: "Ângulo 90° e Linha do Ombro", eixo: "M142,48 L142,140", anguloTexto: "Cotovelo 90° · Altura do ombro", corretoNota: "Rotação final limpa varrendo o ataque para fora.", erroNota: "Braço estendido ou baixo demais." }
    },
    {
      id: "morote-uke",
      nome: "Morote-uke",
      kanji: "諸手受け",
      traducao: "Defesa Reforçada com Dois Braços",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/morote-uke.jpg",
      faixa: "Formação · Faixa Laranja+",
      katas: "Heian Nidan, Heian Sandan, Heian Yondan, Heian Godan, Bassai Dai/Sho, Kanku Sho",
      execucao: "Uchi-uke reforçado onde o punho da outra mão apoia firmemente na parte interna do pulso ou antebraço que defende.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L154 106 L144 74"/><path d="M184 86 L160 98 L148 92"/><circle cx="146" cy="86" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M190 92 L138 86"/><path d="M190 92 L176 122"/>',
      erroPonto: [174, 118],
      pontosChave: ["Apoio do punho traseiro encaixado perto do pulso dianteiro.", "Ambos os ombros permanecem baixos e firmes."],
      errosEvitar: ["Deixar a mão de apoio afastada ou cruzar os braços tarde demais."],
      guiaAlinhamento: { titulo: "Reforço Estrutural dos Dois Antebraços", eixo: "M146,54 L146,130", anguloTexto: "Apoio no antebraço · Ombros baixos", corretoNota: "Unidade sólida entre os dois braços e a base.", erroNota: "Mão de apoio solta sem contato." }
    },
    {
      id: "juji-uke",
      nome: "Juji-uke (Gedan e Jodan)",
      kanji: "十字受け",
      traducao: "Defesa em Cruz (X)",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/juji-uke.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Yondan, Heian Godan, Kanku Dai, Gankaku, Wankan",
      execucao: "Os dois antebraços cruzam pelos pulsos em forma de X para travar chutes baixos (Gedan) ou golpes altos (Jodan, mãos abertas).",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L204 128"/><path d="M148 90 L212 118"/><circle cx="198" cy="120" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M156 92 L182 146"/><path d="M156 96 L216 146"/>',
      erroPonto: [198, 146],
      pontosChave: ["Cruzamento firme pelos pulsos com punhos fechados (baixo) ou abertos (alto).", "Manter distância segura do próprio tronco."],
      errosEvitar: ["Cruzar pelos cotovelos ou baixar o olhar junto com os braços."],
      guiaAlinhamento: { titulo: "Cruzamento pelos Pulsos à Frente", eixo: "M198,64 L198,150", anguloTexto: "X firme nos pulsos", corretoNota: "Interceptação em ângulo fechado travando a energia.", erroNota: "Braços separados sem travamento." }
    },
    {
      id: "kakiwake-uke",
      nome: "Kakiwake-uke",
      kanji: "掻き分け受け",
      traducao: "Defesa Separando a Guarda",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/kakiwake-uke.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Yondan, Jion, Jiin, Jitte",
      execucao: "Cruza os braços na frente do peito e abre-os em cunha para fora (em Uchi-uke duplo), rompendo agarramentos de gola ou guarda dupla.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L154 104 L138 76"/><path d="M184 86 L168 106 L156 80"/><circle cx="146" cy="78" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M190 92 L126 70"/><path d="M190 92 L224 70"/>',
      erroPonto: [224, 70],
      pontosChave: ["Rotação simultânea dos dois antebraços para fora na largura dos ombros.", "Cotovelos permanecem à frente das costelas."],
      errosEvitar: ["Abrir demais os braços deixando o centro totalmente exposto."],
      guiaAlinhamento: { titulo: "Abertura em Cunha Controlada", eixo: "M148,50 L148,130", anguloTexto: "Largura dos ombros · Cotovelos baixos", corretoNota: "Rompe o agarre mantendo proteção frontal.", erroNota: "Braços abertos atrás da linha do peito." }
    },
    {
      id: "haiwan-uke",
      nome: "Haiwan-uke / Nagasu",
      kanji: "背腕受け",
      traducao: "Defesa com Dorso do Antebraço",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/haiwan-uke.jpg",
      faixa: "Formação · Faixa Laranja+",
      katas: "Heian Nidan, Heian Yondan, Meikyo, Nijushiho",
      execucao: "Eleva o antebraço lateralmente ou acima da cabeça expondo a face dorsal (haiwan) para desviar ataques altos e laterais com fluidez.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L152 68 L138 48"/><path d="M184 86 L142 96"/><circle cx="146" cy="58" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M190 92 L144 96"/>',
      erroPonto: [144, 96],
      pontosChave: ["Ritmo controlado e rotação completa do antebraço no topo.", "Ombros permanecem relaxados sem subir até a orelha."],
      errosEvitar: ["Tencionar o pescoço ou deixar o braço baixo."],
      guiaAlinhamento: { titulo: "Desvio Alto com Dorso do Antebraço", eixo: "M138,44 L184,90", anguloTexto: "Altura Jodan · Fluidez", corretoNota: "Desvio lateral suave sem rigidez nos ombros.", erroNota: "Braço caído na altura do peito." }
    },
    {
      id: "haishu-uke",
      nome: "Haishu-uke",
      kanji: "背手受け",
      traducao: "Defesa com Dorso da Mão",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/haishu-uke.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Tekki Shodan, Tekki Nidan, Bassai Sho, Gojushiho Sho, Wankan",
      execucao: "Mão aberta com dedos unidos desvia lateralmente ou à frente utilizando o dorso da mão (haishu), convertendo imediatamente em contra-ataque.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L214 84"/><line x1="214" y1="74" x2="214" y2="94" stroke="#F5C400" stroke-width="4"/><path d="M160 88 L134 112"/>',
      bracosErro: '<path d="M168 94 L222 108"/>',
      erroPonto: [222, 108],
      pontosChave: ["Mão firme com o polegar dobrado junto à palma.", "Movimento rápido de desvio com o pulso estável."],
      errosEvitar: ["Deixar os dedos abertos ou o pulso mole."],
      guiaAlinhamento: { titulo: "Desvio Firme pelo Dorso da Mão", eixo: "M160,84 L228,84", anguloTexto: "Dedos unidos · Pulso alinhado", corretoNota: "Superfície firme desviando o ataque na linha.", erroNota: "Mão frouxa fora de alinhamento." }
    },
    {
      id: "manji-uke",
      nome: "Manji-uke",
      kanji: "卍受け",
      traducao: "Defesa Dupla Oposta (Suástica)",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/manji-uke.jpg",
      faixa: "Formação / Superior",
      katas: "Heian Godan, Kanku Dai, Jion",
      execucao: "Defesa simultânea em duas direções: o braço da frente executa Gedan-barai baixo enquanto o braço de trás executa Uchi-uke alto atrás da orelha.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L140 124"/><path d="M184 86 L208 66 L202 44"/><circle cx="140" cy="124" r="5" fill="#F5C400"/><circle cx="202" cy="44" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M190 92 L134 128"/><path d="M190 92 L222 96"/>',
      erroPonto: [222, 96],
      pontosChave: ["Os dois braços chegam juntos em direções opostas (frente baixo / trás alto).", "Olhar firme para o lado do Gedan-barai."],
      errosEvitar: ["Deixar o braço de trás caído em vez de armado acima do ombro."],
      guiaAlinhamento: { titulo: "Oposição Diagonal Gedan + Jodan", eixo: "M138,124 L204,44", anguloTexto: "Chegada simultânea · Eixo diagonal", corretoNota: "Linha diagonal única atravessando os dois antebraços.", erroNota: "Braço traseiro baixo quebrando o eixo." }
    },
    {
      id: "tate-shuto-uke",
      nome: "Tate-shuto-uke",
      kanji: "縦手刀受け",
      traducao: "Defesa com Faca da Mão Vertical",
      grupo: "defesas",
      faixa: "Superior · Faixa Castanha+",
      katas: "Bassai Dai, Bassai Sho, Kanku Dai, Chinte, Empi",
      execucao: "Faca da mão vertical colocada à frente do eixo central para desviar socos diretos, preparando imediatamente o contra-ataque Gyaku-zuki.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L196 86"/><line x1="196" y1="70" x2="196" y2="94" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L214 110"/>',
      erroPonto: [214, 110],
      pontosChave: ["Mão vertical na altura do peito/queixo protegendo a linha central.", "Transição imediata para Gyaku-zuki pelo mesmo eixo."],
      errosEvitar: ["Estender o braço totalmente perdendo a margem de desvio."],
      guiaAlinhamento: { titulo: "Escudo Vertical na Linha Central", eixo: "M196,56 L196,120", anguloTexto: "Mão vertical · Cotovelo semifletido", corretoNota: "Bloqueia a linha média abrindo passagem para o soco inverso.", erroNota: "Braço baixo e mão inclinada." }
    },
    {
      id: "osae-sukui-uke",
      nome: "Osae-uke / Sukui-uke",
      kanji: "押さえ受け・掬い受け",
      traducao: "Defesa Pressionada e em Colher",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/osae-sukui-uke.jpg",
      faixa: "Formação / Superior",
      katas: "Heian Nidan, Heian Sandan, Heian Godan, Bassai Dai, Bassai Sho, Gojushiho Dai",
      execucao: "Osae-uke pressiona e afunda o ataque para baixo com a palma; Sukui-uke varre por baixo em arco de colher para capturar chutes ou braços.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L196 112"/><path d="M190 112 L214 106" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L216 86"/>',
      erroPonto: [216, 86],
      pontosChave: ["Deslocamento curto e firme usando o peso da base.", "Palma ativa controlando o membro do adversário."],
      errosEvitar: ["Inclinar o tronco para alcançar o golpe com as mãos."],
      guiaAlinhamento: { titulo: "Pressão Vertical com Centro Baixo", eixo: "M148,46 L148,204", anguloTexto: "Controle curto · Tronco ereto", corretoNota: "Baixa o ataque usando o quadril sem perder postura.", erroNota: "Tronco tombado e alcance longo." }
    },
    {
      id: "kake-tsukami-uke",
      nome: "Kake-uke / Tsukami-uke",
      kanji: "掛け受け・掴み受け",
      traducao: "Defesa em Gancho e Captura",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/kake-tsukami-uke.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Heian Godan, Bassai Dai, Hangetsu, Gojushiho Sho, Nijushiho, Unsu",
      execucao: "Engancha o pulso com o lado interno do antebraço (Kake) ou fecha os dedos agarrando o braço/chute (Tsukami) para puxar e desequilibrar.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L136 96 L128 110"/><circle cx="128" cy="110" r="6" stroke="#F5C400" stroke-width="2.5"/><path d="M184 86 L160 114"/>',
      bracosErro: '<path d="M190 92 L122 80"/>',
      erroPonto: [122, 80],
      pontosChave: ["Enganche firme pelo pulso seguido de tração para o quadril.", "Base firme para não ser puxado junto."],
      errosEvitar: ["Tentar segurar apenas com os dedos sem girar o antebraço."],
      guiaAlinhamento: { titulo: "Gancho e Tração ao Quadril", eixo: "M128,110 L184,126", anguloTexto: "Enganche · Puxão ao centro", corretoNota: "Captura trazendo o oponente para o contra-ataque.", erroNota: "Braço esticado sem alavanca." }
    },
    {
      id: "bo-uke-muso",
      nome: "Bo-uke / Muso-gamae",
      kanji: "棒受け・無想構え",
      traducao: "Defesa Contra Bastão e Guarda Dupla",
      grupo: "defesas",
      faixa: "Superior · Faixa Preta",
      katas: "Jitte, Bassai Sho, Meikyo, Sochin",
      execucao: "Defesa com os dois braços coordenados (um alto aparando/desarmando o bastão em Bo-uke, ou diagonal alta/baixa em Muso-gamae) protegendo toda a lateral.",
      pose: "fudo",
      bracosCorretos: '<path d="M154 88 L192 58"/><path d="M154 88 L198 116"/><line x1="188" y1="54" x2="204" y2="118" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3"/>',
      bracosErro: '<path d="M164 94 L208 82"/><path d="M164 94 L134 114"/>',
      erroPonto: [208, 82],
      pontosChave: ["Coordenação simultânea das duas mãos fechando o ângulo de ataque.", "Base enraizada para suportar impacto de arma longa."],
      errosEvitar: ["Expor a cabeça deixando a mão superior baixa."],
      guiaAlinhamento: { titulo: "Barreira Dupla em Linha Vertical", eixo: "M194,48 L194,126", anguloTexto: "Proteção dupla · Base Fudo", corretoNota: "Mãos alinham na vertical aparando a trajetória.", erroNota: "Guarda aberta sem proteção superior." }
    },

    // ==================== EXPANSÃO DO CURRÍCULO SHOTOKAN (+20 BASES = 30) ====================
    {
      id: "musubi-dachi",
      nome: "Musubi-dachi",
      kanji: "結び立ち",
      traducao: "Base de Saudação (Calcanhares Unidos)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/musubi-dachi.jpg",
      faixa: "Iniciante · Todas as Faixas",
      katas: "Saudação (Rei) inicial e final de todos os Katas",
      execucao: "Calcanhares encostados e pontas dos pés abertas a cerca de 45° formando um V; mãos ao lado das coxas em postura de respeito (Rei).",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="68" x2="160" y2="132"/><line x1="156" y1="132" x2="156" y2="202"/><line x1="164" y1="132" x2="164" y2="202"/><path d="M138 202 L160 198 L182 202"/>',
      bracosCorretos: '<line x1="160" y1="88" x2="144" y2="134"/><line x1="160" y1="88" x2="176" y2="134"/>',
      bracosErro: '<line x1="168" y1="94" x2="196" y2="128"/>',
      erroPonto: [160, 200],
      pontosChave: ["Calcanhares juntos sem folga e pontas dos pés simétricas a 45°.", "Ombros relaxados e coluna aprumada."],
      errosEvitar: ["Afastar os calcanhares ou curvar o pescoço antes da inclinação da cintura."],
      guiaAlinhamento: { titulo: "Simetria em V e Eixo de Saudação", eixo: "M160,36 L160,204", anguloTexto: "Pés a 45° · Calcanhares unidos", corretoNota: "Calcanhares juntos e tronco vertical.", erroNota: "Pés desalinhados e joelhos curvados." }
    },
    {
      id: "heiko-dachi",
      nome: "Heiko-dachi",
      kanji: "平行立ち",
      traducao: "Base Paralela (Yoi)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/heiko-dachi.jpg",
      faixa: "Iniciante · Branca",
      katas: "Posição Yoi dos Taikyoku, Heian e maioria dos Katas",
      execucao: "Pés paralelos separados exatamente à largura dos ombros, joelhos soltos e peso dividido 50/50.",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="68" x2="160" y2="132"/><line x1="140" y1="132" x2="140" y2="202"/><line x1="180" y1="132" x2="180" y2="202"/><line x1="132" y1="202" x2="148" y2="202"/><line x1="172" y1="202" x2="188" y2="202"/>',
      bracosCorretos: '<path d="M160 88 L138 118 L146 134"/><path d="M160 88 L182 118 L174 134"/>',
      bracosErro: '<path d="M168 94 L126 126"/>',
      erroPonto: [180, 200],
      pontosChave: ["Pés perfeitamente paralelos (sem abrir para fora).", "Afastamento igual à largura dos ombros."],
      errosEvitar: ["Abrir demais a base ou apontar os dedos para fora."],
      guiaAlinhamento: { titulo: "Largura dos Ombros e Paralelismo", eixo: "M140,132 L140,204", anguloTexto: "50/50 · Pés paralelos", corretoNota: "Alinhamento reto dos ombros aos tornozelos.", erroNota: "Pés abertos ou muito fechados." }
    },
    {
      id: "hachiji-dachi",
      nome: "Hachiji-dachi",
      kanji: "八字立ち",
      traducao: "Base Natural Aberta (Caractere 8)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/hachiji-dachi.jpg",
      faixa: "Iniciante · Branca",
      katas: "Abertura Yoi de Bassai Dai, Kanku Dai e Jion",
      execucao: "Base natural com pés à largura dos ombros e pontas abertas levemente para fora (cerca de 30°–45°), mantendo prontidão.",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="68" x2="160" y2="132"/><line x1="138" y1="132" x2="132" y2="202"/><line x1="182" y1="132" x2="188" y2="202"/><line x1="118" y1="202" x2="136" y2="202"/><line x1="184" y1="202" x2="202" y2="202"/>',
      bracosCorretos: '<path d="M160 88 L138 120 L148 134"/><path d="M160 88 L182 120 L172 134"/>',
      bracosErro: '<path d="M168 94 L204 128"/>',
      erroPonto: [132, 200],
      pontosChave: ["Relaxamento alerta (Zanshin) permitindo mover em qualquer direção.", "Peso bem distribuído na planta dos pés."],
      errosEvitar: ["Travar os joelhos rígidos ou arquear a lombar."],
      guiaAlinhamento: { titulo: "Simetria Natural Shizentai", eixo: "M160,36 L160,204", anguloTexto: "Pés a 30° · Peso 50/50", corretoNota: "Postura equilibrada e respiração tranquila.", erroNota: "Tronco rígido ou peso nos calcanhares." }
    },
    {
      id: "uchihachiji-dachi",
      nome: "Uchi-hachiji-dachi",
      kanji: "内八字立ち",
      traducao: "Base em V Invertido",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/uchihachiji-dachi.jpg",
      faixa: "Iniciante / Intermediário",
      katas: "Base preparatória de Kihon e transição em Hangetsu/Nijushiho",
      execucao: "Pés à largura dos ombros com as pontas viradas para dentro (~30°), contraindo levemente a parte interna das coxas para proteger a linha média.",
      pose: "sanchin",
      bracosCorretos: '<path d="M160 88 L138 118 L150 128"/><path d="M160 88 L182 118 L170 128"/>',
      bracosErro: '<path d="M168 94 L196 122"/>',
      erroPonto: [142, 166],
      pontosChave: ["Joelhos levemente fletidos pressionando para o centro.", "Anca encaixada para a frente."],
      errosEvitar: ["Deixar os joelhos baterem ou girar demais os tornozelos."],
      guiaAlinhamento: { titulo: "Fecho Interno dos Joelhos", eixo: "M160,36 L160,204", anguloTexto: "Dedos para dentro · 50/50", corretoNota: "Tensão interna estável protegendo a região baixa.", erroNota: "Joelhos frouxos ou tronco inclinado." }
    },
    {
      id: "shiko-dachi",
      nome: "Shiko-dachi",
      kanji: "四股立ち",
      traducao: "Base Quadrada (Sumô)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/shiko-dachi.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Variações de abertura em Tekki/Sochin e exercícios de quadril",
      execucao: "Base larga e baixa semelhante ao Kiba-dachi, mas com as pontas dos pés e os joelhos abertos a 45° para fora, alinhados à linha das coxas.",
      pose: "kiba",
      baseCorreta: '<line x1="160" y1="68" x2="160" y2="132"/><path d="M160 132 L106 150 L98 202"/><path d="M160 132 L214 150 L222 202"/><line x1="82" y1="202" x2="104" y2="202"/><line x1="216" y1="202" x2="238" y2="202"/>',
      bracosCorretos: '<path d="M160 88 L130 110 L144 122"/><path d="M160 88 L190 110 L176 122"/>',
      bracosErro: '<path d="M168 94 L200 124"/>',
      erroPonto: [106, 150],
      pontosChave: ["Joelhos apontam exatamente na mesma direção dos dedos dos pés (45°).", "Coluna vertical sem inclinar o peito para a frente."],
      errosEvitar: ["Deixar os joelhos caírem para dentro além dos tornozelos."],
      guiaAlinhamento: { titulo: "Alinhamento Joelho-Pé a 45°", eixo: "M160,36 L160,204", anguloTexto: "Pés 45° para fora · 50/50", corretoNota: "Anca encaixada e centro baixo.", erroNota: "Joelhos colapsando para o centro." }
    },
    {
      id: "moto-dachi",
      nome: "Moto-dachi",
      kanji: "基立ち",
      traducao: "Base Natural Curta de Combate",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/moto-dachi.jpg",
      faixa: "Iniciante · Branca / Amarela",
      katas: "Heian Shodan (transição Tettsui) e Kihon de deslocamento ágil",
      execucao: "Um passo natural à frente (metade do comprimento do Zenkutsu-dachi), joelho dianteiro levemente fletido e calcanhar traseiro apoiado.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="154" y1="68" x2="152" y2="130"/><path d="M152 130 L176 164 L174 202"/><path d="M152 130 L128 202"/><line x1="118" y1="202" x2="138" y2="202"/><line x1="166" y1="202" x2="186" y2="202"/>',
      bracosCorretos: '<path d="M154 88 L194 82"/><path d="M154 88 L134 114"/>',
      bracosErro: '<path d="M162 94 L214 114"/>',
      erroPonto: [174, 198],
      pontosChave: ["Base alta e móvel com 50/50 de peso.", "Ambos os pés apontados para a frente (ou traseiro leve a 15°)."],
      errosEvitar: ["Esticar demais ou levantar o calcanhar de trás."],
      guiaAlinhamento: { titulo: "Passo Natural e Mobilidade 50/50", eixo: "M154,36 L154,204", anguloTexto: "Comprimento curto · 50/50", corretoNota: "Prontidão rápida para avançar ou chutar.", erroNota: "Base dura e calcanhar elevado." }
    },
    {
      id: "renoji-dachi",
      nome: "Renoji-dachi",
      kanji: "レの字立ち",
      traducao: "Base em L",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/renoji-dachi.jpg",
      faixa: "Iniciante / Formação",
      katas: "Transições de postura (Kamae) no Karate-Do Kyohan",
      execucao: "Pé da frente aponta reto à frente e o pé de trás fica perpendicular (90°) alinhado ao calcanhar da frente, formando o caractere kana 'Re'.",
      pose: "kokutsu",
      baseCorreta: '<line x1="162" y1="68" x2="162" y2="132"/><path d="M162 132 L134 166 L132 202"/><path d="M162 132 L182 166 L180 202"/><line x1="122" y1="202" x2="142" y2="202"/><line x1="172" y1="202" x2="194" y2="202"/>',
      bracosCorretos: '<path d="M162 88 L136 112"/><path d="M162 88 L184 114"/>',
      bracosErro: '<path d="M170 94 L124 126"/>',
      erroPonto: [180, 200],
      pontosChave: ["Pés formam um ângulo de 90° com um pé de distância entre eles.", "Peso ligeiramente atrás (60/40) sem fechar os joelhos."],
      errosEvitar: ["Unir os pés perdendo a abertura em L."],
      guiaAlinhamento: { titulo: "Ângulo 90° dos Calcanhares", eixo: "M162,36 L162,204", anguloTexto: "Pés em L · Peso 40/60", corretoNota: "Postura limpa e alerta entre ataques.", erroNota: "Joelhos travados e pé desalinhado." }
    },
    {
      id: "teiji-dachi",
      nome: "Teiji-dachi",
      kanji: "丁字立ち",
      traducao: "Base em T",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/teiji-dachi.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Estudo clássico do Kyohan e transição para defesas laterais",
      execucao: "O calcanhar do pé dianteiro aponta exatamente para o meio (arco) do pé traseiro perpendicular, formando a letra T.",
      pose: "kokutsu",
      baseCorreta: '<line x1="166" y1="68" x2="166" y2="132"/><path d="M166 132 L132 166 L130 202"/><path d="M166 132 L188 166 L186 202"/><line x1="120" y1="202" x2="140" y2="202"/><line x1="174" y1="202" x2="198" y2="202"/>',
      bracosCorretos: '<path d="M166 88 L138 104"/><path d="M166 88 L188 112"/>',
      bracosErro: '<path d="M174 94 L132 122"/>',
      erroPonto: [186, 200],
      pontosChave: ["Prolongamento do pé da frente corta o arco do pé de trás em T.", "Centro estável com leve flexão dos dois joelhos."],
      errosEvitar: ["Desalinhar o calcanhar para fora do arco traseiro."],
      guiaAlinhamento: { titulo: "Interseção em T dos Pés", eixo: "M166,36 L166,204", anguloTexto: "Alinhamento em T · 40/60", corretoNota: "Base compacta para giros e esquivas.", erroNota: "Pé da frente desalinhado." }
    },
    {
      id: "hanmi-zenkutsu-dachi",
      nome: "Hanmi Zenkutsu-dachi",
      kanji: "半身前屈立ち",
      traducao: "Zenkutsu em Posição Diagonal (45°)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/hanmi-zenkutsu-dachi.jpg",
      faixa: "Iniciante · Amarela",
      katas: "Gedan-barai, Age-uke, Soto-uke e Uchi-uke em todos os Katas",
      execucao: "Zenkutsu-dachi mantendo a anca e os ombros abertos em 45° para reduzir a área exposta ao adversário durante a defesa.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L188 134"/><path d="M148 86 L128 114"/>',
      bracosErro: '<path d="M156 92 L212 108"/>',
      erroPonto: [148, 128],
      pontosChave: ["Quadril em diagonal (~45°) sem deixar o joelho dianteiro cair para dentro.", "Calcanhar de trás firme no tatame."],
      errosEvitar: ["Torcer o joelho da frente junto com a rotação da anca."],
      guiaAlinhamento: { titulo: "Anca 45° com Joelho Dianteiro Firme", eixo: "M192,156 L192,204", anguloTexto: "Anca 45° · Peso 60/40", corretoNota: "Joelho fixo sobre o pé enquanto o quadril gira.", erroNota: "Joelho colapsa para dentro ao abrir a anca." }
    },
    {
      id: "gyaku-hanmi-zenkutsu",
      nome: "Gyaku-hanmi Zenkutsu-dachi",
      kanji: "逆半身前屈立ち",
      traducao: "Zenkutsu em Diagonal Inversa",
      grupo: "dachi",
      faixa: "Formação · Faixa Laranja+",
      katas: "Heian Nidan, Heian Sandan, Bassai Dai",
      execucao: "A perna esquerda está à frente enquanto o ombro/anca direita projeta-se para a frente em diagonal inversa (ou vice-versa), preparando Gyaku-zuki ou Uchi-uke inverso.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L204 80"/><path d="M148 86 L126 112"/>',
      bracosErro: '<path d="M156 92 L120 76"/>',
      erroPonto: [192, 166],
      pontosChave: ["Manter a largura dos ombros entre os pés mesmo na rotação inversa.", "Joelho dianteiro estável."],
      errosEvitar: ["Cruzar a linha dos pés ou levantar o calcanhar traseiro."],
      guiaAlinhamento: { titulo: "Torção Inversa Sobre Base Sólida", eixo: "M148,36 L148,204", anguloTexto: "Gyaku-hanmi · 60/40", corretoNota: "Torque acumulado na anca sem perder alinhamento.", erroNota: "Base estreita em linha." }
    },
    {
      id: "shomen-zenkutsu-dachi",
      nome: "Shomen Zenkutsu-dachi",
      kanji: "正面前屈立ち",
      traducao: "Zenkutsu Frontal (Anca Quadrada)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/shomen-zenkutsu-dachi.jpg",
      faixa: "Iniciante · Branca",
      katas: "Oi-zuki e Gyaku-zuki em Taikyoku 1–5 e Heian 1–5",
      execucao: "Zenkutsu-dachi com os quadris e ombros perfeitamente paralelos à linha de ataque (0°), maximizando a penetração frontal dos socos.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L228 86"/><circle cx="232" cy="86" r="5" fill="#F5C400"/><path d="M148 86 L126 114"/>',
      bracosErro: '<path d="M156 92 L214 98"/>',
      erroPonto: [148, 130],
      pontosChave: ["Ambos os ossos do quadril apontam diretamente para a frente.", "Perna de trás completamente estendida empurrando o tatame."],
      errosEvitar: ["Deixar o quadril meio de lado na hora do impacto."],
      guiaAlinhamento: { titulo: "Frontalidade Total (Shomen 0°)", eixo: "M148,86 L240,86", anguloTexto: "Anca 0° · Perna traseira reta", corretoNota: "Toda a massa corporal alinhada atrás do seiken.", erroNota: "Quadril aberto em hanmi durante o soco." }
    },
    {
      id: "kake-ashi-dachi",
      nome: "Kake-ashi-dachi",
      kanji: "掛け足立ち",
      traducao: "Base Cruzada à Frente",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/kake-ashi-dachi.jpg",
      faixa: "Formação / Superior",
      katas: "Deslocamentos cruzados em Tekki 1–3 e Gankaku",
      execucao: "Semelhante à Kosa-dachi, porém a perna livre cruza pela frente apoiando a ponta do pé antes de projetar Fumikomi ou chute lateral.",
      pose: "kosa",
      baseCorreta: '<line x1="158" y1="68" x2="158" y2="132"/><path d="M158 132 L144 166 L146 202"/><path d="M158 132 L182 162 L134 198"/><line x1="136" y1="202" x2="160" y2="202"/>',
      bracosCorretos: '<path d="M158 88 L192 94"/><path d="M158 88 L134 114"/>',
      bracosErro: '<path d="M166 94 L204 116"/>',
      erroPonto: [134, 198],
      pontosChave: ["Perna cruzada à frente mantém mobilidade rápida.", "Centro baixo evitando subir durante o cruzamento."],
      errosEvitar: ["Subir e descer a cabeça ao cruzar as pernas."],
      guiaAlinhamento: { titulo: "Altura Constante no Deslocamento Cruzado", eixo: "M158,36 L158,204", anguloTexto: "Joelho fletido · Altura constante", corretoNota: "Deslocamento plano em Kiba/Kake-ashi.", erroNota: "Oscilação vertical excessiva." }
    },
    {
      id: "kata-ashi-dachi",
      nome: "Kata-ashi-dachi",
      kanji: "片足立ち",
      traducao: "Base em Um Pé Só (Câmara de Chute)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/kata-ashi-dachi.jpg",
      faixa: "Iniciante / Formação",
      katas: "Heian Nidan, Heian Yondan, Heian Godan, Bassai Dai, Nijushiho",
      execucao: "Equilíbrio sobre a perna de base semifletida enquanto a perna atacante eleva o joelho bem alto ao peito em preparação (kake-ashi) para chutar.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 88"/><path d="M126 84 L106 112"/><path d="M126 128 L168 96 L154 134"/>',
      bracosErro: '<path d="M134 128 L156 164"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [168, 128],
      pontosChave: ["Joelho elevado acima da linha da cintura.", "Calcanhar da perna de base colado no tatame."],
      errosEvitar: ["Inclinar o tronco para trás ao levantar o joelho."],
      guiaAlinhamento: { titulo: "Eixo de Apoio e Câmara Alta", eixo: "M126,38 L126,204", anguloTexto: "Joelho alto · Apoio firme", corretoNota: "Postura ereta pronta para disparar Mae, Yoko ou Mawashi-geri.", erroNota: "Joelho baixo e tronco inclinado." }
    },
    {
      id: "iaigoshi-dachi",
      nome: "Iaigoshi-dachi",
      kanji: "居合腰立ち",
      traducao: "Base Baixa Semi-Ajoelhada",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/iaigoshi-dachi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Transições baixas de esquiva e projeção (Unsu / Kanku Dai)",
      execucao: "Base extremamente baixa com o joelho de trás quase tocando o tatame e a perna da frente fletida em ângulo agudo para esquiva rápida ou corte baixo.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="152" y1="96" x2="150" y2="150"/><path d="M150 150 L198 156 L198 202"/><path d="M150 150 L122 186 L96 198"/><line x1="186" y1="202" x2="210" y2="202"/>',
      bracosCorretos: '<path d="M152 110 L212 110"/><path d="M152 110 L130 132"/>',
      bracosErro: '<path d="M160 118 L216 140"/>',
      erroPonto: [122, 192],
      pontosChave: ["Joelho traseiro paira a poucos centímetros do chão sem bater.", "Coluna permanece ereta sem curvar para a frente."],
      errosEvitar: ["Apoiar o peso no chão perdendo impulso de saída."],
      guiaAlinhamento: { titulo: "Centro Baixo com Coluna Ereta", eixo: "M152,68 L152,204", anguloTexto: "Centro baixo · Joelho suspenso", corretoNota: "Agachamento controlado com potência nas coxas.", erroNota: "Tronco tombado sobre a coxa." }
    },
    {
      id: "katahiza-dachi",
      nome: "Kata-hiza-dachi",
      kanji: "片膝立ち",
      traducao: "Base com Um Joelho Apoiado",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/katahiza-dachi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Queda controlada no solo em Kanku Dai e Unsu",
      execucao: "Um joelho apoia firmemente no tatame enquanto a outra perna fica plantada à frente a 90°, estabilizando golpes baixos.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="152" y1="98" x2="152" y2="152"/><path d="M152 152 L202 152 L202 202"/><path d="M152 152 L134 200 L108 200"/><line x1="190" y1="202" x2="214" y2="202"/>',
      bracosCorretos: '<path d="M152 114 L222 134"/><path d="M152 114 L132 134"/>',
      bracosErro: '<path d="M160 120 L214 156"/>',
      erroPonto: [134, 200],
      pontosChave: ["Pé da frente plantado inteiro com canela vertical.", "Tronco alinhado sobre o quadril apoiado."],
      errosEvitar: ["Desabar sobre o joelho sem controlo."],
      guiaAlinhamento: { titulo: "Apoio Triplo Estável no Solo", eixo: "M152,72 L152,204", anguloTexto: "Canela frente 90° · Joelho firme", corretoNota: "Postura baixa controlada sem perda de guarda.", erroNota: "Tronco caído à frente." }
    },
    {
      id: "seiza-dachi",
      nome: "Seiza",
      kanji: "正座",
      traducao: "Postura Formal Ajoelhada (Mokuso)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/seiza-dachi.jpg",
      faixa: "Iniciante · Etiqueta do Dojo",
      katas: "Abertura e encerramento da aula (Mokuso / Rei)",
      execucao: "Sentado sobre os calcanhares com os peitos dos pés estendidos no tatame, joelhos separados a dois punhos e mãos relaxadas sobre as coxas.",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="104" x2="160" y2="160"/><path d="M160 160 L196 196 L142 198"/><line x1="138" y1="200" x2="204" y2="200"/>',
      bracosCorretos: '<path d="M160 120 L182 158"/>',
      bracosErro: '<path d="M168 124 L192 164"/>',
      erroPonto: [160, 146],
      pontosChave: ["Coluna vertical alongada como se um fio puxasse o topo da cabeça.", "Respiração abdominal profunda (Tanden) durante o Mokuso."],
      errosEvitar: ["Curvar os ombros ou sentar com a lombar caída."],
      guiaAlinhamento: { titulo: "Eixo Vertical do Mokuso", eixo: "M160,72 L160,202", anguloTexto: "Coluna ereta · Respiração Tanden", corretoNota: "Equilíbrio sereno entre corpo e mente.", erroNota: "Costas arqueadas e ombros tensos." }
    },
    {
      id: "kiza-dachi",
      nome: "Kiza-dachi",
      kanji: "跪座立ち",
      traducao: "Postura Ajoelhada nos Dedos dos Pés",
      grupo: "dachi",
      faixa: "Iniciante · Etiqueta e Prontidão",
      katas: "Transição entre Seiza e posição de pé em cerimónia",
      execucao: "Semelhante ao Seiza, porém apoiado sobre a ponta dobrada dos dedos dos pés (koshi) pronto para levantar num único tempo.",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="100" x2="160" y2="156"/><path d="M160 156 L194 196 L154 198"/><path d="M154 198 L142 184" stroke="#F5C400"/>',
      bracosCorretos: '<path d="M160 116 L182 154"/>',
      bracosErro: '<path d="M168 124 L196 164"/>',
      erroPonto: [150, 194],
      pontosChave: ["Dedos dos pés firmemente fletidos no tatame.", "Peso centrado sobre os calcanhares."],
      errosEvitar: ["Deixar o tronco oscilar ao levantar."],
      guiaAlinhamento: { titulo: "Prontidão sobre os Dedos (Koshi)", eixo: "M160,72 L160,202", anguloTexto: "Dedos fletidos · Coluna reta", corretoNota: "Transição silenciosa e estável para Musubi-dachi.", erroNota: "Inclinação brusca para a frente." }
    },
    {
      id: "agura-dachi",
      nome: "Agura",
      kanji: "胡坐",
      traducao: "Postura Sentada de Pernas Cruzadas",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/agura-dachi.jpg",
      faixa: "Iniciante · Recuperação e Estudo",
      katas: "Escuta do Sensei no dojo e meditação",
      execucao: "Sentado com as pernas cruzadas confortavelmente à frente, coluna reta e ombros soltos sobre as ancas.",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="108" x2="160" y2="168"/><path d="M160 168 L120 198 L198 198 Z"/>',
      bracosCorretos: '<path d="M160 124 L138 164"/><path d="M160 124 L182 164"/>',
      bracosErro: '<path d="M168 132 L144 172"/>',
      erroPonto: [164, 146],
      pontosChave: ["Bacia alinhada sem arredondar a coluna.", "Mãos apoiadas suavemente nos joelhos."],
      errosEvitar: ["Enrolar as costas para a frente."],
      guiaAlinhamento: { titulo: "Alinhamento Axial Sentado", eixo: "M160,78 L160,202", anguloTexto: "Bacia estável · Coluna longa", corretoNota: "Postura aberta que facilita a respiração.", erroNota: "Coluna curvada comprimindo o abdómen." }
    },
    {
      id: "fuse-gamae",
      nome: "Fuse",
      kanji: "伏せ",
      traducao: "Base Baixa Rente ao Solo",
      grupo: "dachi",
      faixa: "Superior · 1º–3º Dan",
      katas: "Kanku Dai, Kanku Sho, Unsu",
      execucao: "Queda rápida ao solo apoiando as palmas das mãos no tatame enquanto as pernas estendem atrás para esquivar ataques altos e responder com Nukite ou chute.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="196" y1="162" x2="128" y2="188"/><path d="M128 188 L82 200"/><path d="M196 162 L212 200"/><path d="M196 162 L238 178" stroke="#F5C400"/>',
      bracosCorretos: '<circle cx="206" cy="150" r="12" fill="#191613"/>',
      bracosErro: '<path d="M160 156 L120 196"/>',
      erroPonto: [212, 198],
      pontosChave: ["Amortecer a descida com braços firmes sem bater os joelhos.", "Olhar elevado mantendo o alvo no campo de visão."],
      errosEvitar: ["Bater o queixo ou baixar o olhar para o chão."],
      guiaAlinhamento: { titulo: "Esquiva Rente com Olhar Elevado", eixo: "M80,192 L244,168", anguloTexto: "Chakugan à frente · Braços firmes", corretoNota: "Corpo estendido próximo ao tatame pronto para levantar.", erroNota: "Corpo colapsado sem apoio." }
    },
    {
      id: "shizentai-kamae",
      nome: "Shizentai / Jiyu-kamae",
      kanji: "自然体・自由構え",
      traducao: "Base Livre de Guarda (Kumite)",
      grupo: "dachi",
      ilustracaoUrl: "assets/ilustracoes/bases/shizentai-kamae.jpg",
      faixa: "Iniciante / Competição",
      katas: "Aplicação de Bunkai e transição para Kumite",
      execucao: "Base natural semiflexionada em 45° com pés separados à largura de combate, calcanhares leves e guarda ativa pronta para atacar ou esquivar.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="154" y1="68" x2="152" y2="132"/><path d="M152 132 L182 164 L180 202"/><path d="M152 132 L122 164 L120 202"/><line x1="110" y1="202" x2="130" y2="202"/><line x1="172" y1="202" x2="192" y2="202"/>',
      bracosCorretos: '<path d="M154 88 L192 84 L204 68"/><path d="M154 88 L174 102 L184 88"/>',
      bracosErro: '<path d="M162 94 L132 134"/>',
      erroPonto: [194, 78],
      pontosChave: ["Joelhos elásticos (sem travar) para resposta instantânea.", "Guarda alta protegendo queixo e plexo."],
      errosEvitar: ["Abaixar os braços ou deixar os pés pesados."],
      guiaAlinhamento: { titulo: "Elasticidade 50/50 e Guarda Alta", eixo: "M154,36 L154,204", anguloTexto: "Base móvel · Guarda fechada", corretoNota: "Equilíbrio dinâmico pronto para Kizami ou Gyaku.", erroNota: "Guarda baixa e pernas esticadas." }
    },

    // ==================== EXPANSÃO ATAQUES DE BRAÇOS (+16 = 30) ====================
    {
      id: "choku-zuki",
      nome: "Choku-zuki",
      kanji: "直突き",
      traducao: "Soco Direto Estático",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/choku-zuki.jpg",
      faixa: "Iniciante · Branca",
      katas: "Exercício base em Kiba-dachi / Heiko-dachi",
      execucao: "Soco reto partindo do quadril até o eixo central mantendo a base fixa (sem deslocamento dos pés), alternando esquerdo e direito com hikite firme.",
      pose: "heisoku",
      baseCorreta: '<line x1="160" y1="68" x2="160" y2="132"/><line x1="142" y1="132" x2="142" y2="202"/><line x1="178" y1="132" x2="178" y2="202"/>',
      bracosCorretos: '<path d="M160 88 L234 88"/><circle cx="238" cy="88" r="5" fill="#F5C400"/><path d="M160 88 L136 112"/>',
      bracosErro: '<path d="M168 94 L222 72"/>',
      erroPonto: [222, 72],
      pontosChave: ["Rotação do antebraço apenas nos últimos 20% do trajeto.", "Ombros sempre relaxados e baixos."],
      errosEvitar: ["Girar o punho cedo demais ou abrir o cotovelo."],
      guiaAlinhamento: { titulo: "Linha Reta ao Plexo (Chudan)", eixo: "M160,88 L248,88", anguloTexto: "Hikite firme · Trajeto reto", corretoNota: "Seiken alinha no centro sem elevar o ombro.", erroNota: "Ombro tenso e punho alto." }
    },
    {
      id: "sanbon-zuki",
      nome: "Sanbon-zuki",
      kanji: "三本突き",
      traducao: "Sequência Tripla de Socos",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/sanbon-zuki.jpg",
      faixa: "Iniciante · Amarela / Laranja",
      katas: "Jion, Kihon de Exame",
      execucao: "Três socos seguidos na mesma cadência sem pausa longa: primeiro Jodan (rosto) seguido de dois Chudan (plexo) com forte rotação da anca.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L234 64"/><path d="M148 90 L236 90"/><circle cx="238" cy="64" r="4" fill="#F5C400"/><circle cx="240" cy="90" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M156 92 L214 92"/>',
      erroPonto: [214, 92],
      pontosChave: ["Ritmo 1 — 2-3 claro e explosivo.", "Manter a altura do corpo constante entre os 3 socos."],
      errosEvitar: ["Subir e descer o tronco ou encurtar o 3º soco."],
      guiaAlinhamento: { titulo: "Cadência Jodan + Chudan + Chudan", eixo: "M148,90 L248,90", anguloTexto: "Ritmo 1 · 2-3 sem oscilar", corretoNota: "Extensão completa nos três impactos.", erroNota: "Braços encurtados na sequência." }
    },
    {
      id: "ren-zuki",
      nome: "Ren-zuki",
      kanji: "連突き",
      traducao: "Dois Socos Alternados Contínuos",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/ren-zuki.jpg",
      faixa: "Iniciante · Amarela",
      katas: "Kihon e sequências rápidas de Heian/Kanku",
      execucao: "Dois socos alternados seguidos (Jodan com o braço da frente + Chudan com o braço inverso) aproveitando o recuo da anca.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L230 68"/><path d="M148 92 L236 96"/><circle cx="234" cy="68" r="4" fill="#F5C400"/><circle cx="240" cy="96" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M156 92 L206 106"/>',
      erroPonto: [206, 106],
      pontosChave: ["O retorno do 1º braço impulsiona a saída do 2º (ação e reação).", "Foco visual único no eixo central."],
      errosEvitar: ["Fazer pausa morta entre os dois golpes."],
      guiaAlinhamento: { titulo: "Ação e Reação Contínua", eixo: "M148,88 L248,88", anguloTexto: "2 tempos ligados · Koshi ativo", corretoNota: "Puxada do hikite acelera o segundo golpe.", erroNota: "Golpes desconectados e lentos." }
    },
    {
      id: "maete-zuki",
      nome: "Maete-zuki",
      kanji: "前手突き",
      traducao: "Soco com a Mão da Frente",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/maete-zuki.jpg",
      faixa: "Iniciante / Combate",
      katas: "Aplicação direta de Kihon e Bunkai de Heian",
      execucao: "A partir da base de guarda, estende-se o punho dianteiro diretamente ao alvo avançando levemente o pé da frente (yori-ashi).",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L240 80"/><circle cx="244" cy="80" r="5" fill="#F5C400"/><path d="M148 88 L178 102"/>',
      bracosErro: '<path d="M156 92 L210 92"/>',
      erroPonto: [210, 92],
      pontosChave: ["Disparo direto sem recuar a mão antes.", "A mão traseira mantém guarda alta."],
      errosEvitar: ["Baixar a guarda traseira ao socar."],
      guiaAlinhamento: { titulo: "Disparo Sem Telegrafar", eixo: "M148,80 L252,80", anguloTexto: "Linha reta · Sem recuo prévio", corretoNota: "Saída limpa direto da guarda.", erroNota: "Puxar o punho atrás denunciando o golpe." }
    },
    {
      id: "tobikomi-zuki",
      nome: "Tobikomi-zuki",
      kanji: "飛び込み突き",
      traducao: "Soco em Avanço Explosivo (Mergulho)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/tobikomi-zuki.jpg",
      faixa: "Formação / Avançado",
      katas: "Empi, Kanku Sho e entradas longas de Bunkai",
      execucao: "Impulso rápido da perna traseira projetando todo o corpo para a frente num salto rasante enquanto o punho penetra o alvo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L246 78"/><circle cx="250" cy="78" r="6" fill="#F5C400"/><path d="M148 86 L124 114"/>',
      bracosErro: '<path d="M156 90 L214 66"/>',
      erroPonto: [192, 198],
      pontosChave: ["Empuxo horizontal pela perna de trás sem saltar alto para cima.", "Pé dianteiro e punho cravam juntos no solo."],
      errosEvitar: ["Saltar para cima perdendo velocidade horizontal."],
      guiaAlinhamento: { titulo: "Projeção Horizontal da Base", eixo: "M96,200 L250,78", anguloTexto: "Empuxo rasante · Kime na chegada", corretoNota: "Trajeto direto cobrindo longa distância.", erroNota: "Salto vertical lento." }
    },
    {
      id: "gyaku-zuki-gedan",
      nome: "Gyaku-zuki Gedan",
      kanji: "逆突き下段",
      traducao: "Soco Contrário Nível Baixo",
      grupo: "ataques-bracos",
      faixa: "Formação · Faixa Verde+",
      katas: "Bassai Dai, Sochin, Gojushiho Dai",
      execucao: "Gyaku-zuki direcionado abaixo da linha da cintura mantendo a coluna reta sem inclinar o tronco para alcançar o nível baixo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 88 L228 134"/><circle cx="232" cy="136" r="5" fill="#F5C400"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 96 L216 154"/>',
      erroPonto: [156, 96],
      pontosChave: ["Baixar o centro pelas pernas fletidas, não dobrando as costas.", "Forte torque da anca."],
      errosEvitar: ["Curvar a coluna para a frente."],
      guiaAlinhamento: { titulo: "Coluna Ereta com Mira Baixa", eixo: "M148,36 L148,204", anguloTexto: "Mira Gedan · Tronco vertical", corretoNota: "Braço desce enquanto a coluna permanece reta.", erroNota: "Tronco curvado sobre o joelho." }
    },
    {
      id: "ippon-ken",
      nome: "Ippon-ken",
      kanji: "一本拳",
      traducao: "Soco com Nó do Indicador",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/ippon-ken.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Hangetsu, Unsu, Gojushiho",
      execucao: "Punho fechado projetando a segunda falange do dedo indicador apoiada firmemente pelo polegar para atingir pontos vitais estreitos.",
      pose: "hangetsu",
      bracosCorretos: '<path d="M156 88 L234 84"/><circle cx="238" cy="84" r="4" fill="#F5C400"/><path d="M156 88 L134 114"/>',
      bracosErro: '<path d="M164 94 L222 98"/>',
      erroPonto: [232, 92],
      pontosChave: ["Polegar pressiona fortemente a lateral do indicador travando o nó.", "Pulso perfeitamente alinhado."],
      errosEvitar: ["Deixar o indicador solto sem trava do polegar."],
      guiaAlinhamento: { titulo: "Alinhamento do Nó do Indicador", eixo: "M156,84 L248,84", anguloTexto: "Nó travado · Pulso reto", corretoNota: "Impacto concentrado em ponto pequeno.", erroNota: "Dedo frouxo com risco de torção." }
    },
    {
      id: "nakadaka-ken",
      nome: "Nakadaka-ippon-ken",
      kanji: "中高一本拳",
      traducao: "Soco com Nó do Dedo Médio",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/nakadaka-ken.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Variações de atemi em Bunkai e Kyohan",
      execucao: "Projeta a articulação do dedo médio um passo à frente dos demais nós, travada pelos dedos vizinhos e pelo polegar.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L236 86"/><circle cx="240" cy="86" r="4" fill="#F5C400"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L220 96"/>',
      erroPonto: [232, 92],
      pontosChave: ["Dedo médio travado pelos dedos indicador e anelar.", "Pulso firme no eixo do antebraço."],
      errosEvitar: ["Dobrar o pulso para baixo ao golpear."],
      guiaAlinhamento: { titulo: "Trava do Dedo Médio e Pulso Firme", eixo: "M148,86 L248,86", anguloTexto: "Nó médio travado · Eixo reto", corretoNota: "Pressão firme no eixo central do punho.", erroNota: "Pulso quebrado." }
    },
    {
      id: "hiraken",
      nome: "Hiraken",
      kanji: "平拳",
      traducao: "Soco com os Nós Planos (Meio-Punho)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/hiraken.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Aplicações de Kanku Dai / Gojushiho e Kyohan",
      execucao: "Os quatro dedos dobram apenas até a segunda falange apoiados na palma, atingindo com a linha plana dos nós médios (ideal para costelas e lábio superior).",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L232 82"/><rect x="232" y="77" width="8" height="10" fill="#F5C400"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L222 104"/>',
      erroPonto: [228, 100],
      pontosChave: ["Polegar bem colado à lateral da palma.", "Linha dos quatro nós alinhada na horizontal."],
      errosEvitar: ["Deixar os dedos abertos no momento do contato."],
      guiaAlinhamento: { titulo: "Linha Plana dos 4 Nós", eixo: "M148,82 L248,82", anguloTexto: "Meio-punho compacto", corretoNota: "Superfície plana firme e pulso alinhado.", erroNota: "Dedos relaxados." }
    },
    {
      id: "shuto-uchi-soto",
      nome: "Shuto-uchi (Soto-mawashite)",
      kanji: "手刀打ち・外回し",
      traducao: "Faca da Mão de Fora para Dentro",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/shuto-uchi-soto.jpg",
      faixa: "Iniciante / Formação",
      katas: "Heian Nidan, Bassai Dai, Kanku Dai, Jion",
      execucao: "Prepara a mão aberta próxima à orelha do mesmo lado e chicoteia em arco horizontal de fora para dentro atingindo pescoço ou têmpora com o bordo ulnar.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L196 76 L234 72"/><line x1="230" y1="72" x2="246" y2="72" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L224 106"/>',
      erroPonto: [224, 106],
      pontosChave: ["Dedos juntos e esticados com polegar recolhido à palma.", "Rotação do antebraço no último instante com palma para cima."],
      errosEvitar: ["Abrir os dedos ou deixar o polegar solto."],
      guiaAlinhamento: { titulo: "Arco Horizontal ao Pescoço", eixo: "M148,72 L252,72", anguloTexto: "Altura Jodan · Bordo ulnar", corretoNota: "Corte horizontal firme usando rotação da anca.", erroNota: "Trajeto descendente sem precisão." }
    },
    {
      id: "shuto-uchi-uchi",
      nome: "Shuto-uchi (Uchi-mawashite)",
      kanji: "手刀打ち・内回し",
      traducao: "Faca da Mão de Dentro para Fora",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/shuto-uchi-uchi.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Heian Shodan (variações Bunkai), Bassai Dai, Chinte",
      execucao: "Mão prepara no ombro oposto e chicoteia de dentro para fora com palma voltada para baixo, atingindo lateral do pescoço.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L188 94 L236 74"/><line x1="232" y1="74" x2="248" y2="74" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L214 58"/>',
      erroPonto: [214, 58],
      pontosChave: ["Cotovelo conduz o chicote sem subir o ombro.", "Palma vira para baixo no impacto."],
      errosEvitar: ["Bater com o antebraço esticado sem chicote."],
      guiaAlinhamento: { titulo: "Chicote de Dentro para Fora", eixo: "M148,74 L254,74", anguloTexto: "Palma para baixo · Kime rápido", corretoNota: "Velocidade de chicote com ombro relaxado.", erroNota: "Braço travado e alto." }
    },
    {
      id: "haito-uchi",
      nome: "Haito-uchi",
      kanji: "背刀打ち",
      traducao: "Golpe com Sabre Interno da Mão",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/haito-uchi.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Nidan (Bunkai), Bassai Dai, Kanku Dai, Unsu",
      execucao: "Ataque em chicote horizontal atingindo com o bordo interno da mão (lado do indicador) enquanto o polegar fica dobrado firmemente sob a palma.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L204 94 L236 76"/><circle cx="236" cy="76" r="5" fill="#F5C400"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L224 106"/>',
      erroPonto: [232, 76],
      pontosChave: ["Esconder completamente o polegar na palma para não fraturar.", "Rotação ampla da anca acompanhando o arco."],
      errosEvitar: ["Deixar o polegar apontado para fora no impacto."],
      guiaAlinhamento: { titulo: "Arco Interno com Polegar Protegido", eixo: "M148,76 L246,76", anguloTexto: "Polegar oculto · Trajeto circular", corretoNota: "Bordo interno firme e alinhado.", erroNota: "Polegar exposto no choque." }
    },
    {
      id: "haishu-uchi",
      nome: "Haishu-uchi",
      kanji: "背手打ち",
      traducao: "Golpe com Dorso da Mão Aberta",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/haishu-uchi.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Tekki Shodan/Nidan, Bassai Sho, Empi",
      execucao: "Chicote rápido atingindo têmpora, costelas ou rosto com as costas da mão aberta e dedos firmemente unidos.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L226 76"/><line x1="224" y1="68" x2="228" y2="84" stroke="#F5C400" stroke-width="4"/><path d="M160 88 L136 112"/>',
      bracosErro: '<path d="M168 94 L222 108"/>',
      erroPonto: [222, 108],
      pontosChave: ["Dedos colados e pulso estendido sem frouxidão.", "Retorno ágil em hikite após o estalo."],
      errosEvitar: ["Abanar a mão frouxa como tapa sem estrutura."],
      guiaAlinhamento: { titulo: "Estalo Estruturado do Dorso da Mão", eixo: "M160,76 L240,76", anguloTexto: "Dedos unidos · Recolha rápida", corretoNota: "Chicote seco mantendo postura em Kiba-dachi.", erroNota: "Mão frouxa e ombro elevado." }
    },
    {
      id: "hasami-uchi",
      nome: "Hasami-uchi",
      kanji: "鋏打ち",
      traducao: "Golpe Duplo em Tesoura",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/hasami-uchi.jpg",
      faixa: "Superior · 2º Dan",
      katas: "Chinte, Tekki Sandan",
      execucao: "Os dois braços fecham simultaneamente das laterais para o centro em forma de tesoura (com martelos Tettsui ou facas da mão Shuto) golpeando têmporas ou orelhas.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L196 68 L224 80"/><path d="M148 92 L196 106 L224 88"/><circle cx="224" cy="84" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M156 90 L214 66"/><path d="M156 96 L210 128"/>',
      erroPonto: [216, 120],
      pontosChave: ["Convergência simétrica das duas mãos para o ponto central.", "Ombros baixos ao fechar a tesoura."],
      errosEvitar: ["Deixar os braços chegarem fora de tempo ou desalinhados."],
      guiaAlinhamento: { titulo: "Convergência Simétrica ao Centro", eixo: "M148,84 L236,84", anguloTexto: "Pinça simultânea · Eixo central", corretoNota: "Duas forças encontram-se no alvo central.", erroNota: "Golpe assimétrico aberto." }
    },
    {
      id: "ushiro-empi-uchi",
      nome: "Ushiro-empi-uchi",
      kanji: "後ろ猿臂打ち",
      traducao: "Cotovelada para Trás",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/ushiro-empi-uchi.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Heian Sandan, Bassai Dai, Jion",
      execucao: "Puxa o braço com força para trás mantendo o antebraço colado e a palma voltada para baixo/fora, atingindo atrás com a ponta do cotovelo.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L114 88 L138 106"/><circle cx="110" cy="88" r="6" fill="#F5C400"/><path d="M160 88 L186 112"/>',
      bracosErro: '<path d="M168 94 L126 118"/>',
      erroPonto: [126, 118],
      pontosChave: ["Olhar na direção do golpe por cima do ombro antes de bater.", "Cotovelo na altura exata do plexo."],
      errosEvitar: ["Deixar o cotovelo apontado para baixo ou esquecer de olhar atrás."],
      guiaAlinhamento: { titulo: "Vetor Reto para Trás + Chakugan", eixo: "M104,88 L168,88", anguloTexto: "Altura chudan · Olhar atrás", corretoNota: "Trajeto paralelo ao tatame com energia do quadril.", erroNota: "Cotovelo caído sem alinhamento." }
    },
    {
      id: "age-empi-uchi",
      nome: "Age-empi-uchi",
      kanji: "上げ猿臂打ち",
      traducao: "Cotovelada Ascendente (Tate-empi)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/age-empi-uchi.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Yondan, Bassai Dai, Nijushiho",
      execucao: "Sobe o cotovelo verticalmente raspando pelo centro do corpo com o punho junto ao ombro, golpeando o queixo de baixo para cima.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L188 64 L164 48"/><circle cx="188" cy="64" r="6" fill="#F5C400"/><path d="M148 88 L128 114"/>',
      bracosErro: '<path d="M156 92 L206 106"/>',
      erroPonto: [206, 106],
      pontosChave: ["Ponta do cotovelo sobe na vertical à frente do rosto.", "Impulso acompanhado pela extensão das pernas."],
      errosEvitar: ["Abrir o cotovelo para o lado em vez de subir vertical."],
      guiaAlinhamento: { titulo: "Subida Vertical ao Queixo", eixo: "M188,120 L188,48", anguloTexto: "Trajeto vertical · Punho junto ao ombro", corretoNota: "Cotovelo sobe fechado em linha reta.", erroNota: "Cotovelo aberto na lateral." }
    },

    // ==================== EXPANSÃO ATAQUES DE PERNAS (+22 = 30) ====================
    {
      id: "mae-geri-keage",
      nome: "Mae-geri Keage",
      kanji: "前蹴り蹴上げ",
      traducao: "Chute Frontal Chicoteado",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/mae-geri-keage.jpg",
      faixa: "Iniciante · Branca / Amarela",
      katas: "Taikyoku Godan, Heian Nidan, Jion",
      execucao: "Chute frontal rápido tipo chicote usando a articulação do joelho como dobradiça; sobe, toca o alvo com koshi e recolhe no mesmo instante.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L160 88"/><path d="M126 84 L106 112"/><path d="M126 128 L168 96 L222 68"/><circle cx="226" cy="66" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L206 126"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [206, 126],
      pontosChave: ["Joelho sobe alto antes da extensão em chicote.", "Recolha rápida antes de pousar."],
      errosEvitar: ["Empurrar o chute deixando a perna pesada."],
      guiaAlinhamento: { titulo: "Chicote Elástico do Joelho", eixo: "M126,38 L126,204", anguloTexto: "Ação rápida · Recolha Hiki-ashi", corretoNota: "Tronco vertical e recolha imediata.", erroNota: "Perna esticada sem dobra prévia." }
    },
    {
      id: "mae-geri-kekomi",
      nome: "Mae-geri Kekomi",
      kanji: "前蹴り蹴込み",
      traducao: "Chute Frontal Penetrante",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/mae-geri-kekomi.jpg",
      faixa: "Iniciante / Formação",
      katas: "Bassai Dai, Sochin, Hangetsu",
      execucao: "Chute frontal empurrado com penetração profunda da anca na horizontal, atingindo o abdómen com koshi ou calcanhar.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 88"/><path d="M126 84 L104 112"/><path d="M126 128 L236 116"/><line x1="236" y1="106" x2="236" y2="126" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L210 88"/>',
      baseErro: '<line x1="104" y1="76" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [104, 76],
      pontosChave: ["Anca projeta para a frente na extensão final.", "Pé de base mantém o calcanhar colado ao tatame."],
      errosEvitar: ["Tombar as costas para trás ao empurrar."],
      guiaAlinhamento: { titulo: "Empuxo Horizontal da Anca", eixo: "M126,118 L246,118", anguloTexto: "Penetração reta · Apoio firme", corretoNota: "Eixo horizontal atravessando o alvo.", erroNota: "Tronco inclinado atrás." }
    },
    {
      id: "mae-geri-kizami",
      nome: "Kizami Mae-geri",
      kanji: "刻み前蹴り",
      traducao: "Chute Frontal com a Perna da Frente",
      grupo: "ataques-pernas",
      faixa: "Formação · Faixa Verde+",
      katas: "Bunkai de Heian Sandan e combate Shotokan",
      execucao: "Transfere o peso rapidamente para a perna de trás e dispara o Mae-geri com a perna dianteira sem telegrafar passo prévio.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 82"/><path d="M126 128 L174 102 L228 98"/><circle cx="232" cy="98" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L206 138"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [126, 200],
      pontosChave: ["Perna de trás assume o peso suavemente sem salto visível.", "Disparo curto e imediato."],
      errosEvitar: ["Denunciar o chute levantando o corpo antes."],
      guiaAlinhamento: { titulo: "Transferência Rápida sem Oscilar", eixo: "M126,38 L126,204", anguloTexto: "Perna da frente · Sem telegrafo", corretoNota: "Altura constante no disparo.", erroNota: "Salto prévio denunciando o chute." }
    },
    {
      id: "mawashi-geri-jodan",
      nome: "Mawashi-geri Jodan",
      kanji: "回し蹴り上段",
      traducao: "Chute Circular Alto",
      grupo: "ataques-pernas",
      faixa: "Formação / Avançado",
      katas: "Aplicações de Kanku Dai, Unsu e Kumite",
      execucao: "Mawashi-geri elevado até a altura da cabeça rodando amplamente o pé de apoio (180°) e mantendo o joelho acima da linha da anca.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 76"/><path d="M126 128 L174 82 L228 52"/><circle cx="232" cy="50" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L204 102"/>',
      baseErro: '<line x1="98" y1="84" x2="124" y2="132"/><line x1="124" y1="132" x2="124" y2="202"/>',
      erroPonto: [124, 200],
      pontosChave: ["Pivô completo do pé de base liberando a rotação da anca.", "Guarda alta protegendo o rosto."],
      errosEvitar: ["Abrir os braços ou travar o pé de apoio."],
      guiaAlinhamento: { titulo: "Pivô 180° e Plano Alto", eixo: "M126,128 L236,48", anguloTexto: "Alvo Jodan · Guarda fechada", corretoNota: "Rotação livre sem torção no joelho de base.", erroNota: "Tronco caído e braços abertos." }
    },
    {
      id: "mawashi-geri-kizami",
      nome: "Kizami Mawashi-geri",
      kanji: "刻み回し蹴り",
      traducao: "Chute Circular com Perna da Frente",
      grupo: "ataques-pernas",
      faixa: "Formação · Faixa Azul+",
      katas: "Combate Shotokan e Bunkai de curta distância",
      execucao: "Aproximando o pé traseiro em Yori-ashi, eleva imediatamente o joelho dianteiro na lateral chicoteando o peito do pé ao alvo.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L162 82"/><path d="M126 128 L174 90 L224 76"/><circle cx="228" cy="74" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L202 126"/>',
      baseErro: '<line x1="110" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [174, 90],
      pontosChave: ["Joelho sobe dobrado bem perto do corpo.", "Impacto surpresa com o peito do pé (haisoku)."],
      errosEvitar: ["Arrastar a perna esticada de baixo."],
      guiaAlinhamento: { titulo: "Chicote Curto da Perna Dianteira", eixo: "M126,38 L126,204", anguloTexto: "Yori-ashi + Chicote", corretoNota: "Guarda alta e recolha rápida à frente.", erroNota: "Chute lento e aberto." }
    },
    {
      id: "ushiro-geri",
      nome: "Ushiro-geri",
      kanji: "後ろ蹴り",
      traducao: "Chute para Trás",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/ushiro-geri.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Aplicações de Kanku Dai, Jion e Kumite",
      execucao: "Olha por cima do ombro (chakugan), puxa o joelho ao peito e estende o calcanhar diretamente para trás como um coice em linha reta.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L154 90"/><path d="M126 128 L56 120"/><line x1="54" y1="108" x2="54" y2="130" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L66 154"/>',
      baseErro: '<line x1="146" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [68, 126],
      pontosChave: ["Olhar sempre para o alvo antes de disparar o chute.", "Joelho raspa rente à perna de apoio mantendo os dedos para baixo."],
      errosEvitar: ["Abrir o joelho para fora transformando em Yoko-geri."],
      guiaAlinhamento: { titulo: "Linha Reta Traseira e Dedos para Baixo", eixo: "M46,122 L152,122", anguloTexto: "Olhar atrás · Trajeto linear", corretoNota: "Calcanhar sai direto do centro do corpo.", erroNota: "Chute aberto para a lateral." }
    },
    {
      id: "ushiro-geri-kekomi",
      nome: "Ushiro-geri Kekomi (Giratório)",
      kanji: "後ろ蹴り蹴込み",
      traducao: "Chute Giratório Penetrante para Trás",
      grupo: "ataques-pernas",
      faixa: "Superior · Faixa Castanha+",
      katas: "Transições giratórias de defesa contra ataque pelas costas",
      execucao: "Gira pelas costas alinhando a visão ao alvo no meio do giro e dispara o calcanhar reto em penetração profunda.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L156 84"/><path d="M126 128 L44 104"/><line x1="42" y1="94" x2="42" y2="114" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L64 82"/>',
      baseErro: '<line x1="146" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [126, 200],
      pontosChave: ["Cabeça gira primeiro que a perna para travar a mira.", "Recolha rápida à frente para não cair desequilibrado."],
      errosEvitar: ["Girar às cegas sem confirmar o alvo com os olhos."],
      guiaAlinhamento: { titulo: "Giro sobre o Eixo e Calcanhar Reto", eixo: "M38,104 L148,104", anguloTexto: "Visão antes do chute", corretoNota: "Penetração reta na linha central.", erroNota: "Giro descontrolado." }
    },
    {
      id: "ura-mawashi-geri",
      nome: "Ura-mawashi-geri",
      kanji: "裏回し蹴り",
      traducao: "Chute Gancho Circular Invertido",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/ura-mawashi-geri.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Kumite avançado e variações de ataque alto",
      execucao: "Sobe o joelho cruzando à frente como se fosse Mawashi-geri, mas chicoteia a perna de dentro para fora atingindo a lateral do rosto com a planta/calcanhar.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 80"/><path d="M126 128 L178 72 L226 64"/><circle cx="226" cy="64" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L206 112"/>',
      baseErro: '<line x1="100" y1="84" x2="124" y2="132"/><line x1="124" y1="132" x2="124" y2="202"/>',
      erroPonto: [220, 68],
      pontosChave: ["Forte flexão do joelho no retorno varrendo em gancho.", "Pé de apoio gira permitindo o arco completo."],
      errosEvitar: ["Chutar baixo ou sem dobrar o joelho no momento do gancho."],
      guiaAlinhamento: { titulo: "Chicote de Gancho Alto", eixo: "M126,64 L238,64", anguloTexto: "Arco reverso · Impacto calcanhar", corretoNota: "Varredura rápida acima da guarda adversária.", erroNota: "Perna pesada caindo antes do alvo." }
    },
    {
      id: "ushiro-ura-mawashi",
      nome: "Ushiro Ura-mawashi-geri",
      kanji: "後ろ裏回し蹴り",
      traducao: "Chute Giratório em Gancho pelas Costas",
      grupo: "ataques-pernas",
      faixa: "Superior · Faixa Preta",
      katas: "Técnica avançada de competição Shotokan",
      execucao: "Gira 180° pelas costas mantendo a perna estendida num grande arco horizontal varrendo com o calcanhar à altura da cabeça.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L156 80"/><path d="M126 128 L52 62"/><circle cx="50" cy="62" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L64 114"/>',
      baseErro: '<line x1="146" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [56, 68],
      pontosChave: ["Giro contínuo dos ombros puxando a cabeça primeiro.", "Fecho rápido do joelho após passar pelo alvo."],
      errosEvitar: ["Deixar o tronco cair para baixo durante a rotação."],
      guiaAlinhamento: { titulo: "Rotação Axial com Cabeça Nivelada", eixo: "M126,38 L126,204", anguloTexto: "Giro 360° · Arco horizontal", corretoNota: "Plano alto limpo sem perder o centro.", erroNota: "Desequilíbrio na aterrissagem." }
    },
    {
      id: "kakato-otoshi",
      nome: "Kakato-otoshi (Mae-kakato-geri)",
      kanji: "踵落とし",
      traducao: "Chute Descendente em Machado",
      grupo: "ataques-pernas",
      faixa: "Superior · Faixa Castanha+",
      katas: "Variações de ataque sobre a guarda (Bunkai)",
      execucao: "Eleva a perna esticada bem alto à frente e desce como um machado esmagando clavícula, ombro ou rosto com o calcanhar.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 84"/><path d="M126 128 L188 46 L216 92"/><circle cx="216" cy="96" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L206 146"/>',
      baseErro: '<line x1="108" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [216, 96],
      pontosChave: ["Puxar os dedos para cima expondo o calcanhar rígido.", "Aceleração explosiva na descida vertical."],
      errosEvitar: ["Bater com a panturrilha relaxada em vez do calcanhar."],
      guiaAlinhamento: { titulo: "Descida Vertical do Calcanhar", eixo: "M216,44 L216,136", anguloTexto: "Impacto vertical · Calcanhar duro", corretoNota: "Subida fluida e queda pesada.", erroNota: "Perna baixa sem altura de queda." }
    },
    {
      id: "sokuto-geri-gedan",
      nome: "Kansetsu-geri (Sokuto Gedan)",
      kanji: "関節蹴り",
      traducao: "Chute Lateral na Articulação (Joelho)",
      grupo: "ataques-pernas",
      faixa: "Superior · Defesa Pessoal / Bunkai",
      katas: "Bunkai de Bassai Dai, Tekki e Gankaku",
      execucao: "Yoko-geri Kekomi baixo direcionado em ângulo descendente contra a lateral ou frente do joelho adversário usando a faca do pé.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 84"/><path d="M126 128 L224 166"/><line x1="224" y1="158" x2="224" y2="174" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L196 184"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [224, 166],
      pontosChave: ["Faca do pé (sokuto) rígida descendo em diagonal.", "Perna de apoio estável sem curvar."],
      errosEvitar: ["Chutar com a ponta dos dedos em vez do bordo externo."],
      guiaAlinhamento: { titulo: "Vetor Descendente na Articulação", eixo: "M126,128 L234,170", anguloTexto: "Alvo Gedan · Sokuto", corretoNota: "Corte baixo potente e rápido.", erroNota: "Alcance curto sem extensão." }
    },
    {
      id: "kin-geri",
      nome: "Kin-geri",
      kanji: "金蹴り",
      traducao: "Chute Baixo com Peito do Pé",
      grupo: "ataques-pernas",
      faixa: "Iniciante / Defesa Pessoal",
      katas: "Aplicações de curta distância no Kyohan",
      execucao: "Chute ascendente rápido com o peito do pé esticado diretamente de baixo para cima visando a região baixa central.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L160 88"/><path d="M126 128 L174 148 L216 132"/><circle cx="218" cy="132" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L194 172"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [218, 132],
      pontosChave: ["Joelho sobe ligeiramente antes do chicote curto.", "Guarda superior permanece fechada."],
      errosEvitar: ["Olhar para baixo abrindo o rosto."],
      guiaAlinhamento: { titulo: "Chicote Curto com Guarda Alta", eixo: "M126,38 L126,204", anguloTexto: "Peito do pé · Rápido", corretoNota: "Postura ereta sem denunciar o ataque.", erroNota: "Inclinar o corpo para a frente." }
    },
    {
      id: "soto-mikazuki-geri",
      nome: "Ura-mikazuki-geri (Soto)",
      kanji: "裏三日月蹴り",
      traducao: "Chute Crescente de Dentro para Fora",
      grupo: "ataques-pernas",
      faixa: "Superior · Faixa Preta",
      katas: "Variações de varredura e abertura de guarda",
      execucao: "Sobe a perna em arco invertido de dentro para fora atingindo com o bordo externo do pé para abrir braços ou atingir a cabeça.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 84"/><path d="M126 128 L178 96 L216 74"/><circle cx="216" cy="74" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L188 148"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [212, 78],
      pontosChave: ["Trajeto amplo abrindo a anca para fora.", "Tronco firme sobre a perna de apoio."],
      errosEvitar: ["Dobrar a cintura deixando a perna baixa."],
      guiaAlinhamento: { titulo: "Arco Externo em Meia-Lua", eixo: "M126,38 L126,204", anguloTexto: "Bordo externo · Arco amplo", corretoNota: "Elevação controlada mantendo o eixo.", erroNota: "Queda lateral do tronco." }
    },
    {
      id: "tobi-mae-geri",
      nome: "Tobi Mae-geri",
      kanji: "飛び前蹴り",
      traducao: "Chute Frontal Voador",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/tobi-mae-geri.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Kanku Dai (Nidan-geri), técnica aérea Shotokan",
      execucao: "Impulso elevando o joelho da frente enquanto a perna de trás salta e dispara o Mae-geri no ponto mais alto do voo.",
      pose: "salto",
      bracosCorretos: '<path d="M156 64 L190 68"/><path d="M152 104 L232 94"/><circle cx="236" cy="94" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M164 70 L116 48"/><path d="M152 104 L204 148"/>',
      baseErro: '<line x1="164" y1="54" x2="152" y2="108"/><path d="M152 108 L136 168"/><path d="M152 108 L184 168"/>',
      erroPonto: [232, 94],
      pontosChave: ["Usar a elevação do primeiro joelho como alavanca para ganhar altura.", "Aterrissar com joelhos fletidos."],
      errosEvitar: ["Chutar enquanto cai em vez de no ápice do salto."],
      guiaAlinhamento: { titulo: "Impulso Vertical e Extensão no Ápice", eixo: "M156,28 L156,174", anguloTexto: "Ápice do salto · Koshi", corretoNota: "Extensão limpa mantendo a guarda.", erroNota: "Chute baixo na descida." }
    },
    {
      id: "tobi-yoko-geri",
      nome: "Tobi Yoko-geri",
      kanji: "飛び横蹴り",
      traducao: "Chute Lateral Voador",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/tobi-yoko-geri.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Treino clássico de salto lateral do Kyohan",
      execucao: "Salta recolhendo ambas as pernas de lado e dispara um Yoko-geri Kekomi penetrante paralelo ao tatame no auge do salto.",
      pose: "salto",
      bracosCorretos: '<path d="M156 64 L196 64"/><path d="M152 104 L238 104"/><line x1="238" y1="94" x2="238" y2="114" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M164 70 L114 48"/><path d="M152 104 L208 148"/>',
      baseErro: '<line x1="164" y1="54" x2="152" y2="108"/><path d="M152 108 L136 168"/><path d="M152 108 L184 168"/>',
      erroPonto: [234, 104],
      pontosChave: ["Perna de apoio recolhe dobrada sob o corpo durante o voo.", "Pé atacante alinhado em sokuto."],
      errosEvitar: ["Deixar a outra perna pendurada para baixo."],
      guiaAlinhamento: { titulo: "Compactação Lateral no Voo", eixo: "M152,104 L244,104", anguloTexto: "Sokuto horizontal · Perna recolhida", corretoNota: "Corpo alinhado em linha horizontal no ar.", erroNota: "Perna de base solta e queda dura." }
    },
    {
      id: "ushiro-tobi-geri",
      nome: "Ushiro Tobi-geri",
      kanji: "後ろ飛び蹴り",
      traducao: "Pontapé Saltado para Trás",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/ushiro-tobi-geri.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Treino aéreo avançado e Kumite de contra-ataque",
      execucao: "Salta girando o tronco e olhando sobre o ombro para direcionar o calcanhar (Kakato) em linha reta para trás no ápice do voo, mantendo a guarda fechada.",
      pose: "salto",
      bracosCorretos: '<path d="M156 64 L184 68"/><path d="M152 104 L82 104"/><line x1="82" y1="94" x2="82" y2="114" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M164 70 L204 52"/><path d="M152 104 L106 146"/>',
      baseErro: '<line x1="164" y1="54" x2="152" y2="108"/><path d="M152 108 L136 168"/><path d="M152 108 L184 168"/>',
      erroPonto: [86, 104],
      pontosChave: ["Olhar por cima do ombro antes de estender o chute para trás.", "Impacto firme com o calcanhar (Kakato) mantendo a perna de impulso recolhida."],
      errosEvitar: ["Chutar sem olhar para o alvo ou abrir os braços no salto."],
      guiaAlinhamento: { titulo: "Extensão Traseira com Olhar Sobre o Ombro", eixo: "M76,104 L164,104", anguloTexto: "Kakato atrás · Guarda fechada", corretoNota: "Trajetória retilínea em linha horizontal no auge do salto.", erroNota: "Perna baixa sem recolhimento ou tronco aberto." }
    },
    {
      id: "tobi-mawashi-geri",
      nome: "Tobi Mawashi-geri (360°)",
      kanji: "飛び回し蹴り",
      traducao: "Chute Circular em Salto Giratório",
      grupo: "ataques-pernas",
      faixa: "Superior · 3º–4º Dan",
      katas: "Unsu (clímax do salto de 360°)",
      execucao: "Salto giratório completo de 360° no ar disparando Mawashi-geri antes de pousar diretamente em guarda baixa controlada.",
      pose: "salto",
      bracosCorretos: '<path d="M156 64 L188 60"/><path d="M152 104 L228 74"/><circle cx="232" cy="72" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M164 70 L116 48"/><path d="M152 104 L198 148"/>',
      baseErro: '<line x1="164" y1="54" x2="152" y2="108"/><path d="M152 108 L136 168"/><path d="M152 108 L184 168"/>',
      erroPonto: [228, 74],
      pontosChave: ["Braços acompanham a rotação compactados junto ao tronco.", "Pouso estável em base baixa (como no Unsu)."],
      errosEvitar: ["Perder o eixo vertical durante a rotação de 360°."],
      guiaAlinhamento: { titulo: "Eixo Giratório 360° no Unsu", eixo: "M156,28 L156,174", anguloTexto: "Giro 360° · Pouso firme", corretoNota: "Rotação centrada e impacto no ápice.", erroNota: "Tronco inclinado no giro." }
    },
    {
      id: "ashibarai-deashi",
      nome: "De-ashi-barai",
      kanji: "出足払い",
      traducao: "Varredura / Rasteira de Pé",
      grupo: "ataques-pernas",
      faixa: "Formação / Bunkai",
      katas: "Bunkai de Heian Sandan, Bassai Dai e Kumite",
      execucao: "Varre lateralmente o tornozelo do oponente usando a planta interna do pé rente ao tatame no instante em que ele apoia ou levanta o passo.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="144" y2="128"/><path d="M144 128 L120 202"/><path d="M144 128 L216 196"/><circle cx="220" cy="196" r="6" fill="#F5C400"/>',
      bracosCorretos: '<path d="M148 86 L194 84"/><path d="M148 86 L126 110"/>',
      bracosErro: '<path d="M156 92 L208 118"/>',
      erroPonto: [216, 196],
      pontosChave: ["Rasteira desliza rente ao tatame usando toda a anca.", "Não chutar a canela; varrer em colher na altura do tornozelo."],
      errosEvitar: ["Levantar demais o pé perdendo o contato com o tornozelo."],
      guiaAlinhamento: { titulo: "Varredura Rente ao Solo + Desequilíbrio", eixo: "M120,198 L230,198", anguloTexto: "Altura tornozelo · Anca conectada", corretoNota: "Planta do pé acompanha o tatame varrendo o apoio.", erroNota: "Chute alto na canela." }
    },
    {
      id: "okuri-ashibarai",
      nome: "Okuri-ashi-barai",
      kanji: "送り足払い",
      traducao: "Varredura Dupla Deslizando",
      grupo: "ataques-pernas",
      faixa: "Superior · Bunkai e Kumite",
      katas: "Aplicações de deslocamento lateral (Tekki / Heian Sandan)",
      execucao: "Aproveitando o passo lateral do oponente, varre um tornozelo contra o outro juntando as duas pernas dele no ar.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L206 88"/><path d="M160 88 L132 108"/><circle cx="212" cy="196" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M168 94 L208 114"/>',
      erroPonto: [212, 196],
      pontosChave: ["Sincronia exata com o passo lateral do adversário.", "Mãos conduzem a queda em arco."],
      errosEvitar: ["Varredura atrasada depois que o pé já travou o peso."],
      guiaAlinhamento: { titulo: "Tempo Exato do Deslocamento Lateral", eixo: "M108,198 L220,198", anguloTexto: "Rasteira rente · Tempo", corretoNota: "Uso do movimento do oponente contra si.", erroNota: "Força bruta sem tempo." }
    },
    {
      id: "ko-soto-gari",
      nome: "Osoto / Ko-soto-gari",
      kanji: "小外刈・大外刈",
      traducao: "Ceifa Externa no Apoio",
      grupo: "ataques-pernas",
      faixa: "Superior · Bunkai",
      katas: "Bunkai de Heian Shodan, Heian Sandan e Bassai Dai",
      execucao: "Após entrar na guarda e quebrar o equilíbrio para trás (kuzushi), ceifa por fora a perna de apoio com a parte posterior da panturrilha/calcanhar.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="144" y2="128"/><path d="M144 128 L112 202"/><path d="M144 128 L208 164 L182 198"/><circle cx="182" cy="198" r="6" fill="#F5C400"/>',
      bracosCorretos: '<path d="M148 86 L204 82"/><path d="M148 86 L128 110"/>',
      bracosErro: '<path d="M156 92 L206 116"/>',
      erroPonto: [182, 198],
      pontosChave: ["Primeiro desequilibrar com as mãos (kuzushi), depois ceifar.", "Puxão da ceifa em linha direta para trás."],
      errosEvitar: ["Tentar ceifar com o oponente firme sobre os dois pés."],
      guiaAlinhamento: { titulo: "Kuzushi + Ceifa Externa", eixo: "M148,36 L148,204", anguloTexto: "Perna de trás ceifa · Base firme", corretoNota: "Postura colada sem deixar espaço.", erroNota: "Distância longa sem desequilíbrio." }
    },
    {
      id: "ko-uchi-gari",
      nome: "Ko-uchi-gari",
      kanji: "小内刈",
      traducao: "Ceifa Interna no Calcanhar",
      grupo: "ataques-pernas",
      faixa: "Superior · Bunkai",
      katas: "Bunkai de Heian Yondan e Jion",
      execucao: "Entrando entre as pernas do oponente, engancha com a planta do pé por dentro do calcanhar dianteiro puxando na direção em que os dedos apontam.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="144" y2="128"/><path d="M144 128 L108 202"/><path d="M144 128 L206 174 L224 196"/><circle cx="224" cy="196" r="6" fill="#F5C400"/>',
      bracosCorretos: '<path d="M148 86 L198 92"/><path d="M148 86 L128 110"/>',
      bracosErro: '<path d="M156 92 L198 118"/>',
      erroPonto: [224, 196],
      pontosChave: ["Varrer exatamente na linha do calcanhar para onde o pé aponta.", "Aproximar o centro de gravidade antes de varrer."],
      errosEvitar: ["Inclinar a cabeça para trás."],
      guiaAlinhamento: { titulo: "Direção do Calcanhar e Centro Baixo", eixo: "M144,128 L228,198", anguloTexto: "Ceifa interna · Kuzushi atrás", corretoNota: "Varrida limpa rente ao tatame.", erroNota: "Empurrar sem usar o pé em colher." }
    },
    {
      id: "nami-ashi-geri",
      nome: "Nami-ashi",
      kanji: "波足",
      traducao: "Onda com o Pé (Esquiva e Chute Interno)",
      grupo: "ataques-pernas",
      faixa: "Superior · Faixa Castanha+",
      katas: "Tekki Shodan, Tekki Nidan, Tekki Sandan",
      execucao: "Em Kiba-dachi, eleva o pé em arco interno até a altura do joelho oposto — simultaneamente esquivando rasteiras e atacando o joelho ou virilha.",
      pose: "kiba",
      baseCorreta: '<line x1="160" y1="68" x2="160" y2="132"/><path d="M160 132 L112 146 L112 202"/><path d="M160 132 L198 124 L164 148"/><circle cx="164" cy="148" r="5" fill="#F5C400"/>',
      bracosCorretos: '<path d="M160 88 L194 94"/><path d="M160 88 L134 112"/>',
      bracosErro: '<path d="M168 94 L204 124"/>',
      erroPonto: [164, 148],
      pontosChave: ["Subir a perna sem elevar a altura da cabeça.", "Pisar firme em Kiba-dachi ao retornar."],
      errosEvitar: ["Subir a base toda perdendo a tensão do Kiba-dachi."],
      guiaAlinhamento: { titulo: "Altura Constante da Cabeça no Nami-ashi", eixo: "M96,52 L224,52", anguloTexto: "Cabeça nivelada · Joelho alto", corretoNota: "Pé sobe em onda sem oscilar o tronco.", erroNota: "Tronco sobe e desequilibra." }
    },
    {
      id: "ren-geri",
      nome: "Ren-geri",
      kanji: "連蹴り",
      traducao: "Combinação Dupla de Chutes",
      grupo: "ataques-pernas",
      faixa: "Formação / Superior",
      katas: "Heian Nidan (variações), Kanku Dai e treino de equilíbrio",
      execucao: "Executa dois chutes com a mesma perna sem pousar entre eles (ex.: Mae-geri seguido imediatamente de Yoko-geri ou Mawashi-geri).",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L160 84"/><path d="M126 128 L174 96 L228 84"/><path d="M174 96 L218 62" stroke="#F5C400" stroke-dasharray="4 3"/>',
      bracosErro: '<path d="M134 128 L198 148"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [174, 96],
      pontosChave: ["Após o 1º chute, recolher o joelho bem alto antes de girar para o 2º.", "Perna de apoio firme sem saltitar."],
      errosEvitar: ["Deixar o joelho cair entre o primeiro e o segundo chute."],
      guiaAlinhamento: { titulo: "Pivô no Apoio sem Perder Altura", eixo: "M126,38 L126,204", anguloTexto: "Joelho alto entre chutes", corretoNota: "Transição limpa mantendo o centro estável.", erroNota: "Queda da perna entre golpes." }
    },

    // ==================== EXPANSÃO DEFESAS BRAÇOS E PERNAS (+15 = 30) ====================
    {
      id: "gedan-shuto-barai",
      nome: "Gedan Shuto-barai",
      kanji: "下段手刀払い",
      traducao: "Varredura Baixa com Faca da Mão",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/gedan-shuto-barai.jpg",
      faixa: "Formação / Superior",
      katas: "Jiin, Meikyo, Gojushiho Sho",
      execucao: "Semelhante ao Gedan-barai, porém executado com a mão aberta em faca (shuto), varrendo chutes ou ataques baixos com precisão cortante.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L196 140"/><line x1="192" y1="136" x2="206" y2="148" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L126 112"/>',
      bracosErro: '<path d="M156 92 L174 166"/>',
      erroPonto: [196, 144],
      pontosChave: ["Dedos firmemente unidos com polegar dobrado na palma.", "Parada firme acima da coxa dianteira."],
      errosEvitar: ["Abrir os dedos ou deixar o braço colado à perna."],
      guiaAlinhamento: { titulo: "Varredura Cortante Sobre a Coxa", eixo: "M148,86 L206,148", anguloTexto: "Mão aberta · 15 cm do joelho", corretoNota: "Trajeto diagonal firme até acima do joelho.", erroNota: "Mão frouxa encostando na perna." }
    },
    {
      id: "nagashi-uke",
      nome: "Nagashi-uke",
      kanji: "流し受け",
      traducao: "Defesa Fluida Deslizante",
      grupo: "defesas",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Yondan, Meikyo, Kumite Shotokan",
      execucao: "Palma aberta desliza diagonalmente desviando o soco direto pela lateral enquanto o tronco gira levemente em esquiva (tai-sabaki).",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L140 84 L126 68"/><circle cx="126" cy="68" r="5" fill="#F5C400"/><path d="M184 86 L206 108"/>',
      bracosErro: '<path d="M190 92 L126 98"/>',
      erroPonto: [126, 68],
      pontosChave: ["Não bloquear frontalmente — deixar o golpe escorregar ao lado.", "Acompanha resposta imediata de Gyaku-zuki."],
      errosEvitar: ["Empurrar contra a força do soco em vez de desviar."],
      guiaAlinhamento: { titulo: "Desvio Fluido com Tai-sabaki", eixo: "M126,68 L184,86", anguloTexto: "Desvio suave · Contra-ataque pronto", corretoNota: "Redireciona a energia mantendo centro.", erroNota: "Bloqueio duro sem esquiva." }
    },
    {
      id: "teisho-uke",
      nome: "Teisho-uke",
      kanji: "掌底受け",
      traducao: "Defesa com Base da Palma",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/teisho-uke.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Empi, Nijushiho, Wankan, Jion",
      execucao: "Bloqueia ou afasta golpes médios e baixos pressionando firmemente com o calcanhar da palma da mão (teisho).",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L140 94"/><line x1="138" y1="84" x2="138" y2="102" stroke="#F5C400" stroke-width="5"/><path d="M184 86 L160 112"/>',
      bracosErro: '<path d="M190 92 L134 114"/>',
      erroPonto: [138, 94],
      pontosChave: ["Pulso bem fletido para trás deixando a base dura da palma em contato.", "Cotovelo permanece baixo e conectado ao tronco."],
      errosEvitar: ["Tentar defender com os dedos em vez da base da palma."],
      guiaAlinhamento: { titulo: "Estrutura Sólida na Base da Palma", eixo: "M138,60 L138,132", anguloTexto: "Pulso fletido · Cotovelo baixo", corretoNota: "Absorção sólida conectada à base.", erroNota: "Mão frouxa." }
    },
    {
      id: "teisho-awase-uke",
      nome: "Teisho Awase-uke",
      kanji: "掌底合わせ受け",
      traducao: "Defesa Dupla Simultânea de Palmas",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/teisho-awase-uke.jpg",
      faixa: "Superior · 2º–3º Dan",
      katas: "Nijushiho (final), Gojushiho Sho",
      execucao: "Ambas as palmas estendem simultaneamente à frente — uma alta/vertical e outra baixa/pressionada — travando ataque e contra-atacar no eixo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 82 L212 72"/><path d="M148 92 L212 106"/><line x1="212" y1="64" x2="212" y2="112" stroke="#F5C400" stroke-width="4"/>',
      bracosErro: '<path d="M156 90 L216 90"/><path d="M156 96 L186 124"/>',
      erroPonto: [212, 90],
      pontosChave: ["Chegada simultânea com kime abdominal e expiração curta.", "Pulsos firmes e ombros relaxados."],
      errosEvitar: ["Levantar os ombros ao estender as duas palmas."],
      guiaAlinhamento: { titulo: "Chegada Simétrica das Duas Palmas", eixo: "M212,56 L212,122", anguloTexto: "Simultâneo · Ombros baixos", corretoNota: "Eixo vertical alinhando as duas palmas.", erroNota: "Palmas desalinhadas." }
    },
    {
      id: "sokumen-awase-uke",
      nome: "Sokumen Awase-uke",
      kanji: "側面合わせ受け",
      traducao: "Defesa Lateral Combinada",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/sokumen-awase-uke.jpg",
      faixa: "Superior · 1º–2º Dan",
      katas: "Tekki Nidan, Tekki Shodan",
      execucao: "Em Kiba-dachi, um braço defende lateralmente na altura do peito enquanto o outro apoia ou protege a linha oposta simultaneamente.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L208 82"/><path d="M160 88 L194 104"/><circle cx="204" cy="88" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M168 94 L214 114"/>',
      erroPonto: [204, 88],
      pontosChave: ["Tronco lateral firme sem girar a cabeça fora da linha do Kiba-dachi.", "Ambos os braços conectados às costelas."],
      errosEvitar: ["Inclinar o tronco para o lado da defesa."],
      guiaAlinhamento: { titulo: "Proteção Lateral em Kiba-dachi", eixo: "M160,36 L160,204", anguloTexto: "Kiba-dachi · Tronco ereto", corretoNota: "Guarda dupla fechando o flanco.", erroNota: "Inclinação lateral do tronco." }
    },
    {
      id: "koken-uke",
      nome: "Koken-uke",
      kanji: "弧拳受け",
      traducao: "Defesa com Dorso do Pulso (Pescoço de Garça)",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/koken-uke.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Variações clássicas do Karate-Do Kyohan",
      execucao: "Dobra o pulso fortemente para baixo formando um gancho com as costas do punho/pulso (koken) para desviar ataques ascendentes ou agarrar.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L136 86 L132 104"/><circle cx="136" cy="86" r="5" fill="#F5C400"/><path d="M184 86 L164 114"/>',
      bracosErro: '<path d="M190 92 L126 98"/>',
      erroPonto: [136, 86],
      pontosChave: ["Flexão firme do pulso mantendo os dedos juntos.", "Desvio rápido seguido de conversão em ataque."],
      errosEvitar: ["Deixar o pulso frouxo no impacto."],
      guiaAlinhamento: { titulo: "Arco do Pulso Fletido (Koken)", eixo: "M136,56 L136,120", anguloTexto: "Pulso dobrado · Guarda ativa", corretoNota: "Superfície firme no topo do pulso.", erroNota: "Pulso reto perdendo o gancho." }
    },
    {
      id: "keito-uke",
      nome: "Keito-uke",
      kanji: "鶏頭受け",
      traducao: "Defesa Cabeça de Galinha",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/keito-uke.jpg",
      faixa: "Superior · 3º–4º Dan",
      katas: "Gojushiho Dai",
      execucao: "Une os dedos dobrando o pulso lateralmente (forma a crista/cabeça de galinha) para desviar socos pela lateral do punho ou base do polegar.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L196 80 L212 92"/><circle cx="198" cy="80" r="5" fill="#F5C400"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L222 100"/>',
      erroPonto: [198, 80],
      pontosChave: ["Mão firme com polegar pressionado junto à palma.", "Trajeto circular suave antes de travar."],
      errosEvitar: ["Separar os dedos durante o desvio."],
      guiaAlinhamento: { titulo: "Curvatura Lateral do Pulso", eixo: "M148,80 L218,80", anguloTexto: "Keito firme · Fluidez", corretoNota: "Desvio angular preciso no eixo central.", erroNota: "Mão aberta sem forma." }
    },
    {
      id: "kakuto-uke",
      nome: "Kakuto-uke",
      kanji: "鶴頭受け",
      traducao: "Defesa Cabeça de Garça",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/kakuto-uke.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Variações do Kyohan e defesa curta",
      execucao: "Eleva ou desvia com o dorso do pulso fletido em bico de garça (kakuto), absorvendo o impacto e girando imediatamente para contra-atacar.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L142 74 L132 90"/><circle cx="142" cy="74" r="5" fill="#F5C400"/><path d="M184 86 L160 112"/>',
      bracosErro: '<path d="M190 92 L134 108"/>',
      erroPonto: [142, 74],
      pontosChave: ["Flexão do pulso protegendo os dedos.", "Cotovelo aponta para baixo protegendo as costelas."],
      errosEvitar: ["Expor a ponta dos dedos contra o soco."],
      guiaAlinhamento: { titulo: "Ângulo Protetor em Bico de Garça", eixo: "M142,48 L142,124", anguloTexto: "Pulso fletido · Cotovelo baixo", corretoNota: "Desvio curto sem abrir a guarda.", erroNota: "Braço esticado." }
    },
    {
      id: "gedan-kake-uke",
      nome: "Gedan Kake-uke",
      kanji: "下段掛け受け",
      traducao: "Defesa Baixa em Gancho",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/gedan-kake-uke.jpg",
      faixa: "Formação · Faixa Roxa",
      katas: "Heian Godan (preparação do Mikazuki-geri)",
      execucao: "Em Kiba-dachi ou Kokutsu, o pulso aberto desce em gancho à frente da coxa para enganchar e desviar chutes baixos antes do contra-ataque.",
      pose: "kiba",
      bracosCorretos: '<path d="M160 88 L194 140 L208 134"/><circle cx="196" cy="140" r="5" fill="#F5C400"/><path d="M160 88 L138 64"/>',
      bracosErro: '<path d="M168 94 L182 164"/>',
      erroPonto: [196, 140],
      pontosChave: ["Coordenação simultânea com o braço oposto em guarda alta.", "Olhar firme para o lado defendido."],
      errosEvitar: ["Inclinar o tronco para olhar para o chão."],
      guiaAlinhamento: { titulo: "Gancho Baixo com Tronco Ereto", eixo: "M160,36 L160,204", anguloTexto: "Kiba-dachi · Coluna reta", corretoNota: "Desvio baixo sem perder postura.", erroNota: "Tronco curvado." }
    },
    {
      id: "harai-uke",
      nome: "Harai-uke (Varredura em Arco)",
      kanji: "払い受け",
      traducao: "Defesa em Varredura Dupla / Lateral",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/harai-uke.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Bassai Dai (passo 30), Hangetsu",
      execucao: "Varre energicamente o ataque para a lateral (com um ou dois braços em arco descendente) abrindo caminho para Yama-zuki.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L198 124"/><path d="M148 92 L176 130"/><circle cx="194" cy="126" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M156 92 L188 156"/>',
      erroPonto: [194, 126],
      pontosChave: ["Usar a rotação da anca para varrer sem esforço excessivo dos ombros.", "Parada controlada na linha da anca/coxa."],
      errosEvitar: ["Passar o braço para trás das costas."],
      guiaAlinhamento: { titulo: "Varredura Conectada ao Quadril", eixo: "M148,86 L204,132", anguloTexto: "Arco curto · Kime no final", corretoNota: "Desvio rápido preparando contra-ataque.", erroNota: "Braço solto além da linha." }
    },
    {
      id: "shomen-morote-age",
      nome: "Morote Age-uke",
      kanji: "諸手上げ受け",
      traducao: "Defesa Ascendente Reforçada",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/shomen-morote-age.jpg",
      faixa: "Superior · Bunkai e Defesa Contra Armas",
      katas: "Variações de Jitte e defesa contra bastão",
      execucao: "Age-uke alto reforçado pela outra mão apoiando o antebraço para resistir a ataques descendentes pesados ou de bastão.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L188 64 L152 34"/><path d="M148 88 L174 52"/><line x1="142" y1="36" x2="196" y2="58" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>',
      bracosErro: '<path d="M156 90 L182 54 L134 54"/>',
      erroPonto: [156, 54],
      pontosChave: ["Antebraço inclinado a 45° para desviar a força para o lado.", "Apoio da segunda mão firme próximo ao pulso."],
      errosEvitar: ["Achatar o braço na horizontal sobre a cabeça."],
      guiaAlinhamento: { titulo: "Rampa 45° com Reforço Duplo", eixo: "M140,34 L198,58", anguloTexto: "Ângulo 45° · Reforço firme", corretoNota: "Estrutura sólida desviando carga vertical.", erroNota: "Braço horizontal colado na testa." }
    },
    {
      id: "gedan-sokutei-uke",
      nome: "Gedan Sokutei-uke (Ashi-ura)",
      kanji: "足裏受け・下段足底受け",
      traducao: "Defesa Baixa com Planta do Pé",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/gedan-sokutei-uke.jpg",
      faixa: "Formação / Superior",
      katas: "Tekki (Nami-ashi defensivo) e defesas de perna do Kyohan",
      execucao: "Defesa com a perna elevando o pé para bloquear ou empurrar um chute baixo (Mae-geri / Mawashi baixo) com a planta interna ou sola do pé.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L162 84"/><path d="M126 128 L174 148 L164 182"/><line x1="158" y1="172" x2="174" y2="188" stroke="#F5C400" stroke-width="5"/>',
      bracosErro: '<path d="M134 128 L156 178"/>',
      baseErro: '<line x1="110" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [164, 182],
      pontosChave: ["Manter a guarda das mãos alta enquanto a perna defende em baixo.", "Perna de apoio levemente fletida e estável."],
      errosEvitar: ["Baixar os braços para olhar para o chute."],
      guiaAlinhamento: { titulo: "Defesa de Perna com Guarda Alta", eixo: "M126,38 L126,204", anguloTexto: "Planta firme · Mãos altas", corretoNota: "Interceptação segura mantendo o eixo vertical.", erroNota: "Guarda aberta e tronco inclinado." }
    },
    {
      id: "sune-uke",
      nome: "Sune-uke",
      kanji: "脛受け",
      traducao: "Bloqueio Baixo com a Canela",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/sune-uke.jpg",
      faixa: "Formação / Combate",
      katas: "Defesa clássica de perna contra chutes circulares baixos",
      execucao: "Eleva o joelho da frente girando levemente a canela para fora em 45° para absorver e travar chutes circulares na coxa com a parte óssea dura abaixo do joelho.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 80"/><path d="M126 84 L144 98"/><path d="M126 128 L172 132 L166 174"/><line x1="172" y1="132" x2="166" y2="174" stroke="#F5C400" stroke-width="5"/>',
      bracosErro: '<path d="M134 128 L142 178"/>',
      baseErro: '<line x1="110" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [170, 152],
      pontosChave: ["Joelho sobe alto encontrando o cotovelo do mesmo lado para fechar o flanco.", "Pé recolhido protegendo os dedos."],
      errosEvitar: ["Deixar o joelho baixo ou virado de lado expondo a panturrilha."],
      guiaAlinhamento: { titulo: "Escudo Joelho-Cotovelo", eixo: "M172,82 L168,176", anguloTexto: "Canela 45° · Guarda fechada", corretoNota: "Bloqueio compacto conectando braço e perna.", erroNota: "Espaço aberto entre cotovelo e joelho." }
    },
    {
      id: "sokuto-osae-uke",
      nome: "Sokuto Osae-uke",
      kanji: "足刀押さえ受け",
      traducao: "Defesa Pressionada com Faca do Pé",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/sokuto-osae-uke.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Defesa de perna em Fumikomi (Heian Sandan / Tekki)",
      execucao: "Pressiona ou trava o avanço/chute baixo do adversário descendo firmemente com a faca do pé (sokuto) sobre o tornozelo ou canela.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 84"/><path d="M126 128 L176 156 L184 188"/><line x1="174" y1="188" x2="194" y2="188" stroke="#F5C400" stroke-width="5"/>',
      bracosErro: '<path d="M134 128 L184 178"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [184, 188],
      pontosChave: ["Pressão vertical com o bordo externo do pé bem rígido.", "Equilíbrio sólido sobre a perna de apoio."],
      errosEvitar: ["Tentar travar com a ponta dos dedos."],
      guiaAlinhamento: { titulo: "Pressão Vertical com Sokuto", eixo: "M184,142 L184,202", anguloTexto: "Bordo externo · Guarda alta", corretoNota: "Trava firme mantendo o tronco ereto.", erroNota: "Desequilíbrio ao apoiar à frente." }
    },
    {
      id: "hiza-uke",
      nome: "Hiza-uke",
      kanji: "膝受け",
      traducao: "Bloqueio Defensivo com o Joelho",
      grupo: "defesas",
      faixa: "Formação / Defesa Pessoal",
      katas: "Bassai Dai (Hiza-age), Heian Yondan e defesa contra chutes médios",
      execucao: "Eleva o joelho alto cruzando levemente à frente do abdómen/costelas para interceptar chutes frontais ou circulares no tronco antes de contragolpear.",
      ilustracaoUrl: "assets/ilustracoes/defesas/hiza-uke.jpg",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L162 82"/><path d="M126 128 L176 106 L154 152"/><circle cx="176" cy="106" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L164 158"/>',
      baseErro: '<line x1="112" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [164, 158],
      pontosChave: ["Joelho sobe acima da linha do plexo fechando a entrada central.", "Pés e mãos permanecem prontos para resposta imediata."],
      errosEvitar: ["Baixar os braços enquanto levanta o joelho."],
      guiaAlinhamento: { titulo: "Escudo Alto do Joelho", eixo: "M126,38 L126,204", anguloTexto: "Joelho acima da anca · Apoio firme", corretoNota: "Protege o centro sem perder equilíbrio.", erroNota: "Joelho baixo deixando o abdómen exposto." }
    },

    // ==================== BEST KARATE VOL. 1 & 2 — MOVIMENTAÇÕES & DINÂMICA (+7) ====================
    {
      id: "yori-ashi",
      nome: "Yori-ashi",
      kanji: "寄り足",
      traducao: "Deslizamento Simultâneo dos Pés",
      grupo: "movimentacoes",
      faixa: "Iniciante / Kumite",
      katas: "Fundamentos (Best Karate Vol. 1 & 2) · Deslocamento de combate",
      execucao: "Os dois pés deslizam juntos e ao mesmo tempo em qualquer direção (frente, trás, esquerda ou direita) mantendo o centro de gravidade nivelado e distância máxima de cerca de um pé.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="148" y2="128"/><path d="M148 128 L184 156 L186 202"/><path d="M148 128 L108 156 L104 202"/><line x1="94" y1="202" x2="114" y2="202"/><line x1="176" y1="202" x2="196" y2="202"/><path d="M104 192 L134 192 M186 192 L216 192" stroke="#F5C400" stroke-width="3"/>',
      bracosCorretos: '<path d="M148 86 L188 86 L202 74"/><path d="M148 88 L170 100"/>',
      bracosErro: '<path d="M156 90 L192 98"/>',
      baseErro: '<line x1="156" y1="54" x2="156" y2="114"/><path d="M156 114 L186 154 L196 190"/><path d="M156 114 L112 162 L106 202"/>',
      erroPonto: [156, 54],
      pontosChave: ["Ambos os pés movem-se exatamente ao mesmo tempo sem cruzar nem juntar.", "Altura dos quadris e cabeça permanece horizontal sem saltitar."],
      errosEvitar: ["Mover um pé depois do outro ou saltar para cima durante a arrancada."],
      guiaAlinhamento: { titulo: "Centro de Gravidade Nivelado", eixo: "M72,52 L248,52", anguloTexto: "Altura constante · Deslize duplo", corretoNota: "Quadris deslizam em linha horizontal limpa.", erroNota: "Corpo sobe e desce denunciando o ataque." }
    },
    {
      id: "suri-ashi",
      nome: "Suri-ashi",
      kanji: "摺り足",
      traducao: "Passo Deslizado Silencioso",
      grupo: "movimentacoes",
      faixa: "Iniciante · Branca+",
      katas: "Fundamentos (Best Karate Vol. 2) · Toda transição de base",
      execucao: "Deslocamento contínuo mantendo toda a planta do pé rente ao solo (regra da 'folha de papel' sob o pé), impulsionado pela pressão da perna de apoio (Jiku-ashi) sem levantar os calcanhares.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="146" y2="128"/><path d="M146 128 L192 156 L192 202"/><path d="M146 128 L96 202"/><line x1="86" y1="202" x2="210" y2="202" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3"/>',
      bracosCorretos: '<path d="M148 86 L128 112"/><path d="M148 88 L196 88"/>',
      bracosErro: '<path d="M156 90 L196 90"/>',
      baseErro: '<line x1="156" y1="56" x2="156" y2="116"/><path d="M156 116 L196 144 L196 178"/><path d="M156 116 L104 202"/>',
      erroPonto: [196, 178],
      pontosChave: ["Calcanhar traseiro não levanta ao empurrar o corpo para a frente.", "Trajeto paralelo ao chão sem oscilação vertical da cabeça."],
      errosEvitar: ["Levantar o pé alto acima do tatame ou dar passos pesados que travam a transição."],
      guiaAlinhamento: { titulo: "Pressão Rente ao Tatame", eixo: "M74,202 L238,202", anguloTexto: "Solas rentes · Sem oscilação", corretoNota: "Deslize contínuo conectado ao solo.", erroNota: "Pé elevado perdendo atrito e equilíbrio." }
    },
    {
      id: "fumidashi",
      nome: "Fumidashi",
      kanji: "踏み出し",
      traducao: "Passo Avançado em Arco Crescente",
      grupo: "movimentacoes",
      faixa: "Iniciante · Amarela+",
      katas: "Taikyoku 1–6, Heian 1–5 (Best Karate Vol. 1 & 2)",
      execucao: "A partir de Zenkutsu-dachi ou Kokutsu-dachi, a perna traseira avança descrevendo um semicírculo suave próximo ao tornozelo da perna de apoio (Jiku-ashi) antes de abrir na largura da base.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="146" y2="128"/><path d="M146 128 L192 156 L192 202"/><path d="M146 128 L100 202"/><path d="M100 202 Q148 188 192 202" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3"/>',
      bracosCorretos: '<path d="M148 86 L128 112"/><path d="M148 86 L210 86"/>',
      bracosErro: '<path d="M156 90 L204 96"/>',
      baseErro: '<line x1="156" y1="68" x2="156" y2="128"/><path d="M156 128 L194 156 L194 202"/><path d="M156 128 L138 164 L176 202"/>',
      erroPonto: [176, 202],
      pontosChave: ["Joelho da frente não se abre nem estica na passagem do centro.", "A anca desliza para a frente antes de rodar no kime final."],
      errosEvitar: ["Fazer passo aberto em círculo largo ou estreitar a base colocando os pés na mesma linha."],
      guiaAlinhamento: { titulo: "Arco Interno de Passagem Limpa", eixo: "M96,198 L204,198", anguloTexto: "Passagem pelo eixo · Largura constante", corretoNota: "Pé passa perto do centro e assenta firme na largura dos ombros.", erroNota: "Pés cruzados numa única linha." }
    },
    {
      id: "tsugi-ashi",
      nome: "Tsugi-ashi",
      kanji: "継ぎ足",
      traducao: "Passo de Aproximação Contínua",
      grupo: "movimentacoes",
      faixa: "Formação · Kumite",
      katas: "Fundamentos (Best Karate Vol. 1 & 2) · Kizami-zuki e Maete-zuki",
      execucao: "O pé traseiro desliza rapidamente até junto do calcanhar dianteiro sem alterar a direção do tronco, projetando imediatamente a perna da frente para fechar distância longa (Ma-ai).",
      pose: "zenkutsu",
      baseCorreta: '<line x1="152" y1="68" x2="152" y2="128"/><path d="M152 128 L194 156 L196 202"/><path d="M152 128 L138 164 L138 202"/><path d="M104 202 L138 202" stroke="#F5C400" stroke-width="3"/>',
      bracosCorretos: '<path d="M152 86 L216 80"/><path d="M152 88 L174 100"/>',
      bracosErro: '<path d="M160 92 L198 102"/>',
      baseErro: '<line x1="160" y1="60" x2="160" y2="120"/><path d="M160 120 L196 152 L196 202"/><path d="M160 120 L114 162 L106 202"/>',
      erroPonto: [160, 60],
      pontosChave: ["Aproximação rasteira sem cruzar ou chocar os tornozelos.", "Impulso imediato para a frente mantendo a guarda alta."],
      errosEvitar: ["Subir o corpo durante a troca de pés ou denunciar o passo com os braços."],
      guiaAlinhamento: { titulo: "Fecho Rápido de Distância (Ma-ai)", eixo: "M96,196 L212,196", anguloTexto: "Deslize contínuo · Guarda estável", corretoNota: "Pé traseiro carrega o impulso direto para o avanço.", erroNota: "Pausa visível e elevação do centro." }
    },
    {
      id: "tenshin-jiku-ashi",
      nome: "Tenshin (Pivô no Jiku-ashi)",
      kanji: "転身・軸足",
      traducao: "Mudança de Direção e Perna de Apoio",
      grupo: "movimentacoes",
      faixa: "Iniciante / Formação",
      katas: "Heian 1–5, Kanku Dai, Unsu (Best Karate Vol. 2 pp. 70–72)",
      execucao: "Ao girar 90°, 180° ou 270°, o peso fixa-se momentaneamente na perna pivô (Jiku-ashi) enquanto a perna móvel (Do-kyaku) gira sem elevar os quadris; inclui o giro fechado em meio-passo atrás.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="156" y1="68" x2="156" y2="128"/><path d="M156 128 L156 202"/><path d="M156 128 L206 164 L208 202"/><circle cx="156" cy="202" r="6" fill="#F5C400"/>',
      bracosCorretos: '<path d="M156 86 L124 106"/><path d="M156 86 L196 106"/>',
      bracosErro: '<path d="M164 90 L210 112"/>',
      baseErro: '<line x1="164" y1="54" x2="164" y2="114"/><path d="M164 114 L156 160 L148 202"/><path d="M164 114 L212 166 L218 202"/>',
      erroPonto: [164, 54],
      pontosChave: ["Definir com clareza qual é a perna pivô (Jiku-ashi) e qual se move (Do-kyaku).", "Olhar para a nova direção (Chakugan) antes de rodar o quadril."],
      errosEvitar: ["Esticar o joelho de apoio no giro ou rodar primeiro o tronco sem a cabeça."],
      guiaAlinhamento: { titulo: "Eixo Fixo na Perna Pivô (Jiku-ashi)", eixo: "M156,36 L156,204", anguloTexto: "Altura baixa · Olhar antecipa", corretoNota: "Giro limpo sobre a almofada plantar sem perder base.", erroNota: "Corpo levanta e oscila durante a viragem." }
    },
    {
      id: "tai-sabaki",
      nome: "Tai-sabaki (Irimi / Hiraki)",
      kanji: "体捌き",
      traducao: "Esquiva e Gestão Angular do Corpo",
      grupo: "movimentacoes",
      faixa: "Formação · Faixa Verde+",
      katas: "Heian Yondan/Godan, Kanku Dai, Jion (Best Karate Vol. 2 pp. 74–77)",
      execucao: "Saída diagonal da linha de ataque a curta distância sem recuar em pânico: pivota ou desliza a 45° mantendo a frente protegida para transformar defesa e contra-ataque num só tempo.",
      pose: "kokutsu",
      baseCorreta: '<line x1="166" y1="68" x2="166" y2="130"/><path d="M166 130 L118 160 L114 202"/><path d="M166 130 L198 164 L196 202"/><path d="M114 196 Q156 174 204 192" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3"/>',
      bracosCorretos: '<path d="M166 86 L204 78"/><path d="M166 86 L138 110"/>',
      bracosErro: '<path d="M174 92 L126 92"/>',
      baseErro: '<line x1="176" y1="68" x2="188" y2="130"/><path d="M188 130 L118 202"/><path d="M188 130 L214 202"/>',
      erroPonto: [176, 68],
      pontosChave: ["Mover todo o centro de massa a 45°, nunca apenas inclinar a cabeça ou tronco.", "Manter distância ótima para responder imediatamente com Gyaku-zuki ou chute."],
      errosEvitar: ["Afastar demais perdendo o alcance de contra-ataque ou cruzar os pés na esquiva."],
      guiaAlinhamento: { titulo: "Saída Diagonal de 45° Mantendo Mira", eixo: "M166,36 L166,204", anguloTexto: "Ângulo 45° · Defesa + Ataque", corretoNota: "Eixo vertical firme fora da linha central do golpe.", erroNota: "Inclinação para trás em desequilíbrio." }
    },
    {
      id: "jun-gyaku-kaiten",
      nome: "Jun-kaiten & Gyaku-kaiten",
      kanji: "順回転・逆回転",
      traducao: "Rotação Regular e Inversa da Anca",
      grupo: "movimentacoes",
      faixa: "Iniciante / Formação",
      katas: "Fundamentos (Best Karate Vol. 2 Cap. 1 & 2) · Toda técnica",
      execucao: "Mecânica central da potência Shotokan: Jun-kaiten gira a anca no mesmo sentido do golpe (Gyaku-zuki, Soto-uke); Gyaku-kaiten gira em sentido contrário como alavanca (Age-uke, Uchi-uke, Gedan-barai), sempre iniciada pelo Hikite.",
      pose: "zenkutsu",
      baseCorreta: '<line x1="148" y1="68" x2="146" y2="128"/><path d="M146 128 L192 156 L192 202"/><path d="M146 128 L96 202"/><ellipse cx="146" cy="128" rx="20" ry="7" stroke="#F5C400" stroke-width="2.5"/>',
      bracosCorretos: '<path d="M148 86 L234 86"/><circle cx="238" cy="86" r="5" fill="#F5C400"/><path d="M148 86 L124 114"/>',
      bracosErro: '<path d="M156 92 L222 92"/><path d="M156 92 L166 116"/>',
      erroPonto: [146, 128],
      pontosChave: ["O Hikite (braço que recolhe) é o motor de arranque da rotação da anca.", "A anca permanece paralela ao solo (sem inclinar nem balançar para cima)."],
      errosEvitar: ["Socar apenas com o ombro mantendo a anca travada, ou rodar depois do impacto."],
      guiaAlinhamento: { titulo: "Binário da Anca (Koshi) e Hikite", eixo: "M122,128 L176,128", anguloTexto: "Anca horizontal · Hikite sincronizado", corretoNota: "Rotação limpa no plano horizontal multiplicando o Kime.", erroNota: "Anca imóvel e força isolada no braço." }
    },

    // ==================== BEST KARATE VOL. 1 & 2 — ATAQUES DE BRAÇOS (+9) ====================
    {
      id: "nagashi-zuki",
      nome: "Nagashi-zuki",
      kanji: "流し突き",
      traducao: "Soco Fluido Diagonal (Evasivo)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/nagashi-zuki.jpg",
      faixa: "Formação · Kumite / Vol. 2",
      katas: "Best Karate Vol. 2 (Ch. 5) · Contra-ataque simultâneo em Kumite",
      execucao: "Desvia ligeiramente a cabeça e o tronco na diagonal da linha do soco adversário enquanto avança em linha reta/diagonal golpeando o rosto ou costelas com extensão fluida.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L236 68"/><circle cx="240" cy="68" r="5" fill="#F5C400"/><path d="M148 88 L178 104"/>',
      bracosErro: '<path d="M156 92 L212 94"/>',
      erroPonto: [156, 56],
      pontosChave: ["Esquiva mínima e golpe ocorrem no mesmo instante sem perder o equilíbrio.", "Olhar fixo no alvo por cima do ombro da frente que protege o queixo."],
      errosEvitar: ["Inclinar demasiado o tronco para o lado perdendo força de base."],
      guiaAlinhamento: { titulo: "Esquiva Lateral + Extensão Diagonal", eixo: "M138,118 L242,66", anguloTexto: "Ombro protege o queixo · Alvo Jodan", corretoNota: "Linha única de evasão e contra-ataque.", erroNota: "Cabeça exposta no centro do eixo." }
    },
    {
      id: "dan-zuki",
      nome: "Dan-zuki",
      kanji: "段突き",
      traducao: "Socos Consecutivos com o Mesmo Punho",
      grupo: "ataques-bracos",
      faixa: "Formação · Faixa Verde+",
      katas: "Best Karate Vol. 1 · Sequências rápidas com a mesma mão",
      execucao: "Dois ou três socos sucessivos executados com o mesmo punho (ex.: Jodan depois Chudan ou Kizami + Oi) recolhendo apenas o suficiente para recarregar sem baixar o cotovelo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L230 66"/><path d="M148 88 L238 88"/><circle cx="234" cy="66" r="4" fill="#F5C400"/><circle cx="242" cy="88" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M156 92 L196 114"/>',
      erroPonto: [196, 114],
      pontosChave: ["Manter o cotovelo alinhado e a anca conectada a cada estalo.", "Recolha elástica rápida entre o 1º e o 2º golpe."],
      errosEvitar: ["Puxar o punho completamente até à cintura perdendo tempo entre os socos."],
      guiaAlinhamento: { titulo: "Recarga Rápida em Dois Níveis", eixo: "M148,78 L248,78", anguloTexto: "Mesmo punho · Ritmo 1-2 curto", corretoNota: "Mudança rápida de nível mantendo a pressão à frente.", erroNota: "Queda do cotovelo entre golpes." }
    },
    {
      id: "mawashi-zuki",
      nome: "Mawashi-zuki",
      kanji: "回し突き",
      traducao: "Soco Circular Amplo (Gancho)",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/mawashi-zuki.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Best Karate Vol. 1 · Combate a média distância",
      execucao: "Ao contrário do Kagi-zuki fechado, o braço projeta-se num arco semicircular amplo visando têmpora, maxilar ou costelas flutuantes pelo lado de fora da guarda adversária.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 Q204 62 224 80"/><circle cx="226" cy="80" r="5" fill="#F5C400"/><path d="M148 88 L128 112"/>',
      bracosErro: '<path d="M156 92 L226 114"/>',
      erroPonto: [226, 114],
      pontosChave: ["Pulso bem alinhado ao antebraço para não torcer no impacto lateral.", "Rotação ampla dos quadris conduzindo o arco do braço."],
      errosEvitar: ["Abrir demais o braço reto como um tapa sem apoio do cotovelo."],
      guiaAlinhamento: { titulo: "Arco Semicircular Horizontal", eixo: "M148,80 L236,80", anguloTexto: "Trajeto curvo · Eixo horizontal", corretoNota: "Contorna a guarda fechada com torque da anca.", erroNota: "Braço caído abaixo da linha do ombro." }
    },
    {
      id: "heiko-zuki",
      nome: "Heiko-zuki",
      kanji: "平行突き",
      traducao: "Soco Duplo Paralelo",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/heiko-zuki.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Bassai Sho, Kanku Sho (Best Karate Vol. 1 p. 74)",
      execucao: "Os dois punhos socam exatamente à frente em paralelo e na mesma altura (Jodan ou Chudan), mantendo o alinhamento dos ombros baixos e coluna firme.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L234 80"/><path d="M148 92 L234 92"/><circle cx="238" cy="80" r="4.5" fill="#F5C400"/><circle cx="238" cy="92" r="4.5" fill="#F5C400"/>',
      bracosErro: '<path d="M156 88 L220 74"/><path d="M156 96 L204 114"/>',
      erroPonto: [220, 74],
      pontosChave: ["Chegada perfeitamente simultânea dos dois punhos paralelos.", "Ombros relaxados para não comprimir o pescoço."],
      errosEvitar: ["Deixar um punho chegar antes ou subir um dos ombros."],
      guiaAlinhamento: { titulo: "Simetria Paralela Simultânea", eixo: "M148,86 L246,86", anguloTexto: "Punhos paralelos · Kime único", corretoNota: "Força dupla concentrada à mesma altura.", erroNota: "Braços desalinhados e assincronia." }
    },
    {
      id: "hasami-zuki",
      nome: "Hasami-zuki",
      kanji: "鋏み突き",
      traducao: "Soco Duplo em Tesoura",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/hasami-zuki.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Best Karate Vol. 1 · Variação dupla em Seiken",
      execucao: "Partindo de uma abertura lateral, os dois punhos fecham diagonalmente em direção às têmporas ou orelhas do oponente em pinça simétrica.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 84 L196 68 L226 76"/><path d="M148 92 L196 104 L226 84"/><circle cx="226" cy="80" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M156 90 L214 60"/><path d="M156 96 L210 124"/>',
      erroPonto: [214, 60],
      pontosChave: ["Convergência limpa das duas laterais com nós dos dedos alinhados.", "Base estável absorvendo o choque duplo."],
      errosEvitar: ["Abrir demais o arco perdendo velocidade de entrada."],
      guiaAlinhamento: { titulo: "Pinça Convergente em Seiken", eixo: "M148,80 L236,80", anguloTexto: "Fecho lateral simultâneo", corretoNota: "Dois punhos convergem para o ponto focal.", erroNota: "Trajeto aberto sem convergência." }
    },
    {
      id: "kumade-uchi",
      nome: "Kumade-uchi",
      kanji: "熊手打ち",
      traducao: "Ataque com Mão de Urso",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/kumade-uchi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 (Armas Naturais Kaisho) · Curta distância",
      execucao: "Dobra as pontas e segundas falanges dos dedos firmemente contra a parte superior da palma com o polegar travado ao lado, atingindo com a base rígida da palma e nós dobrados.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L228 80"/><rect x="228" y="72" width="10" height="14" rx="3" fill="#F5C400"/><path d="M148 88 L128 114"/>',
      bracosErro: '<path d="M156 92 L222 104"/>',
      erroPonto: [228, 79],
      pontosChave: ["Dedos travados com firmeza sem deixar espaço oco na palma.", "Pulso estendido para trás expondo toda a zona de impacto."],
      errosEvitar: ["Deixar os dedos soltos arriscando lesão ao golpear."],
      guiaAlinhamento: { titulo: "Compactação da Palma em Garra Firme", eixo: "M148,80 L244,80", anguloTexto: "Falanges dobradas · Pulso firme", corretoNota: "Superfície ampla e densa para rosto ou plexo.", erroNota: "Mão frouxa sem tensão muscular." }
    },
    {
      id: "seiryuto-uchi",
      nome: "Seiryuto-uchi / Seiryuto-uke",
      kanji: "青龍刀打ち・受け",
      traducao: "Mão de Sabre / Mandíbula de Boi",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/seiryuto-uchi.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 (Armas Naturais Kaisho & Defesas)",
      execucao: "Mão aberta com o pulso inclinado para cima e polegar dobrado, usando a borda inferior junto à base do dedo mínimo e pulso para golpear clavícula ou desviar ataques descendentes.",
      pose: "kokutsu",
      baseCorreta: '<line x1="184" y1="68" x2="184" y2="130"/><path d="M184 130 L114 156 L106 202"/><path d="M184 130 L204 164 L192 202"/><line x1="94" y1="202" x2="118" y2="202"/><line x1="182" y1="202" x2="204" y2="202"/>',
      bracosCorretos: '<path d="M184 86 L128 84 L118 70"/><circle cx="128" cy="84" r="5" fill="#F5C400"/><path d="M184 88 L158 112"/>',
      bracosErro: '<path d="M190 92 L126 108"/>',
      erroPonto: [128, 84],
      pontosChave: ["Ângulo rígido do pulso formando a lâmina curta junto ao punho.", "Golpe rápido de cima para baixo ou desvio angular curto."],
      errosEvitar: ["Bater com os dedos em vez da borda próxima ao pulso."],
      guiaAlinhamento: { titulo: "Borda Ulnar Próxima ao Pulso", eixo: "M116,84 L184,84", anguloTexto: "Pulso inclinado · Polegar recolhido", corretoNota: "Zona óssea junto ao punho concentra o choque.", erroNota: "Pulso mole sem suporte angular." }
    },
    {
      id: "mawashi-empi-uchi",
      nome: "Mawashi-empi-uchi (Mae / Yoko)",
      kanji: "回し猿臂打ち",
      traducao: "Cotovelada Circular Horizontal",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/mawashi-empi-uchi.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Heian Yondan, Bassai Dai, Jion, Unsu (Best Karate Vol. 1 p. 82)",
      execucao: "Com o antebraço totalmente fechado contra o peito, descreve um arco horizontal rápido com a ponta do cotovelo na altura do plexo ou queixo (Mae para frente, Yoko para o lado).",
      pose: "kiba",
      bracosCorretos: '<path d="M160 86 L208 82 L176 96"/><circle cx="210" cy="82" r="6" fill="#F5C400"/><path d="M160 88 L134 112"/>',
      bracosErro: '<path d="M168 92 L198 114 L182 128"/>',
      erroPonto: [204, 114],
      pontosChave: ["Plano perfeitamente horizontal sem elevar o ombro.", "Rotação violenta da anca acompanhada pelo Hikite."],
      errosEvitar: ["Soltar o punho longe do peito ou baixar o cotovelo no arco."],
      guiaAlinhamento: { titulo: "Arco Horizontal Fechado", eixo: "M144,82 L222,82", anguloTexto: "Cotovelo fechado · Plano paralelo", corretoNota: "Ponta do cotovelo varre no nível exato do alvo.", erroNota: "Braço aberto e cotovelo caído." }
    },
    {
      id: "otoshi-empi-uchi",
      nome: "Otoshi-empi-uchi",
      kanji: "落し猿臂打ち",
      traducao: "Cotovelada Descendente em Pilão",
      grupo: "ataques-bracos",
      ilustracaoUrl: "assets/ilustracoes/ataques/otoshi-empi-uchi.jpg",
      faixa: "Formação · Faixa Azul+",
      katas: "Heian Godan, Jion, Nijushiho (Best Karate Vol. 1 p. 83)",
      execucao: "Eleva o braço dobrado junto à cabeça e projeta a ponta do cotovelo verticalmente para baixo usando a descida rápida do centro de gravidade (Kiba-dachi / Zenkutsu).",
      pose: "kiba",
      bracosCorretos: '<path d="M160 86 L186 58 L194 114"/><circle cx="194" cy="116" r="6" fill="#F5C400"/><path d="M160 88 L134 112"/>',
      bracosErro: '<path d="M168 92 L212 96"/>',
      erroPonto: [194, 116],
      pontosChave: ["Descida vertical somando peso corporal e flexão das pernas.", "Punho colado ao ombro durante toda a queda."],
      errosEvitar: ["Inclinar as costas para a frente em vez de descer com as pernas."],
      guiaAlinhamento: { titulo: "Queda Vertical com Peso da Base", eixo: "M192,48 L192,130", anguloTexto: "Vetor vertical · Base desce junto", corretoNota: "Esmagamento vertical potente com coluna ereta.", erroNota: "Ataque inclinado sem peso corporal." }
    },

    // ==================== BEST KARATE VOL. 1 & 2 — ATAQUES DE PERNAS (+3) ====================
    {
      id: "fumikiri",
      nome: "Fumikiri",
      kanji: "踏み切り",
      traducao: "Chute Cortante Lateral Baixo",
      grupo: "ataques-pernas",
      faixa: "Formação · Faixa Azul+",
      katas: "Best Karate Vol. 1 p. 87 · Defesa pessoal contra avanço",
      execucao: "Diferente do pisão vertical (Fumikomi), chicoteia lateralmente em corte diagonal descendente com a faca do pé (Sokuto) atravessando canela, tornozelo ou joelho do oponente.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 84"/><path d="M126 128 L174 148 L216 178"/><line x1="212" y1="170" x2="224" y2="186" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L184 190"/>',
      baseErro: '<line x1="100" y1="84" x2="124" y2="132"/><line x1="124" y1="132" x2="124" y2="202"/>',
      erroPonto: [216, 178],
      pontosChave: ["Movimento cortante (em chicote diagonal) e não apenas pressão vertical.", "Sokuto bem formado puxando os dedos para cima."],
      errosEvitar: ["Abaixar o tronco ou transformar em empurrão lento."],
      guiaAlinhamento: { titulo: "Corte Diagonal Baixo com Sokuto", eixo: "M142,134 L228,184", anguloTexto: "Alvo joelho/canela · Corte rápido", corretoNota: "Faca do pé corta diagonalmente com recolha imediata.", erroNota: "Perna pesada sem chicote lateral." }
    },
    {
      id: "gyaku-mawashi-geri",
      nome: "Gyaku-mawashi-geri",
      kanji: "逆回し蹴り",
      traducao: "Chute Circular Inverso (Dentro para Fora)",
      grupo: "ataques-pernas",
      faixa: "Superior · Faixa Castanha+",
      katas: "Best Karate Vol. 1 p. 89 · Kumite avançado",
      execucao: "Sobe o joelho por dentro cruzando a linha média e chicoteia a perna em arco de dentro para fora atingindo com o peito do pé (Haisoku) ou almofada plantar (Koshi).",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 82"/><path d="M126 128 L174 102 L222 76"/><circle cx="224" cy="74" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L212 126"/>',
      baseErro: '<line x1="100" y1="84" x2="124" y2="132"/><line x1="124" y1="132" x2="124" y2="202"/>',
      erroPonto: [220, 78],
      pontosChave: ["Enganar a guarda subindo reto como Mae-geri antes de abrir para fora.", "Perna de apoio firme sem rodar excessivamente para trás."],
      errosEvitar: ["Oscilar o tronco para trás deixando a guarda aberta."],
      guiaAlinhamento: { titulo: "Chicote de Dentro para Fora", eixo: "M126,112 L234,72", anguloTexto: "Arco reverso · Haisoku/Koshi", corretoNota: "Saída rápida contornando a linha central.", erroNota: "Trajeto lento e baixo." }
    },
    {
      id: "ushiro-mawashi-geri",
      nome: "Ushiro-mawashi-geri",
      kanji: "後ろ回し蹴り",
      traducao: "Chute Circular Giratório pelas Costas",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/ushiro-mawashi-geri.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 p. 90 · Combate e variação de Ushiro",
      execucao: "Gira pelas costas com os olhos travando o alvo e varre horizontalmente pelo lado cego atingindo rosto ou costelas com o calcanhar (Kakato) em trajetória semicircular.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L156 82"/><path d="M126 128 L52 72"/><line x1="48" y1="64" x2="54" y2="82" stroke="#F5C400" stroke-width="6"/>',
      bracosErro: '<path d="M134 128 L66 130"/>',
      baseErro: '<line x1="146" y1="74" x2="126" y2="128"/><line x1="126" y1="128" x2="126" y2="202"/>',
      erroPonto: [54, 72],
      pontosChave: ["Olhar completa o giro antes de o calcanhar cruzar o alvo.", "Centro de gravidade sobre o pé pivô para manter altura."],
      errosEvitar: ["Chutar baixo por falta de giro do quadril ou cair para a frente."],
      guiaAlinhamento: { titulo: "Varredura Giratória com Calcanhar", eixo: "M42,72 L152,72", anguloTexto: "Chakugan rápido · Plano alto", corretoNota: "Calcanhar varre horizontal com eixo vertical firme.", erroNota: "Giro torto perdendo altura e mira." }
    },

    // ==================== BEST KARATE VOL. 1 & 2 — DEFESAS (+6) ====================
    {
      id: "hiji-suri-uke",
      nome: "Hiji-suri-uke",
      kanji: "肘摺り受け",
      traducao: "Defesa Deslizante do Cotovelo",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/hiji-suri-uke.jpg",
      faixa: "Formação · Faixa Verde+",
      katas: "Best Karate Vol. 2 (p. 120) · Curta distância",
      execucao: "Mantendo o antebraço dobrado e punho junto ao ombro/peito, desliza e gira o cotovelo junto ao tronco de dentro para fora (ou de fora para dentro) desviando o ataque na linha curta.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L186 106 L166 74"/><circle cx="186" cy="106" r="5" fill="#F5C400"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L212 96"/>',
      erroPonto: [186, 106],
      pontosChave: ["Cotovelo permanece protegido próximo às costelas sem abrir longe do corpo.", "Rotação simultânea da anca gera desvio potente em espaço curto."],
      errosEvitar: ["Estender o braço ou deixar o punho solto longe da guarda."],
      guiaAlinhamento: { titulo: "Desvio Curto com Cotovelo Fechado", eixo: "M148,72 L188,116", anguloTexto: "Espaço curto · Guarda alta", corretoNota: "Desvia o soco mantendo as duas mãos prontas.", erroNota: "Braço aberto expondo o tronco." }
    },
    {
      id: "otoshi-uke",
      nome: "Otoshi-uke",
      kanji: "落し受け",
      traducao: "Defesa Descendente com Antebraço",
      grupo: "defesas",
      faixa: "Superior · Faixa Castanha+",
      katas: "Tekki Nidan, Nijushiho (Best Karate Vol. 1 p. 58)",
      execucao: "O braço desce verticalmente de cima para baixo batendo com a face inferior/externa do antebraço (Shuwan) sobre o punho ou chute adversário, sem curvar a coluna.",
      ilustracaoUrl: "assets/ilustracoes/defesas/otoshi-uke.jpg",
      pose: "kiba",
      bracosCorretos: '<path d="M160 86 L192 66 L204 114"/><line x1="194" y1="114" x2="214" y2="114" stroke="#F5C400" stroke-width="5"/><path d="M160 88 L136 112"/>',
      bracosErro: '<path d="M168 92 L206 144"/>',
      erroPonto: [204, 114],
      pontosChave: ["Queda seca do antebraço mantendo o cotovelo levemente fletido e forte.", "Tronco ereto sem cair sobre o golpe defendido."],
      errosEvitar: ["Abaixar os ombros e inclinar a coluna para a frente."],
      guiaAlinhamento: { titulo: "Bloqueio Descendente Vertical", eixo: "M204,54 L204,132", anguloTexto: "Queda firme · Coluna ereta", corretoNota: "Corte vertical seco na altura Chudan/Gedan.", erroNota: "Inclinação frontal quebrando o eixo." }
    },
    {
      id: "tekubi-kake-uke",
      nome: "Tekubi Kake-uke",
      kanji: "手首掛け受け",
      traducao: "Defesa em Gancho de Pulso",
      grupo: "defesas",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 p. 60 · Captura e desvio de pulso",
      execucao: "Engancha o ataque adversário usando a flexão firme do pulso (dorso ou lateral interna do punho/pulso dobrado) para desviar lateralmente e prender a linha de ataque.",
      ilustracaoUrl: "assets/ilustracoes/defesas/tekubi-kake-uke.jpg",
      pose: "kokutsu",
      bracosCorretos: '<path d="M184 86 L138 78 L128 92"/><circle cx="136" cy="78" r="5" fill="#F5C400"/><path d="M184 88 L158 112"/>',
      bracosErro: '<path d="M190 92 L126 106"/>',
      erroPonto: [136, 78],
      pontosChave: ["Flexão controlada do pulso mantendo tensão muscular na articulação.", "Rotação do antebraço redireciona a força para fora do corpo."],
      errosEvitar: ["Deixar a mão relaxada perdendo o enganche."],
      guiaAlinhamento: { titulo: "Gancho Firme na Linha Média", eixo: "M136,52 L136,120", anguloTexto: "Pulso em gancho · Cotovelo baixo", corretoNota: "Prende e desvia sem perder distância.", erroNota: "Pulso frouxo sem retenção." }
    },
    {
      id: "maeude-hineri-uke",
      nome: "Maeude Hineri-uke / Deai-osae-uke",
      kanji: "前腕捻り受け・出合い押さえ受け",
      traducao: "Torção e Pressão de Antebraço ao Encontro",
      grupo: "defesas",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 p. 61 · Neutralização na saída",
      execucao: "Ao avançar ou encontrar o ataque antes da extensão máxima, pressiona e gira o antebraço sobre o braço adversário (Hineri torcendo para fora; Deai-osae afundando no nascimento do golpe).",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 86 L208 92"/><path d="M186 84 L214 98" stroke="#F5C400" stroke-width="5"/><path d="M148 86 L128 112"/>',
      bracosErro: '<path d="M156 92 L222 72"/>',
      erroPonto: [208, 92],
      pontosChave: ["Antecipar o contato antes que o golpe atinja velocidade máxima.", "Usar o giro completo do antebraço (Naiwan/Gaiwan) combinado com avanço da base."],
      errosEvitar: ["Esperar estático ou pressionar apenas com os dedos."],
      guiaAlinhamento: { titulo: "Interceptação Ativa na Saída", eixo: "M148,90 L226,90", anguloTexto: "Rotação de antebraço · Avanço", corretoNota: "Sufoca o golpe ainda na metade do trajeto.", erroNota: "Braço elevado sem rotação." }
    },
    {
      id: "ryosho-tsukami-uke",
      nome: "Ryosho Tsukami-uke",
      kanji: "両掌掴み受け",
      traducao: "Captura Dupla com Ambas as Palmas",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/ryosho-tsukami-uke.jpg",
      faixa: "Superior · Faixa Castanha+",
      katas: "Best Karate Vol. 1 p. 63 · Defesa e controlo de chute/braço",
      execucao: "As duas mãos abertas avançam em coordenação para aparar e agarrar simultaneamente o braço ou perna do oponente, trazendo-o para o centro de controlo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M148 82 L202 82"/><path d="M148 92 L202 96"/><circle cx="206" cy="89" r="7" stroke="#F5C400" stroke-width="2.5"/>',
      bracosErro: '<path d="M156 90 L224 76"/><path d="M156 96 L206 126"/>',
      erroPonto: [206, 89],
      pontosChave: ["Amortecer o impacto recuando levemente os cotovelos antes de travar.", "Manter o tronco estável sem inclinar atrás do golpe."],
      errosEvitar: ["Tentar apanhar de braços rígidos levando os dedos a bater de frente."],
      guiaAlinhamento: { titulo: "Acolhimento Simétrico das Palmas", eixo: "M148,89 L220,89", anguloTexto: "Ambas as palmas · Amortecimento", corretoNota: "Captura limpa sem soltar a base.", erroNota: "Mãos separadas sem coordenação." }
    },
    {
      id: "sokutei-mawashi-uke",
      nome: "Sokutei Mawashi-uke / Ashikubi Kake-uke",
      kanji: "足底回し受け・足首掛け受け",
      traducao: "Bloqueios Circulares com Planta e Tornozelo",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/sokutei-mawashi-uke.jpg",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 p. 65 · Defesas com perna contra chutes",
      execucao: "Variações defensivas com a perna contra chutes baixos ou médios: Sokutei Mawashi-uke varre em arco com a planta do pé; Ashikubi Kake-uke engancha e desvia com o tornozelo fletido.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L158 84"/><path d="M126 128 L174 156 L160 190"/><circle cx="164" cy="186" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L194 176"/>',
      baseErro: '<line x1="100" y1="84" x2="124" y2="132"/><line x1="124" y1="132" x2="124" y2="202"/>',
      erroPonto: [164, 186],
      pontosChave: ["Guarda superior intacta enquanto a perna da frente defende.", "Retorno rápido para base firme pronto para contragolpear."],
      errosEvitar: ["Abrir os braços para equilibrar durante o bloqueio com a perna."],
      guiaAlinhamento: { titulo: "Eixo Estável no Desvio Inferior", eixo: "M126,38 L126,204", anguloTexto: "Guarda alta · Perna ativa", corretoNota: "Desvia o chute mantendo tronco e braços prontos.", erroNota: "Perda de guarda e desequilíbrio." }
    },

    // ==================== BEST KARATE VOL. 4 (KUMITE 2) & VOL. 8 (+15) ====================
    {
      id: "shubo-uchi",
      nome: "Shubo-uchi",
      kanji: "手棒打ち",
      traducao: "Golpe com Antebraço em Bastão",
      grupo: "ataques-bracos",
      faixa: "Avançada · Kumite / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) p. 130 · Age-uke + Shubo-uchi",
      execucao: "Após bloquear um ataque alto com Age-uke e penetrar baixo com as ancas firmes, ataca a lateral das costelas ou o plexo utilizando o osso do antebraço estendido em bastão (Shubo).",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L190 54"/><path d="M150 92 L222 104"/><circle cx="204" cy="100" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M158 92 L208 118"/>',
      erroPonto: [204, 100],
      pontosChave: ["Entrar baixo dentro do alcance sem inclinar o tronco à frente.", "Unir a rotação das ancas ao impacto rígido do antebraço (Shubo)."],
      errosEvitar: ["Dobrar a cintura para alcançar o alvo ou abrir o cotovelo na subida."],
      guiaAlinhamento: { titulo: "Penetração Baixa após Age-uke", eixo: "M150,40 L150,204", anguloTexto: "Anca baixa · Antebraço firme", corretoNota: "Penetra em segurança mantendo a perna de trás enraizada.", erroNota: "Tronco quebrado para a frente." }
    },
    {
      id: "moroashi-gari",
      nome: "Moro-ashi-gari",
      kanji: "諸足刈り",
      traducao: "Varredura Dupla das Duas Pernas",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/moroashi-gari.jpg",
      faixa: "Superior · Kumite 2 / Faixa Preta",
      katas: "Best Karate Vol. 4 (Kumite 2) p. 37 · Táticas de Rasteira",
      execucao: "Varredura surpresa em trajetória circular baixa com a sola e tornozelo por trás de ambos os tornozelos do adversário quando este recua ou muda o peso, acompanhada de controle superior.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L166 78"/><path d="M126 128 L184 188 L222 194"/><circle cx="218" cy="192" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L194 166"/>',
      erroPonto: [218, 192],
      pontosChave: ["Manter o eixo baixo e o pé de apoio firme ao varrer em arco.", "Sincronizar a varredura com desequilíbrio do tronco do oponente."],
      errosEvitar: ["Chutar a canela em linha reta em vez de varrer rente ao tatame."],
      guiaAlinhamento: { titulo: "Varredura Rasteira Rente ao Tatame", eixo: "M126,188 L226,188", anguloTexto: "Trajeto rente ao solo", corretoNota: "Varre ambos os apoios no instante da mudança de peso.", erroNota: "Golpe alto sem poder de projeção." }
    },
    {
      id: "ushiro-kakato-barai",
      nome: "Ushiro-kakato-barai",
      kanji: "後踵払い",
      traducao: "Varredura pelo Calcanhar Recuado",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/ushiro-kakato-barai.jpg",
      faixa: "Superior · Kumite 2 / Faixa Preta",
      katas: "Best Karate Vol. 4 (Kumite 2) p. 37 · Quebra de Hanmi",
      execucao: "Ao avançar com soco quando o oponente gira para Hanmi, estende a perna da frente até ao tornozelo traseiro dele e varre para dentro com o pé ao mesmo tempo que empurra o peito com o braço.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L220 82"/><path d="M148 130 L214 196"/><circle cx="214" cy="196" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M158 88 L210 92"/>',
      erroPonto: [214, 196],
      pontosChave: ["A varredura do pé para dentro e o empurrão no tronco ocorrem exatamente ao mesmo tempo.", "Manter a anca baixa para alcançar o tornozelo traseiro."],
      errosEvitar: ["Varrer antes ou depois de empurrar, deixando o adversário escapar."],
      guiaAlinhamento: { titulo: "Binário simultâneo Pé-Peito", eixo: "M150,82 L220,196", anguloTexto: "Tração baixa · Empurrão alto", corretoNota: "Ação oposta simultânea derruba o eixo do adversário.", erroNota: "Movimentos separados sem alavanca." }
    },
    {
      id: "oshikomi-geri",
      nome: "Oshikomi-geri",
      kanji: "押し込み蹴り",
      traducao: "Pontapé de Pressão em Avanço",
      grupo: "ataques-pernas",
      ilustracaoUrl: "assets/ilustracoes/ataques/oshikomi-geri.jpg",
      faixa: "Avançada · Kumite 2 / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 58–65 · Cutting Kick",
      execucao: "Diferente do Kizami-geri puramente chicoteado, o Oshikomi-geri avança o quadril sobre o pé de apoio fletido para comprimir energia e penetrar com pressão contínua usando joelho, tornozelo e anca.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L164 82"/><path d="M126 128 L178 106 L232 98"/><circle cx="232" cy="98" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L206 116"/>',
      erroPonto: [232, 98],
      pontosChave: ["Flexão profunda do tornozelo da perna de apoio mantendo a altura das ancas constante.", "Combinar snap inicial do joelho com pressão do quadril para frente."],
      errosEvitar: ["Inclinar as costas para trás ao projetar o quadril."],
      guiaAlinhamento: { titulo: "Pressão Horizontal do Quadril", eixo: "M126,102 L236,98", anguloTexto: "Base baixa · Eixo firme", corretoNota: "Energia penetra sem perder equilíbrio após o impacto.", erroNota: "Recuo do tronco anulando a pressão." }
    },
    {
      id: "kani-basami",
      nome: "Kani-basami",
      kanji: "蟹挟",
      traducao: "Tesoura de Caranguejo (Sutemi-waza)",
      grupo: "ataques-pernas",
      faixa: "Superior · Kumite 2 / Faixa Preta",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 86, 90–91, 99 · Sutemi-waza",
      execucao: "Técnica de sacrifício (Sutemi-waza) a partir de distância curta: apoia-se uma mão no tatame enquanto as duas pernas atuam em tesoura — uma atrás dos joelhos do oponente e a outra na linha do peito/cintura — finalizando no solo.",
      pose: "chute",
      bracosCorretos: '<path d="M110 116 L90 194"/><path d="M120 132 L214 102"/><path d="M120 144 L212 178"/><circle cx="214" cy="102" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L200 148"/>',
      erroPonto: [214, 102],
      pontosChave: ["Apoiar a mão no chão enquanto gira o corpo lateralmente antes de fechar a tesoura.", "Cruzar uma perna alta no tronco e outra atrás dos joelhos simultaneamente."],
      errosEvitar: ["Jogar-se diretamente contra os joelhos sem rotação lateral (risco de lesão e falta)."],
      guiaAlinhamento: { titulo: "Eixo em Tesoura no Solo", eixo: "M90,194 L214,102", anguloTexto: "Sutemi-waza · Controle no solo", corretoNota: "Queda controlada seguida imediatamente de Kime.", erroNota: "Queda pesada sem proteção do apoio." }
    },
    {
      id: "mikazuki-barai",
      nome: "Mikazuki-barai",
      kanji: "三日月払い",
      traducao: "Defesa-Varredura em Meia-Lua",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/mikazuki-barai.jpg",
      faixa: "Avançada · Kumite 2 / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 46, 52",
      execucao: "Uso defensivo do Mikazuki-geri para aparar e desviar o braço ou perna atacante do adversário com a planta do pé em arco interno, abrindo ângulo imediato para Ushiro-geri ou Gyaku-zuki.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L162 82"/><path d="M126 128 L174 106 L206 112"/><circle cx="206" cy="112" r="7" fill="#F5C400"/>',
      bracosErro: '<path d="M134 128 L188 122"/>',
      erroPonto: [206, 112],
      pontosChave: ["Capturar o braço ou perna do oponente com a planta do pé em trajetória circular curta.", "Transferir o peso totalmente para a perna de apoio após o desvio para contra-atacar."],
      errosEvitar: ["Estender a perna longe demais e perder o centro para o contra-ataque."],
      guiaAlinhamento: { titulo: "Arco Curto de Desvio e Apoio", eixo: "M126,38 L126,204", anguloTexto: "Eixo estável no Jiku-ashi", corretoNota: "Apara o golpe e gira sobre o apoio sem cair.", erroNota: "Perna aberta gerando desequilíbrio." }
    },
    {
      id: "mawashi-shuto-uke",
      nome: "Mawashi Shuto-uke",
      kanji: "回し手刀受け",
      traducao: "Defesa Circular de Mão em Sabre",
      grupo: "defesas",
      ilustracaoUrl: "assets/ilustracoes/defesas/mawashi-shuto-uke.jpg",
      faixa: "Avançada · Kumite 2 / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 132, 138",
      execucao: "Partindo de Hanmi, desliza o pé da frente em trajeto semicircular (Hangetsu) transferindo o peso para a frente enquanto varre amplamente com Shuto de dentro para fora em harmonia com a rotação do quadril.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L216 74"/><path d="M150 94 L126 112"/><circle cx="216" cy="74" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M158 92 L208 98"/>',
      erroPonto: [216, 74],
      pontosChave: ["Deslizar em meia-lua aproximando e atraindo o braço atacante para dentro.", "Simultaneamente fechar com Empi ou soco após controlar o braço adversário."],
      errosEvitar: ["Usar apenas o braço para bloquear sem entrar com o quadril e a base."],
      guiaAlinhamento: { titulo: "Entrada Semicircular em Hangetsu", eixo: "M150,40 L150,204", anguloTexto: "Deslize curvo · Rotação da anca", corretoNota: "Desvia e encurta a distância no mesmo tempo.", erroNota: "Recuo estático sem penetração." }
    },
    {
      id: "soto-mawashi-uke",
      nome: "Soto-mawashi-uke",
      kanji: "外回し受け",
      traducao: "Defesa Circular Exterior-Interior",
      grupo: "defesas",
      faixa: "Avançada · Kumite 2 / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) p. 139",
      execucao: "Defesa circular de fora para dentro envolvendo o golpe direto adversário em arco amplo sincronizado com a rotação do tronco, permitindo agarrar/desviar e encaixar o contra-ataque simultâneo.",
      pose: "kokutsu",
      bracosCorretos: '<path d="M190 88 L234 78"/><path d="M190 92 L152 106"/><circle cx="234" cy="78" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M196 92 L228 110"/>',
      erroPonto: [234, 78],
      pontosChave: ["Guiar a mão em arco largo de fora para dentro sem abrir o cotovelo.", "Rotação limpa do antebraço mantendo guarda ativa da outra mão."],
      errosEvitar: ["Empurrar o braço em linha reta para baixo em vez de envolver em arco."],
      guiaAlinhamento: { titulo: "Arco Envolvente Exterior-Interior", eixo: "M190,44 L190,204", anguloTexto: "Kokutsu / Hangetsu · Rotação", corretoNota: "Captura a linha central com mínimo esforço.", erroNota: "Bloqueio rígido fora do tempo." }
    },
    {
      id: "tsuki-uke",
      nome: "Tsuki-uke",
      kanji: "突き受け",
      traducao: "Defesa em Soco Perfurante",
      grupo: "defesas",
      faixa: "Avançada · Jion / Faixa Marrom+",
      katas: "Jion (Movs. 36, 40) · Best Karate Vol. 8 pp. 106, 123",
      execucao: "Bloqueio ofensivo típico do kata Jion: enquanto um punho é erguido em guarda acima do ombro, o outro projeta-se para a frente em linha reta ao nível médio com o dorso do punho para cima, interceptando e pressionando o ataque.",
      ilustracaoUrl: "assets/ilustracoes/defesas/tsuki-uke.jpg",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L222 86"/><path d="M150 86 L128 58 L142 54"/><circle cx="222" cy="86" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M158 88 L210 104"/>',
      erroPonto: [222, 86],
      pontosChave: ["O punho que avança mantém o dorso para cima enquanto o punho oposto arma acima do ombro.", "Interceptar na linha central como um golpe que anula o ataque antes de ganhar força."],
      errosEvitar: ["Deixar o braço de trás caído ou empurrar o ombro para cima no impacto."],
      guiaAlinhamento: { titulo: "Projeção Direta na Linha Central", eixo: "M150,86 L228,86", anguloTexto: "Dorso acima · Guarda no ombro", corretoNota: "Ataque e defesa fundem-se no mesmo trajeto reto.", erroNota: "Cotovelo aberto e ombro tenso." }
    },
    {
      id: "jodan-kosa-uke",
      nome: "Kosa-uke (Jodan / Gedan)",
      kanji: "交叉受け",
      traducao: "Defesa Cruzada em X com Ambos os Punhos",
      grupo: "defesas",
      faixa: "Avançada · Gankaku / Faixa Marrom+",
      katas: "Gankaku (Movs. 8, 9) · Best Karate Vol. 8 pp. 23–27",
      execucao: "Bloqueio em X alto (Jodan) ou baixo (Gedan) cruzando fortemente os pulsos para prender ou quebrar o ataque descendente ou frontal, preparando imediatamente a torção ou projeção ao girar as ancas.",
      ilustracaoUrl: "assets/ilustracoes/defesas/jodan-kosa-uke.jpg",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L214 58"/><path d="M150 92 L204 66"/><circle cx="208" cy="62" r="7" fill="#F5C400"/>',
      bracosErro: '<path d="M158 92 L212 96"/>',
      erroPonto: [208, 62],
      pontosChave: ["Cruzar os antebraços perto dos pulsos formando ângulo sólido em X.", "Manter ombros baixos e encaixar o tronco sem cruzar sobre o rosto."],
      errosEvitar: ["Cruzar próximo aos cotovelos, perdendo firmeza e visibilidade."],
      guiaAlinhamento: { titulo: "Ponto de Cruzamento nos Pulsos", eixo: "M208,42 L208,140", anguloTexto: "Ângulo em X · Anca encaixada", corretoNota: "Estrutura rígida com visão livre acima dos punhos.", erroNota: "Cruzamento alto bloqueando a própria visão." }
    },
    {
      id: "ashi-fumikae",
      nome: "Ashi-fumikae",
      kanji: "足踏み換え",
      traducao: "Troca Rápida de Pés no Lugar",
      grupo: "movimentacoes",
      faixa: "Avançada · Kumite 2 / Faixa Roxa+",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 55, 65, 67, 108",
      execucao: "Sem recuar as ancas nem elevar a cabeça, recolhe rapidamente o pé da frente e troca o apoio para trás enquanto eleva ou projeta a outra perna ou golpe no mesmo instante — enganando a leitura de distância do adversário.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L192 80"/><path d="M150 92 L176 98"/>',
      guiaSvg: '<path d="M104 202 Q150 184 218 202" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><line x1="80" y1="52" x2="230" y2="52" stroke="#C89B00" stroke-width="1.5" stroke-dasharray="3 3"/>',
      bracosErro: '<path d="M158 94 L196 106"/>',
      erroPonto: [152, 55],
      pontosChave: ["Trocar os pés sem recuar o quadril — quem recua a anca telegrafa e perde força.", "Manter o plano horizontal da cabeça sem saltar para cima."],
      errosEvitar: ["Pular verticalmente durante a troca, permitindo ao oponente atacar no ar."],
      guiaAlinhamento: { titulo: "Troca Rente sem Oscilar Cabeça/Ancas", eixo: "M90,52 L220,52", anguloTexto: "Altura constante · Zero recuo", corretoNota: "Engana a leitura de distância e dispara em seguida.", erroNota: "Salto vertical e anca recuada." }
    },
    {
      id: "choyaku-hangeki",
      nome: "Choyaku-hangeki",
      kanji: "跳躍反撃",
      traducao: "Contra-ataque em Salto",
      grupo: "movimentacoes",
      faixa: "Superior · Kumite 2 / Faixa Preta",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 48–49, 56",
      execucao: "Diante de uma investida baixa ou varredura combinada a ataque superior, impulsiona verticalmente sobre os pés e ataca o rosto ou peito no ápice do salto, anulando o golpe inferior e convertendo a queda em Kime.",
      pose: "chute",
      bracosCorretos: '<path d="M126 84 L208 62"/><path d="M126 90 L102 104"/><circle cx="208" cy="62" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M134 92 L192 98"/>',
      erroPonto: [208, 62],
      pontosChave: ["Explodir com os dois joelhos recolhidos no instante exato da entrada do adversário.", "Acertar o alvo superior no ponto mais alto do salto antes de tocar o solo."],
      errosEvitar: ["Saltar atrasado ou sem fechar a guarda na descida."],
      guiaAlinhamento: { titulo: "Impulso Vertical e Kime no Ápice", eixo: "M126,38 L126,184", anguloTexto: "Salto explosivo · Alvo Jodan", corretoNota: "Neutraliza a rasteira e conclui no topo.", erroNota: "Salto raso e desequilíbrio na aterrissagem." }
    },
    {
      id: "mawarikomi",
      nome: "Mawarikomi",
      kanji: "回り込み",
      traducao: "Rotação-Contorno no Pé Pivô da Frente",
      grupo: "movimentacoes",
      faixa: "Avançada · Kumite 2 / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) p. 98",
      execucao: "Com todo o peso sustentado sobre a perna da frente como um pião, gira suavemente as ancas e pernas ao mesmo nível horizontal para sair da linha de ataque pelo flanco e aplicar Empi-uchi ou ataque pelas costas.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L124 94"/><path d="M150 92 L176 94"/>',
      guiaSvg: '<path d="M112 198 Q180 176 214 198" stroke="#F5C400" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><circle cx="212" cy="198" r="5" fill="#F5C400"/>',
      bracosErro: '<path d="M158 94 L196 108"/>',
      erroPonto: [212, 198],
      pontosChave: ["Usar a perna da frente como eixo pivô mantendo as ancas perfeitamente niveladas.", "Rotacionar o quadril junto com as pernas (nunca girar só os pés deixando o tronco para trás)."],
      errosEvitar: ["Levantar a anca no giro, perdendo equilíbrio no pivô sobre uma perna."],
      guiaAlinhamento: { titulo: "Pivô em Pião sobre a Perna da Frente", eixo: "M212,40 L212,204", anguloTexto: "Eixo dianteiro · Nível constante", corretoNota: "Contorna o ataque tomando as costas/flanco.", erroNota: "Eixo instável e tronco inclinado." }
    },
    {
      id: "suberikomi",
      nome: "Suberikomi",
      kanji: "滑り込み",
      traducao: "Entrada em Deslize Baixo",
      grupo: "movimentacoes",
      faixa: "Superior · Kumite 2 / Faixa Preta",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 100, 124",
      execucao: "No instante exato em que o oponente inicia um chute alto (Mawashi-geri ou Yoko-geri), abaixa rapidamente o centro de gravidade deslizando para dentro por baixo da perna dele e contra-atacando em distância zero com Kime.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 112 L224 114"/><path d="M150 118 L126 128"/>',
      baseCorreta: '<line x1="150" y1="88" x2="150" y2="146"/><path d="M150 146 L104 182 L88 202"/><path d="M150 146 L216 168 L224 202"/>',
      bracosErro: '<path d="M158 92 L208 98"/>',
      erroPonto: [150, 88],
      pontosChave: ["Não apenas agachar para esquivar: deslizar para frente entrando na linha do oponente.", "Manter os olhos no alvo e a coluna firme pronta para o golpe imediato."],
      errosEvitar: ["Baixar a cabeça olhando para o chão ou parar fora de alcance."],
      guiaAlinhamento: { titulo: "Deslize Penetrante sob o Chute", eixo: "M100,146 L228,146", anguloTexto: "Centro muito baixo · Avanço", corretoNota: "Entra no ângulo morto com ataque imediato.", erroNota: "Esquiva passiva sem penetração." }
    },
    {
      id: "deai-osae",
      nome: "Deai-osae (Sen-no-sen)",
      kanji: "出合い押さえ",
      traducao: "Supressão na Saída do Ataque",
      grupo: "movimentacoes",
      faixa: "Avançada · Kumite 2 / Faixa Marrom+",
      katas: "Best Karate Vol. 4 (Kumite 2) pp. 122, 134",
      execucao: "Partindo da guarda fluida Mizu-nagare-kamae, lê o início do movimento adversário (Sen-no-sen) e entra pressionando para baixo o braço atacante no exato momento em que ele se forma, aplicando Gyaku-zuki simultâneo.",
      pose: "zenkutsu",
      bracosCorretos: '<path d="M150 86 L204 102"/><path d="M150 92 L224 88"/><circle cx="204" cy="102" r="6" fill="#F5C400"/>',
      bracosErro: '<path d="M158 90 L204 94"/>',
      erroPonto: [204, 102],
      pontosChave: ["Interceptar o ataque na origem antes que ganhe aceleração.", "Pressionar para baixo com o antebraço mantendo o outro punho pronto no eixo central."],
      errosEvitar: ["Esperar o golpe estender totalmente (Go-no-sen tardio) e ficar preso na defesa."],
      guiaAlinhamento: { titulo: "Interceptação Antecipada no Centro", eixo: "M150,90 L228,90", anguloTexto: "Sen-no-sen · Pressionar e socar", corretoNota: "Anula o ataque adversário na nascença.", erroNota: "Reação tardia em bloco passivo." }
    },

    // ==================== ARMAS NATURAIS & PONTOS VITAIS (24 + 2 = 26) ====================
    {
      id: "zona-seiken",
      nome: "Seiken",
      kanji: "正拳",
      traducao: "Punho Frontal (Nós do Indicador e Médio)",
      grupo: "zonas-pontos",
      faixa: "Essencial · Todas as Faixas",
      katas: "Best Karate Vol. 1 p. 16 · Todos os Tsuki (Oi, Gyaku, Kizami)",
      execucao: "Arma principal dos socos retos (Tsuki). Fecha-se firmemente dobrando da ponta para a palma e travando o polegar sobre os dedos indicador e médio; o impacto concentra-se exclusivamente nos dois primeiros nós (Kento), mantendo o dorso da mão e o pulso em linha reta rígida.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<ellipse cx="222" cy="86" rx="18" ry="12" fill="rgba(245,196,0,0.35)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="144" cy="102" r="14" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Acertar exclusivamente com os nós dos dedos indicador e médio alinhados ao osso do antebraço.", "Manter pulso reto e tenso como continuação sólida do braço."],
      errosEvitar: ["Dobrar o pulso no impacto ou golpear com os nós dos dedos anelar e mínimo (risco de fratura)."],
      guiaAlinhamento: { titulo: "Eixo Reto Antebraço–Pulso–Kento", eixo: "M56,112 L244,112", anguloTexto: "Pulso 0° · 2 nós principais", corretoNota: "Alinhamento ósseo transfere 100% da força ao alvo.", erroNota: "Pulso dobrado dissipa força e lesiona." }
    },
    {
      id: "zona-uraken",
      nome: "Uraken",
      kanji: "裏拳",
      traducao: "Dorso do Punho",
      grupo: "zonas-pontos",
      faixa: "Básica · Faixa Laranja+",
      katas: "Best Karate Vol. 1 pp. 16, 75–76 · Heian Shodan, Nidan, Yodan",
      execucao: "Utiliza o dorso dos nós do indicador e do médio em golpes chicoteados (Uchi), explorando a mola rápida do cotovelo em trajetos laterais (Yoko-mawashi) ou verticais descendentes (Tate-mawashi) contra o rosto ou lateral do tronco.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<ellipse cx="232" cy="108" rx="14" ry="24" fill="rgba(245,196,0,0.35)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="198" cy="138" r="14" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Manter o punho bem fechado no instante do chicote.", "Relaxar o cotovelo e ombro antes da aceleração para gerar efeito de mola (snap)."],
      errosEvitar: ["Bater com o dorso frouxo ou empurrar em vez de estalar e recolher."],
      guiaAlinhamento: { titulo: "Superfície Dorsal dos Nós", eixo: "M232,74 L232,148", anguloTexto: "Snap do cotovelo · Recolha veloz", corretoNota: "Impacto seco com os nós dorsais de indicador e médio.", erroNota: "Dedos soltos sem pressão de fechamento." }
    },
    {
      id: "zona-kentsui",
      nome: "Kentsui (Tettsui / Shutsui)",
      kanji: "拳槌・鉄槌",
      traducao: "Punho em Martelo (Borda Carnosa Inferior)",
      grupo: "zonas-pontos",
      faixa: "Básica · Faixa Amarela+",
      katas: "Best Karate Vol. 1 p. 17 · Heian Shodan, Tekki Shodan, Empi",
      execucao: "Golpes de esmagamento desferidos com a base carnosa lateral do punho (lado do dedo mínimo). Também denominado Tettsui (martelo de ferro) ou Shutsui, é muito seguro para golpes descendentes, laterais ou circulares contra têmpora, clavícula, nariz e costelas.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<ellipse cx="212" cy="144" rx="26" ry="12" fill="rgba(245,196,0,0.35)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="144" cy="140" r="14" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Manter o dedo mínimo fortemente pressionado contra a palma para endurecer a borda.", "Usar o arco do antebraço e rotação do tronco como um martelo."],
      errosEvitar: ["Deixar o mindinho frouxo ou atingir com a lateral do osso do pulso."],
      guiaAlinhamento: { titulo: "Borda Lateral do Punho Fechado", eixo: "M186,144 L238,144", anguloTexto: "Borda carnosa firme", corretoNota: "Absorve impactos pesados sem ferir os metacarpos.", erroNota: "Impacto no osso do pulso ou dedo solto." }
    },
    {
      id: "zona-ippon-ken",
      nome: "Ippon-ken",
      kanji: "一本拳",
      traducao: "Punho de Um Nó (Indicador)",
      grupo: "zonas-pontos",
      faixa: "Intermediária · Faixa Verde+",
      katas: "Best Karate Vol. 1 p. 17 · Combate a pontos específicos",
      execucao: "Os dedos médio, anelar e mínimo fecham como no Seiken, enquanto a articulação média do indicador projeta-se para fora travada pelo polegar na lateral. Penetra pontos vitais pequenos: filtro nasal (Jinchu), têmpora e espaços intercostais.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<path d="M220 74 L248 82 L240 100 L216 94 Z" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="240" cy="86" r="14" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Travar firmemente a lateral do indicador com o polegar para a junta não ceder.", "Mirar apenas zonas moles ou pequenas (nariz, costelas, axila)."],
      errosEvitar: ["Deixar o polegar frouxo — o nó dobra para trás ao atingir o alvo."],
      guiaAlinhamento: { titulo: "Projeção Travada do Indicador", eixo: "M120,86 L252,86", anguloTexto: "Polegar trava lateralmente", corretoNota: "Concentra energia máxima numa área pontual.", erroNota: "Indicador frouxo sem trava do polegar." }
    },
    {
      id: "zona-nakadaka-ken",
      nome: "Nakadaka-ken (Nakadaka-ippon-ken)",
      kanji: "中高拳",
      traducao: "Punho do Nó Médio",
      grupo: "zonas-pontos",
      faixa: "Intermediária · Faixa Roxa+",
      katas: "Best Karate Vol. 1 p. 18 · Golpes precisos em pontos vitais",
      execucao: "Semelhante ao punho frontal, mas a junta média do dedo médio avança proeminente enquanto indicador e anelar comprimem-no pelos dois lados e o polegar reforça o travamento. Alvos típicos: ponte do nariz, abaixo do nariz e intercostais.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<path d="M226 90 L254 96 L248 114 L222 108 Z" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="244" cy="102" r="14" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Comprimir o indicador e o anelar fortemente contra o dedo médio avançado.", "Usar em alvos anatômicos estreitos e vulneráveis."],
      errosEvitar: ["Desalinhar os dois dedos vizinhos deixando a falange média sem suporte."],
      guiaAlinhamento: { titulo: "Trava Trilateral no Dedo Médio", eixo: "M120,104 L256,104", anguloTexto: "Indicador + Anelar + Polegar", corretoNota: "Nó médio projeta-se sólido e estável.", erroNota: "Falange solta com risco de luxação." }
    },
    {
      id: "zona-hiraken",
      nome: "Hiraken",
      kanji: "平拳",
      traducao: "Punho Semi-aberto / Nós Médios",
      grupo: "zonas-pontos",
      faixa: "Intermediária · Faixa Roxa+",
      katas: "Best Karate Vol. 1 p. 18 · Chinte, ataque às costelas",
      execucao: "As pontas dos quatro dedos dobram-se até tocarem a palma sem enrolar completamente, mantendo a linha reta dos quatro nós médios como superfície de impacto e o polegar bem fechado contra o indicador. Excelente para atacar entre as costelas ou sob o nariz.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<ellipse cx="242" cy="104" rx="14" ry="26" fill="rgba(245,196,0,0.35)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="242" cy="104" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Alinhar todos os quatro nós médios num plano sólido.", "Manter o polegar fortemente pressionado para fora da zona de choque."],
      errosEvitar: ["Deixar o polegar proeminente ou dobrar demais os dedos."],
      guiaAlinhamento: { titulo: "Frente Alinhada dos 4 Nós Médios", eixo: "M242,74 L242,138", anguloTexto: "Pontas na palma · Polegar preso", corretoNota: "Linha horizontal penetra entre costelas.", erroNota: "Dedos desiguais ou polegar exposto." }
    },
    {
      id: "zona-shuto",
      nome: "Shuto (Kaisho)",
      kanji: "手刀",
      traducao: "Faca da Mão (Mão em Sabre)",
      grupo: "zonas-pontos",
      faixa: "Essencial · Faixa Amarela+",
      katas: "Best Karate Vol. 1 p. 19 · Heian Nidan+, Bassai Dai, Kanku Dai",
      execucao: "Com os dedos retos, estendidos e comprimidos uns contra os outros, o dorso da mão e o pulso formam uma linha reta contínua; o polegar dobra-se firme contra a palma sem dobrar em excesso a base. Usa-se o bordo exterior (lado do mínimo) para bloquear ou golpear têmpora, artéria carótida e costelas.",
      pose: "kokutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("maoAberta", '<ellipse cx="182" cy="136" rx="46" ry="11" fill="rgba(245,196,0,0.38)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("maoAberta", "", '<circle cx="170" cy="90" r="14" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Comprimir o polegar firmemente contra o centro da palma para endurecer a faca.", "Manter os quatro dedos unidos como uma lâmina única sem dobrar o pulso."],
      errosEvitar: ["Afastar os dedos ou deixar o polegar apontando para cima ao golpear."],
      guiaAlinhamento: { titulo: "Lâmina Rígida da Borda Exterior", eixo: "M120,136 L244,136", anguloTexto: "Dedos unidos · Polegar recolhido", corretoNota: "Superfície firme como sabre para defesa e ataque.", erroNota: "Polegar solto ou pulso quebrado." }
    },
    {
      id: "zona-haito",
      nome: "Haito",
      kanji: "背刀",
      traducao: "Borda Interna da Mão (Lado do Indicador)",
      grupo: "zonas-pontos",
      faixa: "Intermediária · Faixa Verde+",
      katas: "Best Karate Vol. 1 p. 19 · Empi, Bassai Dai, Jion, Unsu",
      execucao: "Forma da mão idêntica ao Shuto, mas utiliza a borda oposta centrada na articulação base do indicador, com o polegar firmemente dobrado por baixo sobre a palma para proteger-se do impacto. Eficaz nos mesmos alvos do Shuto (pescoço, têmpora, plexo).",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("maoAberta", '<ellipse cx="184" cy="90" rx="44" ry="11" fill="rgba(245,196,0,0.38)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("maoAberta", "", '<circle cx="170" cy="92" r="15" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Esconder o polegar firmemente contra a palma para que não colida com o alvo.", "Usar rotação do antebraço no último instante para aumentar a velocidade da borda."],
      errosEvitar: ["Deixar o polegar exposto no trajeto do impacto — risco imediato de fratura/luxação."],
      guiaAlinhamento: { titulo: "Borda Radial com Polegar Protegido", eixo: "M122,90 L246,90", anguloTexto: "Polegar escondido · Borda firme", corretoNota: "Golpe veloz de dentro para fora ou circular.", erroNota: "Polegar levantado sofrendo o choque." }
    },
    {
      id: "zona-haishu",
      nome: "Haishu",
      kanji: "背手",
      traducao: "Dorso da Mão Aberta",
      grupo: "zonas-pontos",
      faixa: "Intermediária · Faixa Verde+",
      katas: "Best Karate Vol. 1 p. 20 · Tekki Nidan, Bassai Dai, Jion",
      execucao: "Toda a superfície dorsal da mão aberta com os dedos estendidos e comprimidos. Embora possa ser usada para chicotear em ataque ascendente ou lateral, sua aplicação predominante é em bloqueios rápidos (Haishu-uke) contra socos ou chutes.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("maoAberta", '<ellipse cx="180" cy="112" rx="34" ry="20" fill="rgba(245,196,0,0.38)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("maoAberta", "", '<circle cx="136" cy="112" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Manter mão e pulso completamente retos para não quebrar a extensão no bloqueio.", "Usar a mola do cotovelo ao interceptar o antebraço adversário."],
      errosEvitar: ["Relaxar os dedos ou dobrar o pulso para trás durante a defesa."],
      guiaAlinhamento: { titulo: "Plano Dorsal Rígido Mão-Pulso", eixo: "M52,112 L248,112", anguloTexto: "Pulso reto · Dedos unidos", corretoNota: "Superfície ampla desvia ataques limpos.", erroNota: "Mão mole e pulso quebrado." }
    },
    {
      id: "zona-nukite",
      nome: "Nukite & Nihon-nukite",
      kanji: "貫手・二本貫手",
      traducao: "Mão em Lança (4 Dedos ou 2 Dedos)",
      grupo: "zonas-pontos",
      faixa: "Essencial · Faixa Laranja+",
      katas: "Best Karate Vol. 1 p. 20 · Heian Nidan, Kanku Dai, Unsu",
      execucao: "Os dedos estendidos mantêm-se tensos com as pontas ligeiramente niveladas (dobrando levemente o indicador/anular para alinhar ao médio); no Nihon-nukite usam-se apenas dois dedos (indicador+médio ou indicador+polegar). Perfura costelas, flancos, plexo solar, olhos ou garganta.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("maoAberta", '<ellipse cx="250" cy="114" rx="14" ry="22" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("maoAberta", "", '<circle cx="252" cy="114" r="18" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Nivelar as pontas dos dedos dobrando ligeiramente a falange distal do médio.", "Proteger o polegar encaixado na palma e rodar o antebraço na entrada."],
      errosEvitar: ["Atingir com os dedos frouxos ou frouxidão no pulso — causa entorse imediata."],
      guiaAlinhamento: { titulo: "Alinhamento Axial das Pontas dos Dedos", eixo: "M56,114 L262,114", anguloTexto: "Eixo reto · Ponta nivelada", corretoNota: "Penetração cirúrgica em zonas moles.", erroNota: "Dedos desnivelados e moles." }
    },
    {
      id: "zona-teisho",
      nome: "Teisho",
      kanji: "底掌",
      traducao: "Base da Palma da Mão",
      grupo: "zonas-pontos",
      faixa: "Intermediária · Faixa Verde+",
      katas: "Best Karate Vol. 1 p. 21 · Bassai Dai, Jion, Chinte",
      execucao: "Formada a partir da mão aberta dobrando o pulso totalmente para trás para expor a base dura e carnosa da palma (calcanhar da mão). Muito poderosa para varrer golpes do oponente para baixo/lado ou golpear diretamente o queixo e rosto.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pulso", '<circle cx="192" cy="134" r="18" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pulso", "", '<circle cx="222" cy="112" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Flexionar o pulso ao máximo para trás expondo a base rígida da palma.", "Encolher ligeiramente os dedos para fora da área de impacto."],
      errosEvitar: ["Bater com o meio macio da palma ou deixar os dedos colidirem primeiro."],
      guiaAlinhamento: { titulo: "Flexão Dorsal Expondo o Calcanhar da Palma", eixo: "M56,134 L192,134", anguloTexto: "Pulso dobrado 90° atrás", corretoNota: "Impacto ósseo pesado alinhado diretamente ao rádio/ulna.", erroNota: "Choque nos dedos estendidos." }
    },
    {
      id: "zona-seiryuto",
      nome: "Seiryuto",
      kanji: "青龍刀",
      traducao: "Mão em Mandíbula de Boi",
      grupo: "zonas-pontos",
      faixa: "Avançada · Faixa Azul+",
      katas: "Best Karate Vol. 1 p. 21 · Unsu, bloqueios descendentes",
      execucao: "Dobrando a mão lateralmente (desvio ulnar), a borda da palma próxima ao pulso forma uma curva proeminente e sólida. A parte da palma logo abaixo do dedo mínimo bloqueia com força ataques diretos ou golpeia rosto, têmpora e clavícula.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("maoAberta", '<ellipse cx="144" cy="138" rx="22" ry="11" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("maoAberta", "", '<circle cx="224" cy="132" r="15" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Curvar o pulso para fora para expor apenas a base da borda ulnar.", "Conectar o movimento de queda do braço com o abaixamento da anca."],
      errosEvitar: ["Golpear com a ponta frouxa do dedo mínimo em vez da base rígida junto ao pulso."],
      guiaAlinhamento: { titulo: "Curva da Base Ulnar do Pulso", eixo: "M124,138 L168,138", anguloTexto: "Desvio lateral rígido", corretoNota: "Concentra o corte perto do punho.", erroNota: "Impacto nos dedos frágeis." }
    },
    {
      id: "zona-kumade",
      nome: "Kumade",
      kanji: "熊手",
      traducao: "Mão de Urso",
      grupo: "zonas-pontos",
      faixa: "Superior · Faixa Marrom+",
      katas: "Best Karate Vol. 1 p. 22 · Nijushiho, defesa pessoal",
      execucao: "Os quatro dedos dobram-se fortemente até as pontas tocarem as almofadas da palma, com o polegar igualmente dobrado e preso. Toda a superfície exposta da palma e das falanges dobradas atinge com peso o rosto, maxilar ou orelha.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("punho", '<circle cx="196" cy="116" r="24" fill="rgba(245,196,0,0.38)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("punho", "", '<circle cx="236" cy="116" r="15" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Pressionar firmemente todas as pontas dos dedos contra a palma para criar uma placa sólida.", "Dobrar o polegar firme contra a lateral."],
      errosEvitar: ["Deixar os dedos entreabertos no choque."],
      guiaAlinhamento: { titulo: "Placa Aberta com Falanges Travadas", eixo: "M196,86 L196,146", anguloTexto: "Palma inteira exposta", corretoNota: "Impacto amplo esmagador contra o rosto.", erroNota: "Dedos soltos sem trava." }
    },
    {
      id: "zona-washide",
      nome: "Washide",
      kanji: "鷲手",
      traducao: "Mão de Águia (Bico de Águia)",
      grupo: "zonas-pontos",
      faixa: "Superior · Faixa Marrom+",
      katas: "Best Karate Vol. 1 p. 22 · Gankaku, Unsu",
      execucao: "As pontas dos cinco dedos e do polegar convergem comprimidas num único ponto firme em forma de bico de ave, com o pulso fletido. Usada para perfurar a garganta, têmporas ou pontos vitais específicos.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pulso", '<circle cx="212" cy="146" r="14" fill="rgba(245,196,0,0.42)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pulso", "", '<circle cx="212" cy="146" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Unir firmemente todas as cinco pontas em apoio mútuo como um feixe sólido.", "Usar movimento seco de chicote do pulso/cotovelo."],
      errosEvitar: ["Deixar um dedo mais longo que os outros — perde a resistência coletiva."],
      guiaAlinhamento: { titulo: "Convergência das 5 Pontas em Bico", eixo: "M186,112 L212,148", anguloTexto: "5 dedos unidos em ponta", corretoNota: "Perfura zonas vitais sem dissipar energia.", erroNota: "Pontas desalinhadas." }
    },
    {
      id: "zona-keito",
      nome: "Keito",
      kanji: "鶏頭",
      traducao: "Pulso Cabeça de Galo",
      grupo: "zonas-pontos",
      faixa: "Superior · Faixa Preta",
      katas: "Best Karate Vol. 1 p. 23 · Bloqueios ascendentes",
      execucao: "A mão dobra-se para fora/cima (em forma de crista), com o polegar dobrado na junta e os demais dedos fletidos. A superfície de choque é a crista formada pelo polegar da base ao nó, muito eficaz para bloquear de baixo para cima o antebraço ou golpear a axila.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pulso", '<ellipse cx="164" cy="94" rx="22" ry="11" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pulso", "", '<circle cx="196" cy="128" r="15" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Tencionar fortemente a base do polegar dobrado formando uma crista dura.", "Subir em arco para levantar e desviar o braço atacante."],
      errosEvitar: ["Frouxidão no polegar ou tentar enganchar com os dedos abertos."],
      guiaAlinhamento: { titulo: "Crista Dorsal da Base do Polegar", eixo: "M138,94 L190,94", anguloTexto: "Desvio ascendente firme", corretoNota: "Controla e desvia o ataque de baixo para cima.", erroNota: "Pulso frouxo sem tensão." }
    },
    {
      id: "zona-kakuto",
      nome: "Kakuto (Koken)",
      kanji: "鶴頭・孤拳",
      traducao: "Pulso Dobrado / Cabeça de Grou",
      grupo: "zonas-pontos",
      faixa: "Avançada · Faixa Roxa+",
      katas: "Best Karate Vol. 1 p. 23 · Heian Yodan/Godan, Jiin, Sochin",
      execucao: "Dobrando a mão para dentro até o limite máximo com os dedos tensionados e comprimidos, o dorso arqueado do pulso torna-se uma arma compacta e poderosa — usada em bloqueios (Kakuto-uke) contra o antebraço ou em ataques à axila e queixo.",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pulso", '<path d="M148 100 Q176 80 206 96" fill="none" stroke="#F5C400" stroke-width="5" stroke-dasharray="5 3"/>', "", "correto"),
      svgErro: criarSvgZona("pulso", "", '<circle cx="222" cy="132" r="15" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Flexionar o punho ao máximo para expor o arco sólido dos ossos do carpo.", "Apoiar os dedos entre si para manter firmeza no dorso do pulso."],
      errosEvitar: ["Dobrar apenas pela metade, reduzindo a projeção do arco do pulso."],
      guiaAlinhamento: { titulo: "Arco Máximo do Carpo (Koken)", eixo: "M150,90 L204,90", anguloTexto: "Flexão máxima do pulso", corretoNota: "Golpeia ou bloqueia para cima com dureza óssea.", erroNota: "Pulso aberto perdendo o ângulo." }
    },
    {
      id: "zona-ude",
      nome: "Ude / Wan (Naiwan, Gaiwan, Haiwan, Shuwan)",
      kanji: "腕（内腕・外腕・背腕・手腕）",
      traducao: "Antebraço e suas Quatro Faces",
      grupo: "zonas-pontos",
      faixa: "Essencial · Todas as Faixas",
      katas: "Best Karate Vol. 1 p. 24 · Todos os bloqueios (Age, Soto, Uchi, Gedan)",
      execucao: "Principal zona de bloqueio do Karaté, usando as quatro faces perto do pulso: Naiwan (lado interno/radial), Gaiwan (lado externo/ulnar), Haiwan (parte superior/dorsal) e Shuwan (parte inferior/anterior). Também chamado Wanto (braço-espada) e Shubo (braço-bastão).",
      pose: "zenkutsu",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("braco", '<ellipse cx="102" cy="144" rx="44" ry="14" fill="rgba(245,196,0,0.38)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("braco", "", '<circle cx="152" cy="144" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Rodar o antebraço no último terço do movimento para aumentar velocidade e desvio.", "Contactar preferencialmente nos 10 cm próximos ao pulso (zona mais sólida)."],
      errosEvitar: ["Aparar ataques diretamente no meio do músculo sem rotação final."],
      guiaAlinhamento: { titulo: "4 Superfícies Ósseas de Bloqueio", eixo: "M56,144 L148,144", anguloTexto: "Naiwan · Gaiwan · Haiwan · Shuwan", corretoNota: "Superfície óssea com rotação desvia impactos fortes.", erroNota: "Bloqueio passivo na musculatura média." }
    },
    {
      id: "zona-hiji",
      nome: "Hiji (Empi)",
      kanji: "肘・猿臂",
      traducao: "Cotovelo (Arma de Esmagamento)",
      grupo: "zonas-pontos",
      faixa: "Básica · Faixa Laranja+",
      katas: "Best Karate Vol. 1 p. 24 · Heian Sandan, Tekki Shodan, Empi, Bassai",
      execucao: "Dobrar profundamente o cotovelo aproxima o músculo e expõe a ponta óssea dura (Empi / Hiji) para golpes esmagadores de curta distância (Ate-waza): frontal (Mae), ascendente (Tate), recuado (Ushiro), circular (Mawashi) e descendente (Otoshi).",
      pose: "kiba",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("braco", '<circle cx="242" cy="96" r="18" fill="rgba(245,196,0,0.42)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("braco", "", '<circle cx="196" cy="96" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Dobrar o braço ao máximo pressionando o bíceps ao antebraço.", "Mover o cotovelo com o peso do tronco e rotação da anca (nunca só do ombro)."],
      errosEvitar: ["Deixar o cotovelo pouco fletido e golpear com a parte traseira do braço."],
      guiaAlinhamento: { titulo: "Ponta Óssea em Flexão Máxima", eixo: "M168,96 L252,96", anguloTexto: "Flexão fechada · Peso do corpo", corretoNota: "Impacto concentrado na ponta dura do olécrano.", erroNota: "Ângulo aberto perdendo densidade de choque." }
    },
    {
      id: "zona-koshi",
      nome: "Koshi (Chusoku / Josokutei)",
      kanji: "虎趾・中足・上足底",
      traducao: "Bola do Pé (Metatarso)",
      grupo: "zonas-pontos",
      faixa: "Essencial · Faixa Branca+",
      katas: "Best Karate Vol. 1 p. 25 · Mae-geri, Mawashi-geri, Kanku Dai",
      execucao: "Os dedos dos pés são dobrados totalmente para cima enquanto se mantém tensão firme no tornozelo e nas articulações dos dedos, projetando a almofada anterior da planta do pé (Josokutei). Direcionado ao queixo, peito, plexo, estômago ou virilha.",
      pose: "chute",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pe", '<ellipse cx="104" cy="158" rx="18" ry="12" fill="rgba(245,196,0,0.42)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pe", "", '<circle cx="80" cy="154" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Puxar todos os cinco dedos para cima ao máximo antes de estender o chute.", "Empurrar o tornozelo à frente para que a bola do pé ultrapasse os dedos."],
      errosEvitar: ["Relaxar os dedos para frente e chutar os dedos contra o cotovelo ou quadril adversário."],
      guiaAlinhamento: { titulo: "Metatarso Projetado e Dedos Recolhidos", eixo: "M104,132 L104,174", anguloTexto: "Dedos para cima · Tornozelo tenso", corretoNota: "Impacto seguro e penetrante mesmo em superfícies duras.", erroNota: "Dedos estendidos vulneráveis a fratura." }
    },
    {
      id: "zona-sokuto",
      nome: "Sokuto",
      kanji: "足刀",
      traducao: "Faca do Pé (Borda Externa)",
      grupo: "zonas-pontos",
      faixa: "Essencial · Faixa Amarela+",
      katas: "Best Karate Vol. 1 p. 25 · Yoko-geri (Keage / Kekomi), Heian Nidan+",
      execucao: "Com os dedos curvados para cima, o dedão esticado acima e o tornozelo completamente dobrado lateralmente, utiliza-se o bordo exterior rígido do pé (como uma espada). Arma principal dos chutes laterais (Yoko-geri), Fumikiri e bloqueios baixos.",
      pose: "chute",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pe", '<ellipse cx="136" cy="166" rx="34" ry="10" fill="rgba(245,196,0,0.42)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pe", "", '<circle cx="152" cy="144" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Dobrar o tornozelo para dentro expondo a borda externa entre o quinto metatarso e o calcanhar.", "Manter o calcanhar ligeiramente avançado em relação à ponta dos dedos."],
      errosEvitar: ["Chutar com a sola inteira ou com a ponta do pé apontada para frente em Yoko-geri."],
      guiaAlinhamento: { titulo: "Borda Externa em Lâmina Lateral", eixo: "M96,166 L176,166", anguloTexto: "Tornozelo travado em 90°", corretoNota: "Faca do pé corta e empurra com máxima solidez.", erroNota: "Pé reto sem rotação do tornozelo." }
    },
    {
      id: "zona-kakato",
      nome: "Kakato (Ensho)",
      kanji: "踵・円踵",
      traducao: "Calcanhar",
      grupo: "zonas-pontos",
      faixa: "Básica · Faixa Laranja+",
      katas: "Best Karate Vol. 1 p. 26 · Ushiro-geri, Fumikomi, Kakato-otoshi",
      execucao: "O calcanhar sólido (também denominado Ensho) é a arma de impacto do pontapé recuado (Ushiro-geri), do pisão esmagador (Fumikomi), de quedas descendentes (Kakato-otoshi) e varreduras baixas de calcanhar.",
      pose: "chute",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pe", '<circle cx="174" cy="158" r="18" fill="rgba(245,196,0,0.42)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pe", "", '<circle cx="104" cy="158" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Apontar os dedos para baixo/dentro para expor a ponta maciça do calcâneo.", "Alinhar o impacto diretamente ao eixo da perna estendida."],
      errosEvitar: ["Esticar o peito do pé e bater com a planta em vez do calcanhar."],
      guiaAlinhamento: { titulo: "Alinhamento Calcâneo–Tíbia", eixo: "M176,42 L174,166", anguloTexto: "Calcanhar firme e exposto", corretoNota: "Transfere choque massivo com risco mínimo ao praticante.", erroNota: "Impacto raso sem exposição do calcanhar." }
    },
    {
      id: "zona-haisoku",
      nome: "Haisoku",
      kanji: "背足",
      traducao: "Peito do Pé (Dorso do Pé)",
      grupo: "zonas-pontos",
      faixa: "Básica · Faixa Amarela+",
      katas: "Best Karate Vol. 1 p. 26 · Mawashi-geri, Kin-geri, Nami-ashi",
      execucao: "Com o tornozelo completamente estendido, o pé e os dedos dobram-se para baixo expondo a superfície ampla do dorso do pé. Muito utilizado em ataques rápidos à virilha (Kin-geri), chicotes laterais em longo alcance (Mawashi-geri) e defesas em onda (Nami-gaeshi).",
      pose: "chute",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pe", '<ellipse cx="114" cy="126" rx="28" ry="10" transform="rotate(-24 114 126)" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pe", "", '<circle cx="80" cy="148" r="15" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Estender totalmente o tornozelo mantendo os dedos comprimidos para baixo.", "Usar preferencialmente contra zonas moles ou laterais do pescoço/cabeça."],
      errosEvitar: ["Chutar bloqueios de cotovelo com o peito do pé sem proteção (risco de lesão nos ossos do tarso)."],
      guiaAlinhamento: { titulo: "Extensão Plena do Dorso do Pé", eixo: "M154,104 L82,148", anguloTexto: "Tornozelo esticado · Dedos baixos", corretoNota: "Ganha alcance extra e velocidade de chicote.", erroNota: "Tornozelo solto ou dedos abertos." }
    },
    {
      id: "zona-tsumasaki",
      nome: "Tsumasaki",
      kanji: "爪先",
      traducao: "Pontas dos Dedos do Pé",
      grupo: "zonas-pontos",
      faixa: "Avançada · Faixa Azul+",
      katas: "Best Karate Vol. 1 p. 27 · Chutes penetrantes no abdómen/costelas",
      execucao: "Os cinco dedos do pé são mantidos juntos e rigidamente tensionados enquanto o tornozelo se estende, golpeando diretamente com as pontas dos dedos comprimidas — aplicado primariamente na região média (plexo solar, costelas, bexiga).",
      pose: "chute",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("pe", '<circle cx="76" cy="152" r="15" fill="rgba(245,196,0,0.42)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("pe", "", '<circle cx="76" cy="152" r="18" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Condicionar e apertar fortemente os dedos juntos num bloco único.", "Dirigir apenas a alvos moles do abdómen e tronco."],
      errosEvitar: ["Relaxar os dedos no momento do contato ou mirar ossos duros."],
      guiaAlinhamento: { titulo: "Feixe Unido das Pontas dos Dedos", eixo: "M156,112 L74,152", anguloTexto: "Tornozelo estendido · Ponta firme", corretoNota: "Penetração pontual profunda no plexo e costelas.", erroNota: "Dedos soltos sofrendo entorse." }
    },
    {
      id: "zona-hizagashira",
      nome: "Hizagashira (Shittsui)",
      kanji: "膝頭・膝槌",
      traducao: "Joelho (Martelo de Joelho)",
      grupo: "zonas-pontos",
      faixa: "Essencial · Faixa Laranja+",
      katas: "Best Karate Vol. 1 p. 27 · Hiza-geri, Empi, Kanku Dai, Unsu",
      execucao: "Como o cotovelo para os braços, a ponta sólida do joelho (Hizagashira / Shittsui — 'martelo de joelho') é letal a curta distância. Aplica-se puxando ou controlando o oponente contra o joelho direcionado à virilha, plexo, costelas ou coxa.",
      pose: "chute",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("joelho", '<circle cx="142" cy="72" r="22" fill="rgba(245,196,0,0.4)" stroke="#F5C400" stroke-width="3" stroke-dasharray="4 3"/>', "", "correto"),
      svgErro: criarSvgZona("joelho", "", '<circle cx="132" cy="148" r="16" stroke="#B5382A" stroke-width="2.5" stroke-dasharray="3 2" fill="rgba(181,56,42,0.18)"/>', "erro"),
      pontosChave: ["Dobrar o joelho completamente aproximando o calcanhar do glúteo.", "Projetar a anca para a frente/cima somando o peso do corpo à ponta da patela."],
      errosEvitar: ["Subir o joelho com o pé pendurado à frente e bater com a coxa em vez da ponta óssea."],
      guiaAlinhamento: { titulo: "Vetor do Quadril através da Patela", eixo: "M220,126 L138,70", anguloTexto: "Calcanhar recolhido · Anca à frente", corretoNota: "Golpe de esmagamento pesadíssimo a curta distância.", erroNota: "Perna aberta sem projeção da anca." }
    },
    {
      id: "pontos-vitais-frente",
      nome: "Pontos Vitais — Região Anterior (1–33)",
      kanji: "急所・前面",
      traducao: "Mapa Anatómico Anterior (Jodan, Chudan, Gedan)",
      grupo: "zonas-pontos",
      faixa: "Teoria & Aplicação · Todas as Faixas",
      katas: "Best Karate Vol. 1 pp. 138–139 · Estudo de precisão e Bunkai",
      execucao: "Classificação oficial de Masatoshi Nakayama para os 33 pontos vitais anteriores. JODAN (1–11): 1. Sutura coronal (Tento) · 2. Fontanela frontal · 3. Têmpora (Kasumi) · 4. Glabela (Uto) · 5. Órbita ocular · 6. Globo ocular · 7. Filtro nasal (Jinchu) · 8. Atrás da orelha · 9. Centro do maxilar inferior · 10. Lateral do pescoço (Keimyaku) · 11. Mandíbula. CHUDAN (12–26): 12. Fossa supraclavicular · 13. Fúrcula esternal · 14. Ângulo esternal · 15. Processo xifoide · 16. Face interna do pulso · 17. 4.º espaço intercostal · 18. Parte posterior do braço · 19. Abaixo dos mamilos · 20. Plexo solar (Suigetsu) · 21. Face interna do cotovelo · 22. 7.º espaço intercostal · 23. 11.º espaço intercostal (costelas flutuantes) · 24. Ponto abaixo do umbigo (Myojo) · 25. Dorso do pulso · 26. Dorso da mão. GEDAN (27–33): 27. Testículos (Kinteki) · 28. Região inguinal (Yako) · 29. Lateral inferior da coxa · 30. Fíbula/perónio · 31. Maléolo medial · 32. Peito do pé (Kori) · 33. Bordo externo do pé.",
      pose: "shizen",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("corpoFrente",
        '<g fill="#F5C400" stroke="#191613" stroke-width="1">' +
        '<circle cx="160" cy="24" r="3.5"/><circle cx="148" cy="34" r="3.5"/><circle cx="160" cy="34" r="3.5"/><circle cx="160" cy="43" r="3.5"/>' +
        '<circle cx="160" cy="68" r="4"/><circle cx="160" cy="88" r="4.5"/><circle cx="146" cy="96" r="3.5"/><circle cx="174" cy="96" r="3.5"/>' +
        '<circle cx="160" cy="112" r="4"/><circle cx="160" cy="134" r="4.5"/><circle cx="132" cy="162" r="3.5"/><circle cx="188" cy="162" r="3.5"/>' +
        '</g><text x="16" y="42" font-size="9" fill="#191613" font-weight="700">JODAN 1-11</text><text x="16" y="102" font-size="9" fill="#191613" font-weight="700">CHUDAN 12-26</text><text x="16" y="168" font-size="9" fill="#191613" font-weight="700">GEDAN 27-33</text>',
        "", "correto"),
      svgErro: criarSvgZona("corpoFrente", "",
        '<g stroke="#B5382A" stroke-width="2" fill="rgba(181,56,42,0.18)">' +
        '<rect x="134" y="54" width="52" height="18" rx="4"/><rect x="130" y="140" width="24" height="34" rx="4"/>' +
        '</g><text x="14" y="198" font-size="9" fill="#B5382A" font-weight="700">Golpe fora de alvo em área muscular densa</text>',
        "erro"),
      pontosChave: [
        "Jodan (1–11): Têmpora, glabela, abaixo do nariz (Jinchu), lateral do pescoço e mandíbula exigem precisão com Ippon-ken, Shuto, Uraken ou Seiken.",
        "Chudan (12–26): Plexo solar (Suigetsu #20), costelas intercostais (#17, #22, #23) e ponto abaixo do umbigo (#24) são os alvos principais de Oi-zuki, Gyaku-zuki, Mae-geri e Yoko-geri.",
        "Gedan (27–33): Região inguinal (#28), testículos (#27), fíbula (#30) e peito do pé (#32) são alvos de defesa pessoal imediata com Hiza-geri, Kin-geri e Fumikomi."
      ],
      errosEvitar: [
        "Treinar velocidade sem controle de distância (Sun-dome) sobre zonas vitais reais durante o Kumite.",
        "Atacar indiscriminadamente grandes massas musculares em vez dos eixos anatómicos vulneráveis."
      ],
      guiaAlinhamento: { titulo: "Divisão Anatómica 3 Níveis (33 Pontos)", eixo: "M160,20 L160,204", anguloTexto: "Jodan 1-11 · Chudan 12-26 · Gedan 27-33", corretoNota: "Todo o Kihon visa atingir exatamente esses pontos vitais com o vetor certo.", erroNota: "Golpe impreciso dispersa energia em músculos ou ossos protegidos." }
    },
    {
      id: "pontos-vitais-costas",
      nome: "Pontos Vitais — Região Posterior (1–16)",
      kanji: "急所・後面",
      traducao: "Mapa Anatómico Posterior (Nuca, Coluna e Pernas)",
      grupo: "zonas-pontos",
      faixa: "Teoria & Aplicação · Faixa Roxa+",
      katas: "Best Karate Vol. 1 pp. 140–141 · Bunkai, contra-ataque após giro",
      execucao: "Classificação oficial de Masatoshi Nakayama para os 16 pontos vitais posteriores. JODAN (1–3): 1. Sutura coronal · 2. Atrás da orelha (Dokko) · 3. Terceiro espaço intervertebral cervical (nuca/Keichu). CHUDAN (4–12): 4. Dorso da mão · 5. Dorso do pulso · 6. Face posterior do braço · 7. Espinha da escápula (Kassatsu) · 8. Entre a 5.ª e a 6.ª vértebras torácicas · 9. 4.º espaço intercostal · 10. Face interna do cotovelo · 11. 9.ª e 11.ª vértebras torácicas / zona renal · 12. Face interna do pulso. GEDAN (13–16): 13. Ponta da coluna/cóccix (Bitei) · 14. Prega glútea · 15. Músculo sóleo/tendão posterior (Fukurahagi) · 16. Bordo externo do pé.",
      pose: "shizen",
      bracosCorretos: "",
      bracosErro: "",
      svgCorreto: criarSvgZona("corpoCostas",
        '<g fill="#F5C400" stroke="#191613" stroke-width="1">' +
        '<circle cx="160" cy="24" r="3.5"/><circle cx="146" cy="38" r="3.5"/><circle cx="160" cy="50" r="4"/>' +
        '<circle cx="148" cy="72" r="3.5"/><circle cx="172" cy="72" r="3.5"/><circle cx="160" cy="80" r="4"/>' +
        '<circle cx="148" cy="100" r="4"/><circle cx="172" cy="100" r="4"/><circle cx="160" cy="126" r="4.5"/>' +
        '<circle cx="142" cy="134" r="3.5"/><circle cx="178" cy="134" r="3.5"/><circle cx="132" cy="182" r="3.5"/><circle cx="188" cy="182" r="3.5"/>' +
        '</g><text x="14" y="46" font-size="9" fill="#191613" font-weight="700">JODAN 1-3</text><text x="14" y="102" font-size="9" fill="#191613" font-weight="700">CHUDAN 4-12</text><text x="14" y="178" font-size="9" fill="#191613" font-weight="700">GEDAN 13-16</text>',
        "", "correto"),
      svgErro: criarSvgZona("corpoCostas", "",
        '<g stroke="#B5382A" stroke-width="2" fill="rgba(181,56,42,0.18)">' +
        '<rect x="136" y="60" width="48" height="46" rx="4"/>' +
        '</g><text x="14" y="198" font-size="9" fill="#B5382A" font-weight="700">Impacto sem controle em região lombar/coluna</text>',
        "erro"),
      pontosChave: [
        "Jodan (1–3): Nuca/3.ª vértebra (#3) e atrás da orelha (#2) são alvos críticos após esquiva ou Mawarikomi.",
        "Chudan (4–12): Região escapular (#7), vértebras torácicas (#8, #11) e rins aplicam-se em Bunkai após tomada de costas.",
        "Gedan (13–16): Cóccix (#13), prega glútea (#14) e músculo sóleo (#15) desequilibram instantaneamente quando atacados por trás ou em varredura."
      ],
      errosEvitar: [
        "Aplicar golpes reais à nuca ou coluna vertebral fora de demonstração controlada — zonas de extremo risco."
      ],
      guiaAlinhamento: { titulo: "Eixo Vertebral e Cadeia Posterior (16 Pontos)", eixo: "M160,20 L160,196", anguloTexto: "Jodan 1-3 · Chudan 4-12 · Gedan 13-16", corretoNota: "Precisão letal em contra-ataques pelas costas ou ângulo cego.", erroNota: "Ataques descontrolados na cadeia posterior." }
    }
  ];

  TECNICAS_KATAS.forEach(function (cfg) {
    TECNICAS.push(montarTecnicaKata(cfg));
  });

  // Helper para Embusen clássico em "I" (Taikyoku 1 a 6)

  var KATAS = window.DOJO_KATAS_DATA || [];
  var teoriaMod = window.DOJO_TEORIA_DATA || { CHECKLIST_INICIAL: [], TEORIA: {} };
  var CHECKLIST_INICIAL = teoriaMod.CHECKLIST_INICIAL || [];
  var TEORIA = teoriaMod.TEORIA || {};

  return {
    ACADEMIA: {
      nome: "Academia C.D. Arsénio Shotokan",
      nomeCurto: "C.D. Arsénio Shotokan",
      subtitulo: "Guia Técnico · Karate-Do Shotokan",
      logoPath: "assets/logo-academia.png",
      conviccao:
        "A técnica ganha forma quando o corpo obedece à mente, mas o verdadeiro Karaté começa quando a disciplina se torna parte de quem eu sou dentro e fora do dojo."
    },
    GRUPOS_TECNICOS: GRUPOS_TECNICOS,
    TECNICAS: TECNICAS,
    KATAS: KATAS,
    TEORIA: TEORIA,
    CHECKLIST_INICIAL: CHECKLIST_INICIAL
  };
})();

