# SoMarket — Planeador de Compras e Orçamento em Tempo Real

Aplicação web desenvolvida em **React** para planear listas de compras, calcular gastos em euros (€) em tempo real, pesquisar produtos reais através de uma API externa e conferir itens no corredor do supermercado.

## Funcionalidades Principais

- **Planeamento e Calculadora em Euros (€):** adição de produtos com categorização e subcategorização automática, cálculo instantâneo do total estimado e acompanhamento percentual face ao orçamento definido.
- **Modo Mercado (`/mercado`):** experiência otimizada para telemóvel no supermercado com check-in rápido, ajuste de quantidade, atualização de preço unitário com histórico guardado para futuras compras, foto opcional do produto, desmarcação imediata e secção separada **"Não tinha"** para itens em falta.
- **Gestão de Listas (`/listas`):** criação e seleção de listas pessoais, além de visualização e importação de listas partilhadas.
- **Catálogo de Produtos (`/sugestoes`):** integração assíncrona com a API **Open Food Facts** (`fetch`), com preloader, paginação incremental ("Mostrar mais"), tratamento de erros e persistência no `localStorage`.
- **Autenticação e Tema:** ecrã de acesso (`/entrar`) com validação de formulários, alternância entre iniciar sessão e criar conta, persistência de sessão e suporte a tema claro/escuro.

## Tecnologias Utilizadas

- **React** + **React Router DOM**
- **JavaScript (ES6+)** e **Fetch API**
- **CSS3** com metodologia **BEM** e variáveis CSS para temas claro/escuro
- **LocalStorage** para persistência de listas, histórico de preços, sessão e resultados de pesquisa
