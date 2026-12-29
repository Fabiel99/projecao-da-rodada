import { TEAMS, TEAM_BY_NAME, MATCHES, ROUND_WINDOWS, AGENTS, defaultContext, projectAll, preTournamentProbs, officialProjection, scoreProjection, standingsFromResults, playedCount } from "./model.js";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const $ = (s) => document.querySelector(s);
const pct = (v) => `${(v * 100).toFixed(v < .1 ? 1 : 0).replace(".", ",")}%`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("COLE_AQUI") && SUPABASE_PUBLISHABLE_KEY.length > 20 && !SUPABASE_PUBLISHABLE_KEY.includes("COLE_AQUI");
const LOCK_AT = new Date("2027-01-13T00:00:00-03:00");
let context = defaultContext();
let results = {};
let outcomes = { champion:null, semifinalists:[], relegated:null };
let projection = projectAll(context, results);
let supabase = null, user = null, mine = null, publicProjections = [], remoteError = "";
let draft = { displayName:"", favoriteTeam:"Flamengo", picks:{}, champion:"", semifinalists:[], relegated:"" };

const badge = (name) => { const t=TEAM_BY_NAME[name]; return `<span class="badge" style="background:${t.color};color:${t.colorText}">${t.short}</span>${esc(name)}`; };
const bar = (v) => `<div class="bar" aria-hidden="true"><i style="width:${Math.max(1,Math.min(100,v*100))}%"></i></div>`;

document.querySelectorAll(".tabs button").forEach(btn => btn.onclick = () => {
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b===btn));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===`tab-${btn.dataset.tab}`));
  window.scrollTo({top:0,behavior:"smooth"});
});

function renderProjection(){
  const rows=[...projection.consensus.teams].sort((a,b)=>b.champion-a.champion);
  $("#tab-projecao").innerHTML=`
    <div class="card"><h2>Nossa projeção</h2><p class="dim">Média dos cinco agentes, com o campeonato simulado 10 mil vezes. ${Object.keys(results).length} de 36 jogos já entraram no cálculo.</p>
    <div style="overflow-x:auto"><table><thead><tr><th>Time</th><th class="num">Título</th><th></th><th class="num">Semifinal</th><th class="num">Quartas</th><th class="num">Risco de queda</th><th class="num">Pts esperados</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td>${badge(r.team)}</td><td class="num"><b>${pct(r.champion)}</b></td><td>${bar(r.champion)}</td><td class="num">${pct(r.semifinal)}</td><td class="num">${pct(r.quarterfinal)}</td><td class="num">${pct(r.relegated)}</td><td class="num">${r.expPoints.toFixed(1).replace(".",",")}</td></tr>`).join("")}
    </tbody></table></div></div>
    <div class="grid grid3">
      <div class="card"><h3>Favorito na largada</h3><p><b>${esc(rows[0].team)}</b>, com ${pct(rows[0].champion)} de chance de título.</p></div>
      <div class="card"><h3>Olho na parte de baixo</h3><p>${[...rows].sort((a,b)=>b.relegated-a.relegated).slice(0,2).map(r=>`<b>${esc(r.team)}</b> (${pct(r.relegated)})`).join(" e ")} aparecem com maior risco de queda.</p></div>
      <div class="card"><h3>Sua projeção entra no jogo</h3><p class="dim">Faça seus 36 palpites e acompanhe o ranking rodada a rodada.</p><button class="btn primary" onclick="document.querySelector('[data-tab=minha]').click()">Fazer minha projeção</button></div>
    </div>`;
}

function renderTable(){
  const standings=standingsFromResults(results);
  const groupTable=(g)=>`<div class="card"><h3>Grupo ${g}</h3><table><thead><tr><th>#</th><th>Time</th><th class="num">P</th><th class="num">J</th><th class="num">V</th><th class="num">SG</th></tr></thead><tbody>${standings[g].map((r,i)=>`<tr><td>${i+1}</td><td>${badge(r.team)}</td><td class="num"><b>${r.pts}</b></td><td class="num">${playedCount(results,r.team)}</td><td class="num">${r.wins}</td><td class="num">${r.gf-r.ga}</td></tr>`).join("")}</tbody></table></div>`;
  let matches="";
  for(let round=1;round<=6;round++){
    matches+=`<div class="card"><h3>${round}ª rodada · ${ROUND_WINDOWS[round]}</h3>${MATCHES.filter(m=>m.round===round).map(m=>{
      const p=projection.consensus.matchProbs[m.id], r=results[m.id];
      return `<article class="match"><div class="match-head"><b>${badge(m.home)} × ${badge(m.away)}</b><span class="dim">${esc(m.window)}${m.venue?` · ${esc(m.venue)}`:""}${m.note?` · ${esc(m.note)}`:""}</span></div>
      ${r?`<p class="success">Resultado: ${r.homeGoals} × ${r.awayGoals}</p>`:`<div class="probs"><div class="prob"><span>${TEAM_BY_NAME[m.home].short}</span><b>${pct(p.home)}</b></div><div class="prob"><span>Empate</span><b>${pct(p.draw)}</b></div><div class="prob"><span>${TEAM_BY_NAME[m.away].short}</span><b>${pct(p.away)}</b></div></div>`}</article>`;
    }).join("")}</div>`;
  }
  $("#tab-tabela").innerHTML=`<h2>Tabela e jogos</h2><p class="dim">Os resultados entram depois de cada jogo e atualizam tabela, probabilidades e ranking.</p><div class="grid grid2">${groupTable("A")}${groupTable("B")}</div>${matches}`;
}

