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
  - Acesso por conta autorizada, indicadores principais, análises recolhíveis, agenda mensal/semanal/diária sincronizada com a lista, filtros por serviço, profissional e status, reagendamento, cadastro manual, atualização de status, WhatsApp e exportação CSV ou PDF. O PDF usa os filtros atuais e, na visualização de calendário, limita-se ao período exibido; o navegador permite salvá-lo como arquivo PDF. Horários disponíveis e faturamento não são estimados: dependem de a equipe confirmar o horário e registrar pagamentos.
- **`conta.html` — Minha Conta**:
  - Login por e-mail ou Google, cadastro, resumo pessoal, perfil editável, foto privada, atualização de e-mail com confirmação, recuperação e alteração de senha, histórico, favoritos e notificações de status com políticas RLS por cliente.
- **Modo Aplicativo (PWA)**:
  - Manifesto (`manifest.webmanifest`), Service Worker (`sw.js`) com cache offline, ícones responsivos com o novo monograma e barra de navegação inferior fixa no mobile.
  - Identidade visual atualizada com versões vinho, dourada e branca do novo logo, otimizadas para cabeçalhos, rodapés e fundos contrastantes.

---

## 📁 Estrutura de Arquivos

```text
MEU_PRIMEIRO_SITE/
├── index.html            # Site público com animações e formulário de agendamento
├── admin.html            # Painel administrativo da Simone com senha e tabela de clientes
├── conta.html            # Login e área pessoal das clientes
├── assets/js/conta.js    # Autenticação e recursos da área pessoal
├── assets/images/        # Versões responsivas do novo logo
├── assets/icons/         # Ícones do navegador e do aplicativo
├── supabase-config.js    # Configuração pública de conexão do Supabase
├── supabase-schema.sql   # Código SQL pronto para criar a tabela e regras no Supabase
├── README.md             # Documentação completa do projeto
└── .gitignore            # Arquivos ignorados pelo controle de versão
```

---

## ⚡ Supabase e segurança

- O painel administrativo não possui campos para visualizar ou editar configurações de conexão.
- O site utiliza uma chave `publishable/anon`, projetada para uso em aplicações de navegador. Ela não deve ser tratada como senha administrativa; o acesso aos dados deve ser protegido por políticas RLS no Supabase.
- Nunca coloque uma chave `secret` ou `service_role` no frontend, em arquivos públicos ou no Git. Essas chaves privilegiadas exigem um backend seguro.
- Execute a versão atual de [`supabase-schema.sql`](./supabase-schema.sql) no SQL Editor do Supabase para habilitar perfil estendido, fotos privadas, favoritos, notificações e sincronizar o nome do perfil Google. O script também configura as políticas RLS correspondentes. A agenda executiva requer as colunas `hora_preferencia` e `profissional` adicionadas por esse script; reexecute-o em instalações existentes antes de cadastrar ou reagendar com esses campos.
- Configure no Supabase Auth o endereço do site e a URL de redirecionamento para `https://gmbjj19.github.io/STUDIO-SIMONE_TEST/conta.html` para que confirmação de e-mail e recuperação de senha retornem à conta.
- Para login Google, ative o provedor em **Authentication > Sign In / Providers > Google** no Supabase e configure o OAuth Client no Google Cloud. Use a URL de callback exibida pelo Supabase como URI de redirecionamento autorizada no Google e mantenha a URL da conta na lista de redirecionamentos permitidos do Supabase. Guarde o Client Secret apenas nas configurações do provedor; nunca no código do site.
- Agendamentos públicos guardam a data solicitada; a equipe pode registrar horário e profissional no painel. A agenda exibe solicitações sem horário como “A combinar” e não inventa disponibilidade: os horários precisam ser confirmados pelo salão. Valores e pagamentos ainda não são registrados. Pedidos de alteração e exclusão de conta são encaminhados ao salão para validação.
- Os avisos são internos à conta e acompanham novos pedidos vinculados e mudanças de status. Não há envio automático por e-mail ou WhatsApp.

---

## 🔐 Acesso ao Painel Administrativo

- **Arquivo**: `admin.html`
- **Acesso**: conta autorizada em **Authentication > Users** no Supabase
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
