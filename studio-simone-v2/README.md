# 🌿 Studios e Salão de Beleza Simone

> Website oficial e institucional do **Studios e Salão de Beleza Simone**, em São Paulo. Desenvolvido com foco em estética editorial de luxo, animações imersivas, agendamento via WhatsApp, banco de dados em nuvem (**Supabase PostgreSQL**) e Painel Administrativo para gestão de atendimentos.

---

## 🌟 Demonstração & Destaques

- **✨ Visual Imersivo & Sofisticado**: Tipografia elegante (*Cormorant Garamond* & *Plus Jakarta Sans*), iluminação ambiente difusa (*ambient glow*) e design clean e moderno.
- **⚡ 100% Responsivo & Leve**: Criado com HTML5, CSS3 e JavaScript puro (Vanilla), sem frameworks pesados, garantindo carregamento instantâneo e 60 FPS.
- **🗄️ Banco de Dados em Nuvem (Supabase)**: Cada agendamento solicitado é gravado automaticamente no PostgreSQL da nuvem e em backup local.
- **🔒 Painel Administrativo da Simone (`admin.html`)**:
  - Login seguro (Supabase Auth) para a Simone gerenciar seus agendamentos.
  - Indicadores em tempo real (Total, Pendentes, Confirmados, Atendidos).
  - Botão de 1 clique para abrir conversa com o cliente no WhatsApp.
  - Alteração de status dos agendamentos (*Pendente*, *Confirmado*, *Atendido*, *Cancelado*).
  - Exportação da lista de clientes para planilha CSV (Excel).
  - As configurações de conexão não são exibidas no painel administrativo.
- **📱 Integração Direta com WhatsApp**: Formulário com mensagem personalizada e prévia dinâmica em tempo real.
- **🔢 Máscara Automática de Telefone**: Formatação automática no padrão `(11) 98375-8528`.
- **📅 Bloqueio Inteligente de Datas**: Não permite a seleção de datas passadas no agendamento.
- **💡 Seleção Rápida de Serviços**: Botão nos cartões de serviços que rola suavemente até o formulário e pré-seleciona a especialidade desejada.
- **❓ FAQ Interativo**: Sanfona (*accordion*) animada com respostas às dúvidas mais frequentes.
- **♿ Acessibilidade**: Suporte a leitores de tela e respeito à preferência de redução de movimento (`prefers-reduced-motion`).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 & CSS3 Moderno**: Grid, Flexbox, Glassmorphism, Variáveis CSS e Animações com Keyframes.
- **JavaScript (ES6+)**: Intersection Observer para Scroll Reveal, manipulação de estado, formatação dinâmica de strings e chamadas assíncronas via `fetch`/SDK.
- **Banco de Dados**: **Supabase (PostgreSQL)** com Row Level Security (RLS) habilitado.

---

## 📁 Estrutura de Arquivos

```text
MEU_PRIMEIRO_SITE/
├── index.html            # Site público com animações e formulário de agendamento
├── admin.html            # Painel administrativo da Simone com senha e tabela de clientes
├── supabase-config.js    # Configuração pública de conexão do Supabase
├── supabase-schema.sql   # Código SQL pronto para criar a tabela e regras no Supabase
├── README.md             # Documentação completa do projeto
└── .gitignore            # Arquivos ignorados pelo controle de versão
```

---

## ⚡ Supabase e segurança

- O painel não exibe nem permite editar as configurações de conexão.
- A chave `publishable/anon` é pública e projetada para uso no navegador. Proteja os dados com políticas RLS no Supabase.
- Nunca coloque uma chave `secret` ou `service_role` no frontend ou em arquivos públicos; essas chaves exigem um backend seguro.
- Para preparar o banco, execute [`supabase-schema.sql`](./supabase-schema.sql) no SQL Editor do Supabase.

---

## 🔐 Acesso ao Painel Administrativo

- **Arquivo**: `admin.html`
- **Login**: e-mail e senha da Simone, criados em Supabase → Authentication → Users → Add user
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

---

## 📄 Licença

Este projeto foi desenvolvido para fins profissionais e institucionais. Todos os direitos reservados.
