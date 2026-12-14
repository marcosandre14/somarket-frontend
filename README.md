# SoMarket

Aplicação web front-end para gestão inteligente de listas de compras, controlo de orçamento em euros, consulta de produtos na **Open Food Facts** e acompanhamento em **Modo Mercado**.

🔗 **Aplicação online (GitHub Pages):** [https://marcosandre14.github.io/somarket-frontend/](https://marcosandre14.github.io/somarket-frontend/)

---

## Funcionalidades principais

- **Gestão de listas e orçamento:** criação e organização de listas de compras com quantidades, preços e acompanhamento do total.
- **Modo Mercado:** experiência focada no momento das compras, com _check-in_ rápido de itens, edição de valores, secção de itens indisponíveis e fecho prático com `ESC`.
- **Sugestões rápidas e pesquisa de produtos:** listas básicas prontas a adicionar e pesquisa de produtos através da API pública da **Open Food Facts** (com estados de carregamento, vazio e erro).
- **Autenticação:** ecrã de acesso (`ModalWithForm` / `AuthPage`) com alternância entre iniciar sessão e criar conta, validação de campos e opção de mostrar/ocultar palavra-passe.
- **Tema claro e escuro:** alternância de tema visual e layout responsivo para desktop e mobile.

---

## Tecnologias utilizadas

- **React** (`19.x`) e **React Router DOM** (`7.x`)
- **Vite** (`8.x`) para empacotamento e _build_ de produção
- **CSS** modular e responsivo com suporte a temas
- **GSAP** e **Normalize.css**
- **ESLint** com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`
- **Open Food Facts API** para consulta de produtos

---

## Como executar o projeto localmente

1. Clona o repositório:
   ```bash
   git clone [https://github.com/marcosandre14/somarket-frontend.git](https://github.com/marcosandre14/somarket-frontend.git)
   ```
2. Entra na pasta do projeto:
   ```bash
   cd somarket-frontend
   ```
3. Instala as dependências:
   ```bash
   npm install
   ```
4. Inicia o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

### Outros scripts disponíveis

- `npm run lint` — executa a análise estática do código com o ESLint.
- `npm run build` — gera a versão otimizada de produção na pasta `dist/`.
- `npm run preview` — pré-visualiza localmente o _build_ gerado em `dist/`.

---

## Implantação (GitHub Pages)

A aplicação está configurada com `base: "/somarket-frontend/"` no Vite e publicada automaticamente na pasta `dist/` via **GitHub Actions** em:

[https://marcosandre14.github.io/somarket-frontend/](https://marcosandre14.github.io/somarket-frontend/)
