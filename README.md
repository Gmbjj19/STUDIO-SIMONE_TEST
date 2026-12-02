# 🌿 Studios e Salão de Beleza Simone (Web App & PWA)

> Web App oficial e institucional do **Studios e Salão de Beleza Simone**, em São Paulo. Desenvolvido com estética editorial de luxo, animações fluidas, experiência estilo aplicativo (**PWA instalável** + barra de navegação inferior no celular), banco de dados em nuvem (**Supabase PostgreSQL**) e Painel Administrativo CRM.

---

## 🌟 Páginas e Funcionalidades

- **`index.html` — Início & Agendamento Rápido**:
  - Experiência visual premium, catálogo de serviços, galeria, menu responsivo e formulário de pré-agendamento. Após registrar a solicitação, o cliente pode baixar um comprovante PDF com protocolo e continuar pelo WhatsApp.
- **`servicos.html` — Serviços & Monte seu Combo**:
  - Catálogo pesquisável com filtros por categoria, duração estimada e bandeja flutuante para combinar vários serviços em 1 clique.
- **`galeria.html` — Galeria & Antes/Depois**:
  - Portfólio com filtros, Lightbox interativo (setas e teclado) e comparador deslizante *Antes & Depois*.
- **`sobre.html` — O Espaço & Localização**:
  - História do studio, pilares de biossegurança, indicador ao vivo de aberto/fechado (fuso de São Paulo), mapa embutido e links diretos para Google Maps e Waze.
- **`admin.html` — Painel Administrativo CRM**:
  - Acesso por conta autorizada no Supabase, dashboard executivo responsivo, métricas e gráficos calculados das solicitações, ranking de serviços, agenda por data, alertas, tabela/cartões, cadastro manual, atualização de status, WhatsApp e exportação CSV. Faturamento e produtividade por profissional permanecem indisponíveis até o sistema registrar pagamentos e vincular cada atendimento a um profissional.
- **Modo Aplicativo (PWA)**:
  - Manifesto (`manifest.webmanifest`), Service Worker (`sw.js`) com cache offline, ícone vetorial e barra de navegação inferior fixa no mobile.

---

## 📁 Estrutura de Arquivos

```text
MEU_PRIMEIRO_SITE/
├── index.html            # Site público com animações e formulário de agendamento
├── admin.html            # Painel administrativo da Simone com senha e tabela de clientes
├── supabase-config.js    # Conexão e credenciais do banco Supabase
├── supabase-schema.sql   # Código SQL pronto para criar a tabela e regras no Supabase
├── README.md             # Documentação completa do projeto
└── .gitignore            # Arquivos ignorados pelo controle de versão
```

---

## ⚡ Como Conectar o Supabase em 3 Passos:

1. **Criar o Projeto no Supabase**:
   - Acesse [supabase.com](https://supabase.com) e crie uma conta gratuita (pode entrar com seu próprio GitHub).
   - Clique em **New Project**, dê o nome de `studios-simone` e defina uma senha para o banco.

2. **Criar a Tabela no Banco**:
   - No menu lateral do Supabase, vá em **SQL Editor**.
   - Clique em **New Query**, cole todo o conteúdo do arquivo [`supabase-schema.sql`](./supabase-schema.sql) e clique em **Run**.
   - A tabela `agendamentos` com todas as permissões de segurança estará criada!

3. **Conectar ao Site**:
   - No menu lateral do Supabase, vá em **Project Settings** > **API**.
   - Copie o **Project URL** e o **anon public key**.
   - Abra o arquivo `admin.html` (ou acesse pelo navegador), clique no botão **⚙️ Conexão Supabase** e cole a URL e a Chave.
   - Pronto! O site público e o painel administrativo já estarão salvando e sincronizando tudo no banco de dados na nuvem!

---

## 🔐 Acesso ao Painel Administrativo

- **Arquivo**: `admin.html`
- **Acesso seguro**: cria-se uma conta autorizada em **Authentication > Users** no Supabase
- **Login**: e-mail e senha da conta criada no Supabase
- **Acesso online**: `https://gmbjj19.github.io/STUDIO-SIMONE_TEST/admin.html`

---

## 🌐 Publicação no GitHub Pages

Para colocar o site no ar pelo GitHub:

1. Acesse **[Settings > Pages](https://github.com/Gmbjj19/STUDIO-SIMONE_TEST/settings/pages)**.
2. Em **Branch**, selecione `main` e a pasta `/ (root)`.
3. Clique em **Save**.
4. Em 1 minuto, seu site estará disponível no endereço:
   👉 **`https://gmbjj19.github.io/STUDIO-SIMONE_TEST/`**

---

## 📍 Informações do Salão

- **Nome**: Studios e Salão de Beleza Simone
- **Endereço**: Rua Antonio de Alencar, 213 · São Paulo - SP
- **WhatsApp**: (11) 98375-8528
