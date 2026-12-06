# 🌿 Studios e Salão de Beleza Simone (Web App & PWA)

> Web App oficial e institucional do **Studios e Salão de Beleza Simone**, em São Paulo. Desenvolvido com estética editorial de luxo, animações fluidas, experiência estilo aplicativo (**PWA instalável** + barra de navegação inferior no celular), banco de dados em nuvem (**Supabase PostgreSQL**) e Painel Administrativo CRM.

---

## 🌟 Páginas e Funcionalidades

- **`index.html` — Início, Consultor de Beleza & Concierge de Agendamento (3 etapas)**:
  - Design System Maison Simone unificado (`Cormorant Garamond` + `Plus Jakarta Sans`), Hero otimizado (`fetchpriority="high"`), Consultor de Beleza interativo (quiz de recomendação), vitrine de Especialistas dinâmica, prova social, FAQ interativo, mapa embutido, modal LGPD e Concierge em 3 passos com capacidade multi-profissional, legenda visual de horários, **Lista de Espera VIP**, comprovante PDF executivo, Google Agenda / `.ICS` e WhatsApp.
- **`servicos.html` — Serviços Dinâmicos & Monte seu Combo**:
  - Conectado ao catálogo `public.servicos` do Supabase (com fallback rico), fotos otimizadas, preços transparentes, botão de favoritar sincronizado com a conta e bandeja flutuante com tempo + investimento estimado.
- **`galeria.html` — Lookbook Fotográfico & Antes/Depois Real**:
  - Galeria fotográfica otimizada conectada à tabela `public.galeria`, Lightbox interativo e comparador fotográfico *Antes & Depois* alternável (Cabelos e Unhas).
- **`sobre.html` — O Espaço & Localização**:
  - História do studio, pilares de biossegurança com iconografia SVG editorial, indicador ao vivo de aberto/fechado (fuso de São Paulo), mapa embutido e links diretos para Google Maps e Waze.
- **`admin.html` + `assets/js/admin-ceo.js` — Centro de Comando CEO**:
  - Acesso RBAC via Supabase, faturamento real por **data do atendimento (regime de competência)**, triagem rápida, detecção de conflitos (agendamentos + bloqueios multi-hora por profissional), **Centro Financeiro CEO** (RevPAH, formas de pagamento, descontos, comissões, lucratividade por hora, meta mensal e gerador Pix Copia-e-Cola EMV), **Clientes 360° & Radar de Retenção** (+45 dias, aniversariantes e Lista de Espera VIP), **CMS Autônomo** (CRUD de Serviços, Profissionais e Galeria), exportação `.ICS`, CSV filtrado e PDF executivo.
- **`conta.html` + `assets/js/conta.js` — Super-App Minha Conta**:
  - Login por e-mail ou Google, **Cartão Fidelidade Clube Simone** (6 selos automáticos), linha do tempo de status, **reagendamento self-service** com horários ao vivo (`reagendar_proprio_agendamento`), autocancelamento seguro (`cancelar_proprio_agendamento`), **avaliação NPS inteligente** (4–5★ convida para Google Maps; 1–3★ encaminha prioridade privada à Simone), download de comprovante PDF e notificações via RLS.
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
- Agendamentos públicos consultam faixas ocupadas/bloqueadas sem expor PII (`consultar_horarios_ocupados`), salvam protocolo, duração e preferências. No painel administrativo, a equipe pode registrar valor, forma de pagamento, desconto e comissão para acompanhar o faturamento real e repasses. Reexecute [`supabase-schema.sql`](./supabase-schema.sql) no SQL Editor do Supabase para ativar todas as colunas financeiras, Lista de Espera VIP (`lista_espera`), avaliações NPS (`nps_avaliacoes`) e reagendamento self-service (`reagendar_proprio_agendamento`).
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
