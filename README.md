# Projeção da Rodada — app público (Carioca 2027)

Futebol rodada a rodada, com você.

Este é o app público para acompanhar a projeção do Carioca 2027, fazer a
própria projeção e disputar o ranking dos 100 que mais acertam.
Ver projeção, tabela e ranking é aberto. Criar projeção pede login Google.

**Custo: gratuito** no caminho abaixo (GitHub Pages + Supabase free).
**O que fica público:** o código deste repositório, os resultados, os
desfechos e, no ranking, o nome que a pessoa escolher, o time do coração
e os palpites dela. E-mail e identificador da conta não aparecem no app.

Não cole senha nem chave secreta (`service_role`) neste repositório.
A única chave que entra no código é a **publicável** do Supabase, e só
depois da sua autorização para publicar.

## Passo a passo (um de cada vez)

### 1. Criar o repositório no GitHub
1. Entre no GitHub com a sua conta.
2. Crie um repositório público novo, por exemplo `projecao-da-rodada`.
3. Suba todos os arquivos desta pasta para a branch `main`
   (o `index.html` precisa ficar na raiz do repositório).

### 2. Ligar o GitHub Pages
1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Branch `main`, pasta `/(root)`, e salve.
4. O endereço fica parecido com
   `https://SEU-USUARIO.github.io/projecao-da-rodada/`
   (use o link completo; só o domínio dá 404).
5. Abra o link no celular: a projeção oficial já deve aparecer, mesmo
   antes do Supabase. A área de login mostra "estamos configurando".

### 3. Criar o projeto no Supabase
1. Entre em supabase.com com a sua conta (pode ser a mesma do Pode Comer?).
2. Crie um projeto novo, por exemplo `projecao-da-rodada`, no plano gratuito.
3. Guarde a senha do banco num lugar seguro. Ela não vai para o código.

### 4. Rodar o schema
1. No projeto, abra **SQL Editor → New query**.
2. Copie o conteúdo de `supabase/schema.sql` pelo computador
   (Bloco de Notas, como fizemos antes) e cole inteiro.
3. Rode uma vez. Ele cria tabelas, regras de acesso (RLS) e a visão
   pública do ranking.

### 5. Ativar o login com Google
1. No Supabase, abra **Authentication → Providers → Google** e ative.
   O Supabase mostra o que precisa ser criado no Google Cloud
   (OAuth Client ID/Secret) e a URL de retorno para colar lá.
2. Em **Authentication → URL Configuration**, coloque como
   **Site URL** o endereço completo do GitHub Pages do passo 2 e
   adicione o mesmo endereço em **Redirect URLs**.
3. Sem isso, o botão "Entrar com Google" volta para o lugar errado.

### 6. Ligar o app ao Supabase
1. No Supabase, abra **Settings → API** (ou **API Keys**).
2. Copie a **Project URL** e a chave **publicável** (`publishable`/`anon`).
   Nunca copie a `service_role` para o site.
3. No arquivo `config.js`, troque os dois placeholders:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
4. Suba a alteração para o GitHub e abra o link de novo.
   Agora o botão de login e o ranking passam a funcionar.

### 7. Virar admin (para lançar resultados)
1. Entre no app com o seu Google uma vez.
2. No Supabase, abra **Authentication → Users** e copie o seu `UID`.
3. No SQL Editor, rode trocando o UID:
   ```sql
   insert into public.admins (user_id) values ('SEU-UID-AQUI');
   ```
4. Só quem está em `admins` consegue escrever resultados e desfechos
   pela API. Todo o resto só lê.

## Resultados depois de cada jogo — como funciona

Não há servidor próprio: a página é estática. Os resultados vivem na
tabela `results` do Supabase, e o app lê essa tabela a cada abertura,
recalculando tabela, probabilidades e ranking no navegador.

A atualização pós-jogo pode ser feita de duas formas, nesta ordem:

1. **Rotina conferida (recomendada):** depois da rodada, o Muse busca
   os placares encerrados em fonte pública, confere e grava na tabela
   `results` com `source = 'auto'` (usando acesso de admin autorizado
   por você na hora, sem chave secreta no repositório). É o mesmo
   desenho do protótipo: busca à noite e de manhã, nunca ao vivo.
2. **Manual:** você lança ou corrige um placar pelo SQL Editor com
   `source = 'manual'`, por exemplo:
   ```sql
   insert into public.results (match_id, home_goals, away_goals, source)
   values ('r1j1', 2, 1, 'manual')
   on conflict (match_id) do update
     set home_goals = excluded.home_goals,
         away_goals = excluded.away_goals,
         source = 'manual', updated_at = now();
   ```
   Os códigos dos jogos (`r1j1`…`r6j6`) estão em `model.js`.

**Regra de ouro:** linha `manual` nunca é sobrescrita pela rotina
automática. A rotina só insere jogo que ainda não existe ou atualiza
linha `auto`.

**Limite honesto:** sem uma rotina rodando, o placar não entra sozinho
no minuto em que o jogo acaba — ele entra quando a rotina conferida
rodar (noite/manhã) ou quando você lançar. Para o formato do canal
(vídeo depois da rodada), isso basta; placar ao vivo exigiria API paga.

Os desfechos finais (campeão, semifinalistas, rebaixado) vão na tabela
`outcomes` (linha `id = 1`), também só por admin.

## Estrutura

- `index.html`, `styles.css`, `app.js` — o app, sem etapa de build.
- `model.js` — dados dos times/jogos e o modelo dos 5 agentes
  (mesmo do protótipo aprovado).
- `config.js` — URL e chave publicável do Supabase (placeholders).
- `assets/logo.png` — foto de perfil aprovada do canal.
- `supabase/schema.sql` — banco, RLS e visão pública do ranking.

## Antes de divulgar

1. Abrir o link público no celular e conferir projeção e tabela.
2. Entrar com Google, salvar uma projeção de teste e ver no ranking.
3. Só então colocar o link na descrição do vídeo e do canal.
