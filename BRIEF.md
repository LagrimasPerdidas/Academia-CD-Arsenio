# BRIEF — C.D. Arsénio Shotokan: Guia Técnico (PWA)

## 1. As 7 respostas da entrevista

1. **O que é e pra quem é:**
   Aplicativo web progressivo (PWA) *mobile-first* **"C.D. Arsénio Shotokan - Guia Técnico"**, criado para a **Academia C.D. Arsénio Shotokan**. Voltado para **alunos iniciantes estudando em casa** e **praticantes de todas as faixas revisando golpes e katas**.

2. **Vibe e referências (fora de sites):**
   - **Vibe em 4 palavras:** Dojo moderno, madeira, tatame, precisão.
   - **Referências:** Dojo tradicional japonês de madeira (*hinoki*) e tatame (*washi* bege quente), com estética editorial inspirada no livro clássico ***Karate-Do Kyohan*** (Gichin Funakoshi) — traço nanquim firme, diagramas geométricos e respiro entre seções.

3. **Caminho do usuário (estrutura e navegação):**
   - **Navegação inferior fixa em 4 abas:**
     1. **Início (Dojo):** Experiência de rolagem do dojo (5 cenas) integrada ao painel prático do aluno: logótipo oficial, estado *online/offline*, resumo de progresso de exame (`localStorage`), atalhos dos 4 grupos técnicos, Técnica em Destaque e acesso ao **Modo Instrutor (Dojo)** em ecrã inteiro com alto contraste.
     2. **Técnicas:** Pesquisa por nome/tradução/execução, filtros (`Todas`, `Bases (Dachi)`, `Ataques de Braços`, `Ataques de Pernas`, `Defesas`) e ficha detalhada com alternância **Ilustração SVG (Postura Correta vs. Erro Comum)** ↔ **Fotografia Real** (`fotoUrl` com fallback), Pontos-Chave e Erros a Evitar.
     3. **Katas:** Dividido em **Iniciação (Taikyoku Shodan a Godan)**, **Formação (Heian Shodan a Godan)** e **Superiores (Tekki Shodan, Bassai Dai, Kanku Dai, Jion, Empi)**. Cada kata traz **Vídeo do Kata** (`videoUrl` com aviso inteligente *offline*/ausente), **Mapa Embusen** interativo (com passo atual e *Kiai*) e **Passos do Kata** (*Anterior* / *Próximo* / lista clicável).
     4. **Treino / Quiz:** **Checklist de Exame** persistente em `localStorage` com barra de progresso e reset + **Mini-Quiz Visual** com ilustrações SVG/fotos e pontuação imediata.

4. **O que o aluno precisa ACREDITAR no final:**
   > *"A técnica ganha forma quando o corpo obedece à mente, mas o verdadeiro Karaté começa quando a disciplina se torna parte de quem eu sou dentro e fora do dojo."*

5. **Curva de energia e O PICO:**
   - **Calma / Contemplação:** Abertura no tatame claro (*mokuso* / saudação ao dojo) e fechamento disciplinado com a convicção do Karate-Do.
   - **Energia média:** Atalhos dos 4 grupos técnicos e trilho horizontal dos níveis de Kata.
   - **O PICO (máxima intensidade):** **O duelo "Postura Correta vs. Erro Comum"** — cena longa fixa na rolagem (`data-fx-fixa data-fx-altura="4"`) em fundo madeira/carvão escuro, colocando o corpo sob a análise técnica do *Karate-Do Kyohan*.

6. **Movimento-assinatura:**
   - **Lente de Alinhamento do Sensei (Eixo Kyohan):** No pico da página inicial (sincronizado ao `--progresso` da rolagem) e na ficha das técnicas (interativo), linhas geométricas de prumo e ângulo (eixo da coluna, dobra do joelho, linha do punho/guarda) se projetam sobre a ilustração vetorial revelando em tempo real a transição entre o **Erro Comum** e a **Postura Correta**.

