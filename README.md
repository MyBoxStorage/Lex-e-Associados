# Lex & Associados - Advocacia e Assessoria Jurídica

Website institucional premium para escritório de advocacia no Rio Grande do Sul.

## 📋 Estrutura do Projeto

```
lex-associados/
├── assets/
│   ├── css/
│   │   ├── variables.css       # Design tokens (cores, tipografia, espaçamento)
│   │   ├── reset.css           # CSS reset moderno
│   │   ├── base.css            # Estilos base e utilitários
│   │   ├── components.css      # Componentes reutilizáveis
│   │   ├── navbar.css          # Navegação
│   │   ├── footer.css          # Rodapé
│   │   ├── animations.css      # Animações e keyframes
│   │   ├── loader.css          # Tela de carregamento
│   │   ├── accessibility.css   # Widget de acessibilidade
│   │   ├── responsive.css      # Media queries
│   │   └── pages/
│   │       ├── home.css        # Homepage
│   │       ├── sobre.css       # Página Sobre
│   │       ├── servicos.css    # Página Serviços
│   │       ├── equipe.css      # Página Equipe
│   │       ├── casos.css       # Página Casos
│   │       ├── blog.css        # Páginas do Blog
│   │       └── contato.css     # Página Contato
│   ├── js/
│   │   ├── main.js             # Funcionalidades globais
│   │   ├── particles.js        # Sistema de partículas
│   │   ├── animations.js       # Animações de scroll reveal
│   │   ├── counters.js         # Contadores animados
│   │   ├── progress-bars.js    # Barras de progresso
│   │   ├── blog-cards.js       # Interações dos cards de blog
│   │   └── contact-form.js     # Formulário de contato
│   └── img/                    # Imagens (placeholder)
├── index.html                  # Homepage
├── sobre.html                  # Página Sobre
├── servicos.html               # Página Serviços
├── equipe.html                 # Página Equipe
├── casos.html                  # Página Casos
├── blog.html                   # Blog - listagem
├── blog-post-1.html            # Artigo: Contratos
├── blog-post-2.html            # Artigo: Direitos Trabalhistas
├── blog-post-3.html            # Artigo: LGPD
├── contato.html                # Página Contato
├── 404.html                    # Página de erro
├── sitemap.xml                 # Sitemap para SEO
├── robots.txt                  # Diretrizes para crawlers
└── README.md                   # Este arquivo
```

## 🎨 Design System

### Cores
- **Navy Dark:** `#0D1B2A` - Fundo principal
- **Navy Mid:** `#1B2E45` - Cards e superfícies
- **Navy Light:** `#243A55` - Hover states
- **Gold:** `#C9A84C` - Acentos e CTAs
- **Gold Light:** `#E8C97A` - Hover gold
- **Ice White:** `#F8F6F0` - Texto principal
- **Muted Gray:** `#BBBBBB` - Texto secundário

### Tipografia
- **Headings:** EB Garamond (serif)
- **Body:** Montserrat (sans-serif)

### Breakpoints
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: 768px - 1200px
- Large: > 1200px

## 🚀 Funcionalidades

### JavaScript
- **Navbar:** Scroll behavior, mobile menu toggle
- **Particles:** Gold floating particles on hero sections
- **Scroll Reveal:** AOS-style animations on scroll
- **Counters:** Animated number counters
- **Progress Bars:** Animated progress bars for statistics
- **Contact Form:** Form validation and success message
- **Accessibility:** Font size controls

### Acessibilidade
- Skip to main content link
- ARIA labels em todos elementos interativos
- Contraste adequado (WCAG AA)
- Suporte a reduced motion
- Widget de acessibilidade (tamanho de fonte)

## 📱 Responsividade

O site é totalmente responsivo, adaptando-se a:
- Smartphones (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Telas grandes (1200px+)

## 🔍 SEO

- Meta tags otimizadas em todas as páginas
- Sitemap.xml configurado
- Robots.txt configurado
- URLs amigáveis
- Estrutura semântica HTML5
- Breadcrumbs implementados
- Open Graph tags

## 📄 Licença

© 2024 Lex & Associados. Todos os direitos reservados.

## 🚀 Como Rodar Localmente

Este projeto é 100% HTML/CSS/JS estático — não requer Node.js, npm ou build process.

**Opção 1 — VS Code + Live Server (recomendado):**
1. Instale a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) no VS Code
2. Abra a pasta do projeto no VS Code
3. Clique com o botão direito em `index.html` → **"Open with Live Server"**
4. O site abrirá em `http://127.0.0.1:5500`

**Opção 2 — Python (sem dependências):**
```bash
# Python 3
cd lex-associados
python -m http.server 8000
# Acesse: http://localhost:8000
```

**Opção 3 — Node.js serve:**
```bash
npx serve .
# Acesse o endereço exibido no terminal
```

---

## ☁️ Deploy na Vercel

### Via GitHub (recomendado)

1. Faça push do projeto para um repositório GitHub:
```bash
git init
git add .
git commit -m "feat: initial commit — Lex & Associados"
git remote add origin https://github.com/seu-usuario/lex-associados.git
git push -u origin main
```

2. Acesse [vercel.com](https://vercel.com) e faça login com sua conta GitHub
3. Clique em **"Add New Project"**
4. Selecione o repositório `lex-associados`
5. Nas configurações de build, mantenha tudo padrão:
   - **Framework Preset:** Other
   - **Build Command:** *(deixe vazio)*
   - **Output Directory:** *(deixe vazio ou `.`)*
6. Clique em **"Deploy"**
7. Em ~30 segundos o site estará online em `https://lex-associados.vercel.app`

### Domínio personalizado (opcional)
- No painel da Vercel, vá em **Settings → Domains**
- Adicione seu domínio (ex: `lexassociados.com.br`)
- Aponte o DNS conforme as instruções da Vercel

> ⚠️ **Nota:** Atualize as URLs em `sitemap.xml` e nas meta tags `og:image` / `canonical` com o domínio real antes do deploy em produção.

---

**Desenvolvido com ⚖️ no Rio Grande do Sul**
