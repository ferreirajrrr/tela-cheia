# Design System — Referências (análise de diretor de arte)

Extraído de 4 referências: board de sites dark-tech/gaming, Red Dead Redemption II (site oficial), portfólio de motion design cyberpunk, e landing page "Black Thunder" (game hero).

---

## 1. Paleta

| Token | Hex | Uso |
|---|---|---|
| `bg-primary` | `#0A0A0C` | Fundo base — preto quase absoluto, não cinza-azulado |
| `bg-elevated` | `#141417` | Cards, painéis, superfícies elevadas |
| `bg-overlay` | `#000000` @ 70% | Overlays sobre imagem/hero |
| `text-primary` | `#F5F5F0` | Texto principal — branco levemente quente |
| `text-secondary` | `#9C9C9E` | Texto de apoio, legendas |
| `accent-primary` | `#E8352B` | Vermelho-sangue — CTAs, glow principal (referência RDR2 / Black Thunder) |
| `accent-secondary` | `#00E5FF` | Ciano neon — contraponto frio, links/hover (referência portfólio motion) |
| `accent-tertiary` | `#FF2FB0` | Magenta neon — usar com muita moderação, só em glow/gradiente |
| `border-glow` | `#E8352B` @ 40% | Bordas com brilho, moldura de card |

**Regra de uso:** 90% da paleta é preto + branco. Os acentos (vermelho, ciano, magenta) entram só em CTAs, ícones, bordas de destaque e efeitos de glow — nunca como fundo de seção grande.

---

## 2. Tipografia

**Pareamento:**
- **Título/Display:** uma condensada em caixa alta, peso 700–800 — referências usam algo no estilo *Bebas Neue*, *Anton* ou *Archivo Black*. Passa agressividade e escala cinematográfica.
- **Corpo:** uma sans-serif neutra e bem legível em telas escuras — *Inter* ou *Manrope*, peso 400–500.

**Escala (base 16px, razão ~1.25):**

| Token | Tamanho | Uso |
|---|---|---|
| `display-xl` | 64px | Hero principal |
| `display-lg` | 44px | Título de seção |
| `heading-md` | 28px | Subtítulo de bloco |
| `heading-sm` | 20px | Título de card |
| `body-lg` | 18px | Texto de destaque |
| `body-md` | 16px | Corpo padrão |
| `body-sm` | 13px | Legenda, metadado |
| `label` | 12px, tracking +0.08em, uppercase | Eyebrow/rótulo acima de título |

---

## 3. Espaçamento

Sistema em múltiplos de **8px** (não 6px — as referências usam blocos mais generosos, típico de layout cinematográfico):

`4 · 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

- Espaço interno de card: `24–32px`
- Respiro entre seções: `96–128px` (as referências "respiram" bastante entre blocos)
- Gap entre elementos de uma lista/grid: `16–24px`

---

## 4. Raios e sombras

- **Border-radius:** as referências são inconsistentes de propósito — misturam cantos retos (agressivo, tech) com poucos elementos arredondados (só em botões/pills). Recomendo:
  - Cards e imagens: `4px` (quase reto, mantém o tom "hard")
  - Botões: `6px` ou pill completo (`999px`) — escolha um e mantenha consistente
  - Nunca usar radius grande (16px+) em painéis — foge do tom das referências

- **Sombras:** não são sombras tradicionais (drop-shadow suave) — são **glows coloridos**:
  ```
  box-shadow: 0 0 24px rgba(232, 53, 43, 0.35);
  ```
  Aplicado em bordas de card no hover, contorno de botão CTA, e atrás de elementos de destaque (ícones, números). Sombra preta tradicional só em profundidade sutil de card (`0 4px 12px rgba(0,0,0,0.4)`).

---

## 5. Princípios de animação

- **Entrada de elementos:** fade + leve movimento vertical (12–16px), nunca lateral — mantém a sensação de peso/cinema. Duração 400–600ms, easing `ease-out`.
- **Scroll:** elementos de hero podem ter parallax sutil (imagem se move mais devagar que o texto) — reforça profundidade dramática.
- **Hover em cards/botões:** o glow (sombra colorida) se intensifica e a borda acende — não é o card que aumenta de tamanho, é a **luz** que reage.
- **Ritmo geral:** poucas animações, mas cada uma com propósito de destaque — o oposto de "tudo balançando". Pense em luz acendendo, não em elementos pulando.

---

## 6. Personalidade

**Cinematográfico · Intenso · Imersivo**

O fio condutor das 4 referências é criar uma sensação de estar "dentro" de algo maior — trailer de jogo, universo ficcional, tecnologia de ponta. Não é um site que informa; é um site que **encena**.

---

## ⚠️ Nota do diretor de arte — conflito com a identidade atual

O Tela Cheia hoje usa uma identidade **terminal/minimalista**: verde `#3ddc84`, tipografia monoespaçada, fundo escuro mas neutro, sem glow. Essas referências pedem algo **mais pesado, vermelho/neon, tipografia condensada agressiva** — é uma direção genuinamente diferente, não uma evolução da atual.

Duas rotas fazem sentido a partir daqui:
1. **Pivotar o visual inteiro** pra essa linguagem cinematográfica (rebrand real)
2. **Incorporar só alguns elementos** (o glow em hover, por exemplo) mantendo a base terminal/verde que já existe
