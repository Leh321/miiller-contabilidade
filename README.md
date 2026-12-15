# Miiller Contabilidade — Site institucional

Site institucional de um escritório de contabilidade, desenvolvido do zero com HTML, CSS e JavaScript puro (sem frameworks), publicado via GitHub Pages.

🔗 **Site no ar:** https://www.contabilidademiiller.com.br/

<img width="1916" height="870" alt="image" src="https://github.com/user-attachments/assets/363be962-3ca5-4144-b3da-3bb0ebf8fb10" />

[Prévia do site](assets/img/preview.png)

## O que o projeto entrega

- **Site de página única (SPA)** com navegação por rotas via `#hash`, sem recarregar a página
- **8 páginas de serviços** geradas a partir de uma única estrutura de dados
- **Formulário de contato** com validação e envio da mensagem pronta via WhatsApp
- **Busca** na página de conteúdos (posts do Instagram)
- **Modo claro e escuro** automático (`prefers-color-scheme`)
- **Acessibilidade:** navegação por teclado, `aria-*`, foco visível, respeito a `prefers-reduced-motion`
- **SEO:** meta tags, Open Graph, `sitemap.xml` e título/descrição atualizados a cada rota
- **Responsivo** (mobile first) e com aviso de cookies/LGPD

## Tecnologias

HTML5 · CSS3 (variáveis, grid, flexbox) · JavaScript (ES6+) · GitHub Pages

## Estrutura

```
├── index.html          # estrutura da página
├── assets/
│   ├── css/style.css   # estilos e temas
│   ├── js/main.js      # dados, rotas, formulário e interações
│   └── img/            # logo e marca d'água
├── sitemap.xml         # mapa do site para buscadores
├── CNAME               # domínio personalizado (GitHub Pages)
└── googlead2c56fe6e61c2d3.html  # verificação do Google
```

## Como rodar localmente

```bash
git clone https://github.com/Leh321/mililler-contabilidade.git
cd mililler-contabilidade
python -m http.server 8000   # ou abra o index.html direto no navegador
```

Acesse `http://localhost:8000`.

## Decisões de projeto

- **Sem dependências:** site leve e fácil de manter; só a fonte vem do Google Fonts.
- **Conteúdo orientado a dados:** serviços e posts ficam em arrays no `main.js`; adicionar um serviço novo não exige mexer no HTML.
- **Contato via WhatsApp:** canal preferido do público-alvo, sem necessidade de back-end.

## Autora

Feito por [Leh321](https://github.com/Leh321).
