# Referências de Efeitos Visuais Avançados (WebGL / Shaders / 3D)

> **Fonte:** Reel de `@cindie.zhu` (*"How to create Advanced Design Effects using Claude & Github"*)  
> **Link original:** https://www.instagram.com/reels/DcxV37-CJOC/  
> **Stack do projeto:** Next.js `16.4.6` · React `19.3.0` · Tailwind CSS `4.3.3` · TypeScript `5`

---

## Repositórios de Referência

### 1. `react-three-fiber` (Poimandres)
- **GitHub:** https://github.com/pmndrs/react-three-fiber
- **Complemento útil:** [`pmndrs/drei`](https://github.com/pmndrs/drei) (helpers, câmeras, controles, loaders e abstrações prontas para R3F)
- **O que faz:** Renderizador React declarativo para Three.js. Permite construir cenas e interações 3D usando componentes React reutilizáveis.
- **Possível uso no projeto:** Vitrine interativa 3D de móveis/ambientes ou detalhes 3D sutis no hero.

---

### 2. `liquid-glass-js`
- **GitHub:** https://github.com/dashersw/liquid-glass-js
- **O que faz:** Biblioteca JavaScript com shaders WebGL inspirada no efeito *Apple Liquid Glass* — refração óptica em tempo real, blur, iluminação de borda, contêineres aninhados e formas (retângulos arredondados, círculos, pills).
- **Possível uso no projeto:** Botões, abas, badges, cards ou barra de navegação com efeito de vidro translúcido refrativo.

---

### 3. `shadergradient`
- **GitHub:** https://github.com/ruucm/shadergradient
- **Playground / Site:** https://shadergradient.co
- **Pacote React:** `@shadergradient/react`
- **O que faz:** Gradientes 3D animados via WebGL com profundidade, textura/granulação (*grain*), iluminação e controles ao vivo de forma, cor e velocidade (exportáveis direto para código).
- **Possível uso no projeto:** Fundos animados sutis para seções de destaque ou hero, respeitando a paleta da marca.

---

### 4. `liquid-logo` + `@paper-design/shaders-react` (Paper Design)
- **GitHub (Liquid Logo):** https://github.com/paper-design/liquid-logo
- **GitHub (Org):** https://github.com/paper-design
- **NPM (Paper Shaders React):** https://www.npmjs.com/package/@paper-design/shaders-react
- **O que faz:**
  - `liquid-logo`: aplica efeito animado de metal líquido (*liquid metal* / cromado) sobre logotipos em SVG/PNG usando shaders WebGL/Canvas.
  - `@paper-design/shaders-react`: coleção de shaders React sem dependências extras (como `MeshGradient`, `DotOrbit`, etc.) otimizados para canvas HTML.
- **Possível uso no projeto:** Destaque interativo na marca/logotipo da AffMóveis ou shaders leves em seções específicas.

---

## Boas Práticas ao Adaptar para o Projeto

1. **Use como código de referência, não como dependência cega:** verifique licença, manutenção ativa e compatibilidade com **React 19** e **Next.js 16** antes de instalar.
2. **Isole o menor efeito necessário:** extraia apenas o shader ou componente desejado e teste em uma branch descartável antes de fazer merge.
3. **Renderização client-side no Next.js App Router:** componentes que dependem de WebGL/Canvas precisam de `'use client'` e, quando necessário, carregamento dinâmico (`next/dynamic` com `{ ssr: false }`) para evitar erros de hidratação e reduzir o bundle inicial.
4. **Performance e acessibilidade:** garanta fallback visual (CSS estático ou `backdrop-filter`) para dispositivos sem suporte a WebGL e respeite `prefers-reduced-motion`.
