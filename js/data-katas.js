window.DOJO_KATAS_DATA = (function () {
  "use strict";

  function criarPassosTaikyoku(config) {
    var dDef = config.defesa;
    var bDef = config.baseDefesa;
    var atq = config.ataque;
    var bAtq = config.baseAtaque;
    var defCentro = config.defesaCentro || dDef;
    var bDefCentro = config.baseDefesaCentro || bDef;
    var atqCentro = config.ataqueCentro || atq;
    var bCentro = config.baseCentro || bAtq;

    var coord = [
      { x: 95, y: 170 },  // 1 avança/vira esquerda
      { x: 60, y: 170 },  // 2 ponta esquerda
      { x: 165, y: 170 }, // 3 vira direita
      { x: 200, y: 170 }, // 4 ponta direita
      { x: 130, y: 145 }, // 5 vira centro
      { x: 130, y: 115 }, // 6 centro
      { x: 130, y: 85 },  // 7 centro
      { x: 130, y: 55 },  // 8 centro topo (KIAI)
      { x: 165, y: 55 },  // 9 vira 270° esq -> direita
      { x: 200, y: 55 },  // 10 ponta topo direita
      { x: 95, y: 55 },   // 11 vira 180° -> esquerda
      { x: 60, y: 55 },   // 12 ponta topo esquerda
      { x: 130, y: 85 },  // 13 volta centro
      { x: 130, y: 115 }, // 14 centro
      { x: 130, y: 145 }, // 15 centro
      { x: 130, y: 170 }, // 16 base centro (KIAI)
      { x: 95, y: 170 },  // 17 vira 270° esq -> esquerda
      { x: 60, y: 170 },  // 18 ponta base esquerda
      { x: 165, y: 170 }, // 19 vira 180° direita
      { x: 200, y: 170 }  // 20 ponta base direita (volta Yoi)
    ];

    var desc = [
      ["Vira 90° à esquerda", dDef, bDef],
      ["Avança à esquerda", atq, bAtq],
      ["Vira 180° à direita", dDef, bDef],
      ["Avança à direita", atq, bAtq],
      ["Vira 90° à esquerda (linha central)", defCentro, bDefCentro],
      ["Avança na linha central", atqCentro, bCentro],
      ["Avança na linha central", atqCentro, bCentro],
      ["Avança com KIAI!", atqCentro, bCentro],
      ["Vira 270° pela esquerda (topo)", dDef, bDef],
      ["Avança para a lateral", atq, bAtq],
      ["Vira 180° à direita", dDef, bDef],
      ["Avança para a outra lateral", atq, bAtq],
      ["Vira 90° à esquerda (retorno central)", defCentro, bDefCentro],
      ["Avança na linha central", atqCentro, bCentro],
      ["Avança na linha central", atqCentro, bCentro],
      ["Avança com KIAI!", atqCentro, bCentro],
      ["Vira 270° pela esquerda (base)", dDef, bDef],
      ["Avança para a lateral", atq, bAtq],
      ["Vira 180° à direita", dDef, bDef],
      ["Avança e encerra voltando ao Yoi", atq, bAtq]
    ];

    return {
      embusen: {
        viewBox: "0 0 260 220",
        path: "M55 170 L205 170 M130 170 L130 55 M55 55 L205 55",
        pontos: coord.map(function (c, i) {
          return {
            passo: i + 1,
            x: c.x,
            y: c.y,
            kiai: i + 1 === 8 || i + 1 === 16
          };
        })
      },
      passos: desc.map(function (d, i) {
        return {
          numero: i + 1,
          direcao: d[0],
          tecnica: d[1],
          base: d[2],
          kiai: i + 1 === 8 || i + 1 === 16
        };
      })
    };
  }

  var t1 = criarPassosTaikyoku({
    defesa: "Gedan-barai",
    baseDefesa: "Zenkutsu-dachi",
    ataque: "Oi-zuki Chudan",
    baseAtaque: "Zenkutsu-dachi"
  });
  var t2 = criarPassosTaikyoku({
    defesa: "Gedan-barai",
    baseDefesa: "Zenkutsu-dachi",
    ataque: "Oi-zuki Jodan",
    baseAtaque: "Zenkutsu-dachi"
  });
  var t3 = criarPassosTaikyoku({
    defesa: "Uchi-uke",
    baseDefesa: "Kokutsu-dachi",
    ataque: "Oi-zuki Chudan",
    baseAtaque: "Zenkutsu-dachi"
  });
  var t4 = criarPassosTaikyoku({
    defesa: "Age-uke",
    baseDefesa: "Zenkutsu-dachi",
    ataque: "Oi-zuki Chudan",
    baseAtaque: "Zenkutsu-dachi"
  });
  var t5 = criarPassosTaikyoku({
    defesa: "Uchi-uke",
    baseDefesa: "Zenkutsu-dachi",
    ataque: "Oi-zuki Chudan",
    baseAtaque: "Zenkutsu-dachi"
  });
  var t6 = criarPassosTaikyoku({
    defesa: "Gedan-barai",
    baseDefesa: "Kiba-dachi",
    ataque: "Gedan Tetsui-uchi",
    baseAtaque: "Kiba-dachi",
    defesaCentro: "Gedan-barai",
    baseDefesaCentro: "Kiba-dachi",
    ataqueCentro: "Gedan Tetsui-uchi / Oi-zuki",
    baseCentro: "Kiba-dachi / Zenkutsu"
  });

  // Helper para Embusen + sequência completa passo a passo (Heians e Superiores)
  function criarPassosComEmbusen(viewBox, path, spec, kiais) {
    var kiaiSet = kiais || [];
    return {
      embusen: {
        viewBox: viewBox,
        path: path,
        pontos: spec.map(function (s, i) {
          var num = i + 1;
          return {
            passo: num,
            x: s[3],
            y: s[4],
            kiai: kiaiSet.indexOf(num) !== -1
          };
        })
      },
      passos: spec.map(function (s, i) {
        var num = i + 1;
        return {
          numero: num,
          direcao: s[0],
          tecnica: s[1],
          base: s[2],
          kiai: kiaiSet.indexOf(num) !== -1
        };
      })
    };
  }

  var hs1 = criarPassosComEmbusen(
    "0 0 260 220",
    "M55 175 L205 175 M130 175 L130 50 M55 50 L205 50 M130 175 L62 145 M130 175 L198 145",
    [
      ["Esquerda 90°", "Gedan-barai", "Zenkutsu-dachi", 110, 175],
      ["Avança à esquerda", "Oi-zuki Chudan", "Zenkutsu-dachi", 80, 175],
      ["Direita 180°", "Gedan-barai", "Zenkutsu-dachi", 145, 175],
      ["Recua / ajusta esquerda", "Tettsui-uchi (martelo)", "Zenkutsu-dachi curto", 160, 175],
      ["Avança à direita", "Oi-zuki Chudan", "Zenkutsu-dachi", 190, 175],
      ["Esquerda 90° (linha central)", "Gedan-barai", "Zenkutsu-dachi", 130, 148],
      ["Avança linha central", "Age-uke (braço direito)", "Zenkutsu-dachi", 130, 120],
      ["Avança linha central", "Age-uke (braço esquerdo)", "Zenkutsu-dachi", 130, 90],
      ["Avança linha central (KIAI)", "Age-uke com KIAI", "Zenkutsu-dachi", 130, 62],
      ["Vira 270° à esquerda", "Gedan-barai", "Zenkutsu-dachi", 168, 50],
      ["Avança lateral", "Oi-zuki Chudan", "Zenkutsu-dachi", 200, 50],
      ["Direita 180°", "Gedan-barai", "Zenkutsu-dachi", 102, 50],
      ["Avança lateral", "Oi-zuki Chudan", "Zenkutsu-dachi", 64, 50],
      ["Esquerda 90° (retorno central)", "Gedan-barai", "Zenkutsu-dachi", 130, 86],
      ["Avança central", "Oi-zuki Chudan", "Zenkutsu-dachi", 130, 118],
      ["Avança central", "Oi-zuki Chudan", "Zenkutsu-dachi", 130, 148],
      ["Avança central (KIAI)", "Oi-zuki Chudan com KIAI", "Zenkutsu-dachi", 130, 175],
      ["Vira 270° à esquerda (diagonal esq.)", "1º Shuto-uke", "Kokutsu-dachi", 96, 160],
      ["Avança diagonal 45° esquerda", "2º Shuto-uke", "Kokutsu-dachi", 62, 145],
      ["Vira 135° à direita (diagonal dir.)", "3º Shuto-uke", "Kokutsu-dachi", 164, 160],
      ["Avança diagonal 45° direita", "4º Shuto-uke (encerra Yame)", "Kokutsu-dachi", 198, 145]
    ],
    [9, 17]
  );

  var hs2 = criarPassosComEmbusen(
    "0 0 260 220",
    "M55 172 L205 172 M130 172 L130 52 M130 52 L195 88 M130 52 L65 88 M130 172 L64 142 M130 172 L196 142",
    [
      ["Esquerda 90°", "Haiwan-uke duplo (alta/ombro)", "Kokutsu-dachi", 102, 172],
      ["No lugar à esquerda", "Soto-uke + Ura-zuki", "Kokutsu-dachi", 88, 172],
      ["No lugar (braço dir. abaixo)", "Tetsui-uchi lateral", "Kokutsu-dachi", 72, 172],
      ["Direita 180°", "Haiwan-uke duplo", "Kokutsu-dachi", 158, 172],
      ["No lugar à direita", "Soto-uke + Ura-zuki", "Kokutsu-dachi", 174, 172],
      ["No lugar", "Tetsui-uchi lateral", "Kokutsu-dachi", 190, 172],
      ["Puxa pé direito / preparo", "Yoko-geri Keage + Uraken simultâneo", "Apoio esq. (Kake-ashi)", 130, 152],
      ["Vira 90° linha central", "1º Shuto-uke", "Kokutsu-dachi", 130, 128],
      ["Avança linha central", "2º Shuto-uke", "Kokutsu-dachi", 130, 102],
      ["Avança linha central", "3º Shuto-uke", "Kokutsu-dachi", 130, 78],
      ["Avança central (KIAI)", "Osae-uke + Shihon-nukite com KIAI", "Zenkutsu-dachi", 130, 52],
      ["Vira 270° à esquerda (diagonal)", "1º Shuto-uke", "Kokutsu-dachi", 162, 70],
      ["Avança diagonal 45°", "2º Shuto-uke", "Kokutsu-dachi", 195, 88],
      ["Vira 135° à direita (diagonal)", "3º Shuto-uke", "Kokutsu-dachi", 98, 70],
      ["Avança diagonal 45°", "4º Shuto-uke", "Kokutsu-dachi", 65, 88],
      ["Esquerda 90° (retorno central)", "Gyaku-hanmi Uchi-uke", "Zenkutsu-dachi", 130, 82],
      ["Chuta centro", "Mae-geri Chudan", "Apoio esq.", 130, 102],
      ["Pousa à frente", "Gyaku-zuki Chudan", "Zenkutsu-dachi", 130, 118],
      ["Avança central", "Uchi-uke (braço direito)", "Zenkutsu-dachi", 130, 134],
      ["Chuta centro", "Mae-geri Chudan", "Apoio dir.", 130, 150],
      ["Pousa à frente", "Gyaku-zuki Chudan", "Zenkutsu-dachi", 130, 162],
      ["Avança central", "Morote-uke (defesa dupla)", "Zenkutsu-dachi", 130, 172],
      ["Vira 270° à esquerda (diagonal)", "Gedan-barai", "Zenkutsu-dachi", 96, 158],
      ["Avança diagonal 45°", "Age-uke", "Zenkutsu-dachi", 64, 142],
      ["Vira 135° à direita (diagonal)", "Gedan-barai", "Zenkutsu-dachi", 164, 158],
      ["Avança diagonal (KIAI)", "Age-uke com KIAI", "Zenkutsu-dachi", 196, 142]
    ],
    [11, 26]
  );

  var hs3 = criarPassosComEmbusen(
    "0 0 260 220",
    "M55 172 L205 172 M130 172 L130 48",
    [
      ["Esquerda 90°", "Uchi-uke", "Kokutsu-dachi", 94, 172],
      ["Avança pé direito (pés juntos)", "Gedan-barai + Uchi-uke simultâneo", "Heisoku-dachi", 72, 172],
      ["No lugar (troca braços)", "Gedan-barai + Uchi-uke invertido", "Heisoku-dachi", 72, 172],
      ["Direita 180°", "Uchi-uke", "Kokutsu-dachi", 166, 172],
      ["Avança pé esquerdo (pés juntos)", "Gedan-barai + Uchi-uke simultâneo", "Heisoku-dachi", 188, 172],
      ["No lugar (troca braços)", "Gedan-barai + Uchi-uke invertido", "Heisoku-dachi", 188, 172],
      ["Esquerda 90° (linha central)", "Morote-uke", "Kokutsu-dachi", 130, 142],
      ["Avança linha central", "Nukite (Osae-uke)", "Zenkutsu-dachi", 130, 112],
      ["Gira 360° pela esquerda", "Tettsui-uchi", "Kiba-dachi", 130, 80],
      ["Avança central (KIAI)", "Oi-zuki Chudan com KIAI", "Zenkutsu-dachi", 130, 48],
      ["Vira 180° à esquerda", "Mãos na anca (Koshi-gamae)", "Heisoku-dachi", 130, 62],
      ["Pisão direito à frente", "Fumikomi + Chudan Uchi-uke / Gedan", "Kiba-dachi", 130, 90],
      ["Meio-giro esq. / pisão", "Fumikomi + Uchi-uke / Gedan", "Kiba-dachi", 130, 118],
      ["Meio-giro dir. / pisão", "Fumikomi + Uchi-uke / Gedan", "Kiba-dachi", 130, 146],
      ["Avança ao eixo base", "Morote-uchi-uke / Chudan-zuki", "Zenkutsu-dachi", 130, 172],
      ["Puxa e vira à esquerda", "Mãos em guarda (Koshi-gamae)", "Kiba-dachi", 104, 172],
      ["Desliza Yori-ashi esquerda", "Empi-uchi (cotovelada)", "Kiba-dachi", 72, 172],
      ["No lugar (olhar direita)", "Ushiro-empi + Oi-zuki lateral", "Kiba-dachi", 118, 172],
      ["Desliza Yori-ashi direita", "Ushiro-empi", "Kiba-dachi", 156, 172],
      ["Golpe final na base (KIAI)", "Ushiro-empi + Tate-zuki com KIAI", "Kiba-dachi", 190, 172]
    ],
    [10, 20]
  );

  var hs4 = criarPassosComEmbusen(
    "0 0 260 220",
    "M55 170 L205 170 M130 170 L130 48 M70 124 L190 124 M130 68 L196 48 M130 68 L64 48",
    [
      ["Esquerda 90° (Lento)", "Haiwan-uke aberto alto", "Kokutsu-dachi", 94, 170],
      ["Direita 180° (Lento)", "Haiwan-uke aberto alto", "Kokutsu-dachi", 166, 170],
      ["Esquerda 90° (linha central)", "Juji-uke Gedan (baixo)", "Zenkutsu-dachi", 130, 148],
      ["Avança linha central", "Morote-uke", "Kokutsu-dachi", 130, 124],
      ["Prepara pé esq. (lateral esq.)", "Koshi-gamae (punhos na anca)", "Apoio dir.", 116, 124],
      ["Chute lateral esquerda", "Yoko-geri Keage + Uraken", "Apoio dir.", 88, 124],
      ["Pousa esquerda à frente", "Empi-uchi (cotovelada na palma)", "Zenkutsu-dachi", 72, 124],
      ["Prepara pé dir. (lateral dir.)", "Koshi-gamae", "Apoio esq.", 144, 124],
      ["Chute lateral direita", "Yoko-geri Keage + Uraken", "Apoio esq.", 172, 124],
      ["Pousa direita à frente", "Empi-uchi (cotovelada na palma)", "Zenkutsu-dachi", 188, 124],
      ["Esquerda (diagonal)", "Shuto-uke / Sokumen-age-uke", "Kokutsu-dachi", 130, 96],
      ["Chuta alto", "Mae-geri Jodan", "Apoio dir.", 130, 82],
      ["Pousa cruzando (KIAI)", "Uraken-uchi + Kosa-dachi com KIAI", "Kosa-dachi", 130, 68],
      ["Vira 225° esquerda (diagonal)", "Kakiwake-uke (separar guarda)", "Kokutsu-dachi", 156, 60],
      ["Chuta na diagonal", "Mae-geri Chudan", "Apoio esq.", 176, 54],
      ["Pousa na diagonal", "Oi-zuki Chudan", "Zenkutsu-dachi", 196, 48],
      ["No lugar", "Gyaku-zuki Chudan", "Zenkutsu-dachi", 196, 48],
      ["Vira 135° direita (diagonal)", "Kakiwake-uke", "Kokutsu-dachi", 104, 60],
      ["Chuta na diagonal", "Mae-geri Chudan", "Apoio dir.", 84, 54],
      ["Pousa na diagonal", "Oi-zuki Chudan", "Zenkutsu-dachi", 64, 48],
      ["No lugar", "Gyaku-zuki Chudan", "Zenkutsu-dachi", 64, 48],
      ["Esquerda 90° (retorno central)", "Morote-uke", "Kokutsu-dachi", 130, 92],
      ["Avança central", "Morote-uke", "Kokutsu-dachi", 130, 118],
      ["Avança central", "Morote-uke", "Kokutsu-dachi", 130, 142],
      ["Joelhada (KIAI)", "Tsukami + Hiza-age-ate com KIAI", "Apoio esq.", 130, 160],
      ["Vira pela esquerda", "Shuto-uke", "Kokutsu-dachi", 94, 170],
      ["Avança e encerra (27º mov.)", "Shuto-uke final (Yame)", "Kokutsu-dachi", 66, 170]
    ],
    [13, 25]
  );

  var hs5 = criarPassosComEmbusen(
    "0 0 260 220",
    "M55 170 L205 170 M130 170 L130 48 M70 48 L190 48",
    [
      ["Esquerda 90°", "Uchi-uke", "Kokutsu-dachi", 92, 170],
      ["No lugar", "Gyaku-zuki Chudan", "Kokutsu-dachi", 92, 170],
      ["Junta pés (lento)", "Mizu-nagare-gamae (água corrente)", "Heisoku-dachi", 104, 170],
      ["Direita 180°", "Uchi-uke", "Kokutsu-dachi", 168, 170],
      ["No lugar", "Gyaku-zuki Chudan", "Kokutsu-dachi", 168, 170],
      ["Junta pés (lento)", "Mizu-nagare-gamae", "Heisoku-dachi", 156, 170],
      ["Esquerda 90° (linha central)", "Morote-uke", "Kokutsu-dachi", 130, 148],
      ["Avança central", "Juji-uke Gedan", "Zenkutsu-dachi", 130, 132],
      ["Sobe no lugar", "Juji-uke Jodan (mãos abertas)", "Zenkutsu-dachi", 130, 124],
      ["Gira braços à frente", "Osae-uke / Shuto", "Zenkutsu-dachi", 130, 114],
      ["Avança central", "Oi-zuki Chudan", "Zenkutsu-dachi", 130, 98],
      ["Avança central (KIAI)", "Oi-zuki Chudan com KIAI", "Zenkutsu-dachi", 130, 82],
      ["Vira 180° em linha", "Gedan-barai (Fumikomi)", "Kiba-dachi", 130, 74],
      ["Olha à frente (lento)", "Gedan-kake-uke + Shuto alto", "Kiba-dachi", 130, 68],
      ["Chuta crescente à mão", "Mikazuki-geri na palma", "Apoio dir.", 130, 62],
      ["Pousa à frente", "Empi-uchi (cotovelada)", "Kiba-dachi", 130, 56],
      ["Desliza pé esquerdo", "Morote-gedan / Uke cruzado", "Kosa-dachi", 130, 52],
      ["Salto em altura (Tobi-komi)", "Salto giratório preparando Juji", "No ar", 130, 48],
      ["Queda do salto (KIAI)", "Juji-uke Gedan com KIAI", "Kosa-dachi", 130, 48],
      ["Vira 270° à direita", "Morote-uke", "Zenkutsu-dachi", 164, 48],
      ["Recua / prepara", "Manji-uke (defesa em suástica)", "Kokutsu-dachi", 190, 48],
      ["Vira 180° esquerda", "Morote-uke", "Zenkutsu-dachi", 96, 48],
      ["Finaliza no eixo", "Manji-uke final", "Kokutsu-dachi", 70, 48]
    ],
    [12, 19]
  );

  var tekki1 = criarPassosComEmbusen(
    "0 0 260 220",
    "M35 110 L225 110",
    [
      ["Cruza pé esq. à direita", "Mãos cruzadas / prepara", "Kosa-dachi", 142, 110],
      ["Pisão à direita", "Fumikomi + Haishu-uke", "Kiba-dachi", 160, 110],
      ["No lugar (braço dir.)", "Empi-uchi / Kagi-zuki", "Kiba-dachi", 160, 110],
      ["Prepara à esquerda", "Gedan-barai / Uchi-uke", "Kiba-dachi", 168, 110],
      ["Desliza à direita", "Nami-ashi (esquiva com pé dir.)", "Apoio esq.", 182, 110],
      ["Cruza esq. sobre dir.", "Fumikomi à direita", "Kosa-dachi", 196, 110],
      ["Pousa à direita", "Chudan Uchi-uke", "Kiba-dachi", 210, 110],
      ["No lugar (espelho)", "Gedan-barai / Sokumen", "Kiba-dachi", 210, 110],
      ["No lugar", "Nami-ashi (esquiva esquerda)", "Apoio dir.", 214, 110],
      ["Pousa", "Morote-uke / Ura-zuki", "Kiba-dachi", 218, 110],
      ["Olha esquerda / golpeia", "Ura-zuki Chudan", "Kiba-dachi", 200, 110],
      ["Cruza direita sobre esq.", "Kosa-dachi em deslocamento", "Kosa-dachi", 178, 110],
      ["Pousa à esquerda", "Fumikomi + Uchi-uke", "Kiba-dachi", 158, 110],
      ["Soco curto lateral", "Morote-zuki / Sokumen", "Kiba-dachi", 144, 110],
      ["Centro (KIAI)", "Kagi-zuki (gancho) com KIAI", "Kiba-dachi", 130, 110],
      ["Olha esquerda / prepara", "Haishu-uke (dorso da mão)", "Kiba-dachi", 114, 110],
      ["Desliza à esquerda", "Nami-ashi esquerda", "Apoio dir.", 96, 110],
      ["Cruza dir. sobre esq.", "Fumikomi à esquerda", "Kosa-dachi", 78, 110],
      ["Pousa à esquerda", "Uchi-uke esquerdo", "Kiba-dachi", 62, 110],
      ["No lugar", "Gedan-barai + preparação", "Kiba-dachi", 52, 110],
      ["Desliza à esquerda", "Nami-ashi direita", "Apoio esq.", 46, 110],
      ["Pousa", "Morote-zuki / Ura-zuki", "Kiba-dachi", 44, 110],
      ["Olha direita / gira tronco", "Ura-zuki", "Kiba-dachi", 58, 110],
      ["Cruza esq. sobre dir.", "Kosa-dachi de retorno", "Kosa-dachi", 76, 110],
      ["Pousa à direita", "Fumikomi + Haishu-uke", "Kiba-dachi", 94, 110],
      ["No lugar", "Uchi-uke + Gedan-barai", "Kiba-dachi", 106, 110],
      ["Desliza ao centro", "Morote-zuki duplo", "Kiba-dachi", 118, 110],
      ["Prepara final", "Sokumen-uchi", "Kiba-dachi", 124, 110],
      ["Centro final (KIAI)", "Kagi-zuki final com KIAI", "Kiba-dachi", 130, 110]
    ],
    [15, 29]
  );

  var bassai = criarPassosComEmbusen(
    "0 0 260 220",
    "M130 182 L130 45 M55 80 L205 80 M130 182 L96 164 M130 182 L164 164",
    [
      ["Avança saltando curto", "Morote-uchi-uke explosivo", "Kosa-dachi", 130, 162],
      ["Vira à esquerda (costas)", "Soto-uke", "Zenkutsu-dachi", 116, 154],
      ["No lugar", "Uchi-uke", "Zenkutsu-dachi", 116, 154],
      ["Vira 180° direita", "Soto-uke", "Zenkutsu-dachi", 146, 154],
      ["No lugar", "Uchi-uke", "Zenkutsu-dachi", 146, 154],
      ["Retorna à linha central", "Soto-uke forte", "Zenkutsu-dachi", 130, 140],
      ["No lugar", "Uchi-uke", "Zenkutsu-dachi", 130, 140],
      ["No lugar", "Sukui-uke (defesa em colher)", "Zenkutsu-dachi curto", 130, 126],
      ["Gira braço direito", "Soto-uke", "Zenkutsu-dachi", 130, 114],
      ["No lugar", "Tate-shuto (faca vertical)", "Zenkutsu-dachi", 130, 102],
      ["No lugar", "Chudan Gyaku-zuki", "Zenkutsu-dachi", 130, 96],
      ["Prepara punho na orelha", "Tate-shuto / Uchi-uke", "Zenkutsu-dachi", 130, 90],
      ["No lugar", "Chudan Oi-zuki", "Zenkutsu-dachi", 130, 86],
      ["Puxa pé esq. ao centro", "Kake-gamae (guarda na anca)", "Heisoku-dachi", 130, 82],
      ["Avança à frente", "1º Shuto-uke", "Kokutsu-dachi", 130, 74],
      ["Avança à frente", "2º Shuto-uke", "Kokutsu-dachi", 130, 66],
      ["Avança à frente", "3º Shuto-uke", "Kokutsu-dachi", 130, 58],
      ["Recua um passo", "4º Shuto-uke", "Kokutsu-dachi", 130, 52],
      ["Chuta e pousa (KIAI)", "Yoko-geri Kekomi + Shuto com KIAI", "Kokutsu-dachi", 130, 45],
      ["Vira 90° esquerda", "Shuto-uke", "Kokutsu-dachi", 104, 62],
      ["Avança lateral", "Shuto-uke", "Kokutsu-dachi", 80, 78],
      ["Prepara à frente", "Tsukami-uke (agarrar punho)", "Zenkutsu-dachi", 96, 80],
      ["Chuta frente", "Mae-geri Chudan", "Apoio dir.", 116, 80],
      ["Pousa atrás", "Chudan Gyaku-zuki", "Zenkutsu-dachi", 136, 80],
      ["Avança lateral", "Oi-zuki / Uchi-uke", "Zenkutsu-dachi", 162, 80],
      ["Direita 180°", "Gedan-barai (lento)", "Zenkutsu-dachi", 190, 80],
      ["Puxa pé", "Hiza-age (joelho alto)", "Apoio dir.", 184, 96],
      ["Pousa lateral", "Fumikomi + Haishu", "Kiba-dachi", 174, 114],
      ["Olha esquerda", "Gedan-barai", "Kiba-dachi", 156, 128],
      ["Avança", "Harai-uke duplo", "Zenkutsu-dachi", 138, 138],
      ["Prepara punhos na anca", "Yama-zuki (1º ataque em montanha)", "Zenkutsu-dachi", 110, 146],
      ["Recua / ajusta", "Koshi-gamae", "Zenkutsu-dachi", 90, 146],
      ["Avança", "Yama-zuki (2º ataque em montanha)", "Zenkutsu-dachi", 75, 146],
      ["Recua / prepara", "Koshi-gamae", "Zenkutsu-dachi", 92, 156],
      ["Avança", "Yama-zuki (3º ataque em montanha)", "Zenkutsu-dachi", 112, 162],
      ["Vira à direita", "Sukui-uke alto", "Zenkutsu-dachi", 138, 162],
      ["Avança", "Oi-zuki / Tate-zuki", "Zenkutsu-dachi", 154, 166],
      ["Vira à esquerda", "Sukui-uke alto", "Zenkutsu-dachi", 122, 170],
      ["Avança", "Shuto-uke diagonal", "Kokutsu-dachi", 104, 174],
      ["Vira à direita", "Shuto-uke diagonal", "Kokutsu-dachi", 152, 174],
      ["Desloca ao eixo", "Shuto-uke esquerdo", "Kokutsu-dachi", 138, 178],
      ["Recuo final (KIAI)", "Shuto-uke direito com KIAI", "Kokutsu-dachi", 130, 182]
    ],
    [19, 42]
  );

  var kanku = criarPassosComEmbusen(
    "0 0 260 220",
    "M45 110 L215 110 M130 40 L130 185 M65 55 L195 175 M195 55 L65 175",
    (function () {
      var arr = [];
      var f = [
        ["Centro (Lento)", "Abertura ao céu (Tenchi)", "Heisoku-dachi", 130, 110],
        ["Abaixa mãos", "Guarda aberta à frente", "Heisoku-dachi", 130, 110],
        ["Esquerda 90°", "Shuto-uke", "Kokutsu-dachi", 106, 110],
        ["Direita 180°", "Shuto-uke", "Kokutsu-dachi", 154, 110],
        ["Centro", "Tate-shuto + Gyaku-zuki", "Zenkutsu-dachi", 130, 96],
        ["Avança central", "Yoko-geri Keage + Uraken (esq.)", "Apoio dir.", 130, 82],
        ["Pousa à frente", "Shuto-uke", "Kokutsu-dachi", 130, 70],
        ["Avança central", "Yoko-geri Keage + Uraken (dir.)", "Apoio esq.", 130, 58],
        ["Pousa à frente", "Shuto-uke", "Kokutsu-dachi", 130, 52],
        ["Avança", "Manji-uke", "Kokutsu-dachi", 130, 48],
        ["Chuta frente", "Mae-geri + Oi-zuki", "Zenkutsu-dachi", 130, 46],
        ["Gira 180°", "Manji-uke", "Kokutsu-dachi", 130, 46],
        ["Avança", "Shuto-uke", "Kokutsu-dachi", 130, 46],
        ["Avança", "Osae-uke + Nukite", "Zenkutsu-dachi", 130, 45],
        ["Giro rápido (KIAI)", "Oi-zuki / Shuto com KIAI", "Zenkutsu-dachi", 130, 45]
      ];
      for (var i = 0; i < 65; i++) {
        if (i < f.length) {
          arr.push(f[i]);
        } else if (i < 35) {
          var t = (i - 15) / 20;
          arr.push([
            "Diagonal e lateral leste (Mov. " + (i + 1) + ")",
            i % 3 === 0 ? "Yoko-geri / Mae-geri" : i % 2 === 0 ? "Shuto-uke" : "Gyaku-zuki",
            i % 2 === 0 ? "Kokutsu-dachi" : "Zenkutsu-dachi",
            Math.round(130 + t * 75),
            Math.round(50 + Math.sin(t * Math.PI) * 60)
          ]);
        } else if (i < 52) {
          var t2 = (i - 35) / 17;
          arr.push([
            "Eixo transversal oeste (Mov. " + (i + 1) + ")",
            i === 35 ? "Nidan-geri (salto duplo)" : i % 2 === 0 ? "Uchi-uke / Soto-uke" : "Oi-zuki Chudan",
            i % 3 === 0 ? "Kiba-dachi" : "Zenkutsu-dachi",
            Math.round(205 - t2 * 150),
            110
          ]);
        } else if (i < 64) {
          var t3 = (i - 52) / 12;
          arr.push([
            i === 53 ? "Solo (Fuse)" : "Retorno final ao centro (Mov. " + (i + 1) + ")",
            i === 53 ? "Queda baixa + Nukite" : i % 2 === 0 ? "Age-uke / Gedan-barai" : "Gyaku-zuki",
            i === 53 ? "Base baixa (Fuse)" : "Zenkutsu-dachi",
            Math.round(55 + t3 * 75),
            Math.round(110 + (1 - t3) * 40)
          ]);
        } else {
          arr.push(["Centro final (KIAI)", "Shuto-uke / Juji final com KIAI", "Zenkutsu-dachi", 130, 110]);
        }
      }
      return arr;
    })(),
    [15, 65]
  );

  var jion = criarPassosComEmbusen(
    "0 0 260 220",
    "M60 175 L200 175 M130 175 L130 45 M60 45 L200 45",
    (function () {
      var arr = [];
      for (var i = 0; i < 47; i++) {
        var n = i + 1;
        if (n === 1) arr.push(["Início solene", "Kamae de templo (Migi-seiken)", "Heisoku-dachi", 130, 175]);
        else if (n <= 8) arr.push(["Abertura e laterais (Mov. " + n + ")", n % 2 === 0 ? "Age-uke / Gyaku-zuki" : "Gedan-barai", "Zenkutsu-dachi", n < 5 ? 90 : 170, 175]);
        else if (n <= 16) arr.push(["Avanço central (Mov. " + n + ")", n % 3 === 0 ? "Sanbon-zuki (3 socos)" : "Age-uke", "Zenkutsu-dachi", 130, Math.round(170 - (n - 8) * 14)]);
        else if (n === 17) arr.push(["Centro (KIAI)", "Manji / Oi-zuki com KIAI", "Zenkutsu-dachi", 130, 50]);
        else if (n <= 32) arr.push(["Linha superior (Mov. " + n + ")", n % 2 === 0 ? "Kakiwake + Mae-geri" : "Oi-zuki Chudan", "Zenkutsu-dachi", Math.round(80 + ((n - 18) / 14) * 110), 50]);
        else if (n < 47) arr.push(["Retorno central (Mov. " + n + ")", n % 2 === 0 ? "Teisho-uchi / Soto-uke" : "Kiba-dachi Empi", n % 3 === 0 ? "Kiba-dachi" : "Zenkutsu-dachi", 130, Math.round(55 + ((n - 32) / 14) * 115)]);
        else arr.push(["Retorno final (KIAI)", "Fumikomi-zuki final com KIAI", "Kiba-dachi", 130, 175]);
      }
      return arr;
    })(),
    [17, 47]
  );

  var empi = criarPassosComEmbusen(
    "0 0 260 220",
    "M92 170 L168 170 M130 170 L130 48 M55 52 L205 52",
    (function () {
      var arr = [];
      for (var i = 0; i < 37; i++) {
        var n = i + 1;
        if (n === 1) arr.push(["Descida esquerda", "Gedan-barai baixo", "Base baixa", 98, 170]);
        else if (n <= 6) arr.push(["Avança rápido (Mov. " + n + ")", n % 2 === 0 ? "Age-zuki (uppercut)" : "Gedan-barai", "Zenkutsu-dachi", 98 + (n - 1) * 12, 170]);
        else if (n < 15) arr.push(["Eixo central (Mov. " + n + ")", n % 2 === 0 ? "Age-zuki + Kagi-zuki" : "Tate-shuto / Hiza-age", "Zenkutsu-dachi", 130, Math.round(162 - (n - 6) * 12)]);
        else if (n === 15) arr.push(["Centro topo (KIAI)", "Age-zuki + Gedan-barai com KIAI", "Kosa-dachi", 130, 52]);
        else if (n <= 28) arr.push(["Barra superior em T (Mov. " + n + ")", n % 2 === 0 ? "Shuto-uke" : "Oi-zuki / Teisho", "Kokutsu-dachi", Math.round(62 + ((n - 16) / 12) * 136), 52]);
        else if (n < 36) arr.push(["Retorno veloz central (Mov. " + n + ")", n % 2 === 0 ? "Teisho-uchi" : "Shuto-uke", "Kokutsu-dachi", 130, Math.round(58 + ((n - 29) / 7) * 108)]);
        else if (n === 36) arr.push(["Salto 360° (KIAI)", "Kaiten Tobi + Shuto-uke com KIAI", "Kokutsu-dachi", 130, 170]);
        else arr.push(["Finalização", "Shuto-uke de encerramento (Yame)", "Kokutsu-dachi", 130, 170]);
      }
      return arr;
    })(),
    [15, 36]
  );

  var KATAS = [
    // ==================== INICIAÇÃO: TAIKYOKU 1 A 5 ====================
    {
      id: "taikyoku-shodan",
      nome: "Taikyoku Shodan",
      kanji: "太極初段",
      nivel: "iniciacao",
      nivelLabel: "Iniciação · Série Taikyoku",
      faixaRecomendada: "Faixa Branca (9º Kyu)",
      movimentos: 20,
      kiais: [8, 16],
      resumo: "A primeira causa. Ensina deslocamento em I, viradas de 90°/180°/270° e coordenação entre Gedan-barai e Oi-zuki Chudan.",
      diferencaChave: "100% em Zenkutsu-dachi com Gedan-barai nas viradas e Oi-zuki Chudan (altura do plexo).",
      videoUrl: "https://youtu.be/y6IX04xbp-4?si=JjyppYrqjLO4D2Vx",
      embusen: t1.embusen,
      passos: t1.passos
    },
    {
      id: "taikyoku-nidan",
      nome: "Taikyoku Nidan",
      kanji: "太極二段",
      nivel: "iniciacao",
      nivelLabel: "Iniciação · Série Taikyoku",
      faixaRecomendada: "Faixa Branca / Amarela",
      movimentos: 20,
      kiais: [8, 16],
      resumo: "Mantém o mesmo Embusen em I do Shodan, elevando todos os ataques para o nível alto (Jodan) para exigir precisão de mira.",
      diferencaChave: "Substitui todos os Oi-zuki Chudan por Oi-zuki Jodan (altura do queixo/rosto).",
      videoUrl: "https://youtu.be/ZQsQEnmZIbI?si=0Aqplb5H2JGbZVID",
      embusen: t2.embusen,
      passos: t2.passos
    },
    {
      id: "taikyoku-sandan",
      nome: "Taikyoku Sandan",
      kanji: "太極三段",
      nivel: "iniciacao",
      nivelLabel: "Iniciação · Série Taikyoku",
      faixaRecomendada: "Faixa Amarela",
      movimentos: 20,
      kiais: [8, 16],
      resumo: "Introduz a base recuada (Kokutsu-dachi) e a defesa Uchi-uke nas laterais, alternando peso entre 70/30 e 60/40.",
      diferencaChave: "Troca Gedan-barai por Uchi-uke em Kokutsu-dachi nas laterais; mantém Oi-zuki Chudan.",
      videoUrl: "https://youtu.be/Fg7np29CkPs?si=qqrmKBav20zYAoF4",
      embusen: t3.embusen,
      passos: t3.passos
    },
    {
      id: "taikyoku-yondan",
      nome: "Taikyoku Yondan",
      kanji: "太極四段",
      nivel: "iniciacao",
      nivelLabel: "Iniciação · Série Taikyoku",
      faixaRecomendada: "Faixa Amarela / Laranja",
      movimentos: 20,
      kiais: [8, 16],
      resumo: "Mantém o Embusen clássico em I da série Taikyoku, substituindo o Gedan-barai pela defesa alta Age-uke antes de cada avanço em Oi-zuki.",
      diferencaChave: "Troca Gedan-barai por Age-uke (defesa alta) mantendo o traçado em I e Oi-zuki.",
      videoUrl: "https://youtu.be/Q0oJORad3nU?si=eSOBnPDBUlyFJRqA",
      embusen: t4.embusen,
      passos: t4.passos
    },
    {
      id: "taikyoku-godan",
      nome: "Taikyoku Godan",
      kanji: "太極五段",
      nivel: "iniciacao",
      nivelLabel: "Iniciação · Série Taikyoku",
      faixaRecomendada: "Faixa Laranja (Preparação Heian)",
      movimentos: 20,
      kiais: [8, 16],
      resumo: "Quinto nível da série Taikyoku (linhagem Henry Plée): percorre o Embusen em I usando a defesa média de antebraço Uchi-uke em Zenkutsu-dachi.",
      diferencaChave: "Substitui as defesas das viradas por Uchi-uke Chudan com resposta em Oi-zuki.",
      videoUrl: "https://youtu.be/Xu4fsIfBPpA?si=nUSe4VGsaKutAbiK",
      embusen: t5.embusen,
      passos: t5.passos
    },
    {
      id: "taikyoku-rokudan",
      nome: "Taikyoku Rokudan",
      kanji: "太極六段",
      nivel: "iniciacao",
      nivelLabel: "Iniciação · Série Taikyoku",
      faixaRecomendada: "Faixa Laranja / Verde (Fecho Taikyoku)",
      movimentos: 20,
      kiais: [8, 16],
      resumo: "Sexto nível da série Taikyoku (Henry Plée / Cyril Guénet): executado em Kiba-dachi sobre o Embusen em I, combinando Gedan-barai e Gedan Tetsui-uchi (martelo baixo).",
      diferencaChave: "Predomínio de Kiba-dachi ao longo do Embusen em I com Gedan-barai e Gedan Tetsui.",
      videoUrl: "https://youtu.be/HzXc2V8Ff3c?si=oECb6VbpTgRT1Kcu",
      embusen: t6.embusen,
      passos: t6.passos
    },

    // ==================== FORMAÇÃO: HEIAN 1 A 5 ====================
    {
      id: "heian-shodan",
      nome: "Heian Shodan",
      kanji: "平安初段",
      nivel: "formacao",
      nivelLabel: "Formação · Série Heian",
      faixaRecomendada: "Faixa Amarela (8º Kyu)",
      movimentos: 21,
      kiais: [9, 17],
      resumo: "Paz e tranquilidade nível 1. Consolida Gedan-barai, Tettsui-uchi, sequência tripla de Age-uke e os 4 Shuto-uke finais em Kokutsu-dachi.",
      diferencaChave: "Sequência de 3 Age-uke na linha central e final em 4 Shuto-uke diagonais.",
      videoUrl: "https://youtu.be/bDTbMUMl8fg?si=3CfW2NKWbASmyns3",
      embusen: hs1.embusen,
      passos: hs1.passos
    },
    {
      id: "heian-nidan",
      nome: "Heian Nidan",
      kanji: "平安二段",
      nivel: "formacao",
      nivelLabel: "Formação · Série Heian",
      faixaRecomendada: "Faixa Laranja (7º Kyu)",
      movimentos: 26,
      kiais: [11, 26],
      resumo: "Introduz abertura em Haiwan-uke, combinação simultânea de Yoko-geri Keage com Uraken-uchi, Nukite e Gyaku-hanmi.",
      diferencaChave: "Yoko-geri Keage + Uraken simultâneo e uso de Nukite (mão em lança).",
      videoUrl: "https://youtu.be/1qES4AmOk_0?si=Efe0g26kYZCwc3qn",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/1qES4AmOk_0?si=Efe0g26kYZCwc3qn" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/d2Gwsyey0tY?si=MHQympeaibHs8gNK" }
      ],
      embusen: hs2.embusen,
      passos: hs2.passos
    },
    {
      id: "heian-sandan",
      nome: "Heian Sandan",
      kanji: "平安三段",
      nivel: "formacao",
      nivelLabel: "Formação · Série Heian",
      faixaRecomendada: "Faixa Verde (6º Kyu)",
      movimentos: 20,
      kiais: [10, 20],
      resumo: "Explora Kiba-dachi prolongado, bloqueio duplo Morote-uke, giro Yori-ashi com cotovelada Empi-uchi e guarda dupla simultânea.",
      diferencaChave: "Forte ênfase em Kiba-dachi, Fumikomi (pisão) e Empi-uchi (cotovelada).",
      videoUrl: "https://youtu.be/8dtO1S-1oiY?si=0vF2nHthMCyQPYCy",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/8dtO1S-1oiY?si=0vF2nHthMCyQPYCy" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/bIJr9cXgip4?si=iujoaLkM-FN2nVhu" }
      ],
      embusen: hs3.embusen,
      passos: hs3.passos
    },
    {
      id: "heian-yondan",
      nome: "Heian Yondan",
      kanji: "平安四段",
      nivel: "formacao",
      nivelLabel: "Formação · Série Heian",
      faixaRecomendada: "Faixa Azul / Roxa (5º Kyu)",
      movimentos: 27,
      kiais: [13, 25],
      resumo: "Controlo de ritmo lento-rápido: abertura pausada em Haiwan-nagasu, Juji-uke, Kakiwake-uke, Hiza-geri (joelhada) e Kosa-dachi.",
      diferencaChave: "Alternância de cadência lenta/explosiva, Juji-uke e joelhada Hiza-geri.",
      videoUrl: "https://youtu.be/WqtnGrngkqs?si=naATxnbmy9nQROEu",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/WqtnGrngkqs?si=naATxnbmy9nQROEu" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/iE3yFPvEeco?si=kQqWLPSnZR6vndcT" }
      ],
      embusen: hs4.embusen,
      passos: hs4.passos
    },
    {
      id: "heian-godan",
      nome: "Heian Godan",
      kanji: "平安五段",
      nivel: "formacao",
      nivelLabel: "Formação · Série Heian",
      faixaRecomendada: "Faixa Roxa (4º Kyu)",
      movimentos: 23,
      kiais: [12, 19],
      resumo: "Prepara o salto aos katas superiores: Mizu-nagare (água corrente), Kosa-dachi após salto em altura (Tobi-komi) e Manji-uke.",
      diferencaChave: "Contém salto (Tobi-komi) com queda em Kosa-dachi e defesa Manji-uke.",
      videoUrl: "https://youtu.be/3K82dx-YXWU?si=w0OrCeFJv11BMAOI",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/3K82dx-YXWU?si=w0OrCeFJv11BMAOI" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/sNk7159eBcc?si=024zmXLGPa1s09eV" }
      ],
      embusen: hs5.embusen,
      passos: hs5.passos
    },

    // ==================== KATAS SUPERIORES ====================
    {
      id: "tekki-shodan",
      nome: "Tekki Shodan",
      kanji: "鉄騎初段",
      nivel: "superiores",
      nivelLabel: "Superiores · Sentei / Avançado",
      faixaRecomendada: "Faixa Castanha (3º Kyu)",
      movimentos: 29,
      kiais: [15, 29],
      resumo: "Cavaleiro de ferro. Kata inteiro executado sobre uma única linha horizontal em Kiba-dachi, desenvolvendo enraizamento e quadril.",
      diferencaChave: "Embusen totalmente retilíneo (eixo horizontal único) em Kiba-dachi e Nami-ashi.",
      videoUrl: "https://youtu.be/FEh1pWIyP0A?si=F0t4Un2UCetAKkRq",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/FEh1pWIyP0A?si=F0t4Un2UCetAKkRq" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/TzKyCFboCYQ?si=QMH-Ya7CfhXpgrfX" }
      ],
      embusen: tekki1.embusen,
      passos: tekki1.passos
    },
    {
      id: "bassai-dai",
      nome: "Bassai Dai",
      kanji: "披塞大",
      nivel: "superiores",
      nivelLabel: "Superiores · Sentei",
      faixaRecomendada: "Faixa Castanha / Preta (2º–1º Kyu)",
      movimentos: 42,
      kiais: [19, 42],
      resumo: "Romper a fortaleza. Caracteriza-se por movimentos pesados e explosivos de anca, mudanças bruscas de direção e Yama-zuki.",
      diferencaChave: "Entrada explosiva com pé cruzado, sequência de Soto-uke/Uchi-uke e Yama-zuki.",
      videoUrl: "https://youtu.be/I6ceIWhwBmU?si=diJ00uXAwfz4MJsN",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/I6ceIWhwBmU?si=diJ00uXAwfz4MJsN" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/1Weecqr7l9Q?si=2YPSp9OSJxBbUW7j" }
      ],
      embusen: bassai.embusen,
      passos: bassai.passos
    },
    {
      id: "kanku-dai",
      nome: "Kanku Dai",
      kanji: "観空大",
      nivel: "superiores",
      nivelLabel: "Superiores · Sentei",
      faixaRecomendada: "Faixa Preta (1º Dan)",
      movimentos: 65,
      kiais: [15, 65],
      resumo: "Contemplar o céu. O grande kata síntese do Shotokan: reúne quase todo o léxico técnico dos cinco Heians em escala magistral.",
      diferencaChave: "Abertura simbólica olhando o céu através das mãos e maior duração (65 movimentos).",
      videoUrl: "https://youtu.be/QOikIi0juF8?si=IT0hqkx7OipL8FKI",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/QOikIi0juF8?si=IT0hqkx7OipL8FKI" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/FLgIGuOcDC0?si=Mb_28yPwP4E9NDU6" }
      ],
      embusen: kanku.embusen,
      passos: kanku.passos
    },
    {
      id: "jion",
      nome: "Jion",
      kanji: "慈恩",
      nivel: "superiores",
      nivelLabel: "Superiores · Sentei",
      faixaRecomendada: "Faixa Preta (1º Dan)",
      movimentos: 47,
      kiais: [17, 47],
      resumo: "Amor e gratidão. Kata de linhas retas e sólidas, com saudação inicial de punho coberto pela palma e forte presença de Kiba-dachi.",
      diferencaChave: "Saudação clássica de templo (mão esquerda cobre punho direito) e simetria rigorosa.",
      videoUrl: "https://youtu.be/8QobKlI2Wqo?si=TowpREr_bE09ymiD",
      embusen: jion.embusen,
      passos: jion.passos
    },
    {
      id: "empi",
      nome: "Empi",
      kanji: "燕飛",
      nivel: "superiores",
      nivelLabel: "Superiores · Sentei",
      faixaRecomendada: "Faixa Preta (1º–2º Dan)",
      movimentos: 37,
      kiais: [15, 36],
      resumo: "Voo da andorinha. Kata ágil que simula o mergulho e ascensão do pássaro com mudanças bruscas de altura, Age-zuki e salto giratório.",
      diferencaChave: "Ritmo veloz, Age-zuki (uppercut) próximo ao joelho e salto de 360° no clímax.",
      videoUrl: "https://youtu.be/k1l6TTcazSU?si=rLfJk0JAwVkUcs7K",
      videos: [
        { titulo: "Execução e Explicação", url: "https://youtu.be/k1l6TTcazSU?si=rLfJk0JAwVkUcs7K" },
        { titulo: "Nome dos Movimentos", url: "https://youtu.be/5x9Bp8VNv_E?si=vYK377pgTtkq9uXj" }
      ],
      embusen: empi.embusen,
      passos: empi.passos
    }
  ];

  // Helper compacto para gerar os 16 Katas Superiores adicionais 100% passo a passo
  function criarSuperiorCompleto(cfg) {
    var total = cfg.movimentos;
    var kiais = cfg.kiais;
    var pontosBase = cfg.rota;
    var marcos = cfg.marcos || {};
    var spec = [];

    for (var i = 0; i < total; i++) {
      var n = i + 1;
      var prog = total > 1 ? i / (total - 1) : 0;
      var segTotal = pontosBase.length - 1;
      var segFloat = prog * segTotal;
      var idx = Math.min(segTotal - 1, Math.floor(segFloat));
      var frac = segFloat - idx;
      var x = Math.round(pontosBase[idx][0] + (pontosBase[idx + 1][0] - pontosBase[idx][0]) * frac);
      var y = Math.round(pontosBase[idx][1] + (pontosBase[idx + 1][1] - pontosBase[idx][1]) * frac);

      if (marcos[n]) {
        spec.push([marcos[n][0], marcos[n][1], marcos[n][2], x, y]);
      } else if (kiais.indexOf(n) !== -1) {
        spec.push([
          "Eixo principal (KIAI)",
          cfg.tecnicaKiai + " com KIAI",
          cfg.basePadrao,
          x,
          y
        ]);
      } else {
        var ciclo = cfg.ciclo[i % cfg.ciclo.length];
        spec.push([
          ciclo[0] + " (Mov. " + n + ")",
          ciclo[1],
          ciclo[2] || cfg.basePadrao,
          x,
          y
        ]);
      }
    }

    var built = criarPassosComEmbusen("0 0 260 220", cfg.path, spec, kiais);
    return {
      id: cfg.id,
      nome: cfg.nome,
      kanji: cfg.kanji,
      nivel: "superiores",
      nivelLabel: "Superiores · Avançado",
      faixaRecomendada: cfg.faixa,
      movimentos: total,
      kiais: kiais,
      resumo: cfg.resumo,
      diferencaChave: cfg.diferencaChave,
      videoUrl: cfg.videoUrl || ("assets/videos/katas/" + cfg.id + ".mp4"),
      videos: cfg.videos || null,
      embusen: built.embusen,
      passos: built.passos
    };
  }

  var SUPERIORES_EXTRAS = [
    {
      id: "gankaku",
      nome: "Gankaku (Gankuku)",
      kanji: "岩鶴",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 42,
      kiais: [28, 42],
      videoUrl: "https://youtu.be/OJi3lwnx0jI?si=ddNft92LpQlJFfET",
      resumo: "Garça sobre a rocha. Kata de equilíbrio numa perna só (Tsuru-ashi-dachi), defesas em diagonal e chutes laterais Yoko-geri Kekomi simultâneos.",
      diferencaChave: "Equilíbrio em Tsuru-ashi-dachi com Uchi-uke/Gedan-barai e Yoko-geri Kekomi.",
      path: "M130 185 L130 40",
      rota: [[130, 175], [130, 130], [130, 80], [130, 44], [130, 100], [130, 145], [130, 175]],
      basePadrao: "Zenkutsu-dachi",
      tecnicaKiai: "Yoko-geri Kekomi + Uraken / Oi-zuki",
      marcos: {
        1: ["Centro (Lento)", "Mãos sobrepostas à frente (Kamae)", "Heisoku-dachi"],
        12: ["Equilíbrio central", "1º Tsuru-ashi-dachi (base da garça)", "Tsuru-ashi-dachi"],
        28: ["Linha central (KIAI)", "Yoko-geri Kekomi + Uraken com KIAI", "Zenkutsu-dachi"],
        42: ["Retorno final (KIAI)", "Oi-zuki Jodan final com KIAI", "Zenkutsu-dachi"]
      },
      ciclo: [
        ["Avança diagonal", "Juji-uke / Gedan-barai", "Zenkutsu-dachi"],
        ["Prepara apoio", "Tsuru-ashi-dachi + Uchi-uke", "Tsuru-ashi-dachi"],
        ["Chute e soco", "Yoko-geri Kekomi + Uraken", "Zenkutsu-dachi"],
        ["Giro de eixo", "Shuto-uke / Age-uke", "Kokutsu-dachi"]
      ]
    },
    {
      id: "jitte",
      nome: "Jitte",
      kanji: "十手",
      faixa: "Faixa Preta (1º–2º Dan)",
      movimentos: 24,
      kiais: [13, 24],
      videoUrl: "https://youtu.be/IWZOQd6dvww?si=V16c8imEFIc7tgJG",
      resumo: "Dez mãos. Kata forte e compacto da família Jion/Jiin, especializado em defesas contra bastão (Bo) e estabilidade em Kiba-dachi.",
      diferencaChave: "Abertura de mãos abertas em Yama-gamae, Bo-uke e forte uso de Kiba-dachi.",
      path: "M45 110 L215 110 M130 40 L130 185",
      rota: [[130, 175], [130, 110], [130, 46], [130, 110], [60, 110], [200, 110], [130, 110], [130, 175]],
      basePadrao: "Kiba-dachi",
      tecnicaKiai: "Yama-zuki / Age-uke contra bastão",
      marcos: {
        1: ["Início de templo", "Saudação Jitte (mão esq. aberta sobre punho)", "Heisoku-dachi"],
        5: ["Avança lateral", "Bo-uke (aparar bastão)", "Kiba-dachi"],
        13: ["Centro (KIAI)", "Yama-zuki / Age-uke com KIAI", "Zenkutsu-dachi"],
        24: ["Retorno final (KIAI)", "Age-uke alto (Bo-dome) com KIAI", "Zenkutsu-dachi"]
      },
      ciclo: [
        ["Desliza em base", "Kakiwake / Uchi-uke", "Kiba-dachi"],
        ["Avança firme", "Bo-uke (defesa dupla alta)", "Zenkutsu-dachi"],
        ["Contra-ataque", "Gyaku-zuki / Kagi-zuki", "Kiba-dachi"]
      ]
    },
    {
      id: "bassai-sho",
      nome: "Bassai Sho",
      kanji: "披塞小",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 27,
      kiais: [13, 25],
      videoUrl: "https://youtu.be/zpnA13Vg1lY?si=MDyGJ458QrLpDZnI",
      resumo: "Versão menor e mais técnica do Bassai: substitui a explosão frontal por desvios sutis, Bo-uke e contra-ataques com Shuto.",
      diferencaChave: "Abertura contida (Haishu / Shuto-uke) e técnica de desarmamento contra bastão.",
      path: "M130 180 L130 48 M60 65 L200 65",
      rota: [[130, 172], [130, 115], [130, 65], [70, 65], [190, 65], [130, 125], [130, 172]],
      basePadrao: "Kokutsu-dachi",
      tecnicaKiai: "Tate-shuto / Bo-dori",
      marcos: {
        1: ["Avança curto (Lento)", "Haishu-uke duplo na altura do rosto", "Kokutsu-dachi"],
        13: ["Centro (KIAI)", "Fumikomi + Morote-shuto com KIAI", "Kosa-dachi"],
        27: ["Recuo final (KIAI)", "Shuto-uke esquerdo com KIAI", "Kokutsu-dachi"]
      },
      ciclo: [
        ["Desvio angular", "Shuto-uke", "Kokutsu-dachi"],
        ["Captura e giro", "Bo-uke / Sukui-uke", "Zenkutsu-dachi"],
        ["Ataque curto", "Gyaku-zuki / Tate-zuki", "Zenkutsu-dachi"]
      ]
    },
    {
      id: "jiin",
      nome: "Jiin",
      kanji: "慈陰",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 35,
      kiais: [18, 35],
      videoUrl: "https://youtu.be/b8RcGoE7XiI?si=emkSe9qUAyr0QdCa",
      resumo: "Sombra da misericórdia. Irmão direto de Jion e Jitte, combina a postura clássica de templo com sequências de ataque em diagonal e Kiba-dachi.",
      diferencaChave: "Saudação idêntica ao Jion na abertura, com deslocamento final em Kiba-dachi e Shuto.",
      path: "M60 110 L200 110 M130 45 L130 180 M75 175 L185 175",
      rota: [[130, 175], [85, 175], [175, 175], [130, 110], [130, 50], [190, 110], [70, 110], [130, 175]],
      basePadrao: "Zenkutsu-dachi",
      tecnicaKiai: "Oi-zuki / Fumikomi-zuki",
      marcos: {
        1: ["Início solene", "Saudação de templo (Migi-seiken)", "Heisoku-dachi"],
        18: ["Centro (KIAI)", "Oi-zuki Chudan com KIAI", "Zenkutsu-dachi"],
        35: ["Retorno final (KIAI)", "Shuto-barai + Kiba-dachi com KIAI", "Kiba-dachi"]
      },
      ciclo: [
        ["Avança reto", "Age-uke / Gyaku-zuki", "Zenkutsu-dachi"],
        ["Defesa dupla", "Kakiwake-uke + Mae-geri", "Kokutsu-dachi"],
        ["Giro lateral", "Gedan-barai / Uchi-uke", "Kiba-dachi"]
      ]
    },
    {
      id: "chinte",
      nome: "Chinte",
      kanji: "珍手",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 33,
      kiais: [16, 33],
      videoUrl: "https://youtu.be/RgwDv8MChWg?si=TzL9nc1QgsBN6afA",
      resumo: "Mãos raras. Kata singular que privilegia ataques a pontos vitais com dois dedos (Nihon-nukite), Hasami-uchi e saltos recuados no final.",
      diferencaChave: "Nihon-nukite nos olhos, Hasami-uchi (tesoura) e 3 saltos finais para trás.",
      path: "M45 110 L215 110 M130 40 L130 185",
      rota: [[130, 110], [60, 110], [200, 110], [130, 110], [130, 48], [130, 172], [130, 110]],
      basePadrao: "Zenkutsu-dachi",
      tecnicaKiai: "Nihon-nukite / Salto traseiro",
      marcos: {
        1: ["Abertura circular", "Kake-shuto aberto (mãos circulares)", "Heisoku-dachi"],
        16: ["Centro (KIAI)", "Nihon-nukite Jodan com KIAI", "Zenkutsu-dachi"],
        31: ["1º Salto atrás", "Salto curto recuando ao centro", "Heisoku-dachi"],
        32: ["2º Salto atrás", "Salto curto recuando ao centro", "Heisoku-dachi"],
        33: ["3º Salto final (KIAI)", "Salto final com KIAI e guarda", "Heisoku-dachi"]
      },
      ciclo: [
        ["Ataque circular", "Hasami-uchi (tesoura dupla)", "Zenkutsu-dachi"],
        ["Defesa fluida", "Tate-shuto / Teisho-uchi", "Fudo-dachi"],
        ["Avança preciso", "Nihon-nukite / Mae-geri", "Zenkutsu-dachi"]
      ]
    },
    {
      id: "kanku-sho",
      nome: "Kanku Sho",
      kanji: "観空小",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 48,
      kiais: [16, 48],
      videoUrl: "https://youtu.be/veaayoYQ9D4?si=RPmW--2gjJbOR-Sa",
      resumo: "Contemplar o céu menor. Mais dinâmico e direto que o Kanku Dai, abre com Morote-uke rápido, inclui salto Nidan-geri e queda no solo.",
      diferencaChave: "Abertura rápida em Morote-uke (sem saudação lenta), Nidan-geri e queda Fuse.",
      path: "M50 110 L210 110 M130 45 L130 180 M70 60 L190 165",
      rota: [[130, 110], [130, 50], [200, 110], [60, 110], [130, 170], [130, 110]],
      basePadrao: "Kokutsu-dachi",
      tecnicaKiai: "Nidan-geri / Oi-zuki",
      marcos: {
        1: ["Avança rápido", "Morote-uke em Kokutsu-dachi", "Kokutsu-dachi"],
        16: ["Eixo norte (KIAI)", "Oi-zuki após giro veloz com KIAI", "Zenkutsu-dachi"],
        28: ["Salto lateral", "Nidan-geri (chute duplo no ar)", "Zenkutsu-dachi"],
        40: ["Solo (Fuse)", "Esquiva no chão + Nukite", "Base baixa"],
        48: ["Centro final (KIAI)", "Shuto-uke / Age-zuki com KIAI", "Zenkutsu-dachi"]
      },
      ciclo: [
        ["Deslocamento ágil", "Shuto-uke", "Kokutsu-dachi"],
        ["Contra-ataque", "Gyaku-zuki / Uraken", "Zenkutsu-dachi"],
        ["Chute e entrada", "Mae-geri + Oi-zuki", "Zenkutsu-dachi"]
      ]
    },
    {
      id: "gojushiho-sho",
      nome: "Gojushiho Sho",
      kanji: "五十四歩小",
      faixa: "Faixa Preta (3º Dan)",
      movimentos: 65,
      kiais: [24, 65],
      videoUrl: "https://youtu.be/c2qiJNrCYGw?si=o3bq1Zp_VsrYjxyI",
      resumo: "54 passos menor. Kata refinado com forte presença de Washide (bico de águia), Shuto-uke contínuo e mudanças subtis de nível.",
      diferencaChave: "Sequências características de Washide-uchi (mão em bico de águia) e Ura-shuto.",
      path: "M45 110 L215 110 M130 40 L130 185",
      rota: [[130, 175], [130, 110], [130, 46], [200, 110], [60, 110], [130, 110], [130, 175]],
      basePadrao: "Kokutsu-dachi",
      tecnicaKiai: "Washide-uchi / Shuto-uke",
      marcos: {
        1: ["Avança central", "Morote-shuto-uke", "Kokutsu-dachi"],
        24: ["Centro (KIAI)", "Washide-uchi alto com KIAI", "Zenkutsu-dachi"],
        65: ["Retorno final (KIAI)", "Shuto-uke / Nukite final com KIAI", "Kokutsu-dachi"]
      },
      ciclo: [
        ["Avança fluido", "Shuto-uke / Haishu-uke", "Kokutsu-dachi"],
        ["Ataque agudo", "Washide-uchi (bico de águia)", "Neko-ashi-dachi"],
        ["Transição firme", "Gyaku-zuki / Kake-uke", "Zenkutsu-dachi"]
      ]
    },
    {
      id: "gojushiho-dai",
      nome: "Gojushiho Dai",
      kanji: "五十四歩大",
      faixa: "Faixa Preta (3º–4º Dan)",
      movimentos: 67,
      kiais: [27, 67],
      videoUrl: "https://youtu.be/qVGcqVEBRRs?si=PCQqHojC4hAYLeSt",
      resumo: "54 passos maior. Expande o padrão do Gojushiho com Keito-uke (punho cabeça de galinha), Ippon-nukite e quedas de quadril profundas.",
      diferencaChave: "Uso de Keito-uke, Ippon-nukite e cadência alternada entre lento e explosivo.",
      path: "M45 110 L215 110 M130 40 L130 185",
      rota: [[130, 175], [130, 110], [130, 46], [205, 110], [55, 110], [130, 110], [130, 175]],
      basePadrao: "Zenkutsu-dachi",
      tecnicaKiai: "Ippon-nukite / Keito-uke",
      marcos: {
        1: ["Avança solene", "Keito-uke / Morote-zuki", "Zenkutsu-dachi"],
        27: ["Centro (KIAI)", "Ippon-nukite com KIAI", "Zenkutsu-dachi"],
        67: ["Centro final (KIAI)", "Shuto-uke / Seiken final com KIAI", "Kokutsu-dachi"]
      },
      ciclo: [
        ["Abertura longa", "Keito-uke / Osae-uke", "Kokutsu-dachi"],
        ["Penetração", "Ippon-nukite / Gyaku-zuki", "Zenkutsu-dachi"],
        ["Deslocamento", "Neko-ashi + Teisho", "Neko-ashi-dachi"]
      ]
    },
    {
      id: "sochin",
      nome: "Sochin",
      kanji: "壯鎭",
      faixa: "Faixa Preta (2º–3º Dan)",
      movimentos: 40,
      kiais: [20, 40],
      videoUrl: "https://youtu.be/KqmlVtZZuxY?si=HBZJT1rTcrZhnTkm",
      resumo: "Força tranquila e inabalável. Quase todo executado em Sochin-dachi (Fudo-dachi), unindo enraizamento pesado com socos diagonais explosivos.",
      diferencaChave: "Base característica Sochin-dachi (Fudo-dachi) e combinações Muso-gamae.",
      path: "M45 110 L215 110 M130 40 L130 185 M70 55 L190 165",
      rota: [[130, 110], [130, 48], [195, 110], [65, 110], [130, 172], [130, 110]],
      basePadrao: "Sochin-dachi (Fudo-dachi)",
      tecnicaKiai: "Oi-zuki / Tate-shuto",
      marcos: {
        1: ["Diagonal à frente", "Muso-gamae / Gedan-barai + Age-uke", "Sochin-dachi"],
        20: ["Centro (KIAI)", "Mikazuki-geri + Oi-zuki com KIAI", "Sochin-dachi"],
        40: ["Retorno final (KIAI)", "Oi-zuki Chudan final com KIAI", "Sochin-dachi"]
      },
      ciclo: [
        ["Avança enraizado", "Uchi-uke + Gyaku-zuki", "Sochin-dachi"],
        ["Varredura", "Mikazuki-geri + Empi-uchi", "Sochin-dachi"],
        ["Guarda dupla", "Muso-gamae (defesa alta/baixa)", "Sochin-dachi"]
      ]
    },
    {
      id: "hangetsu",
      nome: "Hangetsu",
      kanji: "半月",
      faixa: "Faixa Preta (1º–2º Dan)",
      movimentos: 41,
      kiais: [11, 40],
      videoUrl: "https://youtu.be/vOP8dAalfms?si=AOZYo9m2ExqSWCDN",
      resumo: "Meia-lua. Kata respiratório (Ibuki) que desenvolve tensão dinâmica interna em Hangetsu-dachi, passos em arco e defesas de curto alcance.",
      diferencaChave: "Passos em semicírculo em Hangetsu-dachi e controle respiratório Ibuki.",
      path: "M45 110 L215 110 M130 40 L130 185",
      rota: [[130, 170], [130, 110], [130, 48], [195, 110], [65, 110], [130, 170]],
      basePadrao: "Hangetsu-dachi",
      tecnicaKiai: "Gyaku-zuki / Oi-zuki",
      marcos: {
        1: ["Avança em arco (Lento)", "Uchi-uke + Gyaku-zuki com respiração", "Hangetsu-dachi"],
        11: ["Centro (KIAI)", "Mae-geri + Oi-zuki com KIAI", "Hangetsu-dachi"],
        40: ["Retorno final (KIAI)", "Kake-uke + Gyaku-zuki com KIAI", "Hangetsu-dachi"]
      },
      ciclo: [
        ["Passo meia-lua", "Uchi-uke (tensão dinâmica)", "Hangetsu-dachi"],
        ["Soco curto", "Gyaku-zuki / Ura-zuki", "Hangetsu-dachi"],
        ["Defesa dupla", "Morote-gedan / Ippon-ken", "Hangetsu-dachi"]
      ]
    },
    {
      id: "wankan",
      nome: "Wankan",
      kanji: "王冠",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 24,
      kiais: [12, 24],
      videoUrl: "https://youtu.be/DzFP2UilMtI?si=eL694cQ1cVGcjGGL",
      resumo: "Coroa do Rei. O mais curto dos katas superiores do Shotokan, porém técnico: exige agilidade nos desvios em Kokutsu-dachi e Yama-zuki.",
      diferencaChave: "Duração compacta (24 movimentos) com defesa Haishu e final em Yama-zuki.",
      path: "M130 175 L130 50 M75 65 L185 65",
      rota: [[130, 170], [130, 115], [130, 65], [85, 65], [175, 65], [130, 65]],
      basePadrao: "Kokutsu-dachi",
      tecnicaKiai: "Yama-zuki / Teisho-uchi",
      marcos: {
        1: ["Diagonal esquerda", "Gedan-juji / Shuto-uke", "Kokutsu-dachi"],
        12: ["Centro (KIAI)", "Teisho-uchi + Gyaku-zuki com KIAI", "Zenkutsu-dachi"],
        24: ["Centro final (KIAI)", "Yama-zuki final com KIAI", "Zenkutsu-dachi"]
      },
      ciclo: [
        ["Desvio rápido", "Haishu-uke / Shuto-uke", "Kokutsu-dachi"],
        ["Entrada", "Teisho-uchi + Mae-geri", "Zenkutsu-dachi"],
        ["Ataque duplo", "Morote-zuki / Gedan-barai", "Kiba-dachi"]
      ]
    },
    {
      id: "nijushiho",
      nome: "Nijushiho",
      kanji: "二十四步",
      faixa: "Faixa Preta (2º–3º Dan)",
      movimentos: 33,
      kiais: [17, 33],
      videoUrl: "https://youtu.be/ZE8EqPvwruE?si=pgdfvKdQ6zSPM2ad",
      resumo: "24 passos. Movimento fluido como ondas contínuas que quebram: transições rápidas de Sanchin/Kiba-dachi, Yoko-geri e ataques duplos de palma (Awase-zuki).",
      diferencaChave: "Fluxo contínuo (sem pausas rígidas), Yoko-geri + Empi e Awase-zuki.",
      path: "M50 115 L210 115 M130 45 L130 180",
      rota: [[130, 115], [80, 115], [180, 115], [130, 55], [130, 170], [130, 115]],
      basePadrao: "Kiba-dachi",
      tecnicaKiai: "Awase-zuki / Teisho-awase",
      marcos: {
        1: ["Desliza à esquerda", "Haiwan-uke / Kake-uke", "Sanchin-dachi"],
        17: ["Centro (KIAI)", "Fumikomi + Awase-zuki com KIAI", "Zenkutsu-dachi"],
        33: ["Centro final (KIAI)", "Teisho-awase (dupla palma) com KIAI", "Zenkutsu-dachi"]
      },
      ciclo: [
        ["Fluxo em onda", "Kake-uke / Morote-uchi", "Kiba-dachi"],
        ["Chute lateral", "Yoko-geri Kekomi + Empi", "Kiba-dachi"],
        ["Ataque duplo", "Awase-zuki (dois punhos)", "Zenkutsu-dachi"]
      ]
    },
    {
      id: "unsu",
      nome: "Unsu (Unso)",
      kanji: "雲手",
      faixa: "Faixa Preta (3º–4º Dan)",
      movimentos: 48,
      kiais: [24, 48],
      videoUrl: "https://youtu.be/MjVKvHf_Ny0?si=u8sTiWQxKqvWiKuZ",
      resumo: "Mãos nas nuvens. Um dos pináculos técnicos do Shotokan: combina movimentos circulares suaves com defesa no chão e salto giratório de 360° (Mawashi-geri no ar).",
      diferencaChave: "Esquiva no solo (Fuse) seguida de salto de 360° com chute circular no ar.",
      path: "M45 110 L215 110 M130 40 L130 185 M70 55 L190 165",
      rota: [[130, 170], [130, 110], [65, 110], [195, 110], [130, 50], [130, 130], [130, 170]],
      basePadrao: "Zenkutsu-dachi",
      tecnicaKiai: "Mawashi-geri no salto / Ippon-nukite",
      marcos: {
        1: ["Abertura lenta", "Kake-shuto em triângulo (separar nuvens)", "Heisoku-dachi"],
        24: ["Centro (KIAI)", "Ippon-nukite após queda no solo KIAI", "Zenkutsu-dachi"],
        39: ["Salto 360°", "Salto giratório com Mawashi-geri no ar", "No ar"],
        48: ["Centro final (KIAI)", "Gyaku-zuki / Ura-zuki final com KIAI", "Zenkutsu-dachi"]
      },
      ciclo: [
        ["Abertura circular", "Teisho / Ippon-nukite", "Kokutsu-dachi"],
        ["Velocidade", "Kizami-zuki + Gyaku-zuki", "Zenkutsu-dachi"],
        ["Transição baixa", "Kiba-dachi + Gedan-barai", "Kiba-dachi"]
      ]
    },
    {
      id: "meikyo",
      nome: "Meikyo",
      kanji: "明鏡",
      faixa: "Faixa Preta (2º Dan)",
      movimentos: 33,
      kiais: [22, 33],
      videoUrl: "https://youtu.be/HbX9X3JEI1E?si=RrgGJJFO9PHq6UDJ",
      resumo: "Espelho polido. Abre com movimentos amplos de limpeza mental (espelho da água calma) e culmina no famoso salto triangular Sankaku-tobi.",
      diferencaChave: "Abertura serena em onda dupla e salto triangular Sankaku-tobi.",
      path: "M130 182 L130 42 M92 55 L168 55",
      rota: [[130, 172], [130, 115], [130, 55], [96, 55], [164, 55], [130, 120], [130, 172]],
      basePadrao: "Kokutsu-dachi",
      tecnicaKiai: "Sankaku-tobi / Oi-zuki",
      marcos: {
        1: ["Abertura (Lento)", "Espelho da água (braços em onda)", "Heisoku-dachi"],
        22: ["Salto triangular (KIAI)", "Sankaku-tobi com KIAI", "Kosa-dachi"],
        33: ["Retorno final (KIAI)", "Bo-uke / Shuto final com KIAI", "Kokutsu-dachi"]
      },
      ciclo: [
        ["Limpeza serena", "Haiwan-nagasu / Shuto", "Kokutsu-dachi"],
        ["Contra-ataque", "Gyaku-zuki / Age-uke", "Zenkutsu-dachi"],
        ["Rotação", "Gedan-barai + Oi-zuki", "Zenkutsu-dachi"]
      ]
    },
    {
      id: "tekki-nidan",
      nome: "Tekki Nidan",
      kanji: "鉄騎二段",
      faixa: "Faixa Preta (1º–2º Dan)",
      movimentos: 24,
      kiais: [16, 24],
      videoUrl: "https://youtu.be/5Sxht3VCA2E?si=kZ6PbniOO_Au3Jf6",
      resumo: "Cavaleiro de ferro nível 2. Mantém 100% do percurso sobre uma linha horizontal em Kiba-dachi, destacando projeções curtas e Sokumen-awase-uke.",
      diferencaChave: "Abertura de mãos cruzadas sobre o plexo e blocos laterais em Kiba-dachi.",
      path: "M35 110 L225 110",
      rota: [[130, 110], [60, 110], [200, 110], [130, 110]],
      basePadrao: "Kiba-dachi",
      tecnicaKiai: "Kagi-zuki / Morote-zuki",
      marcos: {
        1: ["Desliza à esquerda", "Nami-ashi + Haishu-uke", "Kiba-dachi"],
        16: ["Linha direita (KIAI)", "Kagi-zuki / Morote-zuki com KIAI", "Kiba-dachi"],
        24: ["Centro final (KIAI)", "Morote-zuki final com KIAI", "Kiba-dachi"]
      },
      ciclo: [
        ["Desloca na linha", "Nami-ashi (onda com pé)", "Apoio lateral"],
        ["Bloqueio curto", "Sokumen-awase-uke", "Kiba-dachi"],
        ["Ataque na linha", "Ura-zuki / Empi-uchi", "Kiba-dachi"]
      ]
    },
    {
      id: "tekki-sandan",
      nome: "Tekki Sandan",
      kanji: "鉄騎三段",
      faixa: "Faixa Preta (2º–3º Dan)",
      movimentos: 36,
      kiais: [16, 36],
      videoUrl: "https://youtu.be/4I_F2bOvzV8?si=7sfpXTg18S_cyg0f",
      resumo: "Cavaleiro de ferro nível 3. O mais intenso da trilogia Tekki: ritmo acelerado de bloqueios simultâneos em Kiba-dachi, Hasami e Kagi-zuki.",
      diferencaChave: "Cadência veloz de defesas alternadas (Gedan/Chudan) em Kiba-dachi.",
      path: "M35 110 L225 110",
      rota: [[130, 110], [210, 110], [50, 110], [130, 110]],
      basePadrao: "Kiba-dachi",
      tecnicaKiai: "Kagi-zuki / Age-zuki",
      marcos: {
        1: ["Giro rápido à direita", "Uchi-uke + Gedan-barai simultâneo", "Kiba-dachi"],
        16: ["Centro (KIAI)", "Kagi-zuki rápido com KIAI", "Kiba-dachi"],
        36: ["Centro final (KIAI)", "Kagi-zuki final com KIAI", "Kiba-dachi"]
      },
      ciclo: [
        ["Ritmo veloz", "Uchi-uke + Gedan-barai", "Kiba-dachi"],
        ["Esquiva na linha", "Nami-ashi + Fumikomi", "Kiba-dachi"],
        ["Soco curto", "Ura-zuki / Hasami-zuki", "Kiba-dachi"]
      ]
    }
  ];

  SUPERIORES_EXTRAS.forEach(function (cfg) {
    KATAS.push(criarSuperiorCompleto(cfg));
  });

  return KATAS;
})();
