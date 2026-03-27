# Chocolate Araucária — Site Institucional

> Site institucional premium da Chocolate Araucária, fábrica artesanal de chocolates em Campos do Jordão desde 1991.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 + TypeScript |
| Estilo | Tailwind CSS v4 |
| Animações | GSAP 3.14 + ScrollTrigger + SplitText |
| Scroll suave | Lenis 1.3 |
| Tipografia | Cormorant Garamond + Inter |

## Início rápido

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Acessar
open http://localhost:3000
```

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   └── page.tsx            # Home — monta todas as seções
│
├── components/
│   ├── animations/
│   │   └── SmoothScrollProvider.tsx   # Lenis + GSAP ticker
│   ├── sections/
│   │   ├── Preloader.tsx   # SVG cacau draw + saída
│   │   ├── Navbar.tsx      # Fixo, transparente → escuro no scroll
│   │   ├── Hero.tsx        # Full-bleed + araucárias parallax
│   │   ├── Cacau.tsx       # "Nós não compramos chocolate..."
│   │   ├── Fabrica.tsx     # Vídeo loop + clip-path
│   │   ├── Produtos.tsx    # Masonry grid com hover
│   │   ├── Cidade.tsx      # Mapa SVG + cards das lojas
│   │   ├── Manifesto.tsx   # Dark, editorial, line reveal
│   │   └── Footer.tsx      # Logo + endereços + links
│   └── ui/
│       └── CustomCursor.tsx
│
├── hooks/
│   └── useScrollReveal.ts  # useScrollReveal, useLineReveal, useParallax
│
├── lib/
│   ├── gsap.ts             # Plugin registration centralizada
│   └── utils.ts            # cn() helper
│
└── styles/
    └── globals.css         # Tokens, reset, tipografia, utilitários
```

## Imagens necessárias

Adicionar em `/public/images/`:

```
campos-hero.jpg          # Foto aérea de Campos do Jordão (1920×1080+)
produtos/
  bombons.jpg
  trufas.jpg
  barras.jpg
  kits.jpg
  pascoa.jpg
  tabletes.jpg
```

## Vídeo

Adicionar em `/public/videos/`:
```
fabrica-loop.mp4         # Vídeo da produção (loop, mudo, ~30s)
fabrica-loop.webm        # Versão WebM para compatibilidade
```

## Paleta de cores

| Token | Hex | Uso |
|---|---|---|
| `--color-chocolate` | `#3D1C02` | Textos principais |
| `--color-araucaria` | `#2D4A22` | Acentos verdes |
| `--color-gold` | `#C8A96E` | CTAs e destaques |
| `--color-cream` | `#F5F0E8` | Fundo seções claras |
| `--color-dark` | `#1C0F00` | Seções escuras |

## Tipografia

- **Cormorant Garamond** (serif) — headings, citações, títulos de seção
- **Inter** (sans) — labels, corpo de texto, navegação

## Animações

Todas as animações usam GSAP com ScrollTrigger. O scroll suave é gerenciado pelo Lenis conectado ao ticker do GSAP.

### Padrões usados

- `useScrollReveal()` — fade + slide up ao entrar no viewport
- `useLineReveal()` — linhas de texto que sobem de overflow hidden
- `useParallax()` — elementos com velocidade de scroll diferente
- `SplitText` — split de palavras/caracteres para animação no Hero
- `DrawSVGPlugin` — traço do cacau no Preloader

## Deploy

```bash
npm run build
npm run start
```

Recomendado: **Vercel** (zero config com Next.js).