function renderAgents(){
  $("#tab-agentes").innerHTML=`<h2>Os cinco agentes</h2><p class="dim">Cada um olha o campeonato por um critério. A projeção oficial é a média dos cinco.</p><div class="grid grid2">
  ${AGENTS.map(a=>{const top=[...projection.byAgent[a.id].teams].sort((x,y)=>y.champion-x.champion)[0];return `<article class="card"><h3>${esc(a.name)}</h3><p class="dim">${esc(a.criteria)}</p><p>Favorito deste agente: <b>${esc(top.team)}</b> (${pct(top.champion)} de título).</p></article>`}).join("")}
  </div>
  <div class="card"><h3>Explore o fator contexto</h3><p class="dim">Mexa nas notas e veja a projeção mudar aqui no seu aparelho. Isso é só exploração local: não altera a projeção oficial nem salva nada.</p>
  ${TEAMS.map(t=>`<div class="grid grid3" style="align-items:end;border-bottom:1px solid #ffffff1a;padding:8px 0"><b>${badge(t.name)}</b>${["calendario","foco","organizacao"].map(k=>`<label>${{calendario:"Calendário",foco:"Foco no Carioca",organizacao:"Organização"}[k]}: <span id="ctx-${t.short}-${k}">${context[t.name][k]}</span><input type="range" min="0" max="10" step="1" value="${context[t.name][k]}" data-team="${esc(t.name)}" data-key="${k}" data-short="${t.short}"></label>`).join("")}</div>`).join("")}
  <p><button class="btn" id="reset-context">Voltar às notas oficiais</button></p></div>`;
  document.querySelectorAll("input[data-team]").forEach(input=>input.oninput=()=>{
    context[input.dataset.team][input.dataset.key]=Number(input.value);
    $(`#ctx-${input.dataset.short}-${input.dataset.key}`).textContent=input.value;
    projection=projectAll(context,results); renderProjection(); renderTable();
  });
  $("#reset-context").onclick=()=>{context=defaultContext();projection=projectAll(context,results);renderAll();};
}

function teamOptions(selected=""){return `<option value="">Escolha…</option>${TEAMS.map(t=>`<option ${t.name===selected?"selected":""}>${esc(t.name)}</option>`).join("")}`}