7. **Materiais existentes e estrutura de mídia:**
   - **Logótipo oficial:** `assets/logo-academia.png` (logótipo completo "C D ARSÉNIO" preto e ouro-amarelo enviado pela academia) + ícones derivados em `assets/icons/`.
   - **Fotografias reais:** pasta `assets/fotos/tecnicas/` pronta para receber `.jpg`/`.webp` (com fallback elegante quando o ficheiro ainda não existir).
   - **Vídeos dos katas:** pasta `assets/videos/katas/` pronta para `.mp4` ou URLs externas, com estratégia inteligente no `sw.js` e aviso claro sem internet ou sem ficheiro local.

---

## 2. Identidade Visual (Piso de Design)

- **Paleta:**
  - Fundo claro (Tatame / Papel Washi): `#F3EDE0`
  - Superfície clara (Cartão Washi / Madeira clara): `#FAF6EC`
  - Fundo escuro (Madeira Hinoki escura / Sumi-ê): `#161310`
  - Superfície escura (Tatame noturno): `#211D18`
  - Tinta principal: `#191613` (no claro) / `#F3EDE0` (no escuro)
  - Tinta suave: `#5E564B` (no claro) / `#B6ACA0` (no escuro)
  - **UM acento oficial (Ouro C.D. Arsénio):** `#F5C400` (e `#C89B00` para contraste em texto pequeno sobre claro)
- **Tipografia:**
  - Display: `'Fraunces'` ou `'Shippori Mincho'` / `'Cinzel'`? -> **`'Shippori Mincho'`** (serifa editorial japonesa inspirada em tratados clássicos como o *Kyohan*) com fallback `Georgia, serif`.
  - Texto / UI: **`'Plus Jakarta Sans'`** (moderna, limpa, excelente em mobile e `tabular-nums`) com fallback `system-ui, sans-serif`.
  - Obs.: Fontes carregadas com fallback local imediato para funcionar 100% *offline* sem travar renderização.

---

## 3. A Jornada na Aba Início (5 Cenas + Painel do Aluno)

| Cena | Energia | Família de Efeito | Fundo / Ancoragem | O que o visitante VÊ, SENTE e ACREDITA |
|---|---|---|---|---|
| **1. Saudação no Dojo (Hero)** | Calma / Solene | Texto que se monta (`palavras`) + Paralaxe sutil | `#F3EDE0` (Tatame) · Ancorado à esquerda | Logótipo C.D. Arsénio, selo *Shotokan*, título *"O corpo aprende. A mente alinha."*, estado online/offline e resumo de exame. Sente respeito e foco. |
| **2. Os 4 Pilares do Kihon** | Crescente | Revelações escalonadas (`subir` / `crescer`) + Contadores (`contar`) | `#FAF6EC` · Grid assimétrico (2+2 com destaque) | Os 4 grupos (*Dachi*, *Ataques de Braços*, *Ataques de Pernas*, *Defesas*) clicáveis para ir direto à aba **Técnicas** filtrada, mais a **Técnica em Destaque** do dia. |
| **3. O PICO — Lente de Alinhamento do Sensei (Correto vs. Erro)** | **Máxima (Pico)** | Cena fixa longa (`data-fx-fixa data-fx-altura="4"`) + Interpolação (`--progresso`) + Fundo que viaja | Transição para `#161310` (Madeira escura) · Palco central cinematográfico | Ilustração estilo *Kyohan* com o movimento-assinatura: ao rolar, linhas de prumo e ângulo corrigem o *Zenkutsu-dachi / Oi-zuki* do Erro Comum para a Postura Correta em ouro C.D. Arsénio. |
| **4. Caminho dos Katas (Taikyoku → Heian → Superiores)** | Rítmica / Fluida | Trilho horizontal (`data-fx="trilho"`) dentro de cena fixa (`altura="3"`) | `#211D18` → `#F3EDE0` · Trilho lateral | Cartões dos 3 níveis (*Taikyoku 1–5*, *Heian 1–5*, *Superiores*) com mini-diagrama *Embusen* que levam direto para a aba **Katas**. |
| **5. Disciplina Dentro e Fora do Dojo (Fechamento)** | Serena / Resoluta | Revelação simples (`surgir`) + Contraste Dojo | `#F3EDE0` · Fechamento com barra/call-to-action clara | A convicção final do aluno + botão de destaque para o **Modo Instrutor (Dojo)** em ecrã inteiro com alto contraste e acesso rápido ao **Treino / Quiz**. |
