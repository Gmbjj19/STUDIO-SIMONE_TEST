# 🌿 Studios e Salão de Beleza Simone (Web App & PWA)

> Web App oficial e institucional do **Studios e Salão de Beleza Simone**, em São Paulo. Desenvolvido com estética editorial de luxo, animações fluidas, experiência estilo aplicativo (**PWA instalável** + barra de navegação inferior no celular), banco de dados em nuvem (**Supabase PostgreSQL**) e Painel Administrativo CRM.

---

## 🌟 Páginas e Funcionalidades

- **`index.html` — Início & Agendamento Rápido**:
  - Hero imersivo, atalhos rápidos do app, menu em destaque, diferenciais, depoimentos, FAQ e formulário de agendamento com **Bottom Sheet de Confirmação** (sem bloqueio de pop-up no celular).
- **`servicos.html` — Serviços & Monte seu Combo**:
  - Catálogo pesquisável com filtros por categoria, duração estimada e bandeja flutuante para combinar vários serviços em 1 clique.
- **`galeria.html` — Galeria & Antes/Depois**:
  - Portfólio com filtros, Lightbox interativo (setas e teclado) e comparador deslizante *Antes & Depois*.
- **`sobre.html` — O Espaço & Localização**:
  - História do studio, pilares de biossegurança, indicador ao vivo de aberto/fechado (fuso de São Paulo), mapa embutido e links diretos para Google Maps e Waze.
- **`admin.html` — Painel Administrativo CRM**:
  - Acesso por senha (`simone2026`), visão em tabela (desktop) e cartões (celular), cadastro manual (`+ Novo`), edição de notas/observações, alteração de status, teste real de conexão Supabase, WhatsApp direto e exportação CSV.
- **Modo Aplicativo (PWA)**:
  - Manifesto (`manifest.webmanifest`), Service Worker (`sw.js`) com cache offline, ícone vetorial e barra de navegação inferior fixa no mobile.

---

## 📁 Estrutura de Arquivos

```text
MEU_PRIMEIRO_SITE/
├── index.html              # Página inicial e agendamento
├── servicos.html           # Catálogo de tratamentos e montador de combos
├── galeria.html            # Portfólio, Lightbox e comparador Antes/Depois
├── sobre.html              # História, horários ao vivo e mapa interativo
├── admin.html              # Painel administrativo CRM responsivo
├── assets/
│   ├── css/app.css         # Estilos compartilhados, PWA tab bar e animações
│   ├── js/app.js           # Shell do app, toasts, máscaras e Service Worker
│   └── icons/icon.svg      # Ícone vetorial do aplicativo
├── manifest.webmanifest    # Configuração PWA para instalação no celular
├── sw.js                   # Service Worker para carregamento rápido/offline
├── supabase-config.js      # Conexão com o banco Supabase
├── supabase-schema.sql     # SQL de criação da tabela e políticas RLS
└── README.md               # Documentação do projeto
```

---

## 📍 Informações do Salão

- **Nome**: Studios e Salão de Beleza Simone
- **Endereço**: Rua Antonio de Alencar, 213 · São Paulo - SP
- **WhatsApp**: (11) 98375-8528