function renderMine(message=""){
  const el=$("#tab-minha");
  if(!configured){
    el.innerHTML=`<div class="card"><h2>Minha projeção</h2><div class="notice"><h3>Estamos configurando a entrada</h3><p>Em breve você entra com sua conta Google, faz os 36 palpites e disputa o ranking. Enquanto isso, a projeção oficial, a tabela e os agentes já estão abertos para acompanhar.</p></div></div>`; return;
  }
  if(!user){
    el.innerHTML=`<div class="card"><h2>Sua projeção entra no jogo</h2><p class="dim">Olhar é aberto para todo mundo. Para salvar sua projeção e entrar no ranking, entre com sua conta Google.</p><button class="btn primary" id="login">Entrar com Google</button>${remoteError?`<p class="error">${esc(remoteError)}</p>`:""}</div>`;
    $("#login").onclick=async()=>{const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.href.split("#")[0]}}); if(error) renderMine(error.message);};
    return;
  }
  const locked=new Date()>=LOCK_AT || Object.keys(results).length>0;
  if(mine && !draft.editing){
    el.innerHTML=`<div class="card"><h2>Sua projeção está no jogo, ${esc(mine.display_name)}!</h2><p>Time do coração: <b>${esc(mine.favorite_team)}</b> · Campeão: <b>${esc(mine.champion)}</b> · Rebaixado: <b>${esc(mine.relegated)}</b></p><p class="dim">Semifinalistas: ${mine.semifinalists.map(esc).join(", ")}.</p>${locked?`<p class="dim">O campeonato começou: projeções travadas para o ranking ser justo.</p>`:`<button class="btn primary" id="edit">Editar projeção</button>`} <button class="btn" id="logout">Sair</button>${message?`<p class="success">${esc(message)}</p>`:""}</div>`;
    if($("#edit")) $("#edit").onclick=()=>{draft={displayName:mine.display_name,favoriteTeam:mine.favorite_team,picks:{...mine.picks},champion:mine.champion,semifinalists:[...mine.semifinalists],relegated:mine.relegated,editing:true};renderMine();};
    $("#logout").onclick=async()=>{await supabase.auth.signOut();user=null;mine=null;renderMine();};
    return;
  }
  const done=Object.keys(draft.picks).length;
  el.innerHTML=`<div class="card"><h2>${mine?"Editar":"Fazer"} minha projeção</h2><p class="dim">Acompanhe, projete e se divirta. Zebra acertada vale mais pontos. ${done} de 36 palpites.</p>
  <div class="grid grid2"><div><label>Seu nome no ranking<input id="displayName" maxlength="40" value="${esc(draft.displayName)}" placeholder="Como quer aparecer"></label></div>
  <div><label>Time do coração<select id="favoriteTeam">${teamOptions(draft.favoriteTeam)}</select></label></div></div></div>
  ${[1,2,3,4,5,6].map(round=>`<div class="card"><h3>${round}ª rodada · ${ROUND_WINDOWS[round]}</h3>${MATCHES.filter(m=>m.round===round).map(m=>`<div><b>${esc(m.home)} × ${esc(m.away)}</b><div class="pickrow">
    <button class="pick ${draft.picks[m.id]==="H"?"selected":""}" data-pick="${m.id}:H">${esc(m.home)}</button>
    <button class="pick draw ${draft.picks[m.id]==="D"?"selected":""}" data-pick="${m.id}:D">Empate</button>
    <button class="pick ${draft.picks[m.id]==="A"?"selected":""}" data-pick="${m.id}:A">${esc(m.away)}</button></div></div>`).join("")}</div>`).join("")}
  <div class="card"><h3>Desfechos</h3><label>Campeão<select id="champion">${teamOptions(draft.champion)}</select></label>
  ${[0,1,2,3].map(i=>`<label>Semifinalista ${i+1}<select class="semi">${teamOptions(draft.semifinalists[i]||"")}</select></label>`).join("")}
  <label>Rebaixado<select id="relegated">${teamOptions(draft.relegated)}</select></label>
  <p id="form-error" class="error">${esc(message)}</p><button class="btn primary" id="save" ${locked?"disabled":""}>Salvar minha projeção</button> <button class="btn" id="official">Preencher com a projeção oficial</button></div>`;
  document.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{const [id,v]=b.dataset.pick.split(":");draft.picks[id]=v;syncDraft();renderMine();});
  const syncDraft=()=>{draft.displayName=$("#displayName").value;draft.favoriteTeam=$("#favoriteTeam").value;draft.champion=$("#champion").value;draft.relegated=$("#relegated").value;draft.semifinalists=[...document.querySelectorAll(".semi")].map(s=>s.value).filter(Boolean);};
  $("#official").onclick=()=>{syncDraft();const o=officialProjection(projection);draft={...draft,picks:o.picks,champion:o.champion,semifinalists:o.semifinalists,relegated:o.relegated,editing:true};renderMine();};
  $("#save").onclick=async()=>{
    syncDraft();
    if(!draft.displayName.trim()||!draft.favoriteTeam||Object.keys(draft.picks).length!==36||!draft.champion||draft.semifinalists.length!==4||new Set(draft.semifinalists).size!==4||!draft.relegated){renderMine("Confira: nome, time do coração, os 36 palpites, campeão, 4 semifinalistas diferentes e rebaixado.");return;}
    const payload={user_id:user.id,display_name:draft.displayName.trim(),favorite_team:draft.favoriteTeam,picks:draft.picks,champion:draft.champion,semifinalists:draft.semifinalists,relegated:draft.relegated,updated_at:new Date().toISOString()};
    const {data,error}=await supabase.from("projections").upsert(payload,{onConflict:"user_id"}).select().single();
    if(error){renderMine("Não consegui salvar. Confira os campos e tente de novo.");return;}
    mine=data;draft.editing=false;await loadPublic();renderMine("Projeção salva. Boa sorte — e boa diversão!");renderRanking();
  };
}

