# 🐆 Panthera Science — Panther Facts

Um documentário digital imersivo sobre a ciência por trás das panteras negras, explorando o melanismo em leopardos (*Panthera pardus*) e onças-pintadas (*Panthera onca*) através de uma jornada visual dividida em capítulos temáticos.

O projeto combina rigor científico e estética cinematográfica, com transições de página suaves (View Transitions API) e pequenas animações para reforçar a narrativa de cada seção.

## ✨ Sobre o projeto

A aplicação é organizada como uma "exploração" em sete capítulos, navegáveis por um menu fixo no cabeçalho ou pelos botões de navegação ao final de cada seção:

| Capítulo | Rota | Conteúdo |
|---|---|---|
| Introdução | `/` | Abertura do documentário e convite à exploração |
| Melanismo | `/melanismo` | A genética por trás do melanismo (mutação do gene ASIP, eumelanina, "rosetas fantasmas") |
| Anatomia | `/anatomia` | Anatomia comparada entre jaguares e leopardos (estrutura, mordida, habitat, métricas) |
| Evolução | `/evolucao` | Vantagens evolutivas do melanismo: camuflagem, sobrevivência e adaptação convergente |
| Caça | `/caça` | Técnicas de caça: silêncio, aproximação, emboscada e ataque preciso |
| Conservação | `/conservacao` | Ameaças à espécie: perda de habitat, caça ilegal, conflito humano e mudanças ambientais |
| Curiosidades | `/curiosidades` | Fatos rápidos sobre visão noturna, afinidade aquática, vantagem térmica e rosetas fantasmas |

## 🛠️ Tecnologias

- [React 19](https://react.dev/) com [React Compiler](https://react.dev/learn/react-compiler)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) como bundler/dev server
- [React Router 7](https://reactrouter.com/) para roteamento e transições de view (`viewTransition`)
- [Anime.js](https://animejs.com/) para animações (ex.: rotação orbital na seção de Evolução)
- [Material Symbols](https://fonts.google.com/icons) (ícones outlined usados nas seções)
- ESLint + typescript-eslint para lint

## 📁 Estrutura do projeto

```
panther-facts-main/
├── public/
│   └── pantera.png              # Favicon
├── src/
│   ├── assets/                  # Imagens de fundo/textura de cada seção
│   ├── app/
│   │   ├── App.tsx              # Definição das rotas
│   │   ├── components/
│   │   │   ├── Layout/          # Cabeçalho, título e menu de navegação
│   │   │   ├── linksNavigation/ # Links do menu (NavLink)
│   │   │   └── GlobalTransition/# Intercepta cliques em links para usar View Transitions
│   │   ├── pages/
│   │   │   ├── introduction/
│   │   │   ├── melanism/
│   │   │   ├── anatomy/
│   │   │   ├── evolution/
│   │   │   ├── hunt/
│   │   │   ├── conservation/
│   │   │   └── curiosities/
│   │   └── style/                # app.css e global.css
│   └── main.tsx                  # Ponto de entrada (BrowserRouter + GlobalTransition)
├── index.html
├── vite.config.ts
├── eslint.config.js
└── package.json
```

## 🚀 Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (recomendado 18+)
- npm (ou outro gerenciador de pacotes compatível)

### Instalação

```bash
git clone <url-do-repositorio>
cd panther-facts-main
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

Isso inicia o servidor do Vite e abre a aplicação automaticamente no navegador.

### Build de produção

```bash
npm run build
```

Executa a verificação de tipos (`tsc -b`) e gera o build otimizado com o Vite.

### Preview do build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## 📜 Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento e abre o navegador |
| `npm run build` | Verifica tipos e gera o build de produção |
| `npm run lint` | Executa o ESLint no projeto |
| `npm run preview` | Serve localmente o build de produção para pré-visualização |

## 🎨 Detalhes de implementação

- **Navegação com transições de view**: o componente `GlobalTransition` intercepta cliques em links internos e usa `document.startViewTransition` (quando disponível) para animar a troca de página, com fallback para navegação comum em navegadores sem suporte.
- **Menu responsivo**: o `Layout` controla a exibição do menu de navegação em telas menores através de um estado local (`clicado`), aplicando a classe `ativo` ao `nav`.
- **Classe de página dinâmica**: o layout aplica uma classe CSS correspondente à seção ativa (ex.: `melanism`, `evolution`, `hunt`) para permitir estilos de fundo específicos por capítulo.
- **Animação orbital**: na página de Evolução, dois elementos giram em sentidos opostos usando Anime.js para ilustrar a ideia de adaptação convergente em torno do gene `MC1R`.

## 📄 Licença

Este projeto está licenciado sob a licença **ISC**, conforme definido no arquivo `package.json`.
