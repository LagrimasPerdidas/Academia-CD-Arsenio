window.DOJO_TEORIA_DATA = (function () {
  "use strict";

  // Checklist inicial do exame (persistida em localStorage)
  var CHECKLIST_INICIAL = [
    { id: "chk-kiba", titulo: "Kiba-dachi com joelhos alinhados e pés paralelos", categoria: "Bases", nivel: "iniciacao" },
    { id: "chk-zenkutsu", titulo: "Zenkutsu-dachi (60/40) sem levantar calcanhar traseiro", categoria: "Bases", nivel: "iniciacao" },
    { id: "chk-kokutsu", titulo: "Kokutsu-dachi (70/30) com calcanhares em linha", categoria: "Bases", nivel: "formacao" },
    { id: "chk-oizuki", titulo: "Oi-zuki com chegada simultânea de pé e punho", categoria: "Ataques", nivel: "iniciacao" },
    { id: "chk-maegeri", titulo: "Mae-geri com recolha rápida (Hiki-ashi) e Koshi", categoria: "Ataques", nivel: "iniciacao" },
    { id: "chk-mawashi-yoko", titulo: "Mawashi-geri e Yoko-geri Kekomi com pivô completo do pé de apoio", categoria: "Ataques", nivel: "formacao" },
    { id: "chk-age-gedan", titulo: "Age-uke (45°) e Gedan-barai com rotação de antebraço", categoria: "Defesas", nivel: "iniciacao" },
    { id: "chk-soto-uchi-shuto", titulo: "Soto-uke, Uchi-uke e Shuto-uke com Hikite e encaixe de anca", categoria: "Defesas", nivel: "formacao" },
    { id: "chk-taikyoku1", titulo: "Taikyoku Shodan completo (20 movimentos + 2 Kiais)", categoria: "Katas", nivel: "iniciacao" },
    { id: "chk-taikyoku25", titulo: "Diferenças dos Taikyoku Nidan a Godan dominadas", categoria: "Katas", nivel: "iniciacao" },
    { id: "chk-heian1", titulo: "Heian Shodan completo com ritmo e olhar (Chakugan)", categoria: "Katas", nivel: "iniciacao" },
    { id: "chk-heian2345", titulo: "Série Heian Nidan a Godan com kime, transições e ritmo (Hyoshi)", categoria: "Katas", nivel: "formacao" },
    { id: "chk-neko-fudo", titulo: "Neko-ashi-dachi e Fudo-dachi com peso controlado e estabilidade", categoria: "Bases", nivel: "superiores" },
    { id: "chk-tekkishodan", titulo: "Tekki Shodan em Kiba-dachi com Kosa-dachi e Nami-ashi precisos", categoria: "Katas", nivel: "superiores" },
    { id: "chk-bassai-kanku", titulo: "Bassai Dai e Kanku Dai com controlo de ritmo lento/rápido", categoria: "Katas", nivel: "superiores" }
  ];
  // ==================== SEÇÃO TEORIA (Termos, Numeração 1-1000, História, Funakoshi e Estilos) ====================
  var TEORIA = {
    termos: [
      // Etiqueta & Dojo
      { termo: "Karate-do", kanji: "空手道", categoria: "Etiqueta", traducao: "Caminho das Mãos Vazias", significado: "Arte marcial de autodefesa sem armas cujo fim maior é a formação do caráter através da disciplina." },
      { termo: "Dojo", kanji: "道場", categoria: "Etiqueta", traducao: "Lugar do Caminho", significado: "Espaço sagrado de treino onde o praticante aperfeiçoa técnica, respeito e autocontrolo." },
      { termo: "Oss (Osu)", kanji: "押忍", categoria: "Etiqueta", traducao: "Pressionar e Suportar (Perseverar)", significado: "Saudação de respeito, confirmação e disposição inabalável de treinar com humildade." },
      { termo: "Rei (Ritsurei / Zarei)", kanji: "礼", categoria: "Etiqueta", traducao: "Saudação / Respeito", significado: "Vénia feita em pé (Ritsurei) ou ajoelhado em Seiza (Zarei). O Karaté começa e termina com respeito." },
      { termo: "Shomen ni Rei", kanji: "正面に礼", categoria: "Comandos", traducao: "Saudação à Frente de Honra", significado: "Vénia direcionada à parede principal do dojo (Kamiza), em respeito aos mestres e à tradição." },
      { termo: "Sensei ni Rei / Otagai ni Rei", kanji: "先生に礼・お互いに礼", categoria: "Comandos", traducao: "Saudação ao Mestre / Entre Praticantes", significado: "Momento formal de gratidão ao professor (Sensei) e aos colegas de treino antes e depois da aula." },
      { termo: "Sensei", kanji: "先生", categoria: "Etiqueta", traducao: "Aquele que nasceu antes", significado: "Mestre ou professor que guia os alunos pelo caminho técnico e ético do dojo." },
      { termo: "Sempai / Kohai", kanji: "先輩・後輩", categoria: "Etiqueta", traducao: "Mais antigo / Mais novo", significado: "Relação de cuidado, respeito e exemplo entre alunos mais graduados e iniciantes." },
      { termo: "Mokuso", kanji: "黙想", categoria: "Etiqueta", traducao: "Contemplação Silenciosa", significado: "Momento em Seiza antes e depois do treino para esvaziar a mente e focar no presente." },
      { termo: "Dojo Kun", kanji: "道場訓", categoria: "Etiqueta", traducao: "Preceitos do Dojo", significado: "Os 5 princípios recitados no fim da aula: Caráter, Sinceridade, Esforço, Etiqueta e Autocontrolo." },
      { termo: "Karate-gi / Obi", kanji: "空手着・帯", categoria: "Etiqueta", traducao: "Uniforme e Faixa", significado: "Vestimenta tradicional branca (simboliza pureza e igualdade) e faixa que representa o grau de dedicação." },

      // Comandos & Arbitragem
      { termo: "Yoi / Kamaete", kanji: "用意・構えて", categoria: "Comandos", traducao: "Preparar / Em Guarda", significado: "Comandos para assumir a postura de prontidão (Heiko-dachi) ou a posição inicial de combate." },
      { termo: "Hajime / Yame", kanji: "始め・止め", categoria: "Comandos", traducao: "Começar / Parar", significado: "Ordens diretas para iniciar imediatamente um exercício, kata ou combate, e para interromper retornando ao Yoi." },
      { termo: "Mawate", kanji: "回って", categoria: "Comandos", traducao: "Virar / Dar Meia-Volta", significado: "Comando para girar 180° no Kihon mantendo a base e a guarda prontas na direção oposta." },
      { termo: "Yasume / Kiritsu", kanji: "休め・起立", categoria: "Comandos", traducao: "Descansar / Levantar", significado: "Permissão para relaxar a postura após uma série intensa (Yasume) ou levantar-se após Seiza (Kiritsu)." },
      { termo: "Ippon / Waza-ari", kanji: "一本・技あり", categoria: "Comandos", traducao: "Ponto Inteiro / Meio Ponto", significado: "Pontuação oficial em Kumite tradicional (Shobu Ippon): técnica decisiva vale Ippon; técnica quase decisiva vale Waza-ari." },
      { termo: "Hantei / Hikiwake", kanji: "判定・引き分け", categoria: "Comandos", traducao: "Decisão / Empate", significado: "Chamada do árbitro para julgamento final ou declaração de empate após tempo regulamentar." },

      // Kihon, Corpo & Conceitos Técnicos
      { termo: "Kihon", kanji: "基本", categoria: "Kihon & Corpo", traducao: "Fundamento / Raiz", significado: "Treino repetitivo das bases, defesas, socos e chutes isolados para construir precisão." },
      { termo: "Kime", kanji: "決め", categoria: "Kihon & Corpo", traducao: "Foco / Decisão Total", significado: "Concentração instantânea de toda a energia muscular, base e respiração no ponto exato do impacto." },
      { termo: "Chakugan", kanji: "着眼", categoria: "Kihon & Corpo", traducao: "Olhar Direcionado", significado: "Olhar firme para o próximo alvo antes mesmo de girar o corpo ou avançar o passo." },
      { termo: "Hikite", kanji: "引手", categoria: "Kihon & Corpo", traducao: "Mão que Puxa", significado: "Recolha vigorosa do punho oposto à cintura, gerando torque na anca e potência ao braço que ataca." },
      { termo: "Tanden / Koshi", kanji: "丹田・腰", categoria: "Kihon & Corpo", traducao: "Centro Vital / Anca", significado: "Ponto abaixo do umbigo onde nasce o equilíbrio, a respiração e a rotação explosiva." },
      { termo: "Hiki-ashi / Kake-ashi", kanji: "引き足・掛け足", categoria: "Kihon & Corpo", traducao: "Recolha da Perna / Elevação do Joelho", significado: "Câmara rápida do joelho antes e depois de cada chute para evitar que a perna seja agarrada." },
      { termo: "Tai-sabaki", kanji: "体捌き", categoria: "Kihon & Corpo", traducao: "Esquiva / Gestão do Corpo", significado: "Deslocamento angular do corpo para sair da linha de ataque criando ângulo vantajoso." },
      { termo: "Ibuki / Nogare", kanji: "息吹・逃れ", categoria: "Kihon & Corpo", traducao: "Respiração Sonora / Suave", significado: "Ibuki é a expiração tensa e abdominal (Hangetsu); Nogare é a respiração silenciosa e fluida." },

      // Kata & Combate
      { termo: "Kata", kanji: "型・形", categoria: "Kata & Combate", traducao: "Forma / Molde", significado: "Combate imaginário codificado que preserva técnicas, ritmo, respiração e estratégia tradicional." },
      { termo: "Kumite", kanji: "組手", categoria: "Kata & Combate", traducao: "Encontro das Mãos (Combate)", significado: "Aplicação prática das técnicas com parceiro, do Kihon Ippon ao combate livre (Jiyu Kumite)." },
      { termo: "Embusen", kanji: "演武線", categoria: "Kata & Combate", traducao: "Linha de Execução do Kata", significado: "Mapa geométrico no tatame que o praticante percorre do início (Yoi) ao encerramento (Yame)." },
      { termo: "Bunkai", kanji: "分解", categoria: "Kata & Combate", traducao: "Análise / Desmontagem", significado: "Estudo prático de defesa pessoal por trás de cada movimento de um Kata." },
      { termo: "Kiai", kanji: "気合", categoria: "Kata & Combate", traducao: "União de Energia e Espírito", significado: "Grito curto e explosivo vindo do baixo abdómen (Tanden) que liberta potência máxima no golpe decisivo." },
      { termo: "Zanshin", kanji: "残心", categoria: "Kata & Combate", traducao: "Mente Alerta Remanescente", significado: "Estado de vigilância contínua após finalizar um golpe ou Kata — nunca baixar a guarda cedo." },
      { termo: "Ma-ai", kanji: "間合い", categoria: "Kata & Combate", traducao: "Distância e Tempo de Combate", significado: "Intervalo espacial e temporal exato entre dois lutadores onde um ataque pode atingir ou ser evitado." },
      { termo: "Sen no Sen / Go no Sen", kanji: "先の先・後の先", categoria: "Kata & Combate", traducao: "Antecipação / Contra-Ataque", significado: "Sen no Sen ataca no instante da intenção do oponente; Go no Sen defende/esquiva e contragolpeia imediatamente." },
      { termo: "Mushin / Fudoshin", kanji: "無心・不動心", categoria: "Kata & Combate", traducao: "Mente Vazia / Mente Imóvel", significado: "Estado mental livre de medo ou hesitação que reage naturalmente ao movimento do adversário." },

      // Armas Naturais & Níveis
      { termo: "Jodan / Chudan / Gedan", kanji: "上段・中段・下段", categoria: "Níveis & Armas", traducao: "Nível Alto / Médio / Baixo", significado: "As três zonas de ataque e defesa: cabeça/pescoço (Jodan), tronco/plexo (Chudan) e abdómen baixo/pernas (Gedan)." },
      { termo: "Seiken", kanji: "正拳", categoria: "Níveis & Armas", traducao: "Punho Frontal Correto", significado: "Superfície de impacto formada pelos nós dos dedos indicador e médio com pulso alinhado." },
      { termo: "Uraken / Tettsui", kanji: "裏拳・鉄槌", categoria: "Níveis & Armas", traducao: "Dorso do Punho / Martelo", significado: "Uraken golpeia com a parte superior dos nós; Tettsui atinge com a base lateral carnuda do punho fechado." },
      { termo: "Shuto / Haito", kanji: "手刀・背刀", categoria: "Níveis & Armas", traducao: "Faca Externa / Sabre Interno", significado: "Shuto usa o bordo externo (dedo mínimo); Haito usa o bordo interno da mão aberta (com polegar dobrado)." },
      { termo: "Teisho / Haishu", kanji: "掌底・背手", categoria: "Níveis & Armas", traducao: "Base da Palma / Dorso da Mão", significado: "Teisho golpeia ou defende com o calcanhar da palma; Haishu usa as costas da mão aberta." },
      { termo: "Nukite", kanji: "貫手", categoria: "Níveis & Armas", traducao: "Mão em Lança", significado: "Estocada penetrante com as pontas dos dedos unidos (Shihon 4 dedos, Nihon 2 dedos, Ippon 1 dedo)." },
      { termo: "Koshi (Pé) / Haisoku", kanji: "虎趾・背足", categoria: "Níveis & Armas", traducao: "Almofada Plantar / Peito do Pé", significado: "Koshi é a base dos dedos usada no Mae-geri; Haisoku é o dorso do pé usado em Mawashi-geri." },
      { termo: "Sokuto / Kakato", kanji: "足刀・踵", categoria: "Níveis & Armas", traducao: "Faca do Pé / Calcanhar", significado: "Sokuto é o bordo externo do pé (Yoko-geri); Kakato é o calcanhar usado em Ushiro-geri e pisões." },
      { termo: "Empi / Hiza / Sune", kanji: "猿臂・膝・脛", categoria: "Níveis & Armas", traducao: "Cotovelo / Joelho / Canela", significado: "Armas naturais de curta distância para ataques e bloqueios fechados." },
      { termo: "Hidari / Migi", kanji: "左・右", categoria: "Comandos", traducao: "Esquerda / Direita", significado: "Indica o lado de execução (ex.: Hidari Zenkutsu-dachi = base avançada esquerda)." },

      // Fundamentos Científicos & Conceitos (Best Karate Vol. 1 & 2)
      { termo: "Sun-dome", kanji: "寸止め", categoria: "Kata & Combate", traducao: "Paragem a Um Sun (~3 cm)", significado: "Controlo absoluto do golpe em Kime máximo a cerca de 3 centímetros do alvo vital sem ferir o parceiro no treino." },
      { termo: "Jiku-ashi / Do-kyaku", kanji: "軸足・動脚", categoria: "Kihon & Corpo", traducao: "Perna Pivô / Perna Móvel", significado: "Em todo passo ou pivô, a Jiku-ashi sustenta o eixo e gera impulso enquanto a Do-kyaku se desloca sem balançar os quadris." },
      { termo: "Jun-kaiten / Gyaku-kaiten", kanji: "順回転・逆回転", categoria: "Kihon & Corpo", traducao: "Rotação Regular / Inversa da Anca", significado: "Jun-kaiten roda a anca no mesmo sentido do golpe (Gyaku-zuki, Soto-uke); Gyaku-kaiten roda em sentido oposto (Age-uke, Uchi-uke, Gedan-barai)." },
      { termo: "Hanmi / Gyaku-hanmi", kanji: "半身・逆半身", categoria: "Kihon & Corpo", traducao: "Meia-Frente (45°) / Inversa", significado: "Posição diagonal dos ombros e ancas a ~45° que reduz a área exposta no Kokutsu/Zenkutsu; Gyaku-hanmi avança o quadril traseiro no Gyaku-zuki." },
      { termo: "Suri-ashi / Yori-ashi / Fumidashi", kanji: "摺り足・寄り足・踏み出し", categoria: "Kihon & Corpo", traducao: "Deslize Rasteiro / Duplo / em Arco", significado: "Os três modos clássicos de deslocamento de pés do Shotokan mantendo os quadris sempre na mesma altura ('regra da folha de papel')." },
      { termo: "Sei & Do", kanji: "静・動", categoria: "Kihon & Corpo", traducao: "Quiete (Imobilidade) e Movimento", significado: "Equilíbrio entre postura firme e calma antes da ação (Sei) e aceleração explosiva máxima no instante decisivo (Do)." },
      { termo: "Mizu-nagare Kamae", kanji: "水流れ構え", categoria: "Kata & Combate", traducao: "Guarda Água Fluente", significado: "Guarda de média distância (Best Karate Vol. 2) com antebraços fluindo na vertical/diagonal prontos para desviar e lançar Nagashi-zuki." },
      { termo: "Respiração (Retenção 20% & Shinkokyu)", kanji: "呼吸・丹田", categoria: "Kihon & Corpo", traducao: "Controlo Respiratório no Tanden", significado: "Nunca esvaziar 100% o ar dos pulmões durante o Kime ou Kiai: reter ~20% no baixo abdómen preserva pressão interna e prontidão." },
      { termo: "Proporção de Peso das Bases", kanji: "体重配分", categoria: "Kihon & Corpo", traducao: "6:4 · 3:7 · 5:5 · 1:9", significado: "Distribuição clássica de Nakayama: Zenkutsu-dachi 60% frente / 40% trás; Kokutsu-dachi 30% frente / 70% trás; Kiba-dachi 50%/50%; Neko-ashi 10%/90%." },
      { termo: "Progressão do Kumite (5 Níveis)", kanji: "組手段階", categoria: "Kata & Combate", traducao: "Gohon · Sambon · Kihon Ippon · Jiyu Ippon · Jiyu", significado: "Escada pedagógica Shotokan: 5 passos, 3 passos, 1 passo básico, 1 passo semilivre com distância móvel e combate livre." },
      { termo: "Kuzushi / Tsukuri / Kake", kanji: "崩し・作り・掛け", categoria: "Kata & Combate", traducao: "Desequilíbrio · Preparação · Execução", significado: "Os três instantes tácticos de um ataque ou projeção bem-sucedida em Kumite e Bunkai: quebrar a postura, posicionar e aplicar." },
      { termo: "Makiwara", kanji: "巻藁", categoria: "Kihon & Corpo", traducao: "Poste de Impacto de Palha", significado: "Instrumento tradicional de impacto gradual para testar alinhamento do pulso, firmeza da base e penetração do Kime." },
      { termo: "Kyusho", kanji: "急所", categoria: "Kata & Combate", traducao: "Pontos Vitais Anatómicos", significado: "Zonas vulneráveis estudadas nos Katas e em Best Karate Vol. 1: têmpora (Kasumi), filtro nasal (Jinchu), plexo solar (Suigetsu) e virilha (Kinteki)." },
      { termo: "Naiwan / Gaiwan / Haiwan / Shuwan", kanji: "内腕・外腕・背腕・手腕", categoria: "Níveis & Armas", traducao: "As 4 Faces do Antebraço (Ude)", significado: "Naiwan (borda interna do polegar, Uchi-uke), Gaiwan (borda externa do mindinho, Soto-uke/Gedan-barai), Haiwan (dorso superior, Age-uke) e Shuwan (face inferior)." },
      { termo: "Ippon-ken / Nakadaka-ken / Hiraken", kanji: "一本拳・中高拳・平拳", categoria: "Níveis & Armas", traducao: "Punhos Especiais (6 Ken)", significado: "Variações dos 6 punhos do Shotokan além de Seiken, Uraken e Tettsui para concentração pontual de impacto." },
      { termo: "Kumade / Seiryuto / Washide / Keito / Kakuto", kanji: "熊手・青龍刀・鷲手・鶏頭・鶴頭", categoria: "Níveis & Armas", traducao: "Formas Especiais de Mão Aberta (Kaisho)", significado: "Completam as 11 armas de mão aberta descritas em Best Karate Vol. 1 ao lado de Shuto, Haito, Haishu, Nukite e Teisho." }
    ],
    numeracao: {
      ate30: [
        { num: "1", kanji: "一", romaji: "Ichi", pronuncia: "Ití", uso: "1º tempo · Ippon (1 ponto)" },
        { num: "2", kanji: "二", romaji: "Ni", pronuncia: "Ní", uso: "Nidan (2º nível / Kata)" },
        { num: "3", kanji: "三", romaji: "San", pronuncia: "Sân", uso: "Sandan (3º nível) · Sanbon-zuki" },
        { num: "4", kanji: "四", romaji: "Shi / Yon", pronuncia: "Xí / Iôn", uso: "Yondan (4º nível)" },
        { num: "5", kanji: "五", romaji: "Go", pronuncia: "Gô", uso: "Godan (5º nível) · Gohon Kumite" },
        { num: "6", kanji: "六", romaji: "Roku", pronuncia: "Rôku", uso: "Rokudan (6º nível · Taikyoku 6)" },
        { num: "7", kanji: "七", romaji: "Shichi / Nana", pronuncia: "Xití / Naná", uso: "Shichidan (7º Dan) · 7º Kyu" },
        { num: "8", kanji: "八", romaji: "Hachi", pronuncia: "Hatí", uso: "Hachidan (8º Dan) · Hachiji-dachi" },
        { num: "9", kanji: "九", romaji: "Ku / Kyu", pronuncia: "Kú / Kiú", uso: "Kudan (9º Dan) · 9º Kyu" },
        { num: "10", kanji: "十", romaji: "Ju", pronuncia: "Djú", uso: "Judan (10º Dan) · Jitte (Dez Mãos)" },
        { num: "11", kanji: "十一", romaji: "Ju-ichi", pronuncia: "Djú-ití", uso: "10 + 1" },
        { num: "12", kanji: "十二", romaji: "Ju-ni", pronuncia: "Djú-ní", uso: "10 + 2" },
        { num: "13", kanji: "十三", romaji: "Ju-san", pronuncia: "Djú-sân", uso: "10 + 3" },
        { num: "14", kanji: "十四", romaji: "Ju-yon / Ju-shi", pronuncia: "Djú-iôn", uso: "10 + 4" },
        { num: "15", kanji: "十五", romaji: "Ju-go", pronuncia: "Djú-gô", uso: "10 + 5" },
        { num: "16", kanji: "十六", romaji: "Ju-roku", pronuncia: "Djú-rôku", uso: "10 + 6" },
        { num: "17", kanji: "十七", romaji: "Ju-nana / Ju-shichi", pronuncia: "Djú-naná", uso: "10 + 7" },
        { num: "18", kanji: "十八", romaji: "Ju-hachi", pronuncia: "Djú-hatí", uso: "10 + 8" },
        { num: "19", kanji: "十九", romaji: "Ju-kyu / Ju-ku", pronuncia: "Djú-kiú", uso: "10 + 9" },
        { num: "20", kanji: "二十", romaji: "Ni-ju", pronuncia: "Ní-djú", uso: "2 × 10 (Total de mov. nos Taikyoku)" },
        { num: "21", kanji: "二十一", romaji: "Ni-ju-ichi", pronuncia: "Ní-djú-ití", uso: "20 + 1 (Mov. de Heian Shodan)" },
        { num: "22", kanji: "二十二", romaji: "Ni-ju-ni", pronuncia: "Ní-djú-ní", uso: "20 + 2" },
        { num: "23", kanji: "二十三", romaji: "Ni-ju-san", pronuncia: "Ní-djú-sân", uso: "20 + 3 (Mov. de Heian Godan)" },
        { num: "24", kanji: "二十四", romaji: "Ni-ju-yon / Ni-ju-shi", pronuncia: "Ní-djú-xí", uso: "Nijushiho (24 passos)" },
        { num: "25", kanji: "二十五", romaji: "Ni-ju-go", pronuncia: "Ní-djú-gô", uso: "20 + 5" },
        { num: "26", kanji: "二十六", romaji: "Ni-ju-roku", pronuncia: "Ní-djú-rôku", uso: "20 + 6 (Mov. de Heian Nidan)" },
        { num: "27", kanji: "二十七", romaji: "Ni-ju-nana / Ni-ju-shichi", pronuncia: "Ní-djú-naná", uso: "20 + 7 (Mov. de Heian Yondan)" },
        { num: "28", kanji: "二十八", romaji: "Ni-ju-hachi", pronuncia: "Ní-djú-hatí", uso: "20 + 8" },
        { num: "29", kanji: "二十九", romaji: "Ni-ju-kyu", pronuncia: "Ní-djú-kiú", uso: "20 + 9 (Mov. de Tekki Shodan)" },
        { num: "30", kanji: "三十", romaji: "San-ju", pronuncia: "Sân-djú", uso: "3 × 10" }
      ],
      dezenas100: [
        { num: "40", kanji: "四十", romaji: "Yon-ju / Shi-ju", pronuncia: "Iôn-djú", uso: "4 × 10 (Mov. de Sochin)" },
        { num: "50", kanji: "五十", romaji: "Go-ju", pronuncia: "Gô-djú", uso: "5 × 10 (Base do nome Gojushiho)" },
        { num: "60", kanji: "六十", romaji: "Roku-ju", pronuncia: "Rôku-djú", uso: "6 × 10" },
        { num: "70", kanji: "七十", romaji: "Nana-ju / Shichi-ju", pronuncia: "Naná-djú", uso: "7 × 10" },
        { num: "80", kanji: "八十", romaji: "Hachi-ju", pronuncia: "Hatí-djú", uso: "8 × 10" },
        { num: "90", kanji: "九十", romaji: "Kyu-ju", pronuncia: "Kiú-djú", uso: "9 × 10" },
        { num: "100", kanji: "百", romaji: "Hyaku", pronuncia: "Riáku", uso: "1 centena (ex.: 100 socos de Kihon)" }
      ],
      centenas1000: [
        { num: "200", kanji: "二百", romaji: "Ni-hyaku", pronuncia: "Ní-riáku", uso: "2 × 100" },
        { num: "300", kanji: "三百", romaji: "San-byaku", pronuncia: "Sân-biáku", uso: "3 × 100 (atenção: som 'byaku')" },
        { num: "400", kanji: "四百", romaji: "Yon-hyaku", pronuncia: "Iôn-riáku", uso: "4 × 100" },
        { num: "500", kanji: "五百", romaji: "Go-hyaku", pronuncia: "Gô-riáku", uso: "5 × 100" },
        { num: "600", kanji: "六百", romaji: "Rop-pyaku", pronuncia: "Rôp-piáku", uso: "6 × 100 (atenção: som 'ppyaku')" },
        { num: "700", kanji: "七百", romaji: "Nana-hyaku", pronuncia: "Naná-riáku", uso: "7 × 100" },
        { num: "800", kanji: "八百", romaji: "Hap-pyaku", pronuncia: "Ráp-piáku", uso: "8 × 100 (atenção: som 'ppyaku')" },
        { num: "900", kanji: "九百", romaji: "Kyu-hyaku", pronuncia: "Kiú-riáku", uso: "9 × 100" },
        { num: "1000", kanji: "千", romaji: "Sen", pronuncia: "Sên", uso: "Mil (ex.: 1000 repetições de treino)" }
      ],
      graus: [
        { num: "Kyu", kanji: "級", romaji: "Kyu (9º ao 1º)", pronuncia: "Kiú", uso: "Faixas coloridas (ordem decrescente até 1º Kyu)" },
        { num: "Dan", kanji: "段", romaji: "Shodan a Judan", pronuncia: "Dân", uso: "Graus de Faixa Preta (1º ao 10º Dan) e ordem dos Katas (Shodan=1º, Nidan=2º, Sandan=3º, Yondan=4º, Godan=5º, Rokudan=6º)" }
      ]
    },
    funakoshi: {
      titulo: "Mestre Gichin Funakoshi (1868–1957)",
      subtitulo: "O Pai do Karaté Moderno e Fundador do Shotokan",
      resumo: "Nascido em Shuri (Okinawa) em 1868, Gichin Funakoshi transformou uma arte marcial secreta de ilha num caminho educativo universal de disciplina e formação humana.",
      topicos: [
        {
          titulo: "Infância frágil e treino secreto em Okinawa",
          texto: "Criança de saúde delicada, iniciou-se ainda jovem com o mestre Anko Azato e depois com Anko Itosu. Como o treino era proibido/secreto, treinava à noite no quintal de Azato repetindo um único kata — como Naihanchi (Tekki) — durante anos até o mestre aprovar."
        },
        {
          titulo: "Professor, poeta e a origem de 'Shoto'",
          texto: "Professor primário de profissão e amante da caligrafia e poesia clássica, Funakoshi assinava seus poemas com o pseudónimo 'Shoto' (ondas nos pinheiros — inspirado pelo som do vento nas copas do Monte Torao onde caminhava). Em 1936/1939, seus alunos batizaram o primeiro dojo em Tóquio de Shotokan ('Casa de Shoto')."
        },
        {
          titulo: "1922: A apresentação em Tóquio e Jigoro Kano",
          texto: "Em 1922, viajou ao Japão para a Primeira Exibição Nacional de Educação Física e foi convidado pelo criador do Judo, Jigoro Kano, a demonstrar no lendário Kodokan. A receção foi tão marcante que Funakoshi permaneceu no Japão ensinando em universidades como Keio, Waseda e Takushoku."
        },
        {
          titulo: "De 'Mão Chinesa' para 'Mão Vazia' (Karaté-Do)",
          texto: "Nos anos 1930, propôs alterar a escrita de 唐手 ('Mão da China/Tang') para 空手 ('Mão Vazia') e acrescentar 道 ('Do' — Caminho), enfatizando que o praticante não usa armas e deve esvaziar a mente do ego, da arrogância e da violência gratuita."
        },
        {
          titulo: "O livro 'Karate-Do Kyohan' e os 20 Preceitos",
          texto: "Publicou obras históricas culminando no 'Karate-Do Kyohan' (Texto Mestre) e deixou os 'Niju Kun' (20 Preceitos), começando por: 'O Karaté começa e termina com respeito' e 'No Karaté não existe primeiro ataque' (Karate ni sente nashi)."
        }
      ],
      preceitosDestaque: [
        "1. Não esqueça que o Karaté começa com respeito e termina com respeito.",
        "2. No Karaté não existe atitude ofensiva (Karate ni sente nashi).",
        "4. Conheça primeiro a si mesmo; depois conheça os outros.",
        "9. O treino do Karaté dura toda a vida.",
        "19. Nunca esqueça a força e a fraqueza da potência, a extensão e contração do corpo e a rapidez e lentidão da técnica."
      ]
    },
    historiaShotokan: [
      {
        periodo: "Séc. XVII – XIX · Okinawa",
        titulo: "As Raízes no Tode e nas Três Escolas",
        texto: "Proibidos de portar armas após a invasão de Satsuma em 1609, mestres de Okinawa desenvolveram o Te / Tode combinando luta local e artes chinesas, dando origem ao Shuri-te, Naha-te e Tomari-te."
      },
      {
        periodo: "1868 – 1922 · Gichin Funakoshi",
        titulo: "De Okinawa para Tóquio",
        texto: "Formado por Anko Azato e Anko Itosu, Funakoshi sistematizou 15 katas iniciais e levou o Karaté ao Japão continental em 1922, introduzindo também o uniforme branco (gi) e o sistema de faixas inspirado no Judo."
      },
      {
        periodo: "1936 – 1945 · O Primeiro Dojo Shotokan",
        titulo: "A Casa dos Pinheiros Ondulantes",
        texto: "Construído em Mejiro (Tóquio) com apoio de alunos e admiradores, o dojo Shotokan consolidou o estilo antes de ser destruído nos bombardeamentos de 1945 e reconstruído pela nova geração."
      },
      {
        periodo: "1935 – 1957 · Yoshitaka Funakoshi",
        titulo: "Bases Baixas, Chutes Altos e Dinâmica",
        texto: "Yoshitaka (Gigo) Funakoshi, filho do fundador, modernizou a mecânica com bases baixas e alongadas (Zenkutsu, Kiba, Fudo), o chute Yoko-geri e a transição explosiva com rotação de anca."
      },
      {
        periodo: "1949 – Hoje · JKA e Academia C.D. Arsénio",
        titulo: "Padronização Global e Tradição no Dojo",
        texto: "Sob liderança de Masatoshi Nakayama e da Japan Karate Association (JKA), o Shotokan estruturou os 26+ katas clássicos e a tríade Kihon–Kata–Kumite ensinada hoje na Academia C.D. Arsénio Shotokan."
      }
    ],
    estilos: {
      resumoGeral: "Embora existam dezenas de escolas e linhagens derivadas em todo o mundo (mais de 50 organizações regionais), a Federação Mundial de Karaté (WKF) reconhece oficialmente 4 grandes estilos tradicionais japoneses, acompanhados de outras escolas históricas muito respeitadas:",
      quatroPrincipais: [
        {
          nome: "Shotokan-ryu (松濤館流)",
          fundador: "Gichin Funakoshi (1936)",
          foco: "Bases baixas e longas, deslocamentos lineares amplos, socos e chutes diretos de longo alcance e kime explosivo."
        },
        {
          nome: "Goju-ryu (剛柔流)",
          fundador: "Chojun Miyagi (1930)",
          foco: "Equilíbrio entre 'Duro e Suave' (Go e Ju): bases curtas (Sanchin), respiração sonora Ibuki e combate de curta distância."
        },
        {
          nome: "Shito-ryu (糸東流)",
          fundador: "Kenwa Mabuni (1934)",
          foco: "Funde Shuri-te e Naha-te, mantendo o maior acervo de Katas tradicionais (mais de 40) com defesas angulares rápidas."
        },
        {
          nome: "Wado-ryu (和道流)",
          fundador: "Hironori Otsuka (1934)",
          foco: "Caminho da Paz/Harmonia: combina o Karaté de Funakoshi com princípios de esquiva suave (Tai-sabaki) do Jujutsu."
        }
      ],
      outrosNotaveis: [
        "Kyokushin (Masutatsu Oyama) — Karaté de contato pleno focado em resistência física.",
        "Shorin-ryu (Choshin Chibana) — Linhagem tradicional direta de Okinawa, bases naturais médias.",
        "Uechi-ryu (Kanbun Uechi) — Escola de Okinawa baseada no Tigre, Garça e Dragão com calejamento.",
        "Isshin-ryu (Tatsuo Shimabuku) — Síntese de Shorin e Goju com punho vertical característico."
      ]
    },
    dojoKun: {
      titulo: "Dojo Kun — Os Cinco Preceitos do Dojo",
      subtitulo: "Código Ético do Karaté Shotokan",
      kanji: "道場訓",
      intro: "Recitado em Seiza no final do treino em resposta ao Sempai ou Sensei. Cada preceito começa pela palavra japonesa 'Hitotsu' ('Primeiro'), ensinando que os cinco valores têm exatamente o mesmo peso e não existe hierarquia entre eles.",
      preceitos: [
        {
          ordem: "1º Hitotsu",
          kanji: "一、人格完成に努むること",
          japones: "Hitotsu! Jinkaku kansei ni tsutomuru koto.",
          pronuncia: "Ritótsu! Djinkáku kansêi ni tsutômuru kôto.",
          traducao: "Esforçar-se para a formação do caráter.",
          significado: "A técnica física sem caráter não tem valor marcial. O treino diário molda humildade, autodomínio, coragem e honestidade fora do tatame."
        },
        {
          ordem: "2º Hitotsu",
          kanji: "一、誠の道を守ること",
          japones: "Hitotsu! Makoto no michi wo mamoru koto.",
          pronuncia: "Ritótsu! Makôto no mití ô mamôru kôto.",
          traducao: "Fidelidade para com o verdadeiro caminho da razão.",
          significado: "Agir com sinceridade, lealdade aos colegas, professores e princípios justos, defendendo a verdade mesmo quando ninguém está a observar."
        },
        {
          ordem: "3º Hitotsu",
          kanji: "一、努力の精神を養うこと",
          japones: "Hitotsu! Doryoku no seishin wo yashinau koto.",
          pronuncia: "Ritótsu! Dorióku no sêishin ô iachináu kôto.",
          traducao: "Criar o intuito de esforço (perseverança).",
          significado: "Superar a preguiça e as dificuldades pela prática constante. No Karaté não existem atalhos: cada repetição constrói resistência mental e física."
        },
        {
          ordem: "4º Hitotsu",
          kanji: "一、礼儀を重んずること",
          japones: "Hitotsu! Reigi wo omonzuru koto.",
          pronuncia: "Ritótsu! Rêigui ô omonzúru kôto.",
          traducao: "Respeito acima de tudo.",
          significado: "O Karaté começa e termina com cortesia (Rei). Respeitar os mais velhos, os graduados, os iniciantes, o espaço do dojo e a si próprio."
        },
        {
          ordem: "5º Hitotsu",
          kanji: "一、血気の勇を戒むること",
          japones: "Hitotsu! Kekki no yu wo imashimuru koto.",
          pronuncia: "Ritótsu! Kék-ki no iú ô imachimúru kôto.",
          traducao: "Conter o espírito de agressão.",
          significado: "Dominar impulsos violentos, provocações e orgulho. A verdadeira coragem está em evitar o conflito e usar o Karaté apenas para defesa legítima."
        }
      ],
      regraOuro: "Em japonês, todos os 5 preceitos começam por 'Hitotsu' ('Um / Primeiro') e não por 1º, 2º, 3º — porque todos são prioritários no mesmo nível."
    },
    katasSignificados: {
      titulo: "Katas do Karaté Shotokan — Nomes, Traduções e Significados",
      subtitulo: "Forma · Simbolismo · Tradição",
      kanji: "形",
      intro: "A palavra Kata (形) significa literalmente 'Forma' ou 'Molde'. Cada kata guarda combates imaginários codificados pelos mestres antigos e recebe um nome que traduz a sua filosofia, natureza ou nível de aprendizagem.",
      sufixos: "Termos comuns nos nomes: Shodan (1º nível), Nidan (2º nível), Sandan (3º nível), Yondan (4º nível), Godan (5º nível), Rokudan (6º nível), Dai (Grande / Forma Maior) e Sho (Pequeno / Forma Menor).",
      lista: [
        {
          id: "taikyoku-shodan",
          nome: "Taikyoku Shodan",
          kanji: "太極初段",
          serie: "Iniciação · Taikyoku",
          traducao: "Primeira Causa (Grande Polaridade) — Nível 1",
          significado: "Criado por Gichin e Yoshitaka Funakoshi para preparar principiantes. 'Taikyoku' simboliza a origem universal onde tudo começa com postura reta, mente aberta e movimentos simples em Zenkutsu-dachi."
        },
        {
          id: "taikyoku-nidan",
          nome: "Taikyoku Nidan",
          kanji: "太極二段",
          serie: "Iniciação · Taikyoku",
          traducao: "Primeira Causa — Nível 2",
          significado: "Segundo degrau da série introdutória: conserva o traçado fundamental do Shodan, elevando os socos Oi-zuki para Jodan (nível alto) para treinar mira e altura de ombros."
        },
        {
          id: "taikyoku-sandan",
          nome: "Taikyoku Sandan",
          kanji: "太極三段",
          serie: "Iniciação · Taikyoku",
          traducao: "Primeira Causa — Nível 3",
          significado: "Terceiro nível da série Taikyoku: introduz o recuo de peso para Kokutsu-dachi e a defesa média Uchi-uke, ensinando o aluno a proteger o tronco antes de contra-atacar."
        },
        {
          id: "taikyoku-yondan",
          nome: "Taikyoku Yondan",
          kanji: "太極四段",
          serie: "Iniciação · Taikyoku",
          traducao: "Primeira Causa — Nível 4",
          significado: "Quarto nível preparatório: aprofunda a transição entre defesas altas e médias (Age-uke e Soto-uke) combinadas com resposta em Gyaku-zuki."
        },
        {
          id: "taikyoku-godan",
          nome: "Taikyoku Godan",
          kanji: "太極五段",
          serie: "Iniciação · Taikyoku",
          traducao: "Primeira Causa — Nível 5",
          significado: "Quinto nível da série Taikyoku: liga diretamente a iniciação à série Heian ao inserir a defesa em mão de faca (Shuto-uke) e a combinação chute frontal + soco."
        },
        {
          id: "taikyoku-rokudan",
          nome: "Taikyoku Rokudan",
          kanji: "太極六段",
          serie: "Iniciação · Taikyoku",
          traducao: "Primeira Causa — Nível 6",
          significado: "Sexto e último nível Taikyoku: consolida as combinações rápidas de defesa e contra-ataque imediato, introduzindo Kiba-dachi e variação de chutes antes da etapa Heian."
        },
        {
          id: "heian-shodan",
          nome: "Heian Shodan",
          kanji: "平安初段",
          serie: "Formação · Heian",
          traducao: "Paz e Tranquilidade (Mente Pacífica) — Nível 1",
          significado: "Adaptado por Anko Itosu (originalmente chamado Pinan). Funakoshi deu-lhe o nome 'Heian' porque quem domina a técnica com confiança desenvolve uma mente calma, pacífica e sem temor."
        },
        {
          id: "heian-nidan",
          nome: "Heian Nidan",
          kanji: "平安二段",
          serie: "Formação · Heian",
          traducao: "Mente Pacífica (Paz e Tranquilidade) — Nível 2",
          significado: "Segundo kata da série de formação: introduz a coordenação simultânea de chute lateral (Yoko-geri Keage) com golpe de punho (Uraken), além de defesa em Kokutsu-dachi e Nukite."
        },
        {
          id: "heian-sandan",
          nome: "Heian Sandan",
          kanji: "平安三段",
          serie: "Formação · Heian",
          traducao: "Mente Pacífica (Paz e Tranquilidade) — Nível 3",
          significado: "Terceiro nível Heian: trabalha o combate a curta distância com base do cavaleiro (Kiba-dachi), bloqueio duplo Morote-uke, giros e cotoveladas (Empi-uchi)."
        },
        {
          id: "heian-yondan",
          nome: "Heian Yondan",
          kanji: "平安四段",
          serie: "Formação · Heian",
          traducao: "Mente Pacífica (Paz e Tranquilidade) — Nível 4",
          significado: "Quarto nível Heian: ensina domínio de ritmo (lento e explosivo), defesas cruzadas (Juji-uke), libertação de agarramentos (Kakiwake-uke) e ataque de joelho (Hiza-geri)."
        },
        {
          id: "heian-godan",
          nome: "Heian Godan",
          kanji: "平安五段",
          serie: "Formação · Heian",
          traducao: "Mente Pacífica (Paz e Tranquilidade) — Nível 5",
          significado: "Quinto e último kata Heian: coroa a fase de formação com mudança rápida de base, queda em Kosa-dachi após salto em altura e defesa dupla Manji-uke."
        },
        {
          id: "tekki-shodan",
          nome: "Tekki Shodan",
          kanji: "鉄騎初段",
          serie: "Superiores · Sentei",
          traducao: "Cavaleiro de Ferro — Nível 1",
          significado: "Antigo 'Naihanchi' de Okinawa. Funakoshi renomeou-o 'Cavaleiro de Ferro' pela postura inabalável em Kiba-dachi (como um cavaleiro montado em combate próximo sobre uma única linha)."
        },
        {
          id: "tekki-nidan",
          nome: "Tekki Nidan",
          kanji: "鉄騎二段",
          serie: "Superiores · Avançado",
          traducao: "Cavaleiro de Ferro — Nível 2",
          significado: "Segundo kata da trilogia Tekki: aprofunda a defesa lateral sobre uma linha reta horizontal, com mãos cruzadas no peito e projeções/imobilizações curtas em Kiba-dachi."
        },
        {
          id: "tekki-sandan",
          nome: "Tekki Sandan",
          kanji: "鉄騎三段",
          serie: "Superiores · Avançado",
          traducao: "Cavaleiro de Ferro — Nível 3",
          significado: "Terceiro kata da trilogia Tekki: acelera drasticamente as combinações alternadas de defesas e contra-ataques curtos (Kagi-zuki) sem sair da linha única."
        },
        {
          id: "bassai-dai",
          nome: "Bassai Dai",
          kanji: "披塞大",
          serie: "Superiores · Sentei",
          traducao: "Romper (Penetrar) a Fortaleza — Forma Maior",
          significado: "Antigo 'Passai'. Traduz a ideia espiritual de atacar uma fortaleza com tal decisão e força de quadril que qualquer barreira defensiva adversária se rompe."
        },
        {
          id: "bassai-sho",
          nome: "Bassai Sho",
          kanji: "披塞小",
          serie: "Superiores · Avançado",
          traducao: "Romper (Penetrar) a Fortaleza — Forma Menor",
          significado: "Versão mais contida e técnica do Bassai: substitui parte da força bruta frontal por desvios sutis com a palma e defesas contra bastão longo (Bo)."
        },
        {
          id: "kanku-dai",
          nome: "Kanku Dai",
          kanji: "観空大",
          serie: "Superiores · Sentei",
          traducao: "Contemplar o Céu — Forma Maior",
          significado: "Antigo 'Kushanku'. O primeiro movimento ergue as mãos unidas em triângulo em direção ao céu, simbolizando que o praticante está vazio de ego e atento ao universo à sua volta."
        },
        {
          id: "kanku-sho",
          nome: "Kanku Sho",
          kanji: "観空小",
          serie: "Superiores · Avançado",
          traducao: "Contemplar o Céu — Forma Menor",
          significado: "Contraparte ágil e explosiva do Kanku Dai: elimina a abertura lenta e destaca o chute duplo saltado (Nidan-geri) e esquiva de queda no solo."
        },
        {
          id: "jion",
          nome: "Jion",
          kanji: "慈恩",
          serie: "Superiores · Sentei",
          traducao: "Amor e Gratidão (Benevolência)",
          significado: "Nome inspirado no antigo templo budista Jion-ji e no espírito de compaixão e respeito. A saudação inicial de punho coberto pela mão esquerda representa humildade sem agressividade."
        },
        {
          id: "empi",
          nome: "Empi",
          kanji: "燕飛",
          serie: "Superiores · Sentei",
          traducao: "Voo da Andorinha",
          significado: "Antigo 'Wanshu'. Imita o voo rápido, baixo e imprevisível da andorinha que mergulha rente ao solo e sobe num giro brusco de 360°."
        },
        {
          id: "gankaku",
          nome: "Gankaku (Gankuku)",
          kanji: "岩鶴",
          serie: "Superiores · Avançado",
          traducao: "Garça sobre a Rocha",
          significado: "Antigo 'Chinto'. Simboliza uma garça branca equilibrada calmamente numa só perna (Tsuru-ashi-dachi) sobre a rocha à beira-mar, pronta a atacar com precisão."
        },
        {
          id: "jitte",
          nome: "Jitte",
          kanji: "十手",
          serie: "Superiores · Avançado",
          traducao: "Dez Mãos",
          significado: "Representa a capacidade marcial equivalente à força de dez mãos: kata robusto em Kiba-dachi voltado para enfrentar vários atacantes ou desarmar um bastão."
        },
        {
          id: "jiin",
          nome: "Jiin",
          kanji: "慈陰",
          serie: "Superiores · Avançado",
          traducao: "Sombra da Misericórdia (Amor e Proteção)",
          significado: "Da mesma família clássica de templo que Jion e Jitte. 'Ji' remete a compaixão/amor e 'In' a sombra ou proteção silenciosa, com linhas firmes e simétricas."
        },
        {
          id: "chinte",
          nome: "Chinte",
          kanji: "珍手",
          serie: "Superiores · Avançado",
          traducao: "Mãos Raras (Técnicas Incomuns)",
          significado: "Recebe este nome por empregar técnicas incomuns no Shotokan padrão, como ataques circulares duplos, golpes de dois dedos (Nihon-nukite) e 3 pequenos saltos para trás no fecho."
        },
        {
          id: "gojushiho-sho",
          nome: "Gojushiho Sho",
          kanji: "五十四歩小",
          serie: "Superiores · Avançado",
          traducao: "Cinquenta e Quatro Passos — Forma Menor",
          significado: "Derivado do antigo 'Useishi'. O número simboliza os seus numerosos movimentos encadeados, com destaque para ataques em forma de bico de águia (Washide)."
        },
        {
          id: "gojushiho-dai",
          nome: "Gojushiho Dai",
          kanji: "五十四歩大",
          serie: "Superiores · Avançado",
          traducao: "Cinquenta e Quatro Passos — Forma Maior",
          significado: "Forma maior e mais extensa dos 54 passos: exige grande controlo respiratório e de quadril, combinando Keito-uke e golpes penetrantes de um só dedo (Ippon-nukite)."
        },
        {
          id: "sochin",
          nome: "Sochin",
          kanji: "壯鎭",
          serie: "Superiores · Avançado",
          traducao: "Força Tranquila (Espírito Inabalável)",
          significado: "Simboliza o guerreiro sereno mas impossível de mover. Executa-se quase integralmente na base enraizada Sochin-dachi (Fudo-dachi), unindo calma mental e peso no solo."
        },
        {
          id: "hangetsu",
          nome: "Hangetsu",
          kanji: "半月",
          serie: "Superiores · Avançado",
          traducao: "Meia-Lua",
          significado: "Antigo 'Seishan'. Deve o nome às passadas em arco semicircular dos pés e ao movimento curvo dos braços, combinado com respiração tensa profunda (Ibuki)."
        },
        {
          id: "wankan",
          nome: "Wankan",
          kanji: "王冠",
          serie: "Superiores · Avançado",
          traducao: "Coroa do Rei",
          significado: "O mais curto dos katas superiores do Shotokan, mas de nobre exigência técnica: valoriza desvios elegantes em curta distância culminando num potente Yama-zuki."
        },
        {
          id: "nijushiho",
          nome: "Nijushiho",
          kanji: "二十四步",
          serie: "Superiores · Avançado",
          traducao: "Vinte e Quatro Passos",
          significado: "Antigo 'Niseishi'. Traduz literalmente os 24 passos da sua forma original, ensinando fluidez contínua onde defesas e ataques fluem sem pausa como ondas do mar."
        },
        {
          id: "unsu",
          nome: "Unsu (Unso)",
          kanji: "雲手",
          serie: "Superiores · Avançado",
          traducao: "Mãos nas Nuvens",
          significado: "Significa 'separar as nuvens com as mãos' como quem vence nuvens negras de adversidade até encontrar o céu limpo — um dos katas mais complexos do Shotokan."
        },
        {
          id: "meikyo",
          nome: "Meikyo",
          kanji: "明鏡",
          serie: "Superiores · Avançado",
          traducao: "Espelho Polido (Espelho Limpo)",
          significado: "Antigo 'Rohai'. Simboliza a mente tranquila como água imóvel ou um espelho polido que reflete a realidade com clareza absoluta antes do salto triangular Sankaku-tobi."
        }
      ]
    }
  };

  return {
    CHECKLIST_INICIAL: CHECKLIST_INICIAL,
    TEORIA: TEORIA
  };
})();