function rankingRows(){
  const probs=preTournamentProbs(defaultContext());
  const official={display_name:"Projeção da Rodada (oficial)",favorite_team:"Flamengo",...officialProjection(projectAll(defaultContext(),{}))};
  const all=[official,...publicProjections];
  return all.map(p=>({p,score:scoreProjection(p,results,outcomes,probs)})).sort((a,b)=>b.score.total-a.score.total||b.score.hits-a.score.hits||a.p.display_name.localeCompare(b.p.display_name)).slice(0,100);
}
function renderRanking(){
  const rows=rankingRows();
  $("#tab-ranking").innerHTML=`<div class="card"><h2>Ranking dos que mais acertam</h2><p class="dim">Top 100, disputando junto com a projeção oficial. Acerto em zebra vale mais; campeão vale 60, cada semifinalista 20 e rebaixado 40.</p>
  ${!configured?`<div class="notice">O ranking abre para valer quando a entrada com Google estiver configurada. Por enquanto, você já pode acompanhar a projeção oficial.</div>`:""}
  <div style="overflow-x:auto"><table><thead><tr><th>#</th><th>Nome</th><th>Time</th><th class="num">Pontos</th><th class="num">Acertos</th><th class="num">Bônus</th></tr></thead><tbody>
  ${rows.map((r,i)=>`<tr><td>${i+1}</td><td><b>${esc(r.p.display_name)}</b></td><td>${badge(r.p.favorite_team)}</td><td class="num"><b>${r.score.total}</b></td><td class="num">${r.score.hits}/${r.score.played}</td><td class="num">${r.score.bonusPoints}</td></tr>`).join("")}
  </tbody></table></div></div>`;
}

function renderMethod(){
  $("#tab-metodo").innerHTML=`<div class="card"><h2>Como a projeção é feita</h2>
  <p>Cinco agentes com critérios diferentes geram uma força para cada clube; a média dos cinco é a projeção oficial. A partir daí, simulamos o campeonato inteiro 10 mil vezes, sempre com a mesma semente, para os números serem auditáveis.</p>
  <ul><li><b>Confronto direto:</b> duelos do Carioca 2024–2026, com 2026 valendo 3, 2025 valendo 2 e 2024 valendo 1.</li>
  <li><b>Forma recente:</b> campanha nos últimos três estaduais.</li><li><b>Mando e tabela:</b> peso maior para jogar em casa.</li>
  <li><b>Elenco e divisão:</b> força pela divisão nacional de 2027.</li>
  <li><b>Contexto:</b> calendário simultâneo, importância que cada clube dá ao Carioca e saúde financeira/organização.</li></ul>
  <h3>Resultados</h3><p>Depois de cada jogo, o resultado entra na base do app e tabela, probabilidades e ranking se recalculam. Não é placar ao vivo: é atualização pós-jogo, com conferência antes de valer. Correção manual do dono tem prioridade e não é sobrescrita pela rotina automática.</p>
  <h3>Pontuação</h3><p>Cada acerto vale de acordo com a dificuldade: zebra vale mais. Bônus finais: campeão 60, cada semifinalista 20 e rebaixado 40. As projeções travam quando o campeonato começa, para o ranking ser justo.</p></div>`;
}

function renderAll(){renderProjection();renderTable();renderAgents();renderMine();renderRanking();renderMethod();
  $("#status").textContent=configured?`${Object.keys(results).length} de 36 jogos disputados · resultados após cada jogo`:"Projeção aberta para acompanhar · entrada e ranking em configuração";
}

async function loadPublic(){
  if(!supabase) return;
  const [r,o,p]=await Promise.all([
    supabase.from("results").select("match_id,home_goals,away_goals"),
    supabase.from("outcomes").select("champion,semifinalists,relegated").eq("id",1).maybeSingle(),
    supabase.from("public_projections").select("display_name,favorite_team,picks,champion,semifinalists,relegated,created_at").limit(1000)
  ]);
  if(r.error||o.error||p.error){remoteError="Não consegui carregar os dados do ranking agora. A projeção oficial continua aberta.";return;}
  results=Object.fromEntries((r.data||[]).map(x=>[x.match_id,{homeGoals:x.home_goals,awayGoals:x.away_goals}]));
  if(o.data) outcomes={champion:o.data.champion,semifinalists:o.data.semifinalists||[],relegated:o.data.relegated};
  publicProjections=p.data||[];
  projection=projectAll(context,results);
}
async function loadMine(){
  if(!supabase||!user){mine=null;return;}
  const {data}=await supabase.from("projections").select("*").eq("user_id",user.id).maybeSingle();
  mine=data||null;
}

renderAll();
(async()=>{
  if(!configured) return;
  try{
    const {createClient}=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    supabase=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
    const {data}=await supabase.auth.getSession(); user=data.session?.user||null;
    await loadPublic(); await loadMine(); renderAll();
    supabase.auth.onAuthStateChange(async(_e,session)=>{user=session?.user||null;await loadMine();renderMine();});
  }catch(e){remoteError="Não consegui conectar agora. A projeção oficial continua aberta.";renderAll();}
})();
