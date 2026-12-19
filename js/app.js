(()=>{'use strict';
const A=window.FULLMARK_DEMO_ARTICLES||[];
const KEY='fullmark-hub-v4-demo',LEGACY_KEY='fullmark-hub-v31-demo';
const PROTOCOL='FM-2026-0142';
const AREA=['Biomedicina','Educação Física','Enfermagem','Farmácia','Fisioterapia','Fonoaudiologia','Medicina','Medicina Veterinária','Nutrição','Odontologia','Psicologia','Saúde Coletiva','Serviço Social','Terapia Ocupacional','Estética e Cosmética'];
const NAV=[['home','Visão geral','grid'],['journey','Minha jornada','route'],['form','Ficha de produção','clipboard'],['documents','Documentos','folder'],['research','Pesquisa científica','book'],['editor','Editor de textos','edit'],['finance','Financeiro','wallet'],['support','Suporte','message']];
const I={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',route:'<circle cx="6" cy="19" r="2"/><path d="M9 19h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9"/><circle cx="18" cy="5" r="2"/>',clipboard:'<rect x="7" y="4" width="13" height="17" rx="2"/><path d="M10 4V2h7v4h-7zM11 11h6M11 15h6"/>',folder:'<path d="M3 7V5a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',book:'<path d="M12 7c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1zM12 7v14"/>',message:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5A8.5 8.5 0 1 1 21 11.5z"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9zM10 21h4"/>',chev:'<path d="m6 9 6 6 6-6"/>',check:'<path d="m5 12 4 4L19 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>',file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 14h8M8 18h7"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4M4 18v3h16v-3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-1 1-2 1.5-2 3M12 17h.01"/>',spark:'<path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7zM19 18v4m-2-2h4"/>',send:'<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',plus:'<path d="M12 5v14M5 12h14"/>',close:'<path d="M6 6 18 18M18 6 6 18"/>',paperclip:'<path d="m20 11-8 8a6 6 0 0 1-9-8l8-8a4 4 0 0 1 6 6l-8 8a2 2 0 0 1-3-3l8-8"/>',mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M17 15a6 6 0 0 1 5 6"/>',setting:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3m-15-6 2 2m8 8 2 2M18 6l-2 2M8 16l-2 2"/><circle cx="12" cy="12" r="4"/>',logout:'<path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M14 7l5 5-5 5M19 12H9"/>',edit:'<path d="m4 16-1 5 5-1L20 8l-4-4zM14 6l4 4"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',alert:'<path d="m12 3 10 18H2zM12 10v4M12 17h.01"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5M6 9a7 7 0 0 1 12-2l2 3M4 14l2 3a7 7 0 0 0 12-2"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',shield:'<path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6zM9 12l2 2 4-4"/>',external:'<path d="M13 3h8v8M21 3l-9 9M19 13v6H5V5h6"/>',headset:'<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14v4a2 2 0 0 0 2 2h2v-8H5a2 2 0 0 0-2 2M21 14v4a2 2 0 0 1-2 2h-2v-8h2a2 2 0 0 1 2 2"/>',history:'<path d="M3 12a9 9 0 1 0 3-7M3 4v5h5M12 7v6l4 2"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m21 16-5-5-9 10"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',chatend:'<path d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5A8.5 8.5 0 1 1 20 11.5zM8 12h8"/>',whatsapp:'<path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.5z"/><path d="M8 9c.5 4 3 6 7 7l2-2-2-2-1 1c-1-.5-2-1.5-2.5-2.5l1-1-2-2z"/>'};
const ic=(k,c='')=>`<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[k]||I.info}</svg>`;
const robot=(mini=false)=>`<div class="robot${mini?' mini':''}" aria-label="Mark, agente virtual"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4v5" stroke="#2a74ae" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="4" r="2.3" fill="#3d93cf"/><rect x="6" y="11" width="28" height="23" rx="8" fill="#f8fcff" stroke="#327cb8" stroke-width="2"/><rect x="10" y="17" width="20" height="11" rx="5" fill="#235e94"/><circle cx="16" cy="22.5" r="2" fill="#8ee4fa"/><circle cx="24" cy="22.5" r="2" fill="#8ee4fa"/><path d="M17 30h6" stroke="#3d88be" stroke-width="1.5" stroke-linecap="round"/></svg></div>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const formatDate=v=>v?new Date(v).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'}):'—';
const formatTime=v=>new Date(v).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
function bizday(start){let d=new Date(start);d.setDate(d.getDate()+1);while([0,6].includes(d.getDay()))d.setDate(d.getDate()+1);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})}
function fresh(){const t=new Date().toISOString();return {logged:false,page:'home',sidebarCollapsed:false,profile:{prefix:'Dra.',name:'Ana Carvalho',email:'cliente@fullmark.com.br',phone:'(00) 00000-0000'},form:{name:'Ana Carvalho',email:'cliente@fullmark.com.br',cpf:'',area:'Odontologia',level:'Graduação',kind:'TCC',research:'Revisão integrativa',university:'Faculdade demonstrativa',theme:'Educação em saúde bucal e prevenção',pages:'30',rules:'ABNT',notes:''},formStep:0,files:[],sent:false,submittedAt:null,briefReady:false,briefApproved:false,researchReady:false,methodApproved:false,researchApproved:false,draftReady:false,draftApproved:false,finalReady:false,finalApproved:false,articles:{},docComments:{briefing:[],method:[],draft:[],final:[]},articleQuestions:{},docQuestions:{},tickets:[{id:'SUP-2026-0001',status:'open',createdAt:t,messages:[{who:'mark',text:'Olá, Dra. Ana! 👋 Eu sou o Mark, assistente virtual da Fullmark. Posso orientar você sobre seu projeto, documentos, aprovações e prazos. Como posso ajudar?',at:t}]}],activeTicket:'SUP-2026-0001',ticketCounter:1,events:[{title:'Seu acesso ao Fullmark Hub foi liberado',desc:'Bem-vinda à jornada do seu projeto acadêmico.',at:t}],notifRead:false,sections:{briefing:true,research:true,draft:true,final:true},lastWebhook:'',methodNotes:'',searchQuery:'',finance:{totalCents:240000,paidCents:120000,scenario:50,proofs:[]},editors:{},editorComments:{draft:[],final:[]},editorKey:'draft',emailRequests:[]}}
let S;try{let raw=localStorage.getItem(KEY);if(!raw){raw=localStorage.getItem(LEGACY_KEY)||sessionStorage.getItem(KEY)||sessionStorage.getItem(LEGACY_KEY);if(raw)localStorage.setItem(KEY,raw)}S=raw?{...fresh(),...JSON.parse(raw)}:fresh();if(!raw){S.finance.paidCents=0;S.finance.scenario=0}}catch(e){S=fresh();S.finance.paidCents=0;S.finance.scenario=0;window.dispatchEvent(new CustomEvent('fullmark:storage-error',{detail:e}))}
if(!Array.isArray(S.tickets)||!S.tickets.length)S.tickets=fresh().tickets;
S.finance={...fresh().finance,...(S.finance||{})};S.finance.requests=[];
if(!S.sent){S.finance.paidCents=0;S.finance.scenario=0}
const ephemeral=new Map();let currentModal=null,profileOpen=false,notifyOpen=false,sidebarOpen=false,typingTickets={},aiTyping={},pendingFiles=[],profilePhoto=null,recording=false,recorder=null,modalFiles=[];
let localFilesDb;
function openLocalFilesDb(){if(localFilesDb)return localFilesDb;if(!window.indexedDB)return Promise.reject(new Error('IndexedDB indisponível neste navegador.'));localFilesDb=new Promise((resolve,reject)=>{const request=indexedDB.open('fullmark-hub-local-files',1);request.onupgradeneeded=()=>request.result.createObjectStore('files');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error('Não foi possível abrir o armazenamento de arquivos.'));request.onblocked=()=>reject(new Error('O armazenamento local está ocupado por outra janela.'))});return localFilesDb}
function withLocalFiles(mode,operation){return openLocalFilesDb().then(db=>new Promise((resolve,reject)=>{const transaction=db.transaction('files',mode),request=operation(transaction.objectStore('files'));let result;if(request){request.onsuccess=()=>{result=request.result};request.onerror=()=>reject(request.error||new Error('Falha ao acessar um arquivo local.'))}transaction.oncomplete=()=>resolve(result);transaction.onerror=()=>reject(transaction.error||new Error('Falha ao salvar arquivos locais.'));transaction.onabort=()=>reject(transaction.error||new Error('A operação com arquivos locais foi cancelada.'))}))}
window.fullmarkClearLocalData=async()=>{await withLocalFiles('readwrite',store=>store.clear());localStorage.removeItem(KEY);localStorage.removeItem(LEGACY_KEY);sessionStorage.removeItem(KEY);sessionStorage.removeItem(LEGACY_KEY);location.reload()};
function blobAsDataUrl(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||new Error('Não foi possível ler um anexo local.'));reader.readAsDataURL(blob)})}
window.fullmarkExportData=async()=>{
 const state=JSON.parse(JSON.stringify(S));if(state.form)state.form.cpf='';
 const keys=await withLocalFiles('readonly',store=>store.getAllKeys()),blobs=await withLocalFiles('readonly',store=>store.getAll());
 const total=blobs.reduce((sum,blob)=>sum+(blob?.size||0),0);if(total>25*1024*1024)throw new Error('Os anexos ultrapassam 25 MB. Remova alguns arquivos e tente novamente.');
 const files=[];for(let i=0;i<blobs.length;i++){if(!(blobs[i] instanceof Blob))continue;files.push({id:String(keys[i]),name:String(blobs[i].name||'anexo').slice(0,240),data:await blobAsDataUrl(blobs[i])})}
 const backup={format:'fullmark-hub-local-backup',version:1,createdAt:new Date().toISOString(),state,files};
 const url=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download=`fullmark-hub-backup-${new Date().toISOString().slice(0,10)}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
window.fullmarkImportData=async file=>{
 if(!(file instanceof File)||file.size>40*1024*1024)throw new Error('Selecione um backup JSON de até 40 MB.');
 let backup;try{backup=JSON.parse(await file.text())}catch{throw new Error('O arquivo não contém um JSON válido.')}
 if(backup?.format!=='fullmark-hub-local-backup'||backup.version!==1||!backup.state||typeof backup.state!=='object'||!Array.isArray(backup.files)||backup.files.length>500)throw new Error('Formato de backup inválido ou incompatível.');
 const safeClone=(value,path='',depth=0)=>{
  if(depth>20)throw new Error('O backup contém uma estrutura inválida.');
  if(value===null||typeof value==='boolean')return value;
  if(typeof value==='string'){const text=value.slice(0,200000);return path.startsWith('editors.')||/\.(html|content)$/.test(path)?cleanEditorHtml(text):text}
  if(typeof value==='number')return Number.isFinite(value)?value:0;
  if(Array.isArray(value))return value.slice(0,1000).map((item,index)=>safeClone(item,`${path}.${index}`,depth+1));
  if(typeof value==='object'){const result={};for(const [key,item] of Object.entries(value).slice(0,500)){if(['__proto__','prototype','constructor'].includes(key))continue;result[key]=safeClone(item,path?`${path}.${key}`:key,depth+1)}return result}
  return null;
 };
 const merge=(base,source,path='',top=false)=>{
  if(Array.isArray(base))return Array.isArray(source)?source.slice(0,1000).map((v,i)=>safeClone(v,`${path}.${i}`,1)):base;
  if(base&&typeof base==='object'){if(!source||typeof source!=='object'||Array.isArray(source))return base;const result={};for(const [key,value] of Object.entries(source).slice(0,500)){if(['__proto__','prototype','constructor'].includes(key)||(top&&!Object.prototype.hasOwnProperty.call(base,key)))continue;result[key]=Object.prototype.hasOwnProperty.call(base,key)?merge(base[key],value,path?`${path}.${key}`:key):safeClone(value,path?`${path}.${key}`:key,1)}for(const [key,value] of Object.entries(base))if(!Object.prototype.hasOwnProperty.call(result,key))result[key]=value;return result}
  if(typeof base==='string')return typeof source==='string'?safeClone(source,path,1):base;
  if(typeof base==='number')return typeof source==='number'&&Number.isFinite(source)?source:base;
  if(typeof base==='boolean')return typeof source==='boolean'?source:base;
  return safeClone(source,path,1);
 };
 const restored=merge(fresh(),backup.state,'',true);
 if(restored.profile?.photo&&(!/^data:image\/(?:png|jpeg|webp);base64,/i.test(restored.profile.photo)||restored.profile.photo.length>5*1024*1024))throw new Error('A foto de perfil no backup não é válida.');
 if(!['light','dark','auto'].includes(restored.theme))restored.theme=fresh().theme;
 if(!NAV.some(item=>item[0]===restored.page))restored.page='home';
 if(!Number.isSafeInteger(restored.finance?.totalCents)||restored.finance.totalCents<=0||!Number.isSafeInteger(restored.finance?.paidCents)||restored.finance.paidCents<0||restored.finance.paidCents>restored.finance.totalCents)throw new Error('Os valores financeiros no backup não são válidos.');
 let fileTotal=0;const imported=[];
 for(const item of backup.files){if(!item||typeof item.id!=='string'||item.id.length>200||typeof item.name!=='string'||typeof item.data!=='string'||!/^data:[^;,]{1,120};base64,[A-Za-z0-9+/]*={0,2}$/.test(item.data))throw new Error('Um anexo do backup está inválido.');
  const [header,encoded]=item.data.split(','),type=header.slice(5,header.indexOf(';'))||'application/octet-stream';let binary;try{binary=atob(encoded)}catch{throw new Error('Um anexo do backup possui dados inválidos.')}const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  const blob=new Blob([bytes],{type});fileTotal+=blob.size;if(blob.size>8*1024*1024||fileTotal>25*1024*1024)throw new Error('Os anexos do backup excedem o limite permitido.');try{Object.defineProperty(blob,'name',{value:item.name.slice(0,240)})}catch{}imported.push({id:item.id,blob});
 }
 await withLocalFiles('readwrite',store=>{store.clear();for(const item of imported)store.put(item.blob,item.id)});
 S=restored;save();location.reload();
};
function save(){try{let clone=JSON.parse(JSON.stringify(S));clone.form.cpf='';localStorage.setItem(KEY,JSON.stringify(clone))}catch(e){console.error('Falha ao salvar os dados locais do Fullmark Hub.',e);window.dispatchEvent(new CustomEvent('fullmark:storage-error',{detail:e}))}}
const log=(title,desc='')=>{S.events.unshift({title,desc,at:new Date().toISOString()});S.notifRead=false;save()};
const aState=id=>S.articles[id]||(S.articles[id]={status:'pending',comments:[],reason:'',writerNote:''});
const activeArticles=()=>A.filter(x=>aState(x.id).status!=='removed');
const approvedCount=()=>activeArticles().filter(x=>aState(x.id).status==='approved').length;
const pendingRemovals=()=>A.filter(x=>aState(x.id).status==='removal_requested').length;
const allApproved=()=>S.researchReady&&activeArticles().length>0&&approvedCount()===activeArticles().length&&pendingRemovals()===0;
const canEdit=()=>S.sent&&!S.briefApproved&&S.submittedAt&&Date.now()-new Date(S.submittedAt).getTime()<24*3600*1000;
const remain=()=>S.submittedAt?Math.max(0,24*3600000-(Date.now()-new Date(S.submittedAt).getTime())):0;
function remainText(){let m=Math.ceil(remain()/60000);return `${Math.floor(m/60)}h ${String(m%60).padStart(2,'0')}min`}
function stageStatus(k){if(k==='form')return !S.sent?'current':'done';if(k==='briefing')return !S.sent?'locked':S.briefApproved?'done':'current';if(k==='research')return !S.briefApproved?'locked':S.researchApproved?'done':'current';if(k==='draft')return !S.researchApproved?'locked':S.draftApproved?'done':'current';if(k==='final')return !S.draftApproved?'locked':S.finalApproved?'done':'current';return 'locked'}
function stageLabel(k){return ({form:'Ficha de produção',briefing:'Briefing',research:'Pesquisa científica',draft:'Prévia inicial',final:'Versão final'})[k]}
function currentStep(){return ['form','briefing','research','draft','final'].find(x=>stageStatus(x)!=='done')||'final'}
function taskTextBase(){if(!S.sent)return ['Preencher a ficha de produção','Informe os dados necessários para iniciarmos o planejamento.','form'];if(!S.briefReady)return ['Briefing em elaboração',`Planejamento iniciado • previsão: ${bizday(S.submittedAt)}`,'journey'];if(!S.briefApproved)return ['Aprovar o briefing','Confira o documento e valide o planejamento antes da pesquisa.','documents'];if(!S.researchReady)return ['Pesquisa científica em preparação','Aguardando a liberação dos artigos e da metodologia.','journey'];if(!S.researchApproved)return ['Revisar a pesquisa científica','Analise cada artigo e a metodologia, depois conclua a aprovação.','research'];if(!S.draftReady)return ['Prévia inicial em produção','O redator está preparando a estrutura acadêmica.','journey'];if(!S.draftApproved)return ['Aprovar a prévia inicial','Abra o documento para visualizar e comentar.','documents'];if(!S.finalReady)return ['Versão final em produção','A equipe está consolidando o trabalho.','journey'];if(!S.finalApproved)return ['Conferir a versão final','Revise o material para concluir a jornada.','documents'];return ['Projeto concluído','Todos os marcos de demonstração foram aprovados.','documents']}
function pill(text,tone='gray'){return `<span class="pill ${tone}">${esc(text)}</span>`}
function avatarBase(){return `<div class="avatar"${profilePhoto?` style="background-image:url('${profilePhoto}')"`:''}>${profilePhoto?'':esc(S.profile.name.split(' ').slice(0,2).map(x=>x[0]).join('').toUpperCase())}</div>`}
function headerBase(){const title=NAV.find(x=>x[0]===S.page)?.[1]||'Área do cliente';return `<div class="topbar"><div style="display:flex;align-items:center;gap:14px"><button class="circle-btn mobile-menu" data-action="menu" aria-label="Menu">${ic('grid')}</button><div><div class="top-kicker">Painel do cliente / Fullmark Hub</div><div class="top-title">${esc(title)}</div></div></div><div class="top-actions"><div class="top-protocol">Protocolo ${PROTOCOL}</div><button class="circle-btn" data-action="notifications" title="Notificações">${ic('bell')}${!S.notifRead?'<span class="badge-count">1</span>':''}</button><button class="profile-trigger" data-action="profile" aria-label="Menu de perfil">${avatar()}<span>${esc(S.profile.prefix)} ${esc(S.profile.name.split(' ')[0])}</span>${ic('chev','sm')}</button></div>${profileOpen?`<div class="profile-menu"><div class="menu-head"><strong>${esc(S.profile.prefix)} ${esc(S.profile.name)}</strong><div class="subtle">${esc(S.profile.email)}</div></div><button class="menu-item" data-action="profile-edit">${ic('user','sm')} Meu perfil e dados</button><button class="menu-item" data-action="profile-photo">${ic('image','sm')} Alterar foto de perfil</button><button class="menu-item" data-action="reset">${ic('refresh','sm')} Reiniciar demonstração</button><button class="menu-item" data-action="logout">${ic('logout','sm')} Sair</button></div>`:''}${notifyOpen?`<div class="notify-menu"><div class="menu-head"><b>Notificações</b></div>${S.events.slice(0,5).map(e=>`<div class="menu-head"><b class="small">${esc(e.title)}</b><div class="subtle">${esc(e.desc)} • ${formatDate(e.at)}</div></div>`).join('')}</div>`:''}</div>`}
function sidebar(){const collapsed=!!S.sidebarCollapsed;return `<div class="shade ${sidebarOpen?'on':''}" data-action="menu"></div><aside class="side ${sidebarOpen?'open':''} ${collapsed?'collapsed':''}"><div class="logo"><span class="logo-mark">F.</span><span><b>fullmark</b><small>client hub</small></span></div><button class="side-collapse-btn" data-action="sidebar-collapse" aria-label="${collapsed?'Expandir barra lateral':'Retrair barra lateral'}" aria-expanded="${!collapsed}" title="${collapsed?'Expandir':'Retrair'}">${ic('chev','sm')}</button><div class="side-section">Área do cliente</div>${NAV.map(([k,label,icon])=>`<button class="nav ${S.page===k?'on':''}" data-page="${k}" title="${esc(label)}">${ic(icon)}<span>${label}</span>${k==='support'&&S.tickets.filter(t=>t.status==='open').length?`<span class="nav-count">${S.tickets.filter(t=>t.status==='open').length}</span>`:''}</button>`).join('')}<div class="nav-spacer"></div><div class="side-bottom"><div class="support-helper"><strong>Precisa de ajuda?</strong><p>O Mark está aqui para orientar você em cada etapa.</p><button data-page="support">${ic('message','sm')} Conversar com o Mark</button></div><div style="display:flex;gap:7px;margin-top:15px"><button class="nav" data-action="whatsapp" title="WhatsApp">${ic('whatsapp')} <span>WhatsApp</span></button><button class="nav" data-action="human" title="Suporte">${ic('headset')} <span>Suporte</span></button></div><div class="subtle" style="text-align:center;margin-top:10px;color:#7798ba">Ambiente demonstrativo • v4 preview local</div></div></aside>`}
function pageHeader(kicker,title,sub,action=''){return `<div class="page-title"><div><div class="kicker">${kicker}</div><h1>${title}</h1><p>${sub}</p></div>${action}</div>`}
function timeline(){let keys=['form','briefing','research','draft','final'];return `<div class="timeline">${keys.map((k,i)=>{let st=stageStatus(k),ready=(k==='briefing'&&S.briefReady)||(k==='research'&&S.researchReady)||(k==='draft'&&S.draftReady)||(k==='final'&&S.finalReady);return `<button class="timeline-btn ${st==='done'?'done':st==='current'?'on':''}" data-action="timeline" data-key="${k}" title="Clique para ver ${st==='done'?'o histórico desta etapa':'os detalhes da etapa'}"><span class="timeline-step">${st==='done'?ic('check','sm'):String(i+1).padStart(2,'0')}</span>${st==='current'?`<span class="timeline-marker">${ic('clock','sm')}</span>`:''}<b>${stageLabel(k)}</b><small>${st==='done'?'Concluída · ver histórico':st==='current'?(ready?'Aguardando sua validação':'Em andamento'):'Aguardando etapa anterior'}</small></button>`}).join('')}</div>`}
function activity(limit=5){return `<div class="log-list">${S.events.slice(0,limit).map(x=>`<div class="log-row"><span class="log-bullet"></span><div><b>${esc(x.title)}</b><small>${esc(x.desc)} • ${formatDate(x.at)} às ${formatTime(x.at)}</small></div></div>`).join('')}</div>`}
function home(){let task=taskText(),completed=['form','briefing','research','draft','final'].filter(k=>stageStatus(k)==='done').length;return `${pageHeader('Visão geral',`Olá, ${esc(S.profile.prefix)} ${esc(S.profile.name.split(' ')[0])}.`,'Tudo o que você precisa saber sobre a sua jornada acadêmica, em um só lugar.')}
<div class="panel hero"><div class="hero-grid"><div><div class="kicker">Próximo passo</div><h2>${esc(task[0])}</h2><p>${esc(task[1])}</p><button class="btn" data-page="${task[2]}">Acessar etapa ${ic('external','sm')}</button></div><div class="hero-stamp">Progresso geral<strong>${Math.round(completed/5*100)}%</strong><span>Concluído</span></div></div></div>
<div class="metric-grid"><div class="panel metric"><div class="metric-top"><span class="subtle">Protocolo da demanda</span><span class="metric-ic">${ic('shield')}</span></div><strong>${PROTOCOL}</strong><small>Vinculado ao seu acesso individual</small></div><div class="panel metric"><div class="metric-top"><span class="subtle">Etapa atual</span><span class="metric-ic">${ic('route')}</span></div><strong>${stageLabel(currentStep())}</strong><small>${S.sent&&!S.briefReady?'Previsão: '+bizday(S.submittedAt):'Acompanhe seu progresso'}</small></div><div class="panel metric"><div class="metric-top"><span class="subtle">Redator responsável</span><span class="metric-ic">${ic('user')}</span></div><strong>Equipe de Redação</strong><small>Designação nominal: integração futura</small></div></div>
${renderFinancialMini()}<div class="grid two"><section class="panel panel-pad"><div class="panel-head"><h2>Linha do tempo</h2>${pill(completed+' de 5 etapas concluídas','blue')}</div>${timeline()}<div class="divider"></div><button class="link-btn" data-page="journey">Ver acompanhamento completo →</button></section><section class="panel panel-pad"><div class="panel-head"><h2>Últimas atualizações</h2><button class="link-btn" data-page="journey">Ver todas</button></div>${activity(4)}</section></div>`}
function journey(){let task=taskText();return `${pageHeader('Acompanhamento','Minha jornada','Cada etapa é registrada, com prazos, decisões e histórico.','<button class="btn light" data-action="simulate">'+ic('refresh','sm')+' Simular próxima entrega</button>')}<div class="panel panel-pad" style="margin-bottom:18px"><div class="panel-head"><h2>Etapas do projeto</h2>${pill('Histórico navegável','blue')}</div>${timeline()}</div><div class="grid two"><div class="panel panel-pad"><div class="panel-head"><h2>Etapa em destaque</h2>${pill('Atual','blue')}</div><h2 style="font-size:22px;margin:0 0 4px">${esc(task[0])}</h2><p class="muted small">${esc(task[1])}</p>${S.sent&&!S.briefReady?`<div class="hint"><strong>Prazo estimado para briefing: ${bizday(S.submittedAt)}.</strong><div>Um dia útil após o envio, desconsiderando feriados. Prazo ilustrativo.</div></div>`:''}<div style="margin-top:15px"><button class="btn" data-page="${task[2]}">Acompanhar etapa ${ic('external','sm')}</button></div></div><div class="panel panel-pad"><div class="panel-head"><h2>Histórico de eventos</h2>${ic('history')}</div>${activity(12)}</div></div>`}
const hint=(txt)=>`<span class="field-tip" tabindex="0" data-tip="${esc(txt)}">?</span>`;
const fld=(label,key,hintText,extra='')=>`<div class="field"><label for="f-${key}">${label} ${hint(hintText)} <button class="link-btn" type="button" data-action="field-ai" data-key="${key}" style="font-size:10px;margin-left:auto">${ic('spark','sm')} IA</button></label>${extra||`<input id="f-${key}" data-field="${key}" value="${esc(S.form[key]||'')}" autocomplete="off">`}</div>`;
const opt=(arr,current)=>arr.map(x=>`<option value="${esc(x)}" ${x===current?'selected':''}>${esc(x)}</option>`).join('');
function formLegacy(){let locked=S.briefApproved||S.sent&&!canEdit(),editable=!S.sent||canEdit();if(S.sent&&!S.editing){return `${pageHeader('Ficha de produção','Ficha enviada',S.briefApproved?'As informações foram consolidadas após aprovação do briefing.':'Consulte as informações enviadas e o prazo de edição.')}<div class="panel panel-pad"><div class="panel-head"><h2>Informações registradas</h2>${pill(S.briefApproved?'Bloqueada após briefing aprovado':canEdit()?'Edição disponível: '+remainText():'Período de edição encerrado',canEdit()?'green':'gray')}</div><div class="hint ${S.briefApproved?'':'amber'}">${S.briefApproved?'O briefing foi aprovado. Para manter a rastreabilidade, a ficha não pode mais ser alterada. Qualquer nova necessidade deve ser enviada ao suporte.':canEdit()?'Você pode editar a ficha por até 24 horas após o envio, enquanto o briefing não tiver sido aprovado.':'A janela de 24 horas foi encerrada. Envie uma solicitação ao suporte para avaliar modificações.'}</div><div class="grid two" style="margin-top:17px">${Object.entries({name:'Nome',email:'E-mail',area:'Área da saúde',university:'Instituição',level:'Curso',kind:'Tipo de trabalho',research:'Modalidade da pesquisa',theme:'Tema',pages:'Páginas contratadas',rules:'Normas de formatação',notes:'Orientações adicionais'}).map(([k,label])=>`<div class="task-row"><div><small class="subtle">${label}</small><b style="display:block">${esc(S.form[k]||'Não informado')}</b></div></div>`).join('')}</div><div class="divider"></div>${S.files.length?`<div><b class="small">Arquivos anexados</b><div>${S.files.map(f=>fileChip(f)).join('')}</div></div>`:''}<div class="doc-actions" style="margin-top:20px">${editable?`<button class="btn" data-action="edit-form">${ic('edit','sm')} Editar respostas</button>`:''}<button class="btn light" data-page="support">${ic('headset','sm')} Pedir orientação</button></div></div>`}
return `${pageHeader('Etapa '+(S.sent?'editável':'inicial'),'Ficha de produção',S.sent?'Atualize os dados antes do bloqueio definitivo.':'Preencha os dados e acompanhe o envio com confirmação.')}
<div class="grid two"><div class="panel panel-pad"><div class="wizard-head"><div><div class="kicker">Passo ${S.formStep+1} de 4</div><h2>${['Identificação','Dados acadêmicos','Projeto e orientações','Anexos e conferência'][S.formStep]}</h2></div>${pill(S.sent?'Editando ficha':'Rascunho','blue')}</div><div class="stepper">${[0,1,2,3].map(i=>`<span class="st ${i<=S.formStep?'on':''}"></span>`).join('')}</div><form id="production-form">${formStepContent()}<div class="wizard-actions"><button type="button" class="btn light" data-action="form-back" ${S.formStep===0?'disabled':''}>Voltar</button><button type="submit" class="btn">${S.formStep===3?(S.sent?'Salvar alterações':'Enviar ficha de produção'):'Continuar'} ${ic(S.formStep===3?'send':'external','sm')}</button></div></form></div><div class="panel panel-pad"><div class="panel-head"><h2>O Mark ajuda você</h2>${robot(true)}</div><p class="muted small">Passe o cursor sobre os ícones <b>?</b> para entender cada pergunta. Clique em <b>IA</b> para receber uma explicação contextual do campo.</p><div class="hint"><b>Dica do dia</b><div style="margin-top:5px">Uma boa delimitação do tema descreve população, contexto e resultado de interesse. Você pode preencher inicialmente com um título provisório.</div></div><div class="divider"></div><p class="small muted">${S.sent?'Após a aprovação do briefing, a ficha ficará bloqueada independentemente do prazo restante.':'Após o envio, o briefing será iniciado automaticamente na demonstração, com prazo ilustrativo de 1 dia útil.'}</p><button class="btn light" data-page="support">${ic('message','sm')} Falar com Mark</button></div></div>`}
function formStepContent(){if(S.formStep===0)return `<div class="field-row">${fld('Nome completo','name','Informe seu nome como deseja que apareça nos documentos.')}${fld('E-mail de contato','email','E-mail utilizado para notificações e acesso ao Hub.')}</div><div class="field-row">${fld('CPF (opcional na demonstração)','cpf','Documento para cadastro. Não use CPF real neste protótipo.')}${fld('Instituição de ensino','university','Nome da faculdade ou universidade.')}</div><div class="hint">Seus dados reais não devem ser usados na demonstração. CPF não é salvo no navegador.</div>`;
if(S.formStep===1)return `<div class="field-row">${fld('Área da saúde','area','Selecione uma entre as 15 áreas da saúde disponibilizadas.',`<select id="f-area" data-field="area">${opt(AREA,S.form.area)}</select>`)}${fld('Nível do curso','level','Informe o nível da formação ou especialização.',`<select id="f-level" data-field="level">${opt(['Graduação','Especialização','Residência','Mestrado','Doutorado','Pós-doutorado'],S.form.level)}</select>`)}</div><div class="field-row">${fld('Tipo de trabalho','kind','O tipo define a estrutura acadêmica a ser entregue.',`<select id="f-kind" data-field="kind">${opt(['TCC','Monografia','Artigo científico','Dissertação','Tese','Projeto de pesquisa','Relato de caso clínico'],S.form.kind)}</select>`)}${fld('Tipo de pesquisa','research','Selecione o método previsto para seu projeto.',`<select id="f-research" data-field="research">${opt(['Revisão integrativa','Revisão sistemática','Revisão narrativa','Revisão de escopo','Relato de caso clínico','Pesquisa documental','Pesquisa de campo','Estudo observacional','Pesquisa experimental','A definir'],S.form.research)}</select>`)}</div>`;
if(S.formStep===2)return `${fld('Tema do trabalho','theme','Descreva o tema com suas palavras, mesmo que ainda não esteja fechado.')}<div class="field-row">${fld('Quantidade de páginas contratadas','pages','Informe o número de páginas acordado, sem contar pré-textuais se o contrato especificar.')}${fld('Norma de formatação','rules','ABNT, Vancouver ou manual específico da instituição.',`<select id="f-rules" data-field="rules">${opt(['ABNT','Vancouver','APA','Manual da instituição','A definir'],S.form.rules)}</select>`)}</div>${fld('Preferências e observações','notes','Liste regras do orientador, prazo de defesa, recortes ou materiais desejados.',`<textarea id="f-notes" data-field="notes" rows="5">${esc(S.form.notes)}</textarea>`)}`;
return `<div class="dropzone" id="dropzone"><div style="color:#397cb5">${ic('paperclip','lg')}</div><b>Anexar documentos de apoio</b><div class="muted small">Manuais, orientações, PDFs, DOCX, imagens e outros arquivos.</div><button type="button" class="btn light small" data-action="pick-form-file" style="margin-top:12px">Escolher arquivos</button><input type="file" id="form-files" hidden multiple accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.xlsx"></div><div id="form-files-list" style="margin:14px 0">${S.files.map(f=>fileChip(f,true)).join('')}</div><div class="hint amber" style="margin:15px 0"><b>Antes de enviar:</b> você confirma que estes dados são fictícios e usados somente para testar o fluxo.</div><label style="display:flex;align-items:center;gap:9px;font-size:12px"><input id="demo-check" type="checkbox" style="width:17px;height:17px"/> Confirmo o uso demonstrativo e quero enviar a ficha.</label>`}
function fileChip(f,removable=false){return `<div class="attachment-chip">${ic('file','sm')}<span title="${esc(f.name)}">${esc(f.name)}</span>${ephemeral.has(f.id)?`<button type="button" data-action="view-blob" data-id="${esc(f.id)}" aria-label="Visualizar">${ic('eye','sm')}</button>`:''}${removable?`<button type="button" data-action="remove-form-file" data-id="${esc(f.id)}" aria-label="Remover">${ic('close','sm')}</button>`:''}</div>`}
function documentCard(k,title,sub,ico,tone,path){let isReady=k==='briefing'?S.briefReady:k==='research'?S.researchReady:k==='draft'?S.draftReady:S.finalReady;let done=k==='briefing'?S.briefApproved:k==='research'?S.researchApproved:k==='draft'?S.draftApproved:S.finalApproved;let isOpen=S.sections[k]!==false;let gated=k==='final'&&!isFullyPaid();return `<section class="panel panel-pad" style="margin-bottom:12px;${done?'background:#f7f8f9':''}"><button class="accordion-head ${isOpen?'open':''}" data-action="toggle-section" data-key="${k}"><div class="doc-symbol ${done?'gray':tone}">${ic(done?'check':isReady?ico:'lock')}</div><div style="flex:1;text-align:left"><b style="display:block;font-size:14px">${title}</b><span class="subtle">${sub}</span></div>${pill(done?'Concluído':isReady?gated?'Somente leitura':'Disponível':'Bloqueado',done?'gray':isReady?gated?'amber':'green':'gray')}${ic('chev','sm chevron')}</button>${isOpen?`<div class="accordion-body">${isReady?`<div class="doc-actions">${(k==='draft'||k==='final')?`<button class="btn ${gated?'light':'light'} small" data-action="editor-open" data-key="${k}">${ic(gated?'eye':'edit','sm')} ${gated?'Visualizar texto (somente leitura)':'Abrir editor de textos'}</button>`:''}${!gated?`<button class="btn white small" data-action="open-doc" data-key="${k}">${ic('eye','sm')} Visualizar PDF</button><a class="btn white small" href="${path}" download>${ic('download','sm')} Baixar PDF de referência</a>`:''}${k==='research'?`<button class="btn white small" data-page="research">${ic('book','sm')} Avaliar artigos</button>`:''}${gated?`<button class="btn white small" data-page="finance">${ic('wallet','sm')} Informar pagamento</button>`:''}</div>${gated?`<div class="hint amber">${ic('lock','sm')} A versão final pode ser visualizada dentro do Hub, mas a edição, o download e o reenvio ficam bloqueados até a confirmação de 100% do pagamento.</div>`:''}${k==='briefing'&&!S.briefApproved?`<p class="muted small">O briefing precisa ser aprovado antes de liberar a pesquisa científica. Ao aprová-lo, a ficha será bloqueada.</p>`:''}`:`<div class="hint">Este documento será liberado após a conclusão da etapa anterior.</div>`}</div>`:''}</section>`}
function documentsBase(){return `${pageHeader('Central de arquivos','Documentos','Visualize arquivos, registre comentários e acompanhe os marcos concluídos.')}
${documentCard('briefing','Briefing acadêmico','Planejamento, objetivos e escopo do trabalho','clipboard','purple','assets/briefing-exemplo.pdf')}
${documentCard('research','Pesquisa científica','Metodologia e conjunto de artigos selecionados','book','teal','assets/metodologia-exemplo.pdf')}
${documentCard('draft','Prévia inicial','Estrutura textual e desenvolvimento preliminar','file','gold','assets/previa-exemplo.pdf')}
${documentCard('final','Versão final','Consolidação e entrega do trabalho','shield','blue','assets/versao-final-exemplo.pdf')}
<div class="hint"><b>Privacidade:</b> os documentos incluídos nesta versão são exemplos. A metodologia anexada foi anonimizada para a demonstração. Não publique PDFs de clientes em uma pasta pública no ambiente real.</div>`}
function artPill(status){return status==='approved'?pill('Aprovado','green'):status==='removed'?pill('Exclusão aceita pelo redator','gray'):status==='removal_requested'?pill('Aguardando análise do redator','amber'):status==='denied'?pill('Exclusão recusada · rever','red'):pill('Aguardando avaliação','blue')}
function research(){if(!S.researchReady){return `${pageHeader('Análise de evidências','Pesquisa científica','A área de revisão individual será liberada quando a pesquisa estiver pronta.')}<div class="panel panel-pad"><div class="empty-state">${ic('lock','lg')}<strong>Pesquisa ainda não liberada</strong><p>Aprovar o briefing e usar “Simular próxima entrega” na jornada para testar a seleção de artigos.</p><button class="btn" data-page="journey">Ir para minha jornada</button></div></div>`}
let active=activeArticles();const pct=active.length?Math.round(approvedCount()/active.length*100):0;let filtered=active.filter(x=>(x.title+' '+x.author+' '+x.journal).toLowerCase().includes((S.searchQuery||'').toLowerCase()));return `${pageHeader('Pesquisa científica','Artigos selecionados','Avalie individualmente cada estudo. A exclusão exige justificativa e aprovação do redator.',`<button class="btn light" data-action="open-doc" data-key="research">${ic('file','sm')} Metodologia em PDF</button>`)}
<div class="research-stats"><div class="stat-tile"><strong>${active.length}</strong><small>Artigos ativos</small></div><div class="stat-tile"><strong>${approvedCount()}</strong><small>Aprovados</small></div><div class="stat-tile"><strong>${pendingRemovals()}</strong><small>Em análise pelo redator</small></div><div class="stat-tile"><strong>${pct}%</strong><small>Revisão individual</small></div></div>
<div class="grid two" style="margin-bottom:18px"><div class="panel panel-pad"><div class="panel-head"><h2>Revisão dos artigos</h2>${pill(`${approvedCount()}/${active.length} aprovados`,'blue')}</div><div class="progressbar"><div style="width:${pct}%"></div></div><p class="muted small">Os artigos com pedido de exclusão permanecem na lista até a decisão do redator. Cada parecer fica registrado no histórico.</p></div><div class="panel panel-pad"><div class="panel-head"><h2>Metodologia de pesquisa</h2>${pill(S.methodApproved?'Aprovada':'Em análise',S.methodApproved?'green':'amber')}</div><p class="muted small">Documento real de exemplo, com dados identificadores do cliente anonimizado. Revise, comente ou tire dúvidas com o Mark.</p><div class="doc-actions"><button class="btn light small" data-action="open-doc" data-key="research">${ic('eye','sm')} Abrir PDF</button>${!S.methodApproved?`<button class="btn small" data-action="approve-method">${ic('check','sm')} Aprovar metodologia</button>`:''}</div></div></div>
<div class="panel panel-pad article-wrap"><div class="panel-head"><div><h2 style="margin:0">Biblioteca de artigos</h2><div class="subtle">10 estudos científicos reais • seleção aleatória demonstrativa</div></div><div class="field" style="margin:0;width:min(260px,50%)"><input id="article-search" placeholder="Buscar título ou autor" value="${esc(S.searchQuery||'')}" aria-label="Pesquisar artigos"></div></div><div class="article-list">${filtered.map((x,i)=>articleCard(x,i)).join('')||'<div class="empty-state">Nenhum artigo corresponde à busca.</div>'}</div><div class="divider"></div><div class="hint ${allApproved()&&S.methodApproved?'green':'amber'}"><b>Validação da pesquisa</b><div>Para concluir, aprove cada artigo ativo e a metodologia. Artigos com pedido de exclusão em análise impedem a aprovação final.</div></div><div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn success" data-action="approve-research" ${!allApproved()||!S.methodApproved||S.researchApproved?'disabled':''}>${ic('shield','sm')} ${S.researchApproved?'Pesquisa aprovada':'Concluir aprovação da pesquisa'}</button></div></div>`}
function articleCard(x,i){let st=aState(x.id);return `<article class="article-card" id="${x.id}"><div class="article-no">${String(i+1).padStart(2,'0')}</div><div class="article-body"><span class="article-title">${esc(x.title)}</span><div class="article-meta">${esc(x.author)} · ${esc(x.year)} · ${esc(x.journal)} ${x.doi?'· DOI '+esc(x.doi):''}</div><div class="article-review">${artPill(st.status)} ${st.comments.length?`<span class="subtle">${st.comments.length} comentário(s)</span>`:''}</div>${st.writerNote?`<div class="hint" style="margin-top:9px">${esc(st.writerNote)}</div>`:''}<div class="article-actions"><button class="btn light small" data-action="article-detail" data-id="${x.id}" data-tab="pdf">${ic('eye','sm')} PDF</button><button class="btn white small" data-action="article-detail" data-id="${x.id}" data-tab="summary">${ic('book','sm')} Resumo</button><button class="btn white small" data-action="article-detail" data-id="${x.id}" data-tab="ai">${ic('spark','sm')} Perguntar à IA</button><button class="btn white small" data-action="article-detail" data-id="${x.id}" data-tab="comments">${ic('message','sm')} Comentar</button>${st.status==='pending'||st.status==='denied'?`<button class="btn success small" data-action="approve-article" data-id="${x.id}">${ic('check','sm')} Aprovar artigo</button><button class="btn danger small" data-action="remove-request" data-id="${x.id}">${ic('trash','sm')} Solicitar remoção</button>`:''}${st.status==='removal_requested'?`<button class="btn light small" data-action="writer-review" data-id="${x.id}">${ic('users','sm')} Simular análise do redator</button>`:''}${st.status==='approved'&&!S.researchApproved?`<button class="btn ghost small" data-action="undo-approve" data-id="${x.id}">Rever decisão</button>`:''}</div></div></article>`}
function ticketOpen(){let t=S.tickets.find(t=>t.status==='open');return t||null}
function currentTicket(){return S.tickets.find(t=>t.id===S.activeTicket)||S.tickets.at(-1)}
function ticketStatus(t){return t.status==='open'?'Aberto':'Encerrado'}
function supportBase(){let selected=currentTicket();let active=ticketOpen();return `${pageHeader('Central de suporte','Suporte','Mark é o primeiro contato. Tickets encerrados permanecem disponíveis para consulta.',`<button class="btn" data-action="new-ticket">${ic('plus','sm')} Novo ticket</button>`)}
<div class="chat-layout"><div class="panel tickets"><div class="panel-head" style="margin-bottom:4px"><h2>Conversas</h2>${pill(S.tickets.length+' tickets','blue')}</div>${S.tickets.slice().reverse().map(t=>`<button class="ticket ${selected?.id===t.id?'on':''}" data-action="select-ticket" data-id="${t.id}"><div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><strong>${esc(t.id)}</strong>${pill(ticketStatus(t),t.status==='open'?'green':'gray')}</div><small>${formatDate(t.createdAt)} • ${esc(t.subject||'Assistência geral')}</small></button>`).join('')}<div class="muted small" style="padding:9px 3px">Tickets encerrados são somente leitura. Para retomar o suporte, abra uma nova conversa.</div></div>
<div class="panel chat-panel">${selected?`<div class="chat-head"><div class="chat-person">${robot()}<div><h3>Mark <span class="pill blue" style="margin-left:5px">Agente virtual</span></h3><small>Ticket ${esc(selected.id)} · ${ticketStatus(selected)}</small></div></div>${selected.status==='open'?`<div class="doc-actions"><button class="btn white small" data-action="human">${ic('users','sm')} Humano</button><button class="btn danger small" data-action="end-ticket">${ic('chatend','sm')} Encerrar</button></div>`:pill('Histórico','gray')}</div>
<div class="chat-messages" id="chat-messages">${selected.messages.map(m=>msgHtml(m)).join('')}${typingTickets[selected.id]?`<div class="message">${robot(true)}<div class="bubble"><div class="typing-bubble"><i></i><i></i><i></i></div><div class="subtle">Mark está digitando...</div></div></div>`:''}</div>${selected.status==='open'?`<div class="chat-controls"><div class="chat-quick">${['Qual é meu prazo?','Como aprovar artigos?','Como solicitar ajustes?','Falar com humano'].map(t=>`<button data-action="quick-chat" data-value="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="chat-file-list" id="chat-files">${pendingFiles.map(x=>fileChip(x,true)).join('')}</div><form id="chat-form" class="chat-compose"><button type="button" class="circle-btn" data-action="attach-chat" title="Adicionar anexo">${ic('paperclip')}</button><button type="button" class="circle-btn" data-action="speech" title="Transcrever áudio em texto">${ic('mic')}</button><input id="chat-input" placeholder="Escreva sua dúvida para o Mark..." autocomplete="off" aria-label="Mensagem de suporte"><button class="btn" type="submit">${ic('send','sm')} Enviar</button><input hidden id="chat-files-input" type="file" accept="image/*,.pdf,.doc,.docx,.txt" multiple></form><div class="subtle" style="margin-top:8px">${recording?'🎙️ Escutando e transcrevendo...':'Microfone: apenas transcrição, sem gravação persistida nesta demonstração.'}</div></div>`:`<div class="read-only">${ic('lock','sm')} Conversa encerrada. Para continuar, crie outro ticket.</div>`}`:`<div class="empty-state">Nenhum ticket encontrado.</div>`}</div></div>`}
function msgHtml(m){let mine=m.who==='client';return `<div class="message ${mine?'mine':''}">${mine?'':robot(true)}<div><div class="bubble">${esc(m.text||'')}${m.files?.length?`<div style="margin-top:10px;display:flex;flex-direction:column;gap:5px">${m.files.map(f=>`<span class="attachment-chip">${ic('paperclip','sm')}${esc(f.name)} ${ephemeral.has(f.id)?`<button data-action="view-blob" data-id="${esc(f.id)}">${ic('eye','sm')}</button>`:''}</span>`).join('')}</div>`:''}<div class="message-time">${formatTime(m.at)}</div></div></div></div>`}
function renderBase(){save();let root=document.getElementById('root');if(!S.logged){root.innerHTML=login();return}let pages={home,journey,form,documents,research,editor,finance,support};root.innerHTML=`<div class="shell">${sidebar()}<main class="app">${header()}<div class="content">${(pages[S.page]||home)()}</div></main></div>`;if(S.page==='support')requestAnimationFrame(()=>{let c=document.getElementById('chat-messages');if(c)c.scrollTop=c.scrollHeight})}
function login(){return `<div class="login"><div class="login-visual"><div class="logo"><span class="logo-mark">F.</span><span>fullmark<small>client hub</small></span></div><div><div class="kicker" style="color:#94cbff">Sua experiência Fullmark</div><h1>Uma jornada acadêmica mais clara, do início à entrega.</h1><p>Documentos, pesquisa, acompanhamento e suporte em um só ambiente. Cada etapa, na hora certa.</p><div class="login-steps"><span></span><span></span><span></span><span></span></div></div><div class="subtle" style="color:#b4d0e9">Fullmark Hub • Preview local v4</div></div><div class="login-body"><form class="login-card" id="login-form"><div class="kicker">Protótipo local · acesso demonstrativo</div><h2>Boas-vindas ao Hub.</h2><p>Entre para explorar a interface do cliente.</p><div class="field"><label for="login-email">E-mail</label><input id="login-email" type="email" value="cliente@fullmark.com.br" required autocomplete="username"></div><div class="field"><label for="login-pass">Senha</label><input id="login-pass" type="password" value="demo123" required autocomplete="current-password"></div><button class="btn full" type="submit" style="margin-top:8px">Acessar demonstração ${ic('external','sm')}</button><div class="demo-cred"><b>Credenciais demonstrativas</b><div>cliente@fullmark.com.br / demo123</div><div class="subtle" style="margin-top:4px">Não representa autenticação segura de produção.</div></div></form></div></div>`}
function toast(txt,type=''){const d=document.createElement('div');d.className='toast '+(type||'');d.textContent=txt;document.getElementById('toast-root').append(d);setTimeout(()=>d.remove(),4600)}
function modOpen(state){currentModal=state;drawModal()}
function modalFrame(title,body,footer='',wide=false){document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" data-action="modal-overlay"><div class="modal-box ${wide?'wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-header"><h2>${esc(title)}</h2><button class="modal-close" data-action="modal-close" aria-label="Fechar">${ic('close','sm')}</button></div><div class="modal-body">${body}</div>${footer?`<div class="modal-footer">${footer}</div>`:''}</div></div>`}
function closeModal(){document.getElementById('modal-root').innerHTML='';currentModal=null;modalFiles=[]}
function docData(k){return {briefing:['Briefing acadêmico','assets/briefing-exemplo.pdf','Planejamento do tema e objetivos.','briefing'],research:['Metodologia de pesquisa','assets/metodologia-exemplo.pdf','Documento de 16 páginas fornecido pelo usuário, com nome e protocolo anonimizados.','method'],draft:['Prévia inicial','assets/previa-exemplo.pdf','Estrutura preliminar fictícia para testar visualização e comentários.','draft'],final:['Versão final','assets/versao-final-exemplo.pdf','Documento ilustrativo para testar o fluxo da entrega.','final']}[k]}
function drawModalBase(){if(!currentModal)return;let m=currentModal;if(draw31Modal(m))return;
if(m.kind==='article'){let x=A.find(a=>a.id===m.id);if(!x){closeModal();return}let st=aState(x.id),qs=S.articleQuestions[x.id]||[];
let tabs=[['pdf','PDF'],['summary','Resumo'],['ai','Perguntar ao Mark'],['comments','Comentários']];let body=`<div class="kicker">${esc(x.author)} · ${esc(x.journal)} · ${esc(x.year)}</div><h3 class="modal-article-title">${esc(x.title)}</h3><div style="display:flex;gap:7px;flex-wrap:wrap;margin:10px 0 14px">${artPill(st.status)}${x.doi?pill('DOI '+x.doi,'blue'):''}${pill('PMCID '+x.pmcid)}</div><div class="tab-bar">${tabs.map(([k,v])=>`<button class="tab ${m.tab===k?'on':''}" data-action="modal-tab" data-tab="${k}">${v}</button>`).join('')}</div>`;
if(m.tab==='pdf')body+=`<div class="hint"><b>PDF original (online):</b> hospedado no repositório público PMC. Alguns navegadores podem impedir exibição incorporada; nesse caso, use “Abrir PDF original” abaixo. Para testes sem internet, há uma ficha bibliográfica em PDF gerada para a demonstração, que não é o artigo integral.</div><div class="doc-actions" style="margin:13px 0"><a class="btn small" href="${x.pdfUrl}" target="_blank" rel="noopener noreferrer">${ic('external','sm')} Abrir / baixar PDF original</a><a class="btn light small" href="${x.htmlUrl}" target="_blank" rel="noopener noreferrer">${ic('book','sm')} Artigo no repositório</a><button class="btn white small" data-action="article-local" data-id="${x.id}">${ic('file','sm')} Visualizar ficha offline</button><a class="btn white small" download href="${x.localPdf}">${ic('download','sm')} Baixar ficha</a></div><iframe class="pdf-frame" src="${m.local?x.localPdf:x.pdfUrl}" title="${esc(x.title)}"></iframe>`;
if(m.tab==='summary')body+=`<div class="panel" style="padding:22px"><div class="kicker">Resumo interpretativo • demonstração</div><h3 style="margin:8px 0">Visão geral do estudo</h3><p class="doc-summary">${esc(x.summary)}</p><div class="divider"></div><div class="small muted">Esta síntese breve foi elaborada apenas para demonstrar a interface. Para conhecer resultados, limitações, métodos e conclusões com precisão, consulte o texto integral do artigo original.</div><div style="margin-top:15px"><button class="btn light small" data-action="modal-tab" data-tab="ai">${ic('spark','sm')} Perguntar ao Mark sobre este estudo</button></div></div>`;
if(m.tab==='ai')body+=`<div class="hint" style="margin-bottom:14px"><b>Mark contextual:</b> as respostas abaixo são ilustrativas e limitadas aos dados de demonstração do artigo; não substituem análise científica do texto integral.</div>${questionsHtml(qs,'article')}<form id="article-ai-form" class="chat-compose"><input id="article-ai-query" required placeholder="Ex.: qual o objetivo deste artigo?" autocomplete="off"><button class="btn" type="submit">${ic('send','sm')} Perguntar</button></form>`;
if(m.tab==='comments')body+=`<div class="hint">Comentários são vinculados ao artigo ${esc(x.id.toUpperCase())} e salvos somente neste navegador. Nenhum redator os recebe nesta demonstração.</div><div class="comments">${commentsHtml(st.comments)}</div><form id="article-comment-form"><div class="field"><label>Comentário de teste</label><textarea id="article-comment" placeholder="Ex.: achei o estudo pouco pertinente porque..." required></textarea></div><button class="btn" type="submit">${ic('send','sm')} Salvar comentário local</button></form>`;
modalFrame('Avaliação individual do artigo',body,`<button class="btn white" data-action="modal-close">Fechar</button>${st.status==='pending'||st.status==='denied'?`<button class="btn success" data-action="approve-article" data-id="${x.id}">${ic('check','sm')} Aprovar artigo</button>`:''}`,true);return}
if(m.kind==='doc'){let d=docData(m.key);if(!d)return;let qs=S.docQuestions[d[3]]||[],notes=S.docComments[d[3]]||[];let tab=m.tab||'pdf';let body=`<p class="muted small">${esc(d[2])}</p><div class="tab-bar">${[['pdf','Visualizar PDF'],['ai','Perguntar ao Mark'],['comments','Comentários ao redator']].map(([k,v])=>`<button class="tab ${tab===k?'on':''}" data-action="modal-tab" data-tab="${k}">${v}</button>`).join('')}</div>`;
if(tab==='pdf')body+=m.key==='final'&&!isFullyPaid()?`<div class="hint amber">${ic('lock','sm')} Visualização permitida, mas o PDF original e os arquivos para download só serão liberados quando o saldo estiver quitado. <button class="link-btn" data-page="finance">Consultar financeiro →</button></div><div class="readonly-summary"><h3>Versão final · pré-visualização</h3><p>Para visualizar o texto dentro do Hub, acesse a página Editor de textos. A versão final estará em modo somente leitura.</p><button class="btn light" data-action="editor-open" data-key="final">${ic('eye','sm')} Abrir pré-visualização</button></div>`:`<div class="doc-actions" style="margin-bottom:12px"><a class="btn light small" download href="${d[1]}">${ic('download','sm')} Baixar PDF de referência</a><a class="btn white small" target="_blank" rel="noopener" href="${d[1]}">${ic('external','sm')} Abrir em nova aba</a>${m.key==='draft'||m.key==='final'?`<button class="btn light small" data-action="editor-open" data-key="${m.key}">${ic('edit','sm')} Editar documento</button>`:''}</div><iframe class="pdf-frame" title="${esc(d[0])}" src="${d[1]}"></iframe>`;
if(tab==='ai')body+=`<div class="hint" style="margin-bottom:12px">O Mark demonstra respostas ligadas à etapa selecionada. Uma análise real do conteúdo completo do PDF depende de um fluxo de IA e leitura documental.</div>${questionsHtml(qs,'document')}<form id="doc-ai-form" class="chat-compose"><input id="doc-ai-query" placeholder="O que deseja saber sobre este documento?" required><button class="btn" type="submit">${ic('send','sm')} Perguntar</button></form>`;
if(tab==='comments')body+=`<div class="hint">Observações salvas somente neste navegador; não são encaminhadas ao redator.</div><div class="comments">${commentsHtml(notes)}</div><form id="doc-comment-form"><div class="field"><label>Observação de teste</label><textarea id="doc-comment" placeholder="Indique a página e o trecho, se possível." required></textarea></div><button class="btn">${ic('send','sm')} Salvar observação local</button></form>`;
let footer=`<button class="btn white" data-action="modal-close">Fechar</button>`;if(!((m.key==='briefing'&&S.briefApproved)||(m.key==='research'&&S.methodApproved)||(m.key==='draft'&&S.draftApproved)||(m.key==='final'&&S.finalApproved)))footer+=`<button class="btn danger" data-action="request-doc-adjust" data-key="${m.key}">${ic('edit','sm')} Solicitar ajustes</button>`;
if(m.key==='briefing'&&S.briefReady&&!S.briefApproved)footer+=`<button class="btn success" data-action="approve-brief">${ic('check','sm')} Aprovar briefing</button>`;
if(m.key==='research'&&S.researchReady&&!S.methodApproved)footer+=`<button class="btn success" data-action="approve-method">${ic('check','sm')} Aprovar metodologia</button>`;
if(m.key==='draft'&&S.draftReady&&!S.draftApproved)footer+=`<button class="btn success" data-action="approve-draft">${ic('check','sm')} Aprovar prévia</button>`;
if(m.key==='final'&&S.finalReady&&isFullyPaid()&&!S.finalApproved)footer+=`<button class="btn success" data-action="approve-final">${ic('check','sm')} Aprovar versão final</button>`;
modalFrame(d[0],body,footer,true);return}
if(m.kind==='adjust'){let d=docData(m.key);modalFrame('Solicitar ajustes em '+d[0],`<div class="hint amber">Seu pedido será vinculado à etapa e não será tratado como aprovação. Informe as alterações desejadas com detalhes, incluindo página ou trecho, sempre que possível.</div><div class="field" style="margin-top:15px"><label>Descreva os ajustes *</label><textarea id="doc-adjust-text" placeholder="Ex.: na página 3, ajustar o objetivo geral para..."></textarea></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="confirm-doc-adjust" data-key="${m.key}">Registrar solicitação</button>`);return}
if(m.kind==='remove'){let x=A.find(a=>a.id===m.id);let body=`<div class="hint amber"><b>Somente demonstração:</b> a solicitação fica neste navegador e não é analisada pelo redator.</div><p style="font-weight:700;font-size:12px">${esc(x.title)}</p><div class="field"><label>Justificativa de teste</label><select id="remove-reason"><option value="Baixa pertinência temática">Baixa pertinência temática</option><option value="Metodologia inadequada">Metodologia inadequada</option><option value="População ou cenário incompatível">População ou cenário incompatível</option><option value="Recorte temporal inadequado">Recorte temporal inadequado</option><option value="Outro motivo">Outro motivo</option></select></div><div class="field"><label>Explique a solicitação</label><textarea id="remove-detail" placeholder="Descreva o problema identificado e, se desejar, sugira um artigo substituto." required></textarea></div>`;modalFrame('Simular solicitação de exclusão',body,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn danger" data-action="confirm-removal" data-id="${x.id}">Salvar simulação local</button>`);return}
if(m.kind==='writer'){let x=A.find(a=>a.id===m.id),st=aState(m.id);modalFrame('Simulação: parecer do redator',`<div class="kicker">Exclusão solicitada</div><h3>${esc(x.title)}</h3><div class="hint">Justificativa do cliente: ${esc(st.reason)}</div><p class="muted small">Estas opções simulam o trabalho do redator. No sistema real, apenas o perfil de redator/administrador poderá tomar esta decisão.</p><div class="field"><label>Observação do redator (simulação)</label><textarea id="writer-note" placeholder="Explique a decisão e eventual necessidade de substituição."></textarea></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn danger" data-action="writer-deny" data-id="${m.id}">Negar exclusão</button><button class="btn success" data-action="writer-accept" data-id="${m.id}">Aceitar exclusão</button>`);return}
if(m.kind==='human'){let body=`<p class="muted small">O Mark é o primeiro atendimento. Informe o assunto para que a equipe receba uma solicitação bem direcionada.</p><div class="field"><label>Motivo do contato *</label><select id="human-category"><option value="Dúvidas gerais">Dúvidas gerais</option><option value="Aprovação de documentos">Aprovação de documentos</option><option value="Correções / ajustes">Correções / ajustes</option><option value="Artigos e pesquisa científica">Artigos e pesquisa científica</option><option value="Prazos e acompanhamento">Prazos e acompanhamento</option><option value="Pagamentos / contrato">Pagamentos / contrato</option><option value="Problemas de acesso">Problemas de acesso</option><option value="Outro assunto">Outro assunto</option></select></div><div class="field"><label>Observações *</label><textarea id="human-note" placeholder="Conte o que aconteceu, qual etapa ou documento está envolvido e o resultado esperado."></textarea></div><div class="dropzone" style="padding:12px"><button class="btn light small" data-action="pick-human-file">${ic('paperclip','sm')} Anexar evidências</button><input id="human-files" type="file" hidden multiple accept="image/*,.pdf,.doc,.docx,.txt"><div id="human-files-list" class="subtle">${modalFiles.map(f=>esc(f.name)).join(', ')||'Nenhum arquivo selecionado'}</div></div>`;modalFrame('Solicitar atendimento humano',body,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="confirm-human">Encaminhar solicitação</button>`);return}
if(m.kind==='profile'){modalFrame('Meu perfil',`<div class="hint">As alterações deste protótipo são apenas de demonstração e não atualizam um cadastro real.</div><div class="field-row" style="margin-top:17px"><div class="field"><label>Tratamento</label><select id="profile-prefix">${opt(['Dr.','Dra.','Sr.','Sra.'],S.profile.prefix)}</select></div><div class="field"><label>Nome de exibição</label><input id="profile-name" value="${esc(S.profile.name)}"></div></div><div class="field"><label>E-mail</label><input type="email" id="profile-email" value="${esc(S.profile.email)}"></div><div class="field"><label>Telefone</label><input id="profile-phone" value="${esc(S.profile.phone)}"></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="profile-save">Salvar alterações</button>`);return}
if(m.kind==='photo'){modalFrame('Foto de perfil',`<div style="display:grid;place-items:center;gap:13px"><div class="avatar-preview" id="photo-preview" ${profilePhoto?`style="background-image:url('${profilePhoto}')"`:''}>${profilePhoto?'':esc(S.profile.name[0])}</div><div class="field"><label>Escolha uma imagem</label><input id="profile-file" type="file" accept="image/png,image/jpeg,image/webp"></div><p class="subtle">A foto fica apenas na memória do navegador durante a demonstração.</p></div>`,`<button class="btn white" data-action="modal-close">Fechar</button>`);return}
if(m.kind==='simple'){modalFrame(m.title,m.html,m.footer||`<button class="btn" data-action="modal-close">Entendi</button>`);return}
}
function commentsHtml(arr){return arr?.length?arr.map(x=>`<div class="comment"><strong>${esc(x.by||S.profile.prefix+' '+S.profile.name)}</strong>${esc(x.text)}<small>${formatDate(x.at)} · ${formatTime(x.at)}</small></div>`).join(''):'<div class="empty-state">Nenhuma observação registrada.</div>'}
function questionsHtml(arr,kind){return `<div class="comments" style="max-height:330px">${arr?.length?arr.map(x=>`<div class="comment"><strong>Você</strong>${esc(x.question)}</div><div class="comment" style="border-left-color:#76afd9"><strong>Mark • resposta demonstrativa</strong>${esc(x.answer)}</div>`).join(''):'<div class="empty-state">Experimente perguntar sobre objetivo, desenho do estudo, contribuição ou limitações.</div>'}${aiTyping[kind]?`<div class="comment">Mark está digitando <span class="typing-bubble"><i></i><i></i><i></i></span></div>`:''}</div>`}
function goto(page){S.page=page;S.editing=false;profileOpen=false;notifyOpen=false;sidebarOpen=false;render();window.scrollTo({top:0,behavior:'smooth'})}
function simulateBase(){if(!S.sent){toast('Envie a ficha para iniciar a jornada.');goto('form');return}let name='';if(!S.briefReady){S.briefReady=true;name='Briefing acadêmico disponibilizado';}
else if(!S.briefApproved){toast('Aprove o briefing antes de avançar.');goto('documents');return}
else if(!S.researchReady){S.researchReady=true;name='Artigos e metodologia disponibilizados';}
else if(!S.researchApproved){toast('Conclua a avaliação de cada artigo e da metodologia.');goto('research');return}
else if(!S.draftReady){S.draftReady=true;name='Prévia inicial disponibilizada';}
else if(!S.draftApproved){toast('Aprove a prévia inicial antes de avançar.');goto('documents');return}
else if(!S.finalReady){S.finalReady=true;name='Versão final disponibilizada';}
else{toast('Todas as entregas já foram simuladas.');return}
log(name,'Entrega demonstrativa registrada na área de documentos.');render();toast(name,'success')}
function approveBase(k){if(k==='brief'&&S.briefReady&&!S.briefApproved){S.briefApproved=true;log('Briefing aprovado','A ficha de produção foi bloqueada definitivamente.');}
else if(k==='method'&&S.researchReady){S.methodApproved=true;log('Metodologia aprovada','Documento aprovado pelo cliente.');}
else if(k==='research'){if(!allApproved()||!S.methodApproved){toast('Aprove todos os artigos ativos e a metodologia.','error');return}S.researchApproved=true;log('Pesquisa científica aprovada',`${approvedCount()} artigos ativos aprovados e metodologia validada.`)}
else if(k==='draft'&&S.draftReady){S.draftApproved=true;log('Prévia inicial aprovada','Próxima etapa: versão final.');}
else if(k==='final'&&S.finalReady&&isFullyPaid()){S.finalApproved=true;log('Versão final aprovada','Jornada demonstrativa concluída.');}
else return;closeModal();render();toast('Aprovação registrada com sucesso.','success')}
function stageHistory(k){let done=stageStatus(k)==='done', current=stageStatus(k)==='current';let related={form:['ficha','produção'],briefing:['briefing'],research:['artigo','pesquisa','metodologia','redator'],draft:['prévia'],final:['versão final']};let events=S.events.filter(e=>(related[k]||[]).some(s=>(e.title+' '+e.desc).toLowerCase().includes(s))).slice(0,8);let buttons=k==='form'?`<button class="btn" data-page="form">Acessar ficha</button>`:k==='research'?`<button class="btn" data-page="research">Acessar pesquisa</button>`:`<button class="btn" data-page="documents">Acessar documentos</button>`;
modOpen({kind:'simple',title:stageLabel(k)+' • histórico',html:`<div style="display:flex;align-items:center;justify-content:space-between">${pill(done?'Concluída':current?'Em andamento':'Bloqueada',done?'gray':current?'blue':'gray')}<span class="subtle">Protocolo ${PROTOCOL}</span></div><div class="divider"></div>${events.length?events.map(e=>`<div class="log-row"><span class="log-bullet"></span><div><b>${esc(e.title)}</b><small>${esc(e.desc)} • ${formatDate(e.at)}</small></div></div>`).join(''):'<div class="empty-state">Ainda não há movimentações registradas nesta etapa.</div>'}`,footer:`<button class="btn white" data-action="modal-close">Fechar</button>${buttons}`})}
function validateForm(){let f=S.form;if(S.formStep===0&&!f.name?.trim()){toast('Preencha o nome.','error');return false}if(S.formStep===0&&!/^\S+@\S+\.\S+$/.test(f.email||'')){toast('Informe um e-mail válido.','error');return false}if(S.formStep===1&&(!f.area||!f.kind||!f.level)){toast('Selecione os campos de formação.','error');return false}if(S.formStep===2&&(!f.theme?.trim()||!f.pages?.trim())){toast('Informe o tema e a quantidade de páginas.','error');return false}return true}
async function forward(){return {status:'demo',forwarded:false}}
async function submitForm(){if(!document.getElementById('demo-check')?.checked){toast('Confirme o uso de dados fictícios.','error');return}let edit=S.sent;modOpen({kind:'simple',title:edit?'Atualizando ficha':'Enviando ficha',html:`<div class="success-panel"><span class="spinner"></span><h3>${edit?'Salvando suas alterações...':'Enviando sua ficha...'}</h3><p class="muted small">Validando informações e registrando a próxima etapa.</p><div class="loading-line"><i></i></div></div>`,footer:''});
const {cpf,...formSafe}=S.form;let payload={event:edit?'production_form.updated':'production_form.submitted',form:formSafe,attachments:S.files.map(x=>({id:x.id,name:x.name,size:x.size})),demo:true};let out=await Promise.all([forward('/api/events',payload),new Promise(r=>setTimeout(r,1050))]);
if(out[0].status==='error'){closeModal();toast('O servidor recusou o envio. Confira a configuração.','error');return}
if(!edit){S.sent=true;S.submittedAt=new Date().toISOString();log('Ficha de produção enviada','Briefing em produção • 1 dia útil estimado.');}else{log('Ficha de produção atualizada','Alterações feitas dentro do período permitido.')}S.editing=false;S.formStep=0;
let msg=out[0].forwarded===true?'O evento foi encaminhado ao webhook do n8n.':'Envio registrado apenas nesta demonstração local.';
modOpen({kind:'simple',title:edit?'Ficha atualizada':'Ficha enviada com sucesso',html:`<div class="success-panel"><div style="color:var(--teal);margin-bottom:12px">${ic('check','lg')}</div><h3>${edit?'Alterações salvas.':'Sua jornada começou.'}</h3><p>${esc(msg)}</p><div class="hint green"><b>${edit?'Ficha atualizada':'Etapa atual: briefing em produção'}</b><div>Prazo previsto para o briefing: ${bizday(S.submittedAt)} (um dia útil).</div></div></div>`,footer:`<button class="btn" data-page="journey">Acompanhar meu projeto</button>`});render()}
function markAnswer(input,context=null){let q=(input||'').toLocaleLowerCase('pt-BR');let starts=['Certo!','Boa pergunta.','Posso explicar.','Vamos organizar isso.','Claro!','Entendi sua dúvida.','Perfeito, aqui está a orientação:'];let head=starts[Math.floor(Math.random()*starts.length)];
if(context?.article){let x=A.find(a=>a.id===context.article);if(q.includes('objetivo')||q.includes('propós'))return `${head} O artigo “${x.title}” aborda ${x.summary.toLowerCase()} Para descrever o objetivo literalmente, confirme-o no resumo original.`;if(q.includes('métod')||q.includes('desenho')||q.includes('amostra'))return `${head} O resumo demonstrativo descreve o assunto, mas não contém uma extração completa da metodologia. Recomendo verificar a seção Methods do PDF original para delineamento, amostra e análise.`;if(q.includes('conclus')||q.includes('resultado'))return `${head} Esta prévia não inclui todos os resultados numéricos do artigo. Abra o PDF original e confira a seção Results/Conclusions para evitar interpretações indevidas.`;return `${head} Sobre ${x.author}: ${x.summary} Se você quiser, pergunte especificamente sobre objetivo, desenho, resultados ou aplicabilidade. Esta é uma resposta de demonstração.`}
if(context?.doc){let k=context.doc;let name=({briefing:'briefing',research:'metodologia de pesquisa',draft:'prévia inicial',final:'versão final'})[k];if(q.includes('aprovar'))return `${head} Abra a aba do PDF de ${name}, revise o conteúdo e clique no botão de aprovação. Você também pode registrar comentários antes de aprovar.`;return `${head} O documento de ${name} pode ser lido na própria plataforma e baixado. Use a aba Comentários para deixar uma observação, citando a página e o trecho. Para análise técnica do PDF completo, será necessária a integração de IA documental.`}
if(q.includes('pagamento')||q.includes('financeiro')||q.includes('baixar final')||q.includes('quitação'))return `${head} Na aba Financeiro você confere o saldo. A prévia pode ser editada quando entregue. O trabalho final só pode ser editado, baixado em PDF/Word ou reenviado por e-mail após confirmação do pagamento integral. Informar pagamento não libera automaticamente o arquivo.`;
if(q.includes('humano')||q.includes('atendente'))return `${head} Você pode clicar em “Humano” para abrir um formulário com motivo do contato, observações e anexos. Seu pedido ficará registrado no ticket.`;
if(q.includes('prazo')||q.includes('entrega'))return `${head} O planejamento do briefing tem previsão ilustrativa de 1 dia útil após o envio da ficha. Você acompanha as datas e mudanças em Minha jornada.`;
if(q.includes('artigo')||q.includes('exclus')||q.includes('remo'))return `${head} Em Pesquisa científica, abra cada estudo para conferir PDF, resumo e comentários. Você pode aprovar individualmente ou solicitar exclusão com justificativa. A exclusão só acontece após análise do redator.`;
if(q.includes('ficha')||q.includes('editar'))return `${head} A ficha pode ser editada por até 24 horas após o envio, enquanto o briefing não tiver sido aprovado. Depois da aprovação, fica bloqueada para manter o histórico.`;
if(q.includes('briefing')||q.includes('aprova'))return `${head} No menu Documentos, abra o briefing em PDF, registre comentários ou aprove. Após a aprovação, a pesquisa científica pode ser preparada, e a ficha não poderá mais ser modificada.`;
if(q.includes('áudio')||q.includes('microfone'))return `${head} O botão do microfone tenta converter sua fala em texto, sem salvar um arquivo de áudio. O recurso depende das permissões e suporte do navegador.`;
if(q.includes('ajuste')||q.includes('correç'))return `${head} Os ajustes devem indicar o documento, o trecho e o resultado esperado. Na pesquisa, cada pedido de exclusão é analisado separadamente.`;
if(q.includes('oi')||q.includes('olá')||q.includes('bom dia'))return `${head} Sou o Mark! Posso explicar o fluxo de aprovação, os artigos, os prazos e como encaminhar uma solicitação à equipe.`;
return `${head} Posso ajudar você com ficha, etapas, artigos, aprovações, documentos e contato com a equipe. Para uma resposta especializada sobre evidências, o Hub precisará da integração do Mark com uma IA e os PDFs do seu projeto.`}
function addComment(kind,id,txt){let value={text:txt,by:S.profile.prefix+' '+S.profile.name,at:new Date().toISOString()};if(kind==='article')aState(id).comments.push(value);else S.docComments[id].push(value);log('Comentário de teste salvo',kind==='article'?'Observação sobre artigo '+id+' · somente local':'Observação no documento '+id+' · somente local');toast('Comentário salvo neste navegador. Nenhum redator foi notificado.','success');drawModal()}
function onMarkQuestion(scope,txt){let ctx=scope==='article'?{article:currentModal.id}:{doc:currentModal.key};const id=scope==='article'?currentModal.id:docData(currentModal.key)[3];let key=scope==='article'?'articleQuestions':'docQuestions';if(!S[key][id])S[key][id]=[];let localModal={...currentModal};aiTyping[scope]=true;drawModal();setTimeout(()=>{S[key][id].push({question:txt,answer:markAnswer(txt,ctx)});aiTyping[scope]=false;save();if(currentModal?.kind===localModal.kind&&currentModal.id===localModal.id&&currentModal.key===localModal.key)drawModal()},860)}
async function addFiles(files,type){const list=type==='form'?S.files:type==='chat'?pendingFiles:modalFiles;for(let file of Array.from(files||[])){if(file.size>8*1024*1024){toast('O limite de demonstração é 8 MB por arquivo.','error');continue}let id='f-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),url=URL.createObjectURL(file),record={id,name:file.name,size:file.size,type:file.type};try{await withLocalFiles('readwrite',store=>store.put(file,id));list.push(record);ephemeral.set(id,{url,file})}catch(error){URL.revokeObjectURL(url);console.error('Falha ao armazenar o anexo local.',error);toast('Não foi possível guardar '+file.name+' neste dispositivo.','error')}}save();if(type==='form'||type==='chat')render();else{const x=document.getElementById('human-files-list');if(x)x.textContent=modalFiles.map(f=>f.name).join(' • ')}}
async function fileLink(id){let file=ephemeral.get(id),tab=window.open('about:blank','_blank');if(!tab){toast('Permita a abertura de uma nova aba para visualizar o arquivo.','error');return}try{if(!file){const stored=await withLocalFiles('readonly',store=>store.get(id));if(stored){file={url:URL.createObjectURL(stored),file:stored};ephemeral.set(id,file)}}if(file)tab.location.replace(file.url);else{tab.close();toast('Este arquivo não foi encontrado no armazenamento deste dispositivo.','error')}}catch(error){tab.close();console.error('Falha ao abrir o anexo local.',error);toast('Não foi possível abrir o arquivo salvo neste dispositivo.','error')}}
function newTicketBase(){let open=ticketOpen();if(open){S.activeTicket=open.id;goto('support');toast('Já existe um ticket aberto. Encerre-o antes de iniciar outro.');return}S.ticketCounter++;let id='SUP-2026-'+String(S.ticketCounter).padStart(4,'0');let t=new Date().toISOString();S.tickets.push({id,status:'open',createdAt:t,messages:[{who:'mark',text:'Olá! Um novo ticket foi aberto. Sou o Mark e vou registrar seu contexto. Em que posso ajudar?',at:t}]});S.activeTicket=id;log('Novo ticket de suporte criado',id);goto('support')}
async function sendTicketMessage(text,files=[]){let t=currentTicket();if(!t||t.status!=='open'){toast('Este ticket já foi encerrado.','error');return}if(!text?.trim()&&!files.length)return;t.messages.push({who:'client',text:text.trim(),files:files.map(f=>({id:f.id,name:f.name})),at:new Date().toISOString()});pendingFiles=[];typingTickets[t.id]=true;render();let out=await forward('/api/mark',{event:'support.message',ticketId:t.id,message:text.trim(),files:files.map(f=>({name:f.name,size:f.size})),demo:true});await new Promise(r=>setTimeout(r,1050));let reply=out?.reply||markAnswer(text);let target=S.tickets.find(x=>x.id===t.id);if(target&&target.status==='open')target.messages.push({who:'mark',text:reply,at:new Date().toISOString()});typingTickets[t.id]=false;save();if(S.page==='support')render()}
async function humanRequest(){let category=document.getElementById('human-category')?.value,note=document.getElementById('human-note')?.value.trim();if(!note){toast('Descreva suas observações para encaminhar.','error');return}let t=ticketOpen();if(!t){closeModal();newTicket();t=ticketOpen()}let files=modalFiles.slice();t.subject=category;t.messages.push({who:'client',text:`Solicitação de atendimento humano\nMotivo: ${category}\nObservações: ${note}`,files:files.map(f=>({id:f.id,name:f.name})),at:new Date().toISOString()});t.messages.push({who:'mark',text:'Sua solicitação de atendimento humano foi registrada neste ticket demonstrativo. A equipe só receberá o pedido real quando a integração de suporte estiver configurada.',at:new Date().toISOString()});await forward('/api/support',{event:'support.human_requested',ticketId:t.id,category,observations:note,files:files.map(f=>({name:f.name,size:f.size})),demo:true});log('Atendimento humano solicitado',category+' · '+t.id);closeModal();goto('support');toast('Solicitação registrada.','success')}
function startSpeech(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Seu navegador não disponibiliza transcrição por voz. Use Chrome compatível ou digite.','error');return}if(recording&&recorder){recorder.stop();return}recorder=new SR();recorder.lang='pt-BR';recorder.continuous=false;recorder.interimResults=true;let original=document.getElementById('chat-input')?.value||'';recorder.onresult=(e)=>{let words=Array.from(e.results).map(x=>x[0].transcript).join(' ');let el=document.getElementById('chat-input');if(el)el.value=(original+' '+words).trim()};recorder.onerror=e=>{recording=false;toast('Falha na transcrição: '+e.error,'error');render()};recorder.onend=()=>{recording=false;let el=document.getElementById('chat-input');if(el)el.placeholder='Transcrição pronta. Revise antes de enviar.'};try{recorder.start();recording=true;toast('Microfone ativo apenas para converter fala em texto. A transcrição pode usar serviço do navegador.')}catch{recording=false;toast('Não foi possível iniciar o microfone.','error')}}
// Fullmark Hub 3.1 — extensão demonstrativa de financeiro e editor
I.wallet='<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 10h18M16 15h3"/>';
I.type='<path d="M4 7V4h16v3M12 4v16M8 20h8"/>';
I.mail='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>';
I.credit='<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h5"/>';
I.printer='<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/>';
I.comment='<path d="M21 11.5a8 8 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5A8.5 8.5 0 1 1 21 11.5zM8 10h9M8 14h6"/>';
const money=(c)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format((Number(c)||0)/100);
const isFullyPaid=()=>Number(S.finance?.paidCents||0)>=Number(S.finance?.totalCents||240000);
const balance=()=>Math.max(0,Number(S.finance?.totalCents||240000)-Number(S.finance?.paidCents||0));
const payPct=()=>Math.min(100,Math.round((Number(S.finance?.paidCents||0)/Number(S.finance?.totalCents||240000))*100));
const financeState=()=>isFullyPaid()?'Quitado':Number(S.finance?.paidCents||0)?'Pagamento parcial':'Aguardando pagamento';
const canAccessEditorBase=(key)=>key==='draft'?!!S.draftReady:key==='final'?!!S.finalReady&&isFullyPaid():false;
const readyEditor=(key)=>key==='draft'?!!S.draftReady:!!S.finalReady;
const editorSeed=(key)=>key==='draft'?`<h1>Prévia inicial — projeto acadêmico</h1><p><strong>Documento demonstrativo</strong> · Protocolo ${PROTOCOL}</p><h2>1 INTRODUÇÃO</h2><p>A educação em saúde bucal ocupa um papel relevante na promoção da saúde e na prevenção de agravos. A presente prévia apresenta uma estrutura inicial para discussão, revisão e aperfeiçoamento conjunto entre cliente e redator.</p><p>O desenvolvimento do tema considera aspectos relacionados à prevenção, à orientação dos pacientes e à qualidade das ações educativas.</p><h2>2 OBJETIVOS</h2><p><strong>Objetivo geral:</strong> analisar a contribuição das estratégias de educação em saúde bucal para a prevenção de doenças orais.</p><p><strong>Objetivos específicos:</strong> identificar abordagens educativas descritas na literatura; apresentar aplicações práticas; discutir limitações de implementação.</p><h2>3 METODOLOGIA</h2><p>Texto fictício utilizado exclusivamente para testar o editor do Fullmark Hub. A metodologia científica definitiva será elaborada a partir do protocolo de pesquisa aprovado.</p>`:`<h1>Trabalho final — projeto acadêmico</h1><p><strong>Documento de demonstração</strong> · Protocolo ${PROTOCOL}</p><h2>RESUMO</h2><p>Esta versão ilustra a entrega final de um trabalho acadêmico e permite testar a edição e exportação dos documentos após a confirmação da quitação financeira.</p><h2>1 INTRODUÇÃO</h2><p>A promoção de saúde envolve ações educativas, acompanhamento preventivo e comunicação clara com o público. O texto a seguir é fictício e não representa produção acadêmica validada.</p><h2>2 METODOLOGIA</h2><p>Foi considerado um modelo ilustrativo de revisão bibliográfica para demonstrar as funcionalidades de edição, comentários e histórico de alterações.</p><h2>3 RESULTADOS E DISCUSSÃO</h2><p>O documento de demonstração apresenta seções editáveis, formatação básica, observações vinculadas a trechos e exportação em Word e PDF.</p><h2>4 CONSIDERAÇÕES FINAIS</h2><p>O ambiente demonstra como a experiência Fullmark pode reunir produção, avaliação e entrega em uma interface única.</p>`;
function ensureEditor(key){S.editors ||= {}; if(!S.editors[key])S.editors[key]=editorSeed(key);S.editorComments ||= {draft:[],final:[]};S.editorComments[key] ||= [];}
function cleanEditorHtmlLegacy(html){const t=document.createElement('template');t.innerHTML=String(html||'');const allowed=new Set(['H1','H2','H3','P','DIV','BR','STRONG','B','I','EM','U','S','UL','OL','LI','BLOCKQUOTE','SPAN']);for(const el of [...t.content.querySelectorAll('*')].reverse()){if(!allowed.has(el.tagName)){if(['SCRIPT','STYLE','SVG','IFRAME','OBJECT','IMG','FORM'].includes(el.tagName)){el.remove()}else{el.replaceWith(document.createTextNode(el.textContent||''))}}else for(const att of [...el.attributes])el.removeAttribute(att.name)}return t.innerHTML.slice(0,140000)}
function renderFinancialMini(){return `<div class="financial-mini panel"><div class="finance-badge-icon">${ic('wallet')}</div><div style="flex:1"><div class="finance-mini-label">Situação financeira da sua demanda</div><strong>${esc(financeState())} <span style="font-weight:500;color:#6f87a0">· ${payPct()}% recebido</span></strong><div class="finance-mini-track"><span style="width:${payPct()}%"></span></div></div><button class="btn light small" data-page="finance">Ver financeiro ${ic('external','sm')}</button></div>`}
function financeBase(){const pct=payPct(),b=balance();return `${pageHeader('Controle de pagamentos','Financeiro','Acompanhe o valor contratado, os pagamentos confirmados e as condições de acesso aos arquivos finais.',pill('Ambiente demonstrativo','blue'))}
<div class="finance-hero panel"><div class="finance-hero-text"><div class="eyebrow-light">Situação da demanda · ${PROTOCOL}</div><h2>${isFullyPaid()?'Pagamento concluído.':'Seu pagamento em um só lugar.'}</h2><p>${isFullyPaid()?'A versão final, quando disponibilizada, fica liberada para edição, download e reenvio.':'Você pode acompanhar a entrega final pela plataforma. A edição, o download e o reenvio da versão final serão liberados após a confirmação de 100% do pagamento.'}</p><div class="finance-progress"><div style="width:${pct}%"></div></div><div class="finance-progress-foot"><span>${pct}% confirmado</span><span>${money(S.finance.totalCents)} contratados</span></div></div><div class="finance-total"><div class="light-icon">${ic(isFullyPaid()?'shield':'credit','lg')}</div><span>${isFullyPaid()?'Saldo pendente':'Saldo a pagar'}</span><strong>${money(b)}</strong><small>${isFullyPaid()?'Pagamento integral confirmado':'Aguardando compensação / conferência'}</small></div></div>
<div class="finance-metrics"><div class="glass-metric"><span>Valor contratado</span><strong>${money(S.finance.totalCents)}</strong><small>Exemplo para demonstração</small></div><div class="glass-metric"><span>Total confirmado</span><strong>${money(S.finance.paidCents)}</strong><small>Registrado na simulação</small></div><div class="glass-metric"><span>Situação</span><strong style="font-size:19px">${financeState()}</strong><small>${b?`Saldo de ${money(b)}`:'Sem saldo pendente'}</small></div></div>
<div class="grid two finance-bottom"><section class="panel panel-pad"><div class="panel-head"><h2>Movimentações financeiras</h2>${pill('Histórico','blue')}</div><div class="finance-line"><div class="finance-line-icon ${S.finance.paidCents?'paid':'pending'}">${ic(S.finance.paidCents?'check':'clock')}</div><div style="flex:1"><strong>${S.finance.paidCents?'Pagamento de entrada':'Nenhum pagamento confirmado'}</strong><small>${S.finance.paidCents?'Pagamento demonstrativo confirmado':'Aguardando primeiro pagamento'}</small></div><strong>${money(Math.min(S.finance.paidCents,120000))}</strong></div><div class="finance-line"><div class="finance-line-icon ${b?'pending':'paid'}">${ic(b?'clock':'check')}</div><div style="flex:1"><strong>${b?'Saldo contratual':'Pagamento integral'}</strong><small>${b?'Aguardando confirmação da diferença':'Quitação registrada'}</small></div><strong>${money(b||Math.max(0,S.finance.paidCents-120000))}</strong></div>${(S.finance.proofs||[]).map(p=>`<div class="proof-item"><span>${ic('file','sm')}</span><div><b>Comprovante enviado para conferência</b><small>${formatDate(p.at)} · ${esc(p.method)} · ${esc(p.reference||'Sem identificador')}${p.fileName?' · '+esc(p.fileName):''}</small></div>${pill(p.status==='approved'?'Aprovado':'Em análise',p.status==='approved'?'green':'amber')}</div>`).join('')}<div class="divider"></div><div class="hint ${b?'amber':'green'}">${b?'Informar um pagamento não libera o arquivo automaticamente. A equipe precisa confirmar o recebimento.':'Pagamento integral confirmado. O desbloqueio dos recursos da versão final é automático no cenário demonstrativo.'}</div><div class="doc-actions" style="margin-top:15px">${b?`<button class="btn" data-action="payment-claim">${ic('paperclip','sm')} Informar que paguei</button>`:pill('Quitação confirmada','green')}<button class="btn white" data-page="documents">${ic('folder','sm')} Ver documentos</button></div></section>
<section class="panel panel-pad"><div class="panel-head"><h2>Permissões de acesso</h2>${ic('shield')}</div><div class="access-row"><span class="access-icon allowed">${ic('check')}</span><div><strong>Prévia inicial</strong><small>Editar, comentar, baixar PDF/Word e solicitar reenvio quando disponível.</small></div>${pill('Liberada por etapa','green')}</div><div class="access-row"><span class="access-icon ${isFullyPaid()?'allowed':'restricted'}">${ic(isFullyPaid()?'check':'lock')}</span><div><strong>Trabalho final</strong><small>${isFullyPaid()?'Edição, exportação e reenvio liberados após a entrega.':'Visualização na plataforma após a entrega. Edição e downloads bloqueados.'}</small></div>${pill(isFullyPaid()?'Quitado':'Requer 100%',isFullyPaid()?'green':'amber')}</div><div class="divider"></div><div class="finance-note">${ic('info','sm')} A confirmação de pagamento precisa ser feita pela equipe. Nesta prévia, use os cenários abaixo para testar os estados sem cobranças reais.</div></section></div>
<section class="test-lab panel panel-pad"><div class="panel-head"><div><div class="kicker">Laboratório de demonstração</div><h2>Cenários para testar o bloqueio financeiro</h2><p class="muted small" style="margin:5px 0 0">Controles exclusivos deste protótipo. Não aparecem para o cliente na produção.</p></div>${pill('Modo teste','blue')}</div><div class="scenario-grid"><button class="scenario ${pct===0?'chosen':''}" data-action="finance-scenario" data-level="0"><span class="scenario-icon">${ic('clock')}</span><strong>0% pago</strong><small>Saldo integral. Final somente visualizável.</small></button><button class="scenario ${pct===50?'chosen':''}" data-action="finance-scenario" data-level="50"><span class="scenario-icon">${ic('credit')}</span><strong>50% pago</strong><small>Prévia liberada. Final sem download.</small></button><button class="scenario ${pct===100?'chosen':''}" data-action="finance-scenario" data-level="100"><span class="scenario-icon">${ic('shield')}</span><strong>100% pago</strong><small>Final liberado após entrega.</small></button></div><div class="lab-actions"><button class="btn light small" data-action="demo-unlock-documents">${ic('refresh','sm')} Simular prévia e final disponíveis</button>${(S.finance.proofs||[]).some(p=>p.status==='pending')?`<button class="btn success small" data-action="payment-approve">${ic('check','sm')} Simular confirmação da equipe</button>`:''}<button class="btn white small" data-page="editor">${ic('type','sm')} Testar editor</button></div></section>`}
function editorLegacy(){
 const key=S.editorKey==='final'?'final':'draft';ensureEditor(key);
 const allowed=canAccessEditor(key),ready=readyEditor(key);
 const list=S.editorComments[key]||[];
 let out=pageHeader('Workspace documental','Editor de textos','Revise o documento, adicione comentários vinculados a trechos e exporte suas versões.',pill('Autossalvamento local','blue'));
 out+=`<div class="editor-document-tabs">
 <button class="doc-switch ${key==='draft'?'on':''}" data-action="editor-switch" data-key="draft"><span>${ic('file')}</span><span><strong>Prévia inicial</strong><small>${S.draftReady?'Documento disponível':'Aguardando produção'}</small></span>${S.draftReady?ic('check','sm'):ic('lock','sm')}</button>
 <button class="doc-switch ${key==='final'?'on':''}" data-action="editor-switch" data-key="final"><span>${ic(isFullyPaid()?'shield':'lock')}</span><span><strong>Trabalho final</strong><small>${!S.finalReady?'Aguardando produção':isFullyPaid()?'Edição liberada':'Somente visualização · pendência financeira'}</small></span>${S.finalReady?ic('eye','sm'):ic('lock','sm')}</button></div>`;
 if(!ready) return out+`<div class="panel panel-pad editor-locked"><div class="editor-locked-icon">${ic('clock','lg')}</div><h2>Documento ainda não disponibilizado</h2><p>Aguarde a conclusão da etapa anterior ou use a simulação de entrega no menu Minha jornada.</p><button class="btn" data-page="journey">Acompanhar etapas</button> <button class="btn white" data-page="finance">Testar cenários</button></div>`;
 const toolbar=allowed?`<div class="editor-toolbar" role="toolbar" aria-label="Formatação do documento">
  <div class="toolbar-group"><button title="Negrito" data-action="editor-command" data-cmd="bold"><b>B</b></button><button title="Itálico" data-action="editor-command" data-cmd="italic"><i>I</i></button><button title="Sublinhado" data-action="editor-command" data-cmd="underline"><u>U</u></button></div>
  <div class="toolbar-group"><button data-action="editor-command" data-cmd="formatBlock" data-val="h2" title="Título da seção">H₂</button><button data-action="editor-command" data-cmd="formatBlock" data-val="p" title="Parágrafo">¶</button><button data-action="editor-command" data-cmd="insertUnorderedList" title="Marcadores">☷</button><button data-action="editor-command" data-cmd="insertOrderedList" title="Numeração">≡</button></div>
  <div class="toolbar-group"><button data-action="editor-command" data-cmd="undo" title="Desfazer">↶</button><button data-action="editor-command" data-cmd="redo" title="Refazer">↷</button></div><button class="toolbar-comment" data-action="editor-add-comment">${ic('comment','sm')} Comentar trecho</button></div>`:
  `<div class="read-banner">${ic('lock','sm')} Você pode visualizar o trabalho final. Para editar, baixar ou solicitar reenvio, é preciso confirmar o pagamento integral. <button class="link-btn" data-page="finance">Consultar financeiro →</button></div>`;
 const paper=`<div class="paper-stage"><div class="paper ${allowed?'':'paper-preview'}" ${allowed?`contenteditable="true" spellcheck="true" id="doc-editor" data-editor-key="${key}" aria-label="Editor do documento"`:`id="doc-readonly" aria-label="Pré-visualização do trabalho final"`}>${S.editors[key]}</div>${!allowed?'<div class="preview-watermark" aria-hidden="true">PRÉ-VISUALIZAÇÃO · PAGAMENTO PENDENTE</div>':''}</div>`;
 const main=`<section class="editor-main panel"><div class="editor-topline"><div><span class="doc-indicator"></span><strong>${key==='draft'?'Prévia inicial':'Versão final'}</strong><small> · ${PROTOCOL} · documento demonstrativo</small></div>${allowed?pill('Alterações locais','green'):pill('Acesso restrito','amber')}</div>${toolbar}${paper}<div class="editor-bottom"><span id="editor-save-indicator">${allowed?'Salvo no navegador · não altera o original':'Somente leitura'}</span><span>${key==='final'?'Trabalho final':'Prévia inicial'} · Fullmark</span></div></section>`;
 const threads=list.length?list.map((c,i)=>{
   const replies=(c.replies||[]).map(r=>`<div class="thread-reply"><strong>${esc(r.by)}</strong><p>${esc(r.text)}</p></div>`).join('');
   return `<article class="text-thread"><div class="thread-head"><span class="thread-dot">${i+1}</span><strong>${esc(c.by)}</strong><small>${formatDate(c.at)}</small></div><button class="thread-quote" data-action="editor-focus-comment" data-index="${i}" title="Localizar no texto">${ic('external','sm')} “${esc(c.quote||'Comentário geral')}”</button><p>${esc(c.text)}</p>${replies}<button class="thread-reply-btn" data-action="editor-reply" data-index="${i}">${ic('message','sm')} Responder</button></article>`;
 }).join(''):`<div class="empty-threads"><div>${ic('comment','lg')}</div><b>Ainda sem comentários</b><span>Suas observações e respostas do redator aparecem aqui.</span></div>`;
 const disabled=allowed?'':'disabled title="Requer quitação do contrato"';
 const inspector=`<aside class="editor-inspector panel"><div class="inspector-top"><span class="kicker">Revisão colaborativa</span><h3>Comentários <span class="comment-count">${list.length}</span></h3><p>Selecione um trecho e clique em <b>Comentar trecho</b> para registrar sua observação.</p></div>
 ${allowed?`<button class="btn light full" data-action="editor-add-comment">${ic('plus','sm')} Novo comentário</button>`:''}
 <div class="thread-list">${threads}</div>
 <div class="inspector-export"><div class="kicker">Exportar e compartilhar</div><div class="export-buttons">
 <button class="btn white small" data-action="editor-export-word" ${disabled}>${ic('file','sm')} Word .docx</button>
 <button class="btn white small" data-action="editor-export-pdf" ${disabled}>${ic('printer','sm')} PDF</button>
 <button class="btn white small" data-action="editor-export-txt" ${disabled}>${ic('download','sm')} Texto</button>
 <button class="btn white small" data-action="editor-email" ${disabled}>${ic('mail','sm')} Reenviar e-mail</button></div>
 ${allowed?'<small>Os arquivos refletem a versão editada nesta sessão. O e-mail é simulado.</small>':`<div class="hint amber">${ic('lock','sm')} Exportações bloqueadas até o pagamento de 100%.</div>`}</div></aside>`;
 return out+`<div class="workspace ${allowed?'':'workspace-restricted'}">${main}${inspector}</div>`;
}
function editorTextLegacy(key){
 ensureEditor(key);
 const div=document.createElement('div');div.innerHTML=cleanEditorHtml(S.editors[key]);
 const blocks=[];
 for(const node of div.childNodes){
  if(node.nodeType===3){const t=node.textContent.trim();if(t)blocks.push(t);continue}
  if(node.nodeType!==1)continue;
  if(['UL','OL'].includes(node.tagName)){
    [...node.querySelectorAll('li')].forEach((li,i)=>blocks.push((node.tagName==='OL'?String(i+1)+'. ':'• ')+(li.innerText||li.textContent||'').trim()));
  } else if(node.tagName==='BR')blocks.push('');
  else blocks.push((node.innerText||node.textContent||'').replace(/\u00a0/g,' ').trim());
 }
 return blocks.join('\n\n').trim()||(div.innerText||div.textContent||'').trim();
}
function safeFilename(key){return `Fullmark_${key==='draft'?'Previa_Inicial':'Trabalho_Final'}_${PROTOCOL}`.replace(/[^a-zA-Z0-9_\-]/g,'_')}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)}
function xmlEsc(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]))}
function zipStore(files){const enc=new TextEncoder(),parts=[],cdir=[];let pos=0;function crcu8(bytes){let c=0xffffffff;for(let v of bytes){c^=v;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}function u16(v){let a=new Uint8Array(2);new DataView(a.buffer).setUint16(0,v,true);return a}function u32(v){let a=new Uint8Array(4);new DataView(a.buffer).setUint32(0,v>>>0,true);return a}for(const [name,value] of Object.entries(files)){const n=enc.encode(name),b=enc.encode(value),crc=crcu8(b),offset=pos;const local=[u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(b.length),u32(b.length),u16(n.length),u16(0),n,b];parts.push(...local);pos+=local.reduce((sum,a)=>sum+a.length,0);const cent=[u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(b.length),u32(b.length),u16(n.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),n];cdir.push(...cent)}const start=pos;parts.push(...cdir);pos+=cdir.reduce((sum,a)=>sum+a.length,0);parts.push(u32(0x06054b50),u16(0),u16(0),u16(Object.keys(files).length),u16(Object.keys(files).length),u32(pos-start),u32(start),u16(0));return new Blob(parts,{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function exportDocxLegacy(key){
 ensureEditor(key);
 const container=document.createElement('div');container.innerHTML=cleanEditorHtml(S.editors[key]);
 const runs=(n,flags={bold:false,italic:false,underline:false},size=24)=>{
  if(n.nodeType===3){let t=n.nodeValue||'';if(!t)return '';return `<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="${size}"/>${flags.bold?'<w:b/>':''}${flags.italic?'<w:i/>':''}${flags.underline?'<w:u w:val="single"/>':''}</w:rPr><w:t xml:space="preserve">${xmlEsc(t)}</w:t></w:r>`}
  if(n.nodeType!==1)return '';
  if(n.tagName==='BR')return '<w:r><w:br/></w:r>';
  const f={bold:flags.bold||['STRONG','B'].includes(n.tagName),italic:flags.italic||['EM','I'].includes(n.tagName),underline:flags.underline||n.tagName==='U'};
  return [...n.childNodes].map(ch=>runs(ch,f,size)).join('');
 };
 const para=(node)=>{
  const tag=node.nodeType===1?node.tagName:'P';const heading=tag==='H1'||tag==='H2'||tag==='H3';const size=tag==='H1'?32:tag==='H2'?28:heading?26:24;
  const style=heading?`<w:pPr><w:spacing w:before="300" w:after="180"/><w:keepNext/></w:pPr>`:`<w:pPr><w:spacing w:after="160" w:line="360" w:lineRule="auto"/></w:pPr>`;
  return `<w:p>${style}${runs(node,{bold:heading,italic:false,underline:false},size)}</w:p>`;
 };
 let ps=[];
 for(const n of container.childNodes){
  if(n.nodeType===3 && !n.nodeValue?.trim())continue;
  if(n.nodeType===1 && ['UL','OL'].includes(n.tagName)){
    [...n.querySelectorAll('li')].forEach((li,i)=>ps.push(`<w:p><w:r><w:t>${n.tagName==='OL'?String(i+1)+'.':'•'} </w:t></w:r>${runs(li)}</w:p>`));
  }else ps.push(para(n));
 }
 if(!ps.length)ps=['<w:p><w:r><w:t></w:t></w:r></w:p>'];
 const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${ps.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`;
 const files={
 '[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 '_rels/.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':doc
 };
 downloadBlob(zipStore(files),safeFilename(key)+'.docx');
 log('Arquivo Word exportado',key==='draft'?'Prévia inicial':'Trabalho final');
}
function exportPdf(key){let source=editorText(key).replace(/\r/g,'');const raw=source.split('\n');const lines=[];for(const part of raw){if(!part.trim()){lines.push('');continue}const words=part.split(/\s+/);let line='';for(const word of words){if((line+' '+word).length>87){if(line)lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line)}const perPage=47,pages=[];for(let i=0;i<lines.length;i+=perPage)pages.push(lines.slice(i,i+perPage));if(!pages.length)pages.push(['']);const cp=s=>String(s).replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/…/g,'...').replace(/[^\x00-\xFF]/g,'?').replace(/[\\()]/g,'\\$&');const objs=[];const add=s=>(objs.push(s),objs.length);const cat=add(''),tree=add(''),f=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),fb=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');const ids=[];pages.forEach((page,pi)=>{let stream=`BT /F2 10 Tf 60 788 Td (${cp('FULLMARK  |  DOCUMENTO EDITADO  |  '+PROTOCOL)}) Tj ET\n`;let y=744;page.forEach((line,i)=>{let heading=/^(\d+[ .]|RESUMO|INTRODUÇÃO|METODOLOGIA|OBJETIVOS|CONCLUS)/i.test(line.trim())&&line.length<68;stream+=`BT /${heading?'F2':'F1'} ${heading?'12':'11'} Tf 60 ${y} Td (${cp(line)}) Tj ET\n`;y-=17});stream+=`BT /F1 9 Tf 60 46 Td (${cp('Fullmark Hub | pagina '+(pi+1)+' de '+pages.length+' | demonstracao')}) Tj ET\n`;const content=add(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`),pg=add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${f} 0 R /F2 ${fb} 0 R >> >> /Contents ${content} 0 R >>`);ids.push(pg)});objs[cat-1]=`<< /Type /Catalog /Pages ${tree} 0 R >>`;objs[tree-1]=`<< /Type /Pages /Kids [${ids.map(i=>i+' 0 R').join(' ')}] /Count ${ids.length} >>`;let out='%PDF-1.4\n%âãÏÓ\n',offsets=[0];objs.forEach((obj,i)=>{offsets.push(out.length);out+=`${i+1} 0 obj\n${obj}\nendobj\n`});const xref=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`;for(let i=1;i<offsets.length;i++)out+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';out+=`trailer\n<< /Size ${objs.length+1} /Root ${cat} 0 R >>\nstartxref\n${xref}\n%%EOF`;downloadBlob(new Blob([Uint8Array.from(out,c=>c.charCodeAt(0)&255)],{type:'application/pdf'}),safeFilename(key)+'.pdf');log('Arquivo PDF exportado',key==='draft'?'Prévia inicial':'Trabalho final')}
function downloadTxt(key){downloadBlob(new Blob([editorText(key)],{type:'text/plain;charset=utf-8'}),safeFilename(key)+'.txt');log('Arquivo texto exportado',key==='draft'?'Prévia inicial':'Trabalho final')}
function askEditorComment(){let k=S.editorKey;if(!canAccessEditor(k)){toast('A edição e os comentários neste documento dependem da liberação financeira.','error');return}let selection=window.getSelection();let quote=String(selection?.toString()||'').trim().slice(0,260);modOpen({kind:'editor-comment',key:k,quote})}
function restoreEditorFocus(index){const k=S.editorKey,c=S.editorComments[k]?.[index];if(!c?.quote)return;const el=document.getElementById('doc-editor');if(!el)return;const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode,j=n.textContent.toLocaleLowerCase('pt-BR').indexOf(c.quote.toLocaleLowerCase('pt-BR'));if(j!==-1){const r=document.createRange();r.setStart(n,j);r.setEnd(n,j+c.quote.length);const s=window.getSelection();s.removeAllRanges();s.addRange(r);n.parentElement?.scrollIntoView({behavior:'smooth',block:'center'});return}}toast('Trecho modificado. O comentário permanece no histórico.')}
function draw31Modal(m){if(m.kind==='payment-claim'){modalFrame('Simular comprovante',`<div class="hint amber"><b>Somente demonstração.</b> Não envie dados bancários nem comprovante real. A simulação fica neste navegador; nenhuma equipe recebe ou confere pagamentos.</div><div class="field-row" style="margin-top:15px"><div class="field"><label for="claim-value">Valor fictício</label><input id="claim-value" type="number" step="0.01" min="0.01" value="${(balance()/100).toFixed(2)}"></div><div class="field"><label for="claim-method">Meio (simulado)</label><select id="claim-method"><option>Pix (teste)</option><option>Transferência (teste)</option><option>Cartão (teste)</option><option>Boleto (teste)</option><option>Outro (teste)</option></select></div></div><div class="field"><label for="claim-ref">Referência fictícia (opcional)</label><input id="claim-ref" placeholder="Ex.: TESTE-123"></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="confirm-payment-claim">Registrar simulação</button>`);return true}
if(m.kind==='editor-comment'){modalFrame('Comentar documento',`<div class="hint">${m.quote?`<strong>Trecho selecionado</strong><p style="margin:5px 0 0">“${esc(m.quote)}”</p>`:'Nenhum trecho foi selecionado. Seu comentário será registrado como observação geral no documento.'}</div><div class="field" style="margin-top:15px"><label>Comentário para o redator *</label><textarea id="editor-comment-text" placeholder="Descreva sua dúvida, correção ou sugestão..." required></textarea></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="editor-comment-confirm">Publicar comentário</button>`);return true}
if(m.kind==='editor-reply'){let c=S.editorComments[m.key]?.[m.index];modalFrame('Responder comentário',`<div class="hint"><b>${esc(c?.by||'Cliente')}</b><p>${esc(c?.text||'')}</p></div><div class="field" style="margin-top:14px"><label>Sua resposta *</label><textarea id="editor-reply-text" placeholder="Escreva sua resposta para continuar a conversa sobre este trecho."></textarea></div><p class="subtle">As mensagens são demonstrativas, sem envio real ao redator.</p>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="editor-reply-confirm">Responder</button>`);return true}
if(m.kind==='email-resend'){modalFrame('Solicitar reenvio por e-mail',`<div class="hint">O documento <b>${m.key==='draft'?'Prévia inicial':'Trabalho final'}</b> será encaminhado ao endereço cadastrado quando a integração de e-mails estiver configurada. No HTML local, esta ação registra apenas uma solicitação de teste.</div><div class="field" style="margin-top:17px"><label>Destinatário</label><input id="resend-email" type="email" value="${esc(S.profile.email)}" required></div><div class="field"><label>Formato desejado</label><select id="resend-format"><option value="both">PDF + Word</option><option value="pdf">Somente PDF</option><option value="docx">Somente Word</option></select></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-action="email-resend-confirm">Registrar solicitação de envio</button>`);return true}return false}
function handle31Action(act,el){const k=S.editorKey==='final'?'final':'draft';if(act==='finance-scenario'){const level=Number(el.dataset.level);S.finance.paidCents=Math.round(S.finance.totalCents*level/100);S.finance.scenario=level;log('Cenário financeiro alterado',level+'% pago (modo de teste)');render();toast('Cenário de '+level+'% aplicado.','success');return true}
if(act==='demo-unlock-documents'){S.sent=true;S.submittedAt ||= new Date().toISOString();S.briefReady=true;S.briefApproved=true;S.researchReady=true;S.methodApproved=true;S.researchApproved=true;S.draftReady=true;S.draftApproved=true;S.finalReady=true;S.finalApproved=false;A.forEach(x=>{if(aState(x.id).status==='pending')aState(x.id).status='approved'});log('Entregas demonstrativas liberadas','Prévia e versão final disponíveis para teste financeiro.');render();toast('Prévia e versão final disponíveis.','success');return true}
if(act==='payment-claim'){modOpen({kind:'payment-claim'});return true}
if(act==='confirm-payment-claim'){let amount=Number(document.getElementById('claim-value')?.value),method=document.getElementById('claim-method')?.value,reference=document.getElementById('claim-ref')?.value.trim();if(!(amount>0)){toast('Informe um valor de teste válido.','error');return true}S.finance.proofs ||= [];S.finance.proofs.push({id:Date.now().toString(36),amountCents:Math.round(amount*100),method,reference,fileName:'',at:new Date().toISOString(),status:'pending'});log('Simulação de pagamento registrada',`${money(Math.round(amount*100))} · ${method} · salva apenas neste navegador`);closeModal();render();toast('Simulação salva localmente. Nenhum pagamento foi verificado ou liberado.','success');return true}
if(act==='payment-approve'){const p=[...(S.finance.proofs||[])].reverse().find(x=>x.status==='pending');if(!p){toast('Não existe comprovante pendente.');return true}p.status='approved';S.finance.paidCents=Math.min(S.finance.totalCents,S.finance.paidCents+p.amountCents);log('Confirmação da equipe simulada','Pagamento validado em cenário demonstrativo.');render();toast('Confirmação de pagamento simulada.','success');return true}
if(act==='editor-open'){const key=el.dataset.key;if(!readyEditor(key)){toast('O documento ainda não foi disponibilizado.','error');return true}S.editorKey=key;goto('editor');return true}
if(act==='editor-switch'){S.editorKey=el.dataset.key;render();return true}
if(act==='editor-command'){if(!canAccessEditor(k))return true;const cmd=el.dataset.cmd,val=el.dataset.val||null;document.execCommand(cmd,false,val);const e=document.getElementById('doc-editor');if(e){S.editors[k]=cleanEditorHtml(e.innerHTML);save();e.focus()}return true}
if(act==='editor-add-comment'){askEditorComment();return true}
if(act==='editor-comment-confirm'){const txt=document.getElementById('editor-comment-text')?.value.trim();if(!txt||txt.length<3){toast('Escreva seu comentário.','error');return true}const key=currentModal?.key;if(!canAccessEditor(key)){toast('Acesso bloqueado.','error');return true}ensureEditor(key);S.editorComments[key].push({id:'c'+Date.now(),quote:currentModal.quote,text:txt,by:S.profile.prefix+' '+S.profile.name,at:new Date().toISOString(),replies:[]});log('Comentário publicado no editor',key==='draft'?'Prévia inicial':'Trabalho final');closeModal();render();toast('Comentário vinculado ao documento.','success');return true}
if(act==='editor-reply'){modOpen({kind:'editor-reply',key:k,index:Number(el.dataset.index)});return true}
if(act==='editor-reply-confirm'){let txt=document.getElementById('editor-reply-text')?.value.trim(),m=currentModal;if(!txt){toast('Escreva sua resposta.','error');return true}let c=S.editorComments[m.key]?.[m.index];if(c){c.replies ||= [];c.replies.push({by:S.profile.prefix+' '+S.profile.name,text:txt,at:new Date().toISOString()});log('Resposta a comentário do editor','Documento '+m.key)}closeModal();render();toast('Resposta registrada.','success');return true}
if(act==='editor-focus-comment'){restoreEditorFocus(Number(el.dataset.index));return true}
if(['editor-export-word','editor-export-pdf','editor-export-txt','editor-email'].includes(act)){if(!canAccessEditor(k)){toast('Acesso bloqueado: é necessário quitar o trabalho final.','error');return true}if(act==='editor-export-word')exportDocx(k);if(act==='editor-export-pdf')exportPdf(k);if(act==='editor-export-txt')downloadTxt(k);if(act==='editor-email')modOpen({kind:'email-resend',key:k});return true}
if(act==='email-resend-confirm'){let addr=document.getElementById('resend-email')?.value.trim(),format=document.getElementById('resend-format')?.value,key=currentModal.key;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(addr)){toast('Informe um e-mail válido.','error');return true}if(!canAccessEditor(key)){toast('Acesso financeiro não autorizado.','error');return true}S.emailRequests ||= [];S.emailRequests.push({key,addr,format,at:new Date().toISOString(),status:'demo_not_sent'});log('Solicitação demonstrativa de reenvio',`${key==='draft'?'Prévia':'Final'} · ${addr} · nenhum e-mail real enviado`);closeModal();toast('Solicitação registrada no teste. Nenhum e-mail real foi enviado.','success');return true}return false}

const root=document;
root.addEventListener('click',async e=>{
const el=e.target.closest('button,a[data-page],[data-action],[data-page]');if(!el)return;
const page=el.dataset.page;if(page){if(el.closest('#modal-root'))closeModal();goto(page);return}
const act=el.dataset.action;if(!act)return;if(handle31Action(act,el))return;
if(act==='modal-overlay'&&e.target!==el)return;
let id=el.dataset.id,key=el.dataset.key;
switch(act){
case 'menu':sidebarOpen=!sidebarOpen;render();break;
case 'sidebar-collapse':S.sidebarCollapsed=!S.sidebarCollapsed;render();break;
case 'profile':profileOpen=!profileOpen;notifyOpen=false;render();break;
case 'notifications':notifyOpen=!notifyOpen;profileOpen=false;S.notifRead=true;render();break;
case 'profile-edit':profileOpen=false;modOpen({kind:'profile'});render();break;
case 'profile-photo':profileOpen=false;modOpen({kind:'photo'});render();break;
case 'profile-save':{
let nm=document.getElementById('profile-name')?.value.trim(),email=document.getElementById('profile-email')?.value.trim();if(!nm||!/^\S+@\S+\.\S+$/.test(email)){toast('Informe nome e e-mail válidos.','error');return}S.profile={name:nm,email,prefix:document.getElementById('profile-prefix').value,phone:document.getElementById('profile-phone').value};log('Perfil atualizado','Dados de demonstração alterados.');closeModal();render();toast('Perfil atualizado.','success');break}
case 'logout':S.logged=false;profileOpen=false;render();break;
case 'reset':modOpen({kind:'simple',title:'Reiniciar demonstração?',html:'<p>Todos os dados demonstrativos de formulários, aprovações, comentários e tickets serão restaurados.</p>',footer:`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn danger" data-action="reset-confirm">Reiniciar</button>`});profileOpen=false;break;
case 'reset-confirm':ephemeral.forEach(v=>URL.revokeObjectURL(v.url));ephemeral.clear();withLocalFiles('readwrite',store=>store.clear()).catch(error=>{console.error('Falha ao apagar anexos locais.',error);toast('Não foi possível apagar os anexos deste dispositivo.','error')});S=fresh();S.logged=true;profilePhoto=null;closeModal();goto('home');toast('Demonstração reiniciada.','success');break;
case 'simulate':simulate();break;
case 'timeline':stageHistory(key);break;
case 'toggle-section':S.sections[key]=S.sections[key]===false?true:false;render();break;
case 'open-doc':{let ready=key==='briefing'?S.briefReady:key==='research'?S.researchReady:key==='draft'?S.draftReady:S.finalReady;if(!ready){toast('Documento ainda bloqueado.','error');return}modOpen({kind:'doc',key,tab:'pdf'});break}
case 'article-detail':modOpen({kind:'article',id,tab:el.dataset.tab||'pdf',local:false});break;
case 'article-local':if(currentModal?.kind==='article'){currentModal.local=!currentModal.local;drawModal()}break;
case 'modal-tab':if(currentModal){currentModal.tab=el.dataset.tab;drawModal()}break;
case 'modal-close':case 'modal-overlay':closeModal();break;
case 'request-doc-adjust':modOpen({kind:'adjust',key});break;
case 'confirm-doc-adjust':{let text=document.getElementById('doc-adjust-text')?.value.trim();if(!text||text.length<12){toast('Detalhe o ajuste com pelo menos 12 caracteres.','error');return}let d=docData(key);S.docComments[d[3]].push({text:'SOLICITAÇÃO DE AJUSTES — '+text,by:S.profile.prefix+' '+S.profile.name,at:new Date().toISOString()});log('Simulação de ajuste salva em '+d[0],text+' · somente local');await forward('/api/events',{event:'document.revision_requested',document:key,reason:text,demo:true});closeModal();goto('documents');toast('Simulação salva neste navegador. Nenhum redator foi notificado.','success');break}
case 'approve-brief':approve('brief');break;
case 'approve-method':approve('method');break;
case 'approve-research':approve('research');break;
case 'approve-draft':approve('draft');break;
case 'approve-final':approve('final');break;
case 'approve-article':{
if(S.researchApproved){toast('A pesquisa já foi consolidada.','error');return}let st=aState(id);if(st.status==='removal_requested'||st.status==='removed'){toast('Esta solicitação está sob responsabilidade do redator.','error');return}st.status='approved';st.writerNote='';log('Artigo aprovado',A.find(a=>a.id===id)?.author);if(currentModal?.kind==='article')drawModal();render();toast('Artigo aprovado individualmente.','success');break}
case 'undo-approve':if(!S.researchApproved){aState(id).status='pending';log('Aprovação de artigo reaberta',A.find(a=>a.id===id)?.author);render();}break;
case 'remove-request':if(S.researchApproved){toast('Pesquisa já concluída.','error');return}modOpen({kind:'remove',id});break;
case 'confirm-removal':{
let detail=document.getElementById('remove-detail')?.value.trim(),reason=document.getElementById('remove-reason')?.value;if(!detail||detail.length<12){toast('Descreva a justificativa com pelo menos 12 caracteres.','error');return}let st=aState(id);st.status='removal_requested';st.reason=`${reason}: ${detail}`;st.writerNote='Aguardando análise simulada (somente local).';log('Simulação de exclusão salva',`${A.find(a=>a.id===id)?.author}: ${st.reason} · não enviada`);await forward('/api/events',{event:'research.article_removal_requested',articleId:id,reason:st.reason,demo:true});closeModal();goto('research');toast('Solicitação fictícia salva localmente; nenhum redator foi notificado.','success');break}
case 'writer-review':if(aState(id).status==='removal_requested')modOpen({kind:'writer',id});break;
case 'writer-deny':case 'writer-accept':{
let st=aState(id),note=document.getElementById('writer-note')?.value.trim();if(!note){toast('Registre uma observação do redator.','error');return}
if(act==='writer-accept'){st.status='removed';st.writerNote='Exclusão aprovada pelo redator: '+note;log('Exclusão de artigo autorizada pelo redator',A.find(a=>a.id===id)?.author+' • '+note)}
else{st.status='denied';st.writerNote='Exclusão não autorizada pelo redator: '+note;log('Exclusão de artigo recusada',A.find(a=>a.id===id)?.author+' • '+note)}
closeModal();goto('research');toast('Parecer do redator registrado na simulação.','success');break}
case 'form-back':S.formStep=Math.max(0,S.formStep-1);render();break;
case 'edit-form':if(!canEdit()){toast('Edição indisponível após aprovação ou fim do prazo.','error');return}S.editing=true;S.formStep=0;render();break;
case 'pick-form-file':document.getElementById('form-files')?.click();break;
case 'pick-human-file':document.getElementById('human-files')?.click();break;
case 'attach-chat':document.getElementById('chat-files-input')?.click();break;
case 'view-blob':fileLink(id);break;
case 'remove-form-file':{if(S.files.some(f=>f.id===id)){S.files=S.files.filter(f=>f.id!==id);}pendingFiles=pendingFiles.filter(f=>f.id!==id);let blob=ephemeral.get(id);if(blob){URL.revokeObjectURL(blob.url);ephemeral.delete(id)}withLocalFiles('readwrite',store=>store.delete(id)).catch(error=>{console.error('Falha ao remover anexo local.',error);toast('Não foi possível apagar o anexo deste dispositivo.','error')});render();break}
case 'human':modOpen({kind:'human'});break;
case 'confirm-human':await humanRequest();break;
case 'whatsapp':modOpen({kind:'simple',title:'Atendimento por WhatsApp',html:`<div class="hint">O WhatsApp pode ser integrado ao canal oficial da Fullmark após validação do número e regras de atendimento. Nesta prévia, o suporte começa pelo Mark, com possibilidade de escalonamento humano.</div>`,footer:`<button class="btn white" data-action="modal-close">Fechar</button><button class="btn" data-page="support">${ic('message','sm')} Abrir suporte</button>`});break;
case 'quick-chat':if(el.dataset.value==='Falar com humano')modOpen({kind:'human'});else sendTicketMessage(el.dataset.value);break;
case 'select-ticket':S.activeTicket=id;goto('support');break;
case 'new-ticket':newTicket();break;
case 'end-ticket':{let t=currentTicket();if(t?.status==='open')modOpen({kind:'simple',title:'Encerrar este ticket?',html:`<div class="hint amber">O ticket <b>${esc(t.id)}</b> ficará no histórico para consulta, mas não aceitará novas mensagens. Para retomar a conversa, será necessário abrir outro ticket.</div>`,footer:`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn danger" data-action="confirm-end-ticket">Encerrar ticket</button>`});break}
case 'confirm-end-ticket':{let t=currentTicket();if(t){t.status='closed';t.closedAt=new Date().toISOString();log('Ticket de suporte encerrado',t.id)}closeModal();goto('support');toast('Ticket encerrado e arquivado no histórico.','success');break}
case 'speech':startSpeech();break;
case 'field-ai':{let fields={name:'O nome será utilizado no cadastro e como referência nos documentos.',cpf:'O CPF não precisa ser testado aqui. No produto real, ele deverá ser armazenado com controles de acesso e base legal.',email:'E-mail usado para informações e autenticação no sistema real.',university:'Informe a instituição de ensino de acordo com as regras acadêmicas.',area:'Escolha a área que corresponde ao curso ou tema central.',level:'Escolha graduação, especialização, mestrado ou doutorado, conforme o contrato.',kind:'Defina o entregável acadêmico: TCC, artigo, tese, dissertação ou projeto.',research:'Escolha o delineamento de pesquisa mais adequado; “A definir” permite esclarecer depois.',theme:'Escreva o tema e a população, mesmo que de forma provisória.',pages:'Informe a quantidade de páginas contratadas.',rules:'Se sua faculdade tiver um manual próprio, selecione a opção correspondente.',notes:'Indique orientações, recortes, preferências e restrições importantes.'};modOpen({kind:'simple',title:'Mark explica: '+(key||'campo'),html:`${robot()}<p>${esc(fields[key]||'Escreva de forma clara e objetiva. Se precisar, encaminhe sua dúvida ao suporte.')}</p>`,footer:`<button class="btn white" data-action="modal-close">Fechar</button><button class="btn" data-page="support">${ic('message','sm')} Conversar no suporte</button>`});break}
}
});
root.addEventListener('submit',async e=>{
if(e.target.id==='login-form'){e.preventDefault();let mail=document.getElementById('login-email').value.trim().toLowerCase(),pass=document.getElementById('login-pass').value;if(mail!=='cliente@fullmark.com.br'||pass!=='demo123'){toast('Use as credenciais de demonstração indicadas.','error');return}S.logged=true;goto('home');return}
if(e.target.id==='production-form'){e.preventDefault();if(S.sent&&!canEdit()){toast('Ficha bloqueada após aprovação do briefing ou prazo encerrado.','error');return}if(!validateForm())return;if(S.formStep<3){S.formStep++;render();window.scrollTo({top:0,behavior:'smooth'})}else await submitForm();return}
if(e.target.id==='chat-form'){e.preventDefault();let v=document.getElementById('chat-input')?.value.trim();if(v||pendingFiles.length)sendTicketMessage(v,pendingFiles.slice());return}
if(e.target.id==='article-comment-form'){e.preventDefault();let txt=document.getElementById('article-comment')?.value.trim();if(txt)addComment('article',currentModal.id,txt);return}
if(e.target.id==='doc-comment-form'){e.preventDefault();let txt=document.getElementById('doc-comment')?.value.trim();if(txt)addComment('doc',docData(currentModal.key)[3],txt);return}
if(e.target.id==='article-ai-form'){e.preventDefault();let q=document.getElementById('article-ai-query')?.value.trim();if(q)onMarkQuestion('article',q);return}
if(e.target.id==='doc-ai-form'){e.preventDefault();let q=document.getElementById('doc-ai-query')?.value.trim();if(q)onMarkQuestion('document',q);return}
});
root.addEventListener('change',e=>{let el=e.target;if(el.matches('[data-field]')){S.form[el.dataset.field]=el.value;save();return}if(el.id==='form-files')addFiles(el.files,'form');if(el.id==='chat-files-input')addFiles(el.files,'chat');if(el.id==='human-files')addFiles(el.files,'human');if(el.id==='profile-file'&&el.files?.[0]){let file=el.files[0];if(!file.type.startsWith('image/')){toast('Selecione uma imagem válida.','error');return}if(profilePhoto)URL.revokeObjectURL(profilePhoto);profilePhoto=URL.createObjectURL(file);document.getElementById('photo-preview').style.backgroundImage=`url('${profilePhoto}')`;document.getElementById('photo-preview').textContent='';render();toast('Foto de perfil atualizada nesta sessão.','success')}});
root.addEventListener('input',e=>{let el=e.target;if(el.matches('[data-field]')){S.form[el.dataset.field]=el.value;save()}if(el.id==='article-search'){S.searchQuery=el.value;save();let v=el.value;render();document.getElementById('article-search')?.focus();document.getElementById('article-search')?.setSelectionRange(v.length,v.length)}});
root.addEventListener('dragover',e=>{if(e.target.closest('#dropzone')){e.preventDefault();e.target.closest('#dropzone').classList.add('drag')}});
root.addEventListener('input',e=>{if(e.target?.id==='doc-editor'){const k=e.target.dataset.editorKey;if(!canAccessEditor(k)){e.target.contentEditable='false';return}S.editors[k]=cleanEditorHtml(e.target.innerHTML);save();const indic=document.getElementById('editor-save-indicator');if(indic){indic.textContent='Alterações salvas localmente · '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}}});
root.addEventListener('mousedown',e=>{if(e.target.closest('[data-action="editor-command"]'))e.preventDefault()});
root.addEventListener('dragleave',e=>e.target.closest('#dropzone')?.classList.remove('drag'));
root.addEventListener('drop',e=>{let dz=e.target.closest('#dropzone');if(dz){e.preventDefault();dz.classList.remove('drag');addFiles(e.dataTransfer.files,'form')}});
setInterval(()=>{if(S.logged&&S.page==='form'&&S.sent&&!S.editing){let el=document.querySelector('.pill.green');if(el&&el.textContent.includes('Edição disponível'))el.textContent='Edição disponível: '+remainText()}},30000);
/* =====================================================================
   FULLMARK WRITER — núcleo do editor (modo sugestão, seleção, histórico)
   Injetado dentro do escopo principal do app: usa S, save, toast, esc...
   ===================================================================== */
const WE={key:'draft',paper:null,saved:null,undo:[],redo:[],lastPush:0,lastKind:'',pending:null,saveT:0,layoutT:0,composing:false,selObj:null,painter:null,activeC:null,composer:null,lastPage:''};
const WE_PT=[8,9,10,10.5,11,12,14,16,18,20,22,24,26,28,36,48,72];
const WE_FONTS=['Arial','Times New Roman','Calibri','Cambria','Georgia','Garamond','Helvetica','Verdana','Tahoma','Trebuchet MS','Courier New','Inter'];
const WE_BLOCKS='p,h1,h2,h3,h4,li,blockquote,figcaption,td,th,.we-tbin,.we-cap';

function wePrefs(){
  S.wePrefs ||= {};
  const p=S.wePrefs;
  p.groups ||= {}; p.tab ||= 'home'; p.markup ||= 'all'; p.zoom ??= 'fit'; p.view ||= 'print';
  p.role ||= 'client'; p.side ||= 'comments';
  ['ruler','comments','bounds','spell'].forEach(k=>{ if(p[k]===undefined) p[k]=true });
  if(p.nav===undefined) p.nav=false;
  p.recent ||= {color:'#c00000',hl:'#fff176'};
  return p;
}
function weDoc(key=WE.key){
  S.weDoc ||= {};
  const d=(S.weDoc[key] ||= {});
  d.theme ||= 'abnt'; d.margins ||= 'abnt'; d.orient ||= 'portrait'; d.size ||= 'a4'; d.cols ||= 1;
  d.header ??= ''; d.footer ??= ''; d.pageNum ||= 'top-right'; d.wm ??= ''; d.pageColor ||= '#ffffff'; d.border ||= 'none';
  d.cite ||= 'abnt'; d.fns ||= []; d.sources ||= []; d.cited ||= [];
  return d;
}
function weMe(){const p=wePrefs();return p.role==='writer'?{id:'writer',name:'Redator Fullmark'}:{id:'client',name:(S.profile.prefix+' '+S.profile.name).trim()}}
function weStamp(el){const m=weMe();el.dataset.a=m.id;el.dataset.n=m.name;el.dataset.t=new Date().toISOString();return el}
function weCanEdit(){return canAccessEditor(WE.key)&&wePrefs().view!=='read'&&!['clean','original'].includes(wePrefs().markup)}

/* ---------------- Sanitização ---------------- */
const WE_TAGS=new Set('h1 h2 h3 h4 p div br strong b i em u s strike sub sup ul ol li blockquote span ins del table thead tbody tr td th colgroup col img figure figcaption hr a mark svg path rect circle ellipse line polyline polygon g math mrow mi mn mo mfrac msqrt mroot msup msub msubsup munderover munder mover mtable mtr mtd mtext mspace mstyle'.split(' '));
const WE_ATTR=new Set('class style colspan rowspan title alt width height viewbox d x y cx cy r rx ry x1 y1 x2 y2 points fill stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray transform opacity fill-opacity mathvariant display stretchy fence separator columnalign lspace rspace href target rel src contenteditable spellcheck lang'.split(' '));
function cleanEditorHtml(html){
  const t=document.createElement('template');t.innerHTML=String(html||'');
  for(const el of [...t.content.querySelectorAll('*')].reverse()){
    const tag=el.tagName.toLowerCase();
    if(!WE_TAGS.has(tag)){
      if(['script','style','iframe','object','embed','form','input','textarea','select','button','link','meta','base','frame','frameset','video','audio','canvas'].includes(tag)) el.remove();
      else el.replaceWith(...el.childNodes);
      continue;
    }
    for(const at of [...el.attributes]){
      const n=at.name.toLowerCase(),v=at.value;
      if(n.startsWith('on')){el.removeAttribute(at.name);continue}
      if(n.startsWith('data-')){ if(!/^data-[a-z0-9-]+$/.test(n)) el.removeAttribute(at.name); continue }
      if(!WE_ATTR.has(n)){el.removeAttribute(at.name);continue}
      if(n==='style'&&/url\s*\(|expression|javascript:|@import/i.test(v)) el.removeAttribute(at.name);
      if(n==='href'&&!/^(https?:|mailto:|#)/i.test(v.trim())) el.removeAttribute(at.name);
      if(n==='src'&&!/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(v.trim())) el.removeAttribute(at.name);
      if(n==='contenteditable'&&v!=='false'&&v!=='true') el.removeAttribute(at.name);
    }
    if(tag==='a'){el.setAttribute('target','_blank');el.setAttribute('rel','noopener noreferrer')}
  }
  return t.innerHTML.slice(0,3500000);
}

/* ---------------- Utilidades DOM ---------------- */
const weEl=n=>n?(n.nodeType===1?n:n.parentElement):null;
function weClosest(n,sel){const e=weEl(n);if(!e||!WE.paper)return null;const c=e.closest(sel);return c&&WE.paper.contains(c)?c:null}
function weIsOwn(el){return el&&el.dataset.a===weMe().id}
function weOwnIns(n){const i=weClosest(n,'ins.we-ins');return i&&weIsOwn(i)?i:null}
function weInDel(n){return weClosest(n,'del.we-del')}
function weObj(n){const o=weClosest(n,'.we-obj');if(!o)return null;const tb=weClosest(n,'.we-tbin');return tb&&o.contains(tb)?null:o}
function weBlock(n){return weClosest(n,WE_BLOCKS)}
function weHasContent(el){return !!(el.textContent.replace(/[​]/g,'').length||el.querySelector('img,svg,math,.we-obj,br:not(.we-fill),table'))}
function weRangeOk(r){return r&&WE.paper&&WE.paper.isConnected&&WE.paper.contains(r.commonAncestorContainer)}
function weGetRange(){
  const s=window.getSelection();
  if(s&&s.rangeCount){const r=s.getRangeAt(0);if(weRangeOk(r))return r}
  if(weRangeOk(WE.saved))return WE.saved.cloneRange();
  return null;
}
function weSetRange(r){const s=window.getSelection();s.removeAllRanges();s.addRange(r);WE.saved=r.cloneRange()}
function weCaret(node,off){const r=document.createRange();r.setStart(node,off);r.collapse(true);weSetRange(r);return r}
function weFocus(){if(WE.paper&&document.activeElement!==WE.paper&&!WE.paper.contains(document.activeElement)){const r=weGetRange();WE.paper.focus({preventScroll:true});if(r)weSetRange(r)}}
function weFirstText(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);return w.nextNode()}
function weLastText(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let l=null;while(w.nextNode())l=w.currentNode;return l}

function weSplit(r){
  if(r.startContainer.nodeType===3&&r.startOffset>0&&r.startOffset<r.startContainer.length){
    const same=r.endContainer===r.startContainer,eo=r.endOffset-r.startOffset;
    const nn=r.startContainer.splitText(r.startOffset);r.setStart(nn,0);if(same)r.setEnd(nn,eo);
  }
  if(r.endContainer.nodeType===3&&r.endOffset>0&&r.endOffset<r.endContainer.length){r.endContainer.splitText(r.endOffset)}
}
/* lista itens (nós de texto inteiros e objetos atômicos) dentro do intervalo */
function weItems(r,{objects=true}={}){
  const out=[],root=r.commonAncestorContainer.nodeType===3?r.commonAncestorContainer.parentNode:r.commonAncestorContainer;
  if(r.commonAncestorContainer.nodeType===3){
    const t=r.commonAncestorContainer;
    if(weObj(t)){if(objects)out.push(weObj(t))}else if(r.endOffset>r.startOffset)out.push(t);
    return out;
  }
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode(n){
    if(n.nodeType===1){
      if(n.classList.contains('we-obj')||n.tagName==='IMG')return r.intersectsNode(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_SKIP;
    }
    return r.intersectsNode(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  while(w.nextNode()){
    const n=w.currentNode;
    if(n.nodeType===1){
      // objeto: só conta se estiver inteiro dentro
      const rr=document.createRange();rr.selectNode(n);
      if(r.compareBoundaryPoints(Range.START_TO_START,rr)<=0&&r.compareBoundaryPoints(Range.END_TO_END,rr)>=0&&objects)out.push(n);
      continue;
    }
    if(weObj(n))continue;
    if(n===r.startContainer&&r.startOffset>=n.length)continue;
    if(n===r.endContainer&&r.endOffset===0)continue;
    if(!n.length)continue;
    const p=n.parentNode;
    if(/^(UL|OL|TABLE|TBODY|THEAD|TR|COLGROUP)$/.test(p.nodeName)||p===WE.paper){if(!n.data.trim())continue}
    out.push(n);
  }
  return out;
}
function weCleanEmpty(el){
  while(el&&el!==WE.paper&&/^(INS|DEL|SPAN|B|STRONG|I|EM|U|S)$/.test(el.tagName)&&!weHasContent(el)&&!el.classList.contains('we-cmt-keep')){
    const p=el.parentElement;el.remove();el=p;
  }
}

/* ---------------- Histórico (desfazer/refazer) ---------------- */
function wePath(node){const p=[];while(node&&node!==WE.paper){const par=node.parentNode;if(!par)return null;p.unshift([...par.childNodes].indexOf(node));node=par}return node===WE.paper?p:null}
function weResolve(path){let n=WE.paper;for(const i of path){n=n?.childNodes[i];if(!n)return null}return n}
function weSnap(){
  const r=weGetRange();let sel=null;
  if(r){const a=wePath(r.startContainer),b=wePath(r.endContainer);if(a&&b)sel=[a,r.startOffset,b,r.endOffset]}
  return {html:WE.paper.innerHTML,sel};
}
function weRestore(s){
  WE.paper.innerHTML=s.html;
  if(s.sel){const a=weResolve(s.sel[0]),b=weResolve(s.sel[2]);if(a&&b){try{const r=document.createRange();r.setStart(a,Math.min(s.sel[1],a.nodeType===3?a.length:a.childNodes.length));r.setEnd(b,Math.min(s.sel[3],b.nodeType===3?b.length:b.childNodes.length));weSetRange(r)}catch{}}}
}
function wePush(kind='op'){
  if(!WE.paper)return;
  const now=Date.now();
  if(kind==='type'&&WE.lastKind==='type'&&now-WE.lastPush<1400){WE.lastPush=now;return}
  WE.undo.push(weSnap());if(WE.undo.length>200)WE.undo.shift();
  WE.redo=[];WE.lastPush=now;WE.lastKind=kind;
}
function weUndo(){if(!WE.undo.length){toast('Nada para desfazer.');return}WE.redo.push(weSnap());weRestore(WE.undo.pop());WE.lastKind='';weChanged(true)}
function weRedo(){if(!WE.redo.length){toast('Nada para refazer.');return}WE.undo.push(weSnap());weRestore(WE.redo.pop());WE.lastKind='';weChanged(true)}

/* ---------------- Salvamento ---------------- */
function weChanged(layout=true){
  clearTimeout(WE.saveT);
  const ind=document.getElementById('we-save');if(ind){ind.textContent='Salvando…';ind.classList.add('busy')}
  WE.saveT=setTimeout(weSaveNow,450);
  if(layout){clearTimeout(WE.layoutT);WE.layoutT=setTimeout(()=>{weLayout();weRefreshSide()},120)}
}
function weSaveNow(){
  if(!WE.paper||!WE.paper.isConnected)return;
  if(!canAccessEditor(WE.key))return;
  S.editors[WE.key]=cleanEditorHtml(WE.paper.innerHTML);
  try{save()}catch(e){}
  try{sessionStorage.setItem('we-probe','1')}catch(e){toast('Limite de armazenamento do navegador atingido. Reduza imagens.','error')}
  const ind=document.getElementById('we-save');
  if(ind){ind.textContent='Salvo · '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});ind.classList.remove('busy')}
}

/* ---------------- Modo sugestão: inserir ---------------- */
function weOutOfDel(r){
  let d;let guard=0;
  while((d=weInDel(r.startContainer))&&guard++<10){
    const s=document.createRange();s.setStart(d,0);s.collapse(true);
    const atStart=r.compareBoundaryPoints(Range.START_TO_START,s)<=0||(weFirstText(d)===r.startContainer&&r.startOffset===0);
    if(atStart)r.setStartBefore(d);else r.setStartAfter(d);r.collapse(true);
  }
  const o=weObj(r.startContainer);if(o){r.setStartAfter(o);r.collapse(true)}
  return r;
}
function weNewIns(){const i=document.createElement('ins');i.className='we-ins';return weStamp(i)}
function weFmtSpan(styles,label){const s=document.createElement('span');s.className='we-fmt';weStamp(s);s.dataset.f=label||'Formatação';Object.assign(s.style,styles);return s}
/* devolve {node,off} de um nó de texto dentro de um <ins> próprio onde inserir */
function weInsPoint(r){
  if(WE.pending)return null;
  const n=r.startContainer,o=r.startOffset;
  const own=weOwnIns(n);
  if(own&&n.nodeType===3)return {node:n,off:o};
  if(own&&n.nodeType===1){const ch=n.childNodes[o-1];if(ch&&ch.nodeType===3)return {node:ch,off:ch.length};const nx=n.childNodes[o];if(nx&&nx.nodeType===3)return {node:nx,off:0}}
  let prev=null,next=null;
  if(n.nodeType===3){if(o===0)prev=n.previousSibling;if(o===n.length)next=n.nextSibling}
  else{prev=n.childNodes[o-1];next=n.childNodes[o]}
  const ok=x=>x&&x.nodeType===1&&x.matches('ins.we-ins')&&weIsOwn(x)&&!x.querySelector('.we-obj');
  if(ok(prev)){const t=weLastText(prev);if(t&&!weClosest(t,'.we-fmt'))return {node:t,off:t.length}}
  if(ok(next)){const t=weFirstText(next);if(t&&!weClosest(t,'.we-fmt'))return {node:t,off:0}}
  return null;
}
function weFixSpaces(t){
  const d=t.data;let out='';
  for(let i=0;i<d.length;i++){
    const c=d[i];
    if(c===' '&&i<d.length-1&&d[i+1]!==' '&&d[i+1]!==' '&&i>0&&d[i-1]!==' '&&d[i-1]!==' ')out+=' ';else out+=c;
  }
  if(out!==d)t.data=out;
}
function weInsertText(text,{kind='type'}={}){
  let r=weGetRange();if(!r)return;
  wePush(kind);
  if(!r.collapsed)r=weDeleteRange(r,'replace',{push:false});
  r=weOutOfDel(r);
  if(text===' '){
    const n=r.startContainer,o=r.startOffset;
    const prevC=n.nodeType===3&&o>0?n.data[o-1]:'';const nextC=n.nodeType===3&&o<n.length?n.data[o]:'';
    if(!nextC||nextC===' '||prevC===' '||prevC===' '||!prevC)text=' ';
  }
  const pt=weInsPoint(r);
  let tn,off;
  if(pt){tn=pt.node;off=pt.off;tn.insertData(off,text);weOwnIns(tn).dataset.t=new Date().toISOString()}
  else{
    const ins=weNewIns();tn=document.createTextNode(text);off=0;
    if(WE.pending){const sp=weFmtSpan(WE.pending.styles,WE.pending.label);sp.append(tn);ins.append(sp);WE.pending=null}
    else ins.append(tn);
    r.insertNode(ins);
  }
  weFixSpaces(tn);
  const c=weCaret(tn,off+text.length);
  weChanged();weUpdateState();
  return c;
}
function weInsertNode(node,{block=false}={}){
  let r=weGetRange();
  if(!r){WE.paper.focus();r=document.createRange();r.selectNodeContents(WE.paper);r.collapse(false)}
  wePush('op');
  if(!r.collapsed)r=weDeleteRange(r,'replace',{push:false});
  r=weOutOfDel(r);
  if(block){
    const wrap=document.createElement('div');wrap.className='we-insblk';weStamp(wrap);wrap.append(node);
    let top=r.startContainer;while(top&&top.parentNode!==WE.paper)top=top.parentNode;
    if(top&&top!==WE.paper){
      // divide o bloco no cursor quando estiver no meio do texto
      const b=weBlock(r.startContainer);
      if(b&&b===top&&!/^(TD|TH)$/.test(b.tagName)){
        const tail=document.createRange();tail.setStart(r.startContainer,r.startOffset);tail.setEnd(b,b.childNodes.length);
        const frag=tail.extractContents();
        const nb=b.cloneNode(false);nb.removeAttribute('data-prev');nb.append(frag);
        if(weHasContent(nb)){top.after(wrap);wrap.after(nb)}else top.after(wrap);
        if(!weHasContent(b)){b.innerHTML='<br>'}
      }else top.after(wrap);
    }else WE.paper.append(wrap);
    let after=wrap.nextElementSibling;
    if(!after){after=document.createElement('p');after.innerHTML='<br>';wrap.after(after)}
    const t=weFirstText(after);if(t)weCaret(t,0);else weCaret(after,0);
    weChanged();return wrap;
  }
  const own=weOwnIns(r.startContainer);
  if(own){r.insertNode(node)}
  else{const ins=weNewIns();ins.append(node);r.insertNode(ins)}
  const rr=document.createRange();rr.setStartAfter(node);rr.collapse(true);
  // garante posição de cursor após objeto não editável
  if(node.nodeType===1&&(node.classList?.contains('we-obj'))){const z=document.createTextNode('​');node.after(z);rr.setStart(z,1)}
  weSetRange(rr);weChanged();
  return node;
}
function weInsertParagraph(){
  let r=weGetRange();if(!r)return;
  wePush('op');
  if(!r.collapsed)r=weDeleteRange(r,'replace',{push:false});
  r=weOutOfDel(r);
  let b=weBlock(r.startContainer);
  if(!b||/^(TD|TH)$/.test(b.tagName)||b.classList.contains('we-tbin')){
    const br=document.createElement('br');weInsertNode(br);
    const nx=br.nextSibling;if(!nx||(nx.nodeType===3&&!nx.data.replace('​','').length&&!nx.nextSibling)){const f=document.createElement('br');f.className='we-fill';br.after(f)}
    return;
  }
  if(b.tagName==='LI'&&!b.textContent.trim()&&!b.querySelector('img,.we-obj')){
    const list=b.parentElement;const p=document.createElement('p');p.innerHTML='<br>';weStamp(p);p.classList.add('we-newpara');
    if(b===list.lastElementChild){b.remove();list.after(p);if(!list.children.length)list.remove()}else{b.replaceWith(p)}
    weCaret(p,0);weChanged();return;
  }
  const tail=document.createRange();tail.setStart(r.startContainer,r.startOffset);tail.setEnd(b,b.childNodes.length);
  const frag=tail.extractContents();
  let nb;
  const tmp=document.createElement('div');tmp.append(frag.cloneNode(true));
  const tailEmpty=!tmp.textContent.trim()&&!tmp.querySelector('img,.we-obj');
  if(/^H[1-4]$/.test(b.tagName)&&tailEmpty){nb=document.createElement('p')}
  else{nb=b.cloneNode(false);nb.removeAttribute('data-prev');nb.removeAttribute('id')}
  nb.classList.add('we-newpara');weStamp(nb);
  nb.append(frag);
  nb.querySelectorAll('ins,del,span.we-fmt').forEach(x=>{if(!weHasContent(x))x.remove()});
  b.querySelectorAll('ins,del,span.we-fmt').forEach(x=>{if(!weHasContent(x))x.remove()});
  if(!weHasContent(nb))nb.innerHTML='<br>';
  if(!weHasContent(b))b.innerHTML='<br>';
  b.after(nb);
  const t=weFirstText(nb);
  if(t&&t.data.length)weCaret(t,0);else weCaret(nb,0);
  nb.scrollIntoView({block:'nearest'});
  weChanged();
}

/* ---------------- Modo sugestão: excluir ---------------- */
function weDeleteRange(r,mode='back',{push=true}={}){
  if(push)wePush(mode==='back'||mode==='fwd'?'del':'op');
  if(r.collapsed)return r;
  weSplit(r);
  const items=weItems(r);
  if(!items.length){r.collapse(mode==='back');weSetRange(r);return r}
  const mk=document.createTextNode('');
  if(mode==='back'){items[0].parentNode.insertBefore(mk,items[0])}
  else{const l=items[items.length-1];l.parentNode.insertBefore(mk,l.nextSibling)}
  const me=weMe().id;
  for(const it of items){
    if(!it.isConnected)continue;
    if(weInDel(it))continue;
    const own=weOwnIns(it);
    if(own){const p=it.parentElement;it.remove();weCleanEmpty(p);continue}
    // objeto de bloco próprio (tabela, imagem inserida pelo próprio autor)
    const prev=it.previousSibling,next=it.nextSibling;
    const okDel=x=>x&&x.nodeType===1&&x.matches('del.we-del')&&x.dataset.a===me;
    if(okDel(prev)&&prev!==mk){prev.append(it);prev.dataset.t=new Date().toISOString();continue}
    if(okDel(next)&&next!==mk){next.prepend(it);next.dataset.t=new Date().toISOString();continue}
    const d=document.createElement('del');d.className='we-del';weStamp(d);
    it.parentNode.insertBefore(d,it);d.append(it);
  }
  // remove blocos inseridos pelo próprio autor que ficaram vazios
  WE.paper.querySelectorAll('.we-insblk').forEach(b=>{if(weIsOwn(b)&&!weHasContent(b))b.remove()});
  const c=document.createRange();
  if(mk.isConnected){c.setStartBefore(mk);c.collapse(true);mk.remove()}else{c.selectNodeContents(WE.paper);c.collapse(false)}
  weSetRange(c);
  weChanged();
  return c;
}
function weMergeNewPara(nb){
  const prev=nb.previousElementSibling;if(!prev)return false;
  const r=document.createRange();
  if(prev.lastChild&&prev.lastChild.nodeName==='BR'&&prev.childNodes.length===1)prev.innerHTML='';
  const anchor=document.createTextNode('');prev.append(anchor);
  [...nb.childNodes].forEach(c=>{if(!(c.nodeName==='BR'&&nb.childNodes.length===1))prev.append(c)});
  nb.remove();
  r.setStartBefore(anchor);r.collapse(true);anchor.remove();weSetRange(r);weChanged();return true;
}
function weDeleteDir(dir,unit='character'){
  const s=window.getSelection();let r=weGetRange();if(!r)return;
  if(WE.selObj){const o=WE.selObj;wePush('op');const rr=document.createRange();rr.selectNode(o);weDeleteRange(rr,'back',{push:false});weSelectObj(null);return}
  if(!r.collapsed){weDeleteRange(r,dir==='back'?'back':'fwd');return}
  const b=weBlock(r.startContainer);
  // fronteira de parágrafo
  const atEdge=()=>{if(!b)return false;const e=document.createRange();e.selectNodeContents(b);e.collapse(dir==='back');
    const t=document.createRange();t.setStart(r.startContainer,r.startOffset);t.setEnd(r.startContainer,r.startOffset);
    if(dir==='back'){const pre=document.createRange();pre.setStart(b,0);pre.setEnd(r.startContainer,r.startOffset);return !pre.toString().replace(/​/g,'').length&&!pre.cloneContents().querySelector?.('img,.we-obj')}
    const post=document.createRange();post.setStart(r.startContainer,r.startOffset);post.setEnd(b,b.childNodes.length);return !post.toString().replace(/​/g,'').length};
  if(b&&atEdge()){
    if(dir==='back'&&b.classList.contains('we-newpara')&&weIsOwn(b)){wePush('op');weMergeNewPara(b);return}
    const nx=b.nextElementSibling;
    if(dir==='fwd'&&nx&&nx.classList.contains('we-newpara')&&weIsOwn(nx)){wePush('op');weMergeNewPara(nx);return}
  }
  s.removeAllRanges();s.addRange(r);
  s.modify('extend',dir==='back'?'backward':'forward',unit);
  let rr=s.rangeCount?s.getRangeAt(0).cloneRange():null;
  if(!rr||rr.collapsed){return}
  // pula caracteres de largura zero
  if(rr.toString()==='​'){s.modify('extend',dir==='back'?'backward':'forward','character');rr=s.getRangeAt(0).cloneRange()}
  weDeleteRange(rr,dir==='back'?'back':'fwd');
}

/* ---------------- Formatação rastreada ---------------- */
function weComputed(n){const e=weEl(n);return e?getComputedStyle(e):null}
function weDeco(n,kind){let e=weEl(n);while(e&&e!==WE.paper){if(!/^(INS|DEL)$/.test(e.tagName)){const v=e.style.textDecorationLine||'';if(v.includes(kind))return e;if(kind==='underline'&&e.tagName==='U')return e;if(kind==='line-through'&&/^(S|STRIKE)$/.test(e.tagName))return e}if(e.matches(WE_BLOCKS))break;e=e.parentElement}return null}
function weTextItems(r){weSplit(r);return weItems(r,{objects:false}).filter(n=>!weInDel(n))}
function weWrapFmt(t,styles,label){
  const p=t.parentNode;
  if(p.nodeType===1&&p.matches('span.we-fmt')&&p.childNodes.length===1&&weIsOwn(p)){Object.assign(p.style,styles);p.dataset.f=label;p.dataset.t=new Date().toISOString();return p}
  const sp=weFmtSpan(styles,label);p.insertBefore(sp,t);sp.append(t);return sp;
}
function weIsolate(anc,node){
  const b=document.createRange();b.setStart(anc,0);b.setEndBefore(node);const fb=b.extractContents();
  const a=document.createRange();a.setStartAfter(node);a.setEnd(anc,anc.childNodes.length);const fa=a.extractContents();
  const tmp=document.createElement('div');
  tmp.append(fb.cloneNode(true));if(tmp.textContent.length||tmp.querySelector('img,.we-obj')){const c=anc.cloneNode(false);c.append(fb);anc.before(c)}
  tmp.innerHTML='';tmp.append(fa.cloneNode(true));if(tmp.textContent.length||tmp.querySelector('img,.we-obj')){const c=anc.cloneNode(false);c.append(fa);anc.after(c)}
  return anc;
}
function weRemoveDeco(t,kind){
  let anc,guard=0;
  while((anc=weDeco(t,kind))&&guard++<6){
    weIsolate(anc,t);
    if(anc.matches('span.we-fmt')&&weIsOwn(anc)&&!anc.dataset.orig){
      anc.style.textDecorationLine=(anc.style.textDecorationLine||'').replace(kind,'').trim();
      if(!anc.getAttribute('style')?.trim())anc.replaceWith(...anc.childNodes);
      continue;
    }
    const sp=weFmtSpan({}, kind==='underline'?'Sem sublinhado':'Sem tachado');
    const shell=anc.cloneNode(false);sp.dataset.orig=shell.outerHTML.replace(/<\/[^>]+>$/,'');
    const st=anc.getAttribute('style');if(st){sp.setAttribute('style',st);sp.style.textDecorationLine=(anc.style.textDecorationLine||'').replace(kind,'').trim()}
    if(anc.className&&!/^(U|S|STRIKE)$/.test(anc.tagName))sp.dataset.cls=anc.className;
    sp.append(...anc.childNodes);anc.replaceWith(sp);
  }
}
function weApplyInline(styles,label,{toggle=null}={}){
  const r=weGetRange();if(!r)return;
  if(!weCanEdit()){toast('Este documento está somente para leitura.','error');return}
  if(r.collapsed){
    WE.pending={styles:{...(WE.pending?.styles||{}),...weToggleValue(toggle,r,styles)},label};
    weUpdateState();toast('Formatação aplicada ao próximo texto digitado.');return;
  }
  wePush('op');
  const items=weTextItems(r);if(!items.length)return;
  let st=styles;
  if(toggle){
    const on=items.every(t=>weHasProp(t,toggle));
    if(toggle==='underline'||toggle==='line-through'){
      if(on){items.forEach(t=>weRemoveDeco(t,toggle))}
      else items.forEach(t=>weWrapFmt(t,{textDecorationLine:toggle},label));
      weReselect(items);weChanged();weUpdateState();return;
    }
    st=weToggleStyles(toggle,on);
  }
  items.forEach(t=>weWrapFmt(t,st,label));
  weReselect(items);weChanged();weUpdateState();
}
function weToggleStyles(k,on){
  if(k==='bold')return {fontWeight:on?'400':'700'};
  if(k==='italic')return {fontStyle:on?'normal':'italic'};
  if(k==='sub')return on?{verticalAlign:'baseline',fontSize:''}:{verticalAlign:'sub',fontSize:'0.72em'};
  if(k==='sup')return on?{verticalAlign:'baseline',fontSize:''}:{verticalAlign:'super',fontSize:'0.72em'};
  return {};
}
function weToggleValue(k,r,styles){if(!k)return styles;if(k==='underline'||k==='line-through')return {textDecorationLine:k};return weToggleStyles(k,weHasProp(r.startContainer,k))}
function weHasProp(n,k){
  const cs=weComputed(n);if(!cs)return false;
  if(k==='bold')return parseInt(cs.fontWeight,10)>=600;
  if(k==='italic')return cs.fontStyle==='italic';
  if(k==='underline'||k==='line-through')return !!weDeco(n,k);
  if(k==='sub')return cs.verticalAlign==='sub';
  if(k==='sup')return cs.verticalAlign==='super';
  return false;
}
function weReselect(items){
  const f=items[0],l=items[items.length-1];if(!f||!f.isConnected||!l.isConnected)return;
  const r=document.createRange();r.setStart(f,0);r.setEnd(l,l.nodeType===3?l.length:l.childNodes.length);weSetRange(r);
}
function weFontSizeStep(dir){
  const r=weGetRange();if(!r||r.collapsed){toast('Selecione o texto para ajustar o tamanho.');return}
  wePush('op');const items=weTextItems(r);
  items.forEach(t=>{const px=parseFloat(weComputed(t).fontSize);const pt=px*0.75;let i=WE_PT.findIndex(v=>v>=pt-0.01);if(i<0)i=WE_PT.length-1;let n=dir>0?WE_PT[Math.min(WE_PT.length-1,WE_PT[i]>pt+0.01?i:i+1)]:WE_PT[Math.max(0,WE_PT[i]<pt-0.01?i:i-1)];weWrapFmt(t,{fontSize:n+'pt'},'Tamanho da fonte')});
  weReselect(items);weChanged();weUpdateState();
}
function weClearFormat(){
  const r=weGetRange();if(!r||r.collapsed){toast('Selecione o texto.');return}
  wePush('op');const items=weTextItems(r);
  items.forEach(t=>{['underline','line-through'].forEach(k=>weRemoveDeco(t,k));weWrapFmt(t,{fontWeight:'400',fontStyle:'normal',color:'inherit',backgroundColor:'transparent',fontFamily:'inherit',fontSize:'inherit',verticalAlign:'baseline'},'Formatação limpa')});
  weReselect(items);weChanged();weUpdateState();
}
/* substituição rastreada: exclusão + inserção */
function weReplaceRange(r,text){
  wePush('op');
  const c=weDeleteRange(r,'replace',{push:false});weSetRange(c);
  const keep=WE.lastKind;WE.lastKind='';
  const pt=weOutOfDel(c);weSetRange(pt);
  const ins=weNewIns();const tn=document.createTextNode(text);ins.append(tn);pt.insertNode(ins);
  const rr=document.createRange();rr.selectNodeContents(ins);weSetRange(rr);weChanged();return ins;
}

/* ---------------- Formatação de parágrafo (aplicação direta, com registro) ---------------- */
function weBlocksInRange(r){
  const all=[...WE.paper.querySelectorAll(WE_BLOCKS)].filter(b=>r.intersectsNode(b)&&!b.closest('.we-obj'));
  const leaf=all.filter(b=>!all.some(o=>o!==b&&b.contains(o)&&o.tagName!=='LI'&&b.tagName!=='LI'));
  if(!leaf.length){const b=weBlock(r.startContainer);return b?[b]:[]}
  return leaf;
}
function weMarkBlock(b){
  if(!b.dataset.prev){b.dataset.prev=JSON.stringify({tag:b.tagName,style:b.getAttribute('style')||''});weStamp(b);b.classList.add('we-pfmt')}
}
function weBlockStyle(styles,label='Parágrafo'){
  const r=weGetRange();if(!r)return;if(!weCanEdit())return;
  wePush('op');const bs=weBlocksInRange(r);
  bs.forEach(b=>{const t=/^(TD|TH)$/.test(b.tagName)?b:b;weMarkBlock(t);Object.assign(t.style,typeof styles==='function'?styles(t):styles)});
  weChanged();weUpdateState();
}
function weSetBlockTag(tag){
  const r=weGetRange();if(!r)return;if(!weCanEdit())return;
  wePush('op');const saved=weSnapRel(r);
  weBlocksInRange(r).forEach(b=>{
    if(/^(TD|TH|LI|FIGCAPTION)$/.test(b.tagName)||b.classList.contains('we-tbin'))return;
    const want=tag==='quote'?'BLOCKQUOTE':tag.toUpperCase();
    if(b.tagName===want)return;
    const n=document.createElement(want);
    for(const at of b.attributes)n.setAttribute(at.name,at.value);
    if(!n.dataset.prev){n.dataset.prev=JSON.stringify({tag:b.tagName,style:b.getAttribute('style')||''});weStamp(n);n.classList.add('we-pfmt')}
    n.append(...b.childNodes);b.replaceWith(n);
  });
  weRestoreRel(saved);weChanged();weUpdateState();
}
function weSnapRel(r){return {sc:r.startContainer,so:r.startOffset,ec:r.endContainer,eo:r.endOffset}}
function weRestoreRel(s){try{if(s.sc.isConnected&&s.ec.isConnected){const r=document.createRange();r.setStart(s.sc,s.so);r.setEnd(s.ec,s.eo);weSetRange(r)}}catch{}}
function weList(kind){
  const r=weGetRange();if(!r||!weCanEdit())return;wePush('op');
  weFocus();
  document.execCommand(kind==='ol'?'insertOrderedList':'insertUnorderedList',false,null);
  const li=weClosest(weGetRange()?.startContainer,'li');
  if(li){const l=li.parentElement;if(!l.dataset.a){weStamp(l);l.classList.add('we-pfmt');l.dataset.prev=JSON.stringify({tag:'LIST',style:''})}}
  weChanged();weUpdateState();
}
function weIndent(dir){
  const r=weGetRange();if(!r||!weCanEdit())return;
  const li=weClosest(r.startContainer,'li');
  if(li){wePush('op');weFocus();document.execCommand(dir>0?'indent':'outdent');weChanged();return}
  weBlockStyle(b=>{const cur=parseFloat(b.style.marginLeft)||0;return {marginLeft:Math.max(0,cur+dir*1.25).toFixed(2)+'cm'}},'Recuo');
}

/* ---------------- Aceitar / rejeitar ---------------- */
function weChangeEls(){return [...WE.paper.querySelectorAll('ins.we-ins,del.we-del,span.we-fmt,.we-newpara,.we-pfmt,.we-insblk')]}
function weAccept(el){
  if(el.matches('ins.we-ins'))el.replaceWith(...el.childNodes);
  else if(el.matches('del.we-del'))el.remove();
  else if(el.matches('span.we-fmt')){if(el.dataset.orig&&!el.getAttribute('style'))el.replaceWith(...el.childNodes);else{['a','n','t','f','orig','cls'].forEach(k=>delete el.dataset[k]);el.classList.remove('we-fmt');if(!el.getAttribute('style')&&!el.className)el.replaceWith(...el.childNodes)}}
  else if(el.matches('.we-insblk'))el.replaceWith(...el.childNodes);
  else{el.classList.remove('we-newpara','we-pfmt');['a','n','t','prev'].forEach(k=>delete el.dataset[k]);if(!el.className)el.removeAttribute('class')}
}
function weReject(el){
  if(el.matches('ins.we-ins')||el.matches('.we-insblk'))el.remove();
  else if(el.matches('del.we-del'))el.replaceWith(...el.childNodes);
  else if(el.matches('span.we-fmt')){
    if(el.dataset.orig){const t=document.createElement('template');t.innerHTML=el.dataset.orig+'</x>';const shell=t.content.firstElementChild;if(shell){shell.append(...el.childNodes);el.replaceWith(shell);return}}
    el.replaceWith(...el.childNodes);
  }
  else if(el.matches('.we-newpara')){if(!weMergeNewPara(el))el.classList.remove('we-newpara')}
  else if(el.matches('.we-pfmt')){
    let p={};try{p=JSON.parse(el.dataset.prev||'{}')}catch{}
    if(p.tag==='LIST'){const items=[...el.querySelectorAll(':scope>li')];items.forEach(li=>{const q=document.createElement('p');q.append(...li.childNodes);el.before(q)});el.remove();return}
    let n=el;
    if(p.tag&&p.tag!==el.tagName){n=document.createElement(p.tag);n.append(...el.childNodes);el.replaceWith(n)}
    if(p.style)n.setAttribute('style',p.style);else n.removeAttribute('style');
    n.classList.remove('we-pfmt');['a','n','t','prev'].forEach(k=>delete n.dataset[k]);if(!n.className)n.removeAttribute('class');
  }
}

/* =====================================================================
   FULLMARK WRITER — interface (ícones, faixa de opções, layout)
   ===================================================================== */
const WEI={
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
 redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
 cut:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.1 15.9 19 5M15.9 15.9 5 5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 paste:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
 brush:'<path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 9.2 12z"/><path d="M9 12.5c-2.2 0-4 1.8-4 4 0 1.3-.7 2.5-2 3.5 4.5.8 9-1 9-4.7"/>',
 color:'<path d="M5 17 10.5 4h3L19 17M7.3 12h9.4"/><rect x="3" y="19.5" width="18" height="2.5" rx="1" fill="currentColor" stroke="none" class="we-swatch"/>',
 hl:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/><rect x="2" y="20.5" width="20" height="2" rx="1" fill="currentColor" stroke="none" class="we-swatch"/>',
 eraser:'<path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L13 21"/><path d="M22 21H7M5 11l9 9"/>',
 bullets:'<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1.2" fill="currentColor"/><circle cx="4" cy="12" r="1.2" fill="currentColor"/><circle cx="4" cy="18" r="1.2" fill="currentColor"/>',
 numbers:'<path d="M10 6h11M10 12h11M10 18h11M4 4v4M3 8h2M3 13.5a1.2 1.2 0 1 1 2 1L3 17h2.3"/>',
 outdent:'<path d="M21 5H3M21 19H3M21 12H11M7 8l-4 4 4 4"/>',
 indent:'<path d="M21 5H3M21 19H3M21 12H11M3 8l4 4-4 4"/>',
 al:'<path d="M3 5h18M3 10h12M3 15h18M3 20h12"/>',ac:'<path d="M3 5h18M6 10h12M3 15h18M6 20h12"/>',ar:'<path d="M3 5h18M9 10h12M3 15h18M9 20h12"/>',aj:'<path d="M3 5h18M3 10h18M3 15h18M3 20h18"/>',
 lines:'<path d="M11 6h10M11 12h10M11 18h10M5 4v16M3 6l2-2 2 2M3 18l2 2 2-2"/>',
 pilcrow:'<path d="M13 4v16M17 4v16M19 4H9.5a4.5 4.5 0 0 0 0 9H13"/>',
 find:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 replace:'<path d="M4 7h11l-3-3M20 17H9l3 3"/><path d="M4 7v3M20 17v-3"/>',
 selall:'<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
 cover:'<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M8.5 7h7M9.5 10h5M10 17h4"/>',
 blank:'<path d="M14 2.5H6.5a1.5 1.5 0 0 0-1.5 1.5v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z"/><path d="M14 2.5v5h5"/><path d="M12 11v6M9 14h6"/>',
 pbreak:'<path d="M6 3v5h12V3M6 21v-5h12v5"/><path d="M3 12h2M8 12h2M14 12h2M19 12h2"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
 shapes:'<circle cx="8" cy="8" r="5"/><path d="M13.5 13.5h7.5V21h-7.5zM3 21l4.5-7.5L12 21z"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>',
 cube:'<path d="M12 2.5 3.5 7v10l8.5 4.5 8.5-4.5V7z"/><path d="M3.5 7 12 11.5 20.5 7M12 11.5v10"/>',
 comment:'<path d="M21 12a8 8 0 0 1-11.6 7.2L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/>',
 cplus:'<path d="M21 12a8 8 0 0 1-11.6 7.2L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M12 8.5v7M8.5 12h7"/>',
 link:'<path d="M10 13.5a4.5 4.5 0 0 0 6.4.5l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.5l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
 header:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 8h16" stroke-width="2.2"/><path d="M8 12h8M8 15.5h6"/>',
 footer:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 16h16" stroke-width="2.2"/><path d="M8 8h8M8 11.5h6"/>',
 pagenum:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M11 16.5v-5l-1.3 1"/><path d="M8 7h8"/>',
 textbox:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M8 9h8M12 9v7"/>',
 eq:'<path d="M18 5H7l5 7-5 7h11"/>',
 omega:'<path d="M4 20h5v-2.5A7 7 0 0 1 5 11a7 7 0 0 1 14 0 7 7 0 0 1-4 6.5V20h5"/>',
 date:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 theme:'<path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-1.8a2 2 0 0 0-1.4 3.4c.4.4.6.9.6 1.4A1.6 1.6 0 0 1 12 22z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7" r="1.2" fill="currentColor"/><circle cx="15.5" cy="7.5" r="1.2" fill="currentColor"/>',
 wm:'<path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z"/><path d="M8 16l8-6" stroke-dasharray="2 2"/>',
 bucket:'<path d="m19 11-8-8-8.5 8.5a2 2 0 0 0 0 2.8l5.2 5.2a2 2 0 0 0 2.8 0z"/><path d="M5 2l5 5M2 13h15M22 20a2 2 0 1 1-4 0c0-1.6 2-4 2-4s2 2.4 2 4"/>',
 border:'<rect x="3" y="3" width="18" height="18" rx="1"/><rect x="7" y="7" width="10" height="10" rx=".5" stroke-dasharray="2 2"/>',
 margins:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 3v18M16 3v18M4 7h16M4 17h16" stroke-dasharray="1.5 2"/>',
 orient:'<rect x="6" y="2.5" width="9" height="13" rx="1.2"/><rect x="9" y="12" width="12" height="9" rx="1.2"/>',
 size:'<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M9 7h6M9 11h6"/><path d="M8 17h8" stroke-dasharray="1.5 1.5"/>',
 cols:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M12 4v16M6 8h3M6 11h3M6 14h3M15 8h3M15 11h3M15 14h3"/>',
 breaks:'<path d="M5 3v6h14V3M5 21v-6h14v6M2 12h3M19 12h3"/><path d="M9 12h6" stroke-dasharray="2 2"/>',
 spacing:'<path d="M3 4h18M3 20h18M12 7v10M9 9.5l3-2.5 3 2.5M9 14.5l3 2.5 3-2.5"/>',
 toc:'<path d="M4 6h1M4 12h1M4 18h1M8 6h12M10 12h10M8 18h12"/>',
 fn:'<path d="M4 6h10M4 10h10M4 14h7"/><path d="M17 4h2v5M16 9h4"/><path d="M4 19h16" stroke-dasharray="2 2"/>',
 cite:'<path d="M3 21c3 0 7-1 7-8V5H3v7h4M14 21c3 0 7-1 7-8V5h-7v7h4"/>',
 biblio:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/>',
 caption:'<rect x="3" y="3" width="18" height="12" rx="1.5"/><path d="m3 12 5-4 4 3 3-2 6 4"/><path d="M6 19h12M8 22h8"/>',
 spell:'<path d="M3 14 6.5 5h1L11 14M4.2 11h5.6M13 5v9h3a2.2 2.2 0 0 0 0-4.5h-3M13 9.5h2.5a2.2 2.2 0 0 0 0-4.5H13"/><path d="m14 19 2.5 2.5L22 16"/>',
 count:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
 track:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 markup:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18M18 7h.01M18 10h.01"/>',
 accept:'<path d="M20 6 9 17l-5-5"/>',
 reject:'<path d="M18 6 6 18M6 6l12 12"/>',
 prev:'<path d="m15 18-6-6 6-6"/>',next:'<path d="m9 18 6-6-6-6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 read:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
 print:'<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M8.5 7h7M8.5 10.5h7M8.5 14h4"/>',
 web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 focus:'<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/>',
 ruler:'<rect x="2" y="7" width="20" height="10" rx="1.5"/><path d="M6 7v4M10 7v3M14 7v4M18 7v3"/>',
 nav:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M5.5 7h1.5M5.5 10h1.5M5.5 13h1.5"/>',
 bounds:'<path d="M5 3v18M19 3v18"/><path d="M2 12h20" stroke-dasharray="2.5 2"/>',
 zin:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',zout:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/>',
 fit:'<path d="M21 3 14 10M3 21l7-7M15 3h6v6M9 21H3v-6"/>',
 custom:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 praise:'<path d="M7 10v11M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 7A2 2 0 0 1 17.5 21H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>',
 ai:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
 more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 export:'<path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
 file:'<path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z"/><path d="M14 2.5v5h5"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 rowA:'<rect x="3" y="11" width="18" height="9" rx="1.5"/><path d="M12 3v5M9.5 5.5h5"/>',rowB:'<rect x="3" y="4" width="18" height="9" rx="1.5"/><path d="M12 16v5M9.5 18.5h5"/>',
 colL:'<rect x="11" y="3" width="10" height="18" rx="1.5"/><path d="M3 12h5M5.5 9.5v5"/>',colR:'<rect x="3" y="3" width="10" height="18" rx="1.5"/><path d="M16 12h5M18.5 9.5v5"/>',
 delRow:'<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="m9 10 6 4M15 10l-6 4"/>',delCol:'<rect x="8" y="3" width="8" height="18" rx="1.5"/><path d="m10 9 4 6M14 9l-4 6"/>',
 imgL:'<rect x="3" y="5" width="8" height="7" rx="1"/><path d="M14 6h7M14 10h7M3 15h18M3 19h18"/>',imgC:'<rect x="8" y="4" width="8" height="7" rx="1"/><path d="M3 14h18M3 18h18"/>',imgR:'<rect x="13" y="5" width="8" height="7" rx="1"/><path d="M3 6h7M3 10h7M3 15h18M3 19h18"/>',
 inline:'<path d="M3 6h18M3 18h18"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M3 12h4M17 12h4"/>',
 sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 reply:'<path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 chart:'<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',flask:'<path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 1.7 3h12.6A2 2 0 0 0 20 19l-6-10V3"/><path d="M6.5 15h11"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 resolve:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'
};
const weI=(n,c='')=>`<svg class="wi ${c}" viewBox="0 0 24 24" aria-hidden="true">${WEI[n]||''}</svg>`;
const weT=(t,c='')=>`<span class="wt ${c}">${t}</span>`;

/* botões da faixa */
const rbBig=(we,icon,label,o={})=>`<button class="rb big ${o.cls||''}" data-we="${we}" ${o.v!=null?`data-v="${esc(o.v)}"`:''} ${o.pop?`data-pop="${o.pop}"`:''} title="${esc(o.tip||label)}" ${o.dis?'disabled':''}>${icon.startsWith('<')?icon:weI(icon)}<span>${label}${o.pop?' '+weI('down','dn'):''}</span></button>`;
const rbSm=(we,icon,tip,o={})=>`<button class="rb sm ${o.cls||''}" data-we="${we}" ${o.v!=null?`data-v="${esc(o.v)}"`:''} ${o.state?`data-st="${o.state}"`:''} title="${esc(tip)}" ${o.dis?'disabled':''}>${icon.startsWith('<')?icon:weI(icon)}</button>`;
const rbMd=(we,icon,label,o={})=>`<button class="rb md ${o.cls||''}" data-we="${we}" ${o.v!=null?`data-v="${esc(o.v)}"`:''} ${o.pop?`data-pop="${o.pop}"`:''} ${o.state?`data-st="${o.state}"`:''} title="${esc(o.tip||label)}" ${o.dis?'disabled':''}>${icon.startsWith('<')?icon:weI(icon)}<span>${label}</span>${o.pop?weI('down','dn'):''}</button>`;
const rbSplit=(we,icon,tip,pop,o={})=>`<span class="rb-split">${rbSm(we,icon,tip,o)}<button class="rb caret" data-we="pop" data-pop="${pop}" title="${esc(tip)}: opções">${weI('down')}</button></span>`;
const rbRow=(...a)=>`<div class="rb-row">${a.join('')}</div>`;
const rbCol=(...a)=>`<div class="rb-col">${a.join('')}</div>`;
const rbSep='<span class="rb-sep"></span>';

const WE_TABS=[
 {id:'home',label:'Página Inicial',groups:[
  {id:'history',label:'Desfazer',def:true,html:()=>rbCol(rbSm('undo','undo','Desfazer (Ctrl+Z)'),rbSm('redo','redo','Refazer (Ctrl+Y)'))},
  {id:'clipboard',label:'Área de transferência',def:false,html:()=>rbBig('paste','paste','Colar',{tip:'Colar (Ctrl+V)'})+rbCol(rbMd('cut','cut','Recortar'),rbMd('copy','copy','Copiar'),rbMd('painter','brush','Pincel',{tip:'Pincel de formatação: copia a formatação do trecho selecionado',state:'painter'}))},
  {id:'font',label:'Fonte',def:true,html:()=>`<div class="rb-col">${rbRow(`<select class="rb-sel font" data-we-sel="font" title="Fonte">${WE_FONTS.map(f=>`<option style="font-family:'${f}'">${f}</option>`).join('')}</select>`,`<span class="rb-combo"><input class="rb-sel size" data-we-sel="size" list="we-sizes" title="Tamanho da fonte" value="12" inputmode="decimal"><datalist id="we-sizes">${WE_PT.map(v=>`<option value="${v}">`).join('')}</datalist></span>`,rbSm('grow',weT('A<sup>+</sup>'),'Aumentar fonte (Ctrl+])'),rbSm('shrink',weT('A<sup>−</sup>'),'Diminuir fonte (Ctrl+[)'),`<button class="rb sm" data-we="pop" data-pop="case" title="Maiúsculas e minúsculas">${weT('Aa')}</button>`,rbSm('clear','eraser','Limpar formatação'))}${rbRow(rbSm('bold',weT('<b>N</b>'),'Negrito (Ctrl+B)',{state:'bold'}),rbSm('italic',weT('<i>I</i>','serif'),'Itálico (Ctrl+I)',{state:'italic'}),rbSm('underline',weT('<u>S</u>'),'Sublinhado (Ctrl+U)',{state:'underline'}),rbSm('strike',weT('<s>abc</s>','tiny'),'Tachado',{state:'strike'}),rbSm('sub',weT('x<sub>2</sub>'),'Subscrito',{state:'sub'}),rbSm('sup',weT('x<sup>2</sup>'),'Sobrescrito',{state:'sup'}),rbSep,rbSplit('hl','hl','Cor do realce','hl'),rbSplit('color','color','Cor da fonte','color'))}</div>`},
  {id:'paragraph',label:'Parágrafo',def:true,html:()=>`<div class="rb-col">${rbRow(rbSm('ul','bullets','Marcadores',{state:'ul'}),rbSm('ol','numbers','Numeração',{state:'ol'}),rbSm('outdent','outdent','Diminuir recuo'),rbSm('indent','indent','Aumentar recuo'),rbSep,`<select class="rb-sel blk" data-we-sel="block" title="Nível do texto"><option value="p">Texto normal</option><option value="h1">Título 1</option><option value="h2">Título 2</option><option value="h3">Título 3</option><option value="quote">Citação longa</option></select>`,rbSm('pilcrow','pilcrow','Mostrar marcas de parágrafo',{state:'pilcrow'}))}${rbRow(rbSm('align','al','Alinhar à esquerda (Ctrl+L)',{v:'left',state:'al-left'}),rbSm('align','ac','Centralizar (Ctrl+E)',{v:'center',state:'al-center'}),rbSm('align','ar','Alinhar à direita (Ctrl+R)',{v:'right',state:'al-right'}),rbSm('align','aj','Justificar (Ctrl+J)',{v:'justify',state:'al-justify'}),rbSep,`<button class="rb md" data-we="pop" data-pop="linesp" title="Espaçamento de linha e parágrafo">${weI('lines')}<span>Espaçamento</span>${weI('down','dn')}</button>`,rbSm('firstline',weT('⇥'),'Recuo de primeira linha (1,25 cm)'))}</div>`},
  {id:'editing',label:'Edição',def:true,html:()=>rbCol(rbMd('find','find','Localizar'),rbMd('replace','replace','Substituir'),rbMd('selall','selall','Selecionar tudo'))}
 ]},
 {id:'insert',label:'Inserir',groups:[
  {id:'pages',label:'Páginas',def:true,html:()=>rbBig('pop','cover','Folha de rosto',{pop:'cover'})+rbCol(rbMd('blankpage','blank','Página em branco'),rbMd('pagebreak','pbreak','Quebra de página'))},
  {id:'tables',label:'Tabelas',def:true,html:()=>rbBig('pop','table','Tabela',{pop:'table'})},
  {id:'illus',label:'Ilustrações',def:true,html:()=>rbBig('image','image','Imagem')+rbCol(rbMd('pop','shapes','Formas',{pop:'shapes'}),rbMd('pop','smile','Ícones',{pop:'icons'}),rbMd('pop','cube','Modelos 3D',{pop:'models'}))},
  {id:'icomments',label:'Comentários',def:true,html:()=>rbBig('comment','cplus','Comentário')},
  {id:'links',label:'Links',def:false,html:()=>rbBig('link','link','Link')},
  {id:'hf',label:'Cabeçalho e rodapé',def:true,html:()=>rbCol(rbMd('pop','header','Cabeçalho',{pop:'header'}),rbMd('pop','footer','Rodapé',{pop:'footer'}),rbMd('pop','pagenum','Número de página',{pop:'pagenum'}))},
  {id:'text',label:'Texto',def:true,html:()=>rbBig('textbox','textbox','Caixa de texto')+rbCol(rbMd('date','date','Data e hora'))},
  {id:'symbols',label:'Símbolos',def:true,html:()=>rbBig('equation','eq','Equação')+rbBig('pop','omega','Símbolo',{pop:'symbol'})}
 ]},
 {id:'design',label:'Design',groups:[
  {id:'themes',label:'Estilos prontos do documento',def:true,html:()=>`<div class="rb-gallery">${WE_THEMES.map(t=>`<button class="theme-card ${weDoc().theme===t.id?'on':''}" data-we="theme" data-v="${t.id}" title="${esc(t.desc)}"><span class="tc-page" style="--hf:${t.head};--bf:${t.body};--hc:${t.hc}"><b>Título</b><i></i><i></i><i class="s"></i></span><span class="tc-name">${t.name}</span></button>`).join('')}</div>`},
  {id:'pspacing',label:'Espaçamento',def:true,html:()=>rbBig('pop','spacing','Espaçamento de parágrafo',{pop:'paraspace'})},
  {id:'background',label:'Plano de fundo da página',def:true,html:()=>rbBig('pop','wm',"Marca d'água",{pop:'wm'})+rbBig('pop','bucket','Cor da página',{pop:'pagecolor'})+rbBig('pop','border','Bordas da página',{pop:'border'})}
 ]},
 {id:'layout',label:'Layout',groups:[
  {id:'setup',label:'Configurar página',def:true,html:()=>rbBig('pop','margins','Margens',{pop:'margins'})+rbBig('pop','orient','Orientação',{pop:'orient'})+rbBig('pop','size','Tamanho',{pop:'size'})+rbBig('pop','cols','Colunas',{pop:'cols'})+rbCol(rbMd('pop','breaks','Quebras',{pop:'breaks'}))},
  {id:'lpara',label:'Parágrafo',def:true,html:()=>`<div class="rb-form"><div class="rb-fhead">Recuo</div><label>Esquerda <input type="number" step="0.25" min="0" max="10" data-we-num="ml" value="0"> cm</label><label>Direita <input type="number" step="0.25" min="0" max="10" data-we-num="mr" value="0"> cm</label></div><div class="rb-form"><div class="rb-fhead">Espaçamento</div><label>Antes <input type="number" step="6" min="0" max="72" data-we-num="mt" value="0"> pt</label><label>Depois <input type="number" step="6" min="0" max="72" data-we-num="mb" value="8"> pt</label></div>`},
  {id:'arrange',label:'Organizar',def:false,html:()=>rbCol(rbMd('objalign','imgL','Objeto à esquerda',{v:'left'}),rbMd('objalign','imgC','Objeto centralizado',{v:'center'}),rbMd('objalign','imgR','Objeto à direita',{v:'right'}))}
 ]},
 {id:'refs',label:'Referências',groups:[
  {id:'toc',label:'Sumário',def:true,html:()=>rbBig('toc','toc','Sumário')+rbCol(rbMd('tocupdate','undo','Atualizar sumário'))},
  {id:'notes',label:'Notas de rodapé',def:true,html:()=>rbBig('footnote','fn','Inserir nota de rodapé')+rbCol(rbMd('nextnote','next','Próxima nota'))},
  {id:'cite',label:'Citações e bibliografia',def:true,html:()=>rbBig('citation','cite','Inserir citação')+rbCol(`<label class="rb-inline">Estilo <select class="rb-sel" data-we-sel="citestyle"><option value="abnt">ABNT</option><option value="apa">APA</option><option value="vancouver">Vancouver</option></select></label>`,rbMd('sources','biblio','Gerenciar fontes'),rbMd('bibliography','biblio','Referências'))},
  {id:'captions',label:'Legendas',def:true,html:()=>rbBig('pop','caption','Inserir legenda',{pop:'caption'})}
 ]},
 {id:'review',label:'Revisão',groups:[
  {id:'proof',label:'Revisão de texto',def:true,html:()=>rbBig('spell','spell','Ortografia',{cls:wePrefs().spell?'on':''})+rbCol(rbMd('wordcount','count','Contar palavras'))},
  {id:'rcomments',label:'Comentários',def:true,html:()=>rbBig('comment','cplus','Novo comentário')+rbCol(rbMd('cprev','prev','Anterior'),rbMd('cnext','next','Próximo'),rbMd('togglecomments','comment','Mostrar comentários',{cls:wePrefs().comments?'on':''}))},
  {id:'tracking',label:'Controle',def:true,html:()=>rbBig('trackinfo','track','Controlar alterações',{cls:'on locked',tip:'Sempre ativo: tudo o que você inclui ou exclui vira sugestão'})+rbCol(`<label class="rb-inline">${weI('markup')}<select class="rb-sel" data-we-sel="markup"><option value="all">Toda a marcação</option><option value="simple">Marcação simples</option><option value="clean">Sem marcação</option><option value="original">Original</option></select></label>`,rbMd('changespanel','panel','Painel de revisão'))},
  {id:'changes',label:'Alterações',def:true,html:()=>{const w=wePrefs().role==='writer';return rbBig('acceptsel','accept','Aceitar',{dis:!w,tip:w?'Aceitar a alteração selecionada':'Somente o redator aceita sugestões'})+rbBig('rejectsel','reject',w?'Rejeitar':'Retirar sugestão',{tip:w?'Rejeitar a alteração selecionada':'Retira a sua sugestão no trecho selecionado'})+rbCol(rbMd('chprev','prev','Anterior'),rbMd('chnext','next','Próxima'),w?rbMd('acceptall','check','Aceitar todas'):rbMd('withdrawall','x','Retirar todas as minhas'))}},
  {id:'role',label:'Demonstração',def:true,html:()=>rbCol(`<div class="rb-seg" role="radiogroup" aria-label="Perfil de revisão"><button class="${wePrefs().role==='client'?'on':''}" data-we="role" data-v="client">Cliente</button><button class="${wePrefs().role==='writer'?'on':''}" data-we="role" data-v="writer">Redator</button></div>`,`<small class="rb-note">Simula a visão do redator<br>para aceitar sugestões.</small>`)}
 ]},
 {id:'view',label:'Exibir',groups:[
  {id:'views',label:'Modos de exibição',def:true,html:()=>{const v=wePrefs().view;return rbBig('view','read','Modo de leitura',{v:'read',cls:v==='read'?'on':''})+rbBig('view','print','Layout de impressão',{v:'print',cls:v==='print'?'on':''})+rbBig('view','web','Layout da Web',{v:'web',cls:v==='web'?'on':''})+rbBig('focus','focus','Foco')}},
  {id:'show',label:'Mostrar',def:true,html:()=>{const p=wePrefs();const ck=(k,l)=>`<label class="rb-check"><input type="checkbox" data-we-chk="${k}" ${p[k]?'checked':''}><span>${l}</span></label>`;return rbCol(ck('ruler','Régua'),ck('nav','Painel de navegação'),ck('comments','Comentários'))+rbCol(ck('bounds','Limites de página'))}},
  {id:'zoom',label:'Zoom',def:true,html:()=>rbBig('zoom','zin','Zoom',{v:'in',tip:'Aumentar zoom'})+rbCol(rbMd('zoom','zout','Diminuir',{v:'out'}),rbMd('zoom',weT('1:1','tiny'),'100%',{v:'100'}),rbMd('zoom','fit','Largura da página',{v:'fit'}))},
  {id:'custom',label:'Personalizar',def:true,lock:true,html:()=>rbBig('customize','custom','Personalizar ferramentas')}
 ]}
];
const WE_CTX={
 table:{id:'table',label:'Tabela',groups:[
  {id:'trows',label:'Linhas e colunas',html:()=>rbBig('trow','rowA','Inserir acima',{v:'above'})+rbBig('trow','rowB','Inserir abaixo',{v:'below'})+rbBig('tcol','colL','Inserir à esquerda',{v:'left'})+rbBig('tcol','colR','Inserir à direita',{v:'right'})},
  {id:'tdel',label:'Excluir',html:()=>rbCol(rbMd('tdelrow','delRow','Excluir linha'),rbMd('tdelcol','delCol','Excluir coluna'),rbMd('tdeltable','trash','Excluir tabela'))},
  {id:'tstyle',label:'Estilo da tabela',html:()=>`<div class="rb-gallery">${[['grid','Grade'],['abnt','ABNT (aberta)'],['stripe','Listrada'],['blue','Destaque azul']].map(([k,l])=>`<button class="tstyle-card t-${k}" data-we="tstyle" data-v="${k}" title="${l}"><i></i><i></i><i></i><span>${l}</span></button>`).join('')}</div>`},
  {id:'theader',label:'Opções',html:()=>rbCol(rbMd('theader','table','Linha de cabeçalho'),rbMd('tcaption','caption','Legenda da tabela'))}
 ]},
 object:{id:'object',label:'Objeto',groups:[
  {id:'osize',label:'Tamanho',html:()=>rbCol(rbRow(...[25,50,75,100].map(v=>`<button class="rb chip" data-we="objsize" data-v="${v}">${v}%</button>`)),rbRow(rbSm('objsize',weT('−'),'Reduzir',{v:'-'}),rbSm('objsize',weT('+'),'Ampliar',{v:'+'})))},
  {id:'oalign',label:'Posição',html:()=>rbBig('objalign','imgL','Esquerda',{v:'left'})+rbBig('objalign','imgC','Centro',{v:'center'})+rbBig('objalign','imgR','Direita',{v:'right'})},
  {id:'owrap',label:'Disposição do texto',html:()=>rbCol(rbMd('objwrap','inline','Em linha com o texto',{v:'none'}),rbMd('objwrap','imgL','Quadrado à esquerda',{v:'left'}),rbMd('objwrap','imgR','Quadrado à direita',{v:'right'}))},
  {id:'ofill',label:'Cor',html:()=>`<div class="rb-swatches">${['#0071e3','#5e5ce6','#34c759','#ff9f0a','#ff375f','#1d1d1f','#8e8e93','#64d2ff'].map(c=>`<button class="sw" data-we="objfill" data-v="${c}" style="--c:${c}" title="${c}"></button>`).join('')}</div>`},
  {id:'ocap',label:'Legenda',html:()=>rbBig('objcaption','caption','Inserir legenda')+rbBig('objdelete','trash','Excluir')}
 ]}
};
const WE_THEMES=[
 {id:'abnt',name:'ABNT Clássico',desc:'Arial 12, espaçamento 1,5, títulos em maiúsculas e negrito',body:'Arial,Helvetica,sans-serif',head:'Arial,Helvetica,sans-serif',hc:'#1d1d1f',lh:1.5,size:'12pt',h1:'uppercase',align:'justify',indent:'1.25cm'},
 {id:'times',name:'Acadêmico Times',desc:'Times New Roman 12, espaçamento 1,5',body:"'Times New Roman',Times,serif",head:"'Times New Roman',Times,serif",hc:'#1d1d1f',lh:1.5,size:'12pt',h1:'uppercase',align:'justify',indent:'1.25cm'},
 {id:'modern',name:'Moderno Azul',desc:'Sem serifa, títulos em azul, leitura arejada',body:"'Inter','Helvetica Neue',Arial,sans-serif",head:"'Inter','Helvetica Neue',Arial,sans-serif",hc:'#0b5cd5',lh:1.6,size:'11.5pt',h1:'none',align:'left',indent:'0'},
 {id:'elegant',name:'Elegante',desc:'Georgia, títulos em versalete, tom editorial',body:'Georgia,Cambria,serif',head:'Georgia,Cambria,serif',hc:'#3a2f5b',lh:1.55,size:'12pt',h1:'smallcaps',align:'justify',indent:'1.25cm'},
 {id:'compact',name:'Compacto',desc:'Calibri 11, espaçamento simples',body:'Calibri,Carlito,Arial,sans-serif',head:'Calibri,Carlito,Arial,sans-serif',hc:'#1f3864',lh:1.15,size:'11pt',h1:'none',align:'left',indent:'0'}
];
const WE_MARGINS={abnt:{n:'ABNT',d:'Sup. 3 · Inf. 2 · Esq. 3 · Dir. 2 cm',t:3,b:2,l:3,r:2},normal:{n:'Normal',d:'2,5 cm em todos os lados',t:2.5,b:2.5,l:2.5,r:2.5},narrow:{n:'Estreita',d:'1,27 cm em todos os lados',t:1.27,b:1.27,l:1.27,r:1.27},moderate:{n:'Moderada',d:'Sup./Inf. 2,54 · Esq./Dir. 1,91 cm',t:2.54,b:2.54,l:1.91,r:1.91},wide:{n:'Larga',d:'Sup./Inf. 2,54 · Esq./Dir. 5,08 cm',t:2.54,b:2.54,l:5.08,r:5.08}};
const WE_SIZES={a4:{n:'A4',d:'21 × 29,7 cm',w:21,h:29.7},letter:{n:'Carta',d:'21,59 × 27,94 cm',w:21.59,h:27.94},legal:{n:'Ofício',d:'21,59 × 35,56 cm',w:21.59,h:35.56},a5:{n:'A5',d:'14,8 × 21 cm',w:14.8,h:21}};
const WE_CM=37.795;

function weGroupOn(g){const p=wePrefs();if(g.lock)return true;return p.groups[g.id]===undefined?g.def!==false:!!p.groups[g.id]}
function weRibbonHtml(){
  const p=wePrefs(),ctx=weCtxTabs();
  let tabs=WE_TABS.filter(t=>t.groups.some(weGroupOn));
  const allowed=canAccessEditor(WE.key);
  if(!allowed)tabs=WE_TABS.filter(t=>t.id==='view');
  const all=[...tabs,...ctx];
  if(!all.find(t=>t.id===p.tab))p.tab=all[0].id;
  const tab=all.find(t=>t.id===p.tab);
  const tabsHtml=all.map(t=>`<button class="we-tab ${t.id===p.tab?'on':''} ${WE_CTX[t.id]?'ctx':''}" role="tab" aria-selected="${t.id===p.tab}" data-we="tab" data-v="${t.id}">${t.label}</button>`).join('');
  const groups=tab.groups.filter(g=>WE_CTX[tab.id]||weGroupOn(g)).map(g=>`<div class="rg" data-g="${g.id}"><div class="rg-body">${g.html()}</div><div class="rg-label">${g.label}</div></div>`).join('');
  return {tabsHtml,groups};
}
function weCtxTabs(){const out=[];if(WE.selObj)out.push(WE_CTX.object);const r=weGetRange();if(r&&weClosest(r.startContainer,'table'))out.push(WE_CTX.table);return out}
function weRenderRibbon(){
  const t=document.getElementById('we-tabs'),b=document.getElementById('we-ribbon');if(!t||!b)return;
  const {tabsHtml,groups}=weRibbonHtml();
  t.innerHTML=tabsHtml+`<span class="we-tabs-fill"></span>`;
  b.innerHTML=groups;b.classList.remove('swap');void b.offsetWidth;b.classList.add('swap');
  const cs=b.querySelector('[data-we-sel="citestyle"]');if(cs)cs.value=weDoc().cite;
  const mk=b.querySelector('[data-we-sel="markup"]');if(mk)mk.value=wePrefs().markup;
  weUpdateState();weSwatches();
}
function weSwatches(){const p=wePrefs();document.querySelectorAll('.rb [data-we="color"] .we-swatch, [data-we="color"] .we-swatch').forEach(s=>s.style.fill=p.recent.color);document.querySelectorAll('[data-we="hl"] .we-swatch').forEach(s=>s.style.fill=p.recent.hl)}

/* ---------------- Página do editor ---------------- */
function editor(){
 const key=S.editorKey==='final'?'final':'draft';ensureEditor(key);weSeed(key);WE.key=key;
 const allowed=canAccessEditor(key),ready=readyEditor(key);
 const p=wePrefs(),d=weDoc(key);
 const sw=`<div class="we-docs" role="tablist">
   <button class="we-docsw ${key==='draft'?'on':''}" data-action="editor-switch" data-key="draft">${ic('file','sm')}<span>Prévia inicial</span>${S.draftReady&&!S.finalReady&&!S.draftApproved?'':ic('lock','sm')}</button>
   <button class="we-docsw ${key==='final'?'on':''}" data-action="editor-switch" data-key="final">${ic(isFullyPaid()?'shield':'lock','sm')}<span>Trabalho final</span></button></div>`;
 if(!ready) return `<div class="we-head"><div><h1 class="we-h1">Editor de textos</h1><p class="we-sub">Revise, comente e sugira alterações com a equipe de redação.</p></div>${sw}</div><div class="panel panel-pad editor-locked"><div class="editor-locked-icon">${ic('clock','lg')}</div><h2>Documento ainda não disponibilizado</h2><p>Aguarde a conclusão da etapa anterior ou use a simulação de entrega no menu Minha jornada.</p><button class="btn" data-page="journey">Acompanhar etapas</button> <button class="btn white" data-page="finance">Testar cenários</button></div>`;
 const m=WE_MARGINS[d.margins]||WE_MARGINS.abnt,sz=WE_SIZES[d.size]||WE_SIZES.a4;
 const W=(d.orient==='landscape'?sz.h:sz.w),H=(d.orient==='landscape'?sz.w:sz.h);
 const th=WE_THEMES.find(t=>t.id===d.theme)||WE_THEMES[0];
 const sheetStyle=`--pw:${(W*WE_CM).toFixed(0)}px;--ph:${(H*WE_CM).toFixed(0)}px;--mt:${m.t}cm;--mb:${m.b}cm;--ml:${m.l}cm;--mr:${m.r}cm;--bf:${th.body};--hf:${th.head};--hc:${th.hc};--lh:${th.lh};--fs:${th.size};--al:${th.align};--ti:${th.indent};--pc:${d.pageColor};--cols:${d.cols}`;
 const ro=!allowed;const lock=weLockReason(key);
 const banner=weVerBanner(key)||(lock?`<div class="we-banner ${lock.tone}">${weI(lock.icon)}<span>${lock.text}</span>${lock.pay?'<button class="btn small white" data-page="finance">Ver financeiro</button>':''}${lock.demo?`<button class="btn small white" data-fx="sim-return" data-v="${key}">${weI('undo')} Simular retorno do redator</button>`:''}</div>`:'')+(WE.viewVer==null&&!lock?fxNowBar(key):'');
 return `<div class="we ${ro?'ro':''} view-${p.view} mk-${p.markup} ${p.nav?'has-nav':''} ${p.comments?'has-cmts':''} ${p.ruler?'has-ruler':''} ${p.bounds?'has-bounds':''}" id="we" data-key="${key}">
 <div class="we-head"><div class="we-title"><span class="we-docicon">${weI('file')}</span><div><h1 class="we-h1">${key==='draft'?'Prévia inicial':'Trabalho final'}<span class="we-proto">${PROTOCOL}</span></h1><p class="we-sub"><span class="we-dot"></span><span id="we-save">${ro?'Somente leitura':'Salvo no navegador'}</span> · <span class="we-track-pill">${weI('track')} Sugestões ativas</span> · <span>Versão ${fx(key).versions.filter(v=>v.by==='writer').length}</span></p></div></div>
 <div class="we-headr">${sw}${weFlowHead(key)}<button class="btn white small" data-we="pop" data-pop="export" ${weCanExport(key)?'':'disabled title="Requer quitação"'}>${weI('export')} Exportar</button><button class="btn small white we-share" data-we="focus" title="Modo foco">${weI('focus')}</button></div></div>
 ${banner}
 <div class="we-frame">
  <div class="we-tabs" id="we-tabs" role="tablist"></div>
  <div class="we-ribbon" id="we-ribbon"></div>
  <div class="we-stage" id="we-stage">
   <aside class="we-nav" id="we-nav" aria-label="Painel de navegação"></aside>
   <div class="we-canvas" id="we-canvas">
    <button class="btn white small we-readexit" data-we="view" data-v="print">${weI('x')} Sair do modo de leitura</button>
    <div class="we-ruler" id="we-ruler"></div>
    <div class="we-zoom" id="we-zoom">
     <div class="we-sheet border-${d.border}" id="we-sheet" style="${sheetStyle}">
      <div class="we-hdr" data-hf="header" ${ro?'':'contenteditable="true"'} data-ph="Cabeçalho — clique para editar" spellcheck="false">${cleanEditorHtml(d.header)}</div>
      <div class="we-pnum top"></div>
      <div class="we-paper theme-${th.id} ${th.h1}" id="we-paper" ${ro?'':'contenteditable="true"'} spellcheck="${p.spell}" lang="pt-BR" aria-label="Documento">${WE.viewVer!=null&&fx(key).versions[WE.viewVer]?.html!=null?cleanEditorHtml(fx(key).versions[WE.viewVer].html):S.editors[key]}</div>
      <div class="we-fns" id="we-fns"></div>
      <div class="we-ftr" data-hf="footer" ${ro?'':'contenteditable="true"'} data-ph="Rodapé — clique para editar" spellcheck="false">${cleanEditorHtml(d.footer)}</div>
      <div class="we-pnum bottom"></div>
      <div class="we-bounds" id="we-bounds" aria-hidden="true"></div>
      ${d.wm||lock?.pay?`<div class="we-wm" aria-hidden="true">${esc(lock?.pay?'PRÉ-VISUALIZAÇÃO':d.wm)}</div>`:''}
     </div>
    </div>
   </div>
   <aside class="we-side" id="we-side" aria-label="Comentários e alterações">
    <div class="we-side-head"><div class="rb-seg"><button data-we="side" data-v="comments" class="${p.side==='comments'?'on':''}">Comentários <b id="we-ccount">0</b></button><button data-we="side" data-v="changes" class="${p.side==='changes'?'on':''}">Alterações <b id="we-xcount">0</b></button></div></div>
    <div class="we-side-body" id="we-side-body"></div>
   </aside>
  </div>
  <div class="we-status" id="we-status"></div>
 </div>
 <div class="we-bubble" id="we-bubble" role="toolbar" aria-label="Ações do trecho selecionado"></div>
 <div class="we-pop" id="we-pop" hidden></div>
 <input type="file" id="we-file" accept="image/png,image/jpeg,image/gif,image/webp" hidden>
</div>`;
}

/* =====================================================================
   FULLMARK WRITER — montagem, eventos, layout, margem e barra de seleção
   ===================================================================== */
WE.batch=0;
const _wePushRaw=wePush;
wePush=function(kind){if(WE.batch>0)return;_wePushRaw(kind)};

function weSeed(key){
  const d=weDoc(key);if(d.seeded)return;d.seeded=true;
  let html=S.editors[key]||'';
  if(html!==editorSeed(key))return;
  const t=new Date(Date.now()-36e5*3).toISOString();
  const cid='c-seed-'+key;
  if(key==='draft'){
    html=html.replace('prevenção de agravos',`<span class="we-cmt" data-c="${cid}">prevenção de agravos</span>`)
             .replace('qualidade das ações educativas.',`qualidade das ações educativas<ins class="we-ins" data-a="writer" data-n="Redator Fullmark" data-t="${t}">, conforme diretrizes da Política Nacional de Saúde Bucal</ins>.`)
             .replace('<p>A educação em saúde bucal','<p style="text-indent:1.25cm">A educação em saúde bucal');
  }else{
    html=html.replace('comunicação clara com o público',`<span class="we-cmt" data-c="${cid}">comunicação clara com o público</span>`);
  }
  S.editors[key]=html;
  S.editorComments[key] ||= [];
  if(!S.editorComments[key].some(c=>c.id===cid))S.editorComments[key].unshift({id:cid,quote:key==='draft'?'prevenção de agravos':'comunicação clara com o público',text:key==='draft'?'Sugiro citar dados do SB Brasil para contextualizar este ponto. Posso incluir na próxima versão?':'Podemos detalhar quais canais de comunicação foram considerados?',by:'Redator Fullmark',authorId:'writer',at:t,replies:[],kind:'comment'});
  save();
}

function weMount(){
  const root=document.getElementById('we');
  if(!root){WE.paper=null;return}
  const key=root.dataset.key;
  if(WE.key!==key||WE.lastPage!=='editor:'+key){WE.undo=[];WE.redo=[]}
  WE.key=key;WE.lastPage='editor:'+key;
  WE.paper=document.getElementById('we-paper');WE.selObj=null;WE.pending=null;
  (S.editorComments[key]||[]).forEach((c,i)=>{if(!c.id)c.id='c-'+i+'-'+Date.parse(c.at||0)});
  weRenderRibbon();
  const pp=WE.paper;
  pp.classList.toggle('show-marks',!!wePrefs().pilcrow);
  pp.addEventListener('beforeinput',weOnBeforeInput);
  pp.addEventListener('keydown',weOnKey);
  pp.addEventListener('compositionstart',weOnCompStart);
  pp.addEventListener('compositionend',weOnCompEnd);
  pp.addEventListener('paste',weOnPaste);
  pp.addEventListener('drop',e=>{e.preventDefault();const f=[...(e.dataTransfer?.files||[])].find(x=>x.type.startsWith('image/'));if(f&&weCanEdit())weImageFile(f)});
  pp.addEventListener('dragstart',e=>e.preventDefault());
  pp.addEventListener('click',weOnPaperClick);
  pp.addEventListener('input',()=>weChanged());
  document.querySelectorAll('#we [data-hf]').forEach(h=>h.addEventListener('input',()=>{weDoc()[h.dataset.hf]=cleanEditorHtml(h.innerHTML);save()}));
  const st=document.getElementById('we-stage');
  if(st){st.addEventListener('scroll',()=>{weBubble()},{passive:true})}
  if(window.ResizeObserver){WE.ro?.disconnect();WE.ro=new ResizeObserver(()=>{clearTimeout(WE.layoutT);WE.layoutT=setTimeout(()=>{weLayout();weRefreshSide()},60)});WE.ro.observe(document.getElementById('we-canvas'))}
  document.body.classList.toggle('we-focus-on',!!WE.focus);
  weLayout();weRefreshSide();weStatus();weNav();
  requestAnimationFrame(()=>{weLayout();weRefreshSide()});
  if(document.fonts?.ready)document.fonts.ready.then(()=>{if(WE.paper?.isConnected){weLayout();weRefreshSide()}});
}

/* ---------------- Entrada de texto ---------------- */
function weStaticToRange(sr){const r=document.createRange();r.setStart(sr.startContainer,sr.startOffset);r.setEnd(sr.endContainer,sr.endOffset);return r}
function weOnBeforeInput(e){
  const t=e.inputType;
  if(!weCanEdit()){e.preventDefault();if(!t.startsWith('format'))toast(canAccessEditor(WE.key)?'Altere a exibição para "Toda a marcação" para editar.':'Documento somente para leitura.');return}
  if(t==='insertCompositionText'||t==='deleteCompositionText'||t==='insertFromComposition')return;
  if(e.isComposing)return;
  WE.composing=false;
  e.preventDefault();
  switch(t){
    case 'insertText':if(e.data)weInsertText(e.data);break;
    case 'insertReplacementText':{const tx=e.dataTransfer?.getData('text/plain')??e.data;const tr=e.getTargetRanges?.()[0];if(tr&&tx!=null){weReplaceRange(weStaticToRange(tr),tx);const r=weGetRange();if(r){r.collapse(false);weSetRange(r)}}break}
    case 'insertParagraph':weInsertParagraph();break;
    case 'insertLineBreak':weInsertParagraph();break;
    case 'insertFromPaste':case 'insertFromPasteAsQuotation':case 'insertFromYank':{const tx=e.dataTransfer?.getData('text/plain');if(tx)wePaste(tx);break}
    case 'deleteContentBackward':weDeleteDir('back');break;
    case 'deleteContentForward':weDeleteDir('fwd');break;
    case 'deleteWordBackward':weDeleteDir('back','word');break;
    case 'deleteWordForward':weDeleteDir('fwd','word');break;
    case 'deleteSoftLineBackward':case 'deleteHardLineBackward':weDeleteDir('back','lineboundary');break;
    case 'deleteSoftLineForward':case 'deleteHardLineForward':weDeleteDir('fwd','lineboundary');break;
    case 'deleteByCut':case 'deleteContent':{const r=weGetRange();if(r&&!r.collapsed)weDeleteRange(r,'back');break}
    case 'historyUndo':weUndo();break;
    case 'historyRedo':weRedo();break;
    case 'formatBold':weCmd('bold');break;case 'formatItalic':weCmd('italic');break;case 'formatUnderline':weCmd('underline');break;
    case 'formatStrikeThrough':weCmd('strike');break;case 'formatSuperscript':weCmd('sup');break;case 'formatSubscript':weCmd('sub');break;
    default:break;
  }
}
function weOnCompStart(){
  if(!weCanEdit())return;
  WE.composing=true;
  const r=weGetRange();
  if(r&&!r.collapsed){wePush('op');weDeleteRange(r,'replace',{push:false})}
  else wePush('type');
}
function weOnCompEnd(e){
  WE.composing=false;
  const data=e.data;if(!data||!weCanEdit())return;
  const s=window.getSelection();if(!s.rangeCount)return;
  const r=s.getRangeAt(0);const n=r.startContainer,o=r.startOffset;
  if(n.nodeType!==3||o<data.length||n.data.substr(o-data.length,data.length)!==data){weChanged();return}
  if(weOwnIns(n)&&!weInDel(n)){weChanged();return}
  n.deleteData(o-data.length,data.length);
  weCaret(n,o-data.length);
  WE.batch++;try{weInsertText(data)}finally{WE.batch--}
}
function wePaste(text){
  const lines=String(text).replace(/\r/g,'').split('\n');
  wePush('op');WE.batch++;
  try{lines.forEach((ln,i)=>{if(i>0)weInsertParagraph();if(ln)weInsertText(ln.replace(/\t/g,' '),{kind:'op'})})}finally{WE.batch--}
  weChanged();
}
function weOnPaste(e){
  e.preventDefault();if(!weCanEdit())return;
  const f=[...(e.clipboardData?.files||[])].find(x=>x.type.startsWith('image/'));
  if(f){weImageFile(f);return}
  const tx=e.clipboardData?.getData('text/plain');if(tx)wePaste(tx);
}
function weOnKey(e){
  if(!e.isComposing&&e.key!=='Process'&&e.key!=='Dead')WE.composing=false;
  const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
  if((k==='backspace'||k==='delete')&&WE.selObj){e.preventDefault();if(weCanEdit())weDeleteDir('back');return}
  if(k==='tab'&&weCanEdit()){
    e.preventDefault();
    const r=weGetRange();const td=r&&weClosest(r.startContainer,'td,th');
    if(td){const cells=[...td.closest('table').querySelectorAll('td,th')];const i=cells.indexOf(td)+(e.shiftKey?-1:1);const c=cells[i];if(c){const rr=document.createRange();rr.selectNodeContents(c);rr.collapse(false);weSetRange(rr)}return}
    if(r&&weClosest(r.startContainer,'li')){weIndent(e.shiftKey?-1:1);return}
    weInsertText('  ');return;
  }
  if(!mod)return;
  const map={z:e.shiftKey?'redo':'undo',y:'redo',b:'bold',i:'italic',u:'underline',e:['align','center'],l:['align','left'],r:['align','right'],j:['align','justify'],']':'grow','[':'shrink',k:'link',f:'find',h:'replace',enter:'pagebreak',p:'print',s:'savenow'};
  if(e.altKey&&k==='m'){e.preventDefault();weCmd('comment');return}
  const a=map[k];if(!a)return;
  e.preventDefault();
  if(Array.isArray(a))weCmd(a[0],a[1]);else weCmd(a);
}
function weOnPaperClick(e){
  const o=e.target.closest('.we-obj');
  const tb=e.target.closest('.we-tbin');
  if(o&&!(tb&&o.contains(tb))&&WE.paper.contains(o)&&!o.matches('.we-fn,.we-cite')){weSelectObj(o);return}
  const fn=e.target.closest('.we-fn');if(fn){const inp=document.querySelector(`#we-fns [data-fnid="${fn.dataset.fn}"]`);inp?.focus();return}
  if(WE.selObj)weSelectObj(null);
  const a=e.target.closest('.we-cmt');
  if(a){weActivateComment(a.dataset.c,false)}
  const l=e.target.closest('a[href]');if(l&&(e.ctrlKey||e.metaKey)){window.open(l.href,'_blank','noopener')}
}
function weSelectObj(o){
  WE.paper?.querySelectorAll('.we-obj.we-sel').forEach(x=>x.classList.remove('we-sel'));
  WE.selObj=o;
  if(o){o.classList.add('we-sel');const r=document.createRange();r.setStartAfter(o);r.collapse(true);weSetRange(r);WE.selAt={c:r.startContainer,o:r.startOffset};wePrefs().tab='object'}
  else if(wePrefs().tab==='object')wePrefs().tab='home';
  weRenderRibbon();
}

/* ---------------- Estado da faixa (botões ativos) ---------------- */
function weUpdateState(){
  const rib=document.getElementById('we-ribbon');if(!rib||!WE.paper)return;
  const r=weGetRange();if(!r)return;
  const n=r.collapsed?r.startContainer:(r.startContainer.nodeType===3?r.startContainer:(weFirstText(r.commonAncestorContainer)||r.startContainer));
  const cs=weComputed(n);if(!cs)return;
  const pend=WE.pending?.styles||{};
  const set=(st,on)=>rib.querySelectorAll(`[data-st="${st}"]`).forEach(b=>b.classList.toggle('on',!!on));
  set('bold',pend.fontWeight?pend.fontWeight==='700':parseInt(cs.fontWeight,10)>=600);
  set('italic',pend.fontStyle?pend.fontStyle==='italic':cs.fontStyle==='italic');
  set('underline',weDeco(n,'underline'));set('strike',weDeco(n,'line-through'));
  set('sub',cs.verticalAlign==='sub');set('sup',cs.verticalAlign==='super');
  set('ul',weClosest(n,'ul'));set('ol',weClosest(n,'ol'));
  set('pilcrow',wePrefs().pilcrow);set('painter',!!WE.painter);
  const b=weBlock(n);const al=b?getComputedStyle(b).textAlign:'left';
  ['left','center','right','justify'].forEach(a=>set('al-'+a,al===a||(a==='left'&&al==='start')));
  const f=rib.querySelector('[data-we-sel="font"]');
  if(f&&document.activeElement!==f){const fam=(cs.fontFamily.split(',')[0]||'').replace(/["']/g,'').trim();const opt=[...f.options].find(o=>o.value.toLowerCase()===fam.toLowerCase());if(opt)f.value=opt.value;else{f.value='';}}
  const sz=rib.querySelector('[data-we-sel="size"]');
  if(sz&&document.activeElement!==sz){const pt=Math.round(parseFloat(cs.fontSize)*0.75*2)/2;sz.value=String(pt).replace('.',',')}
  const bl=rib.querySelector('[data-we-sel="block"]');
  if(bl&&b){const tg=b.tagName.toLowerCase();bl.value=tg==='blockquote'?'quote':(['h1','h2','h3'].includes(tg)?tg:'p')}
  if(b){const bs=getComputedStyle(b);const sv=(k,v)=>{const i=rib.querySelector(`[data-we-num="${k}"]`);if(i&&document.activeElement!==i)i.value=v};
    sv('ml',(parseFloat(bs.marginLeft)/WE_CM).toFixed(2).replace(/\.?0+$/,'')||'0');sv('mr',(parseFloat(bs.marginRight)/WE_CM).toFixed(2).replace(/\.?0+$/,'')||'0');
    sv('mt',Math.round(parseFloat(bs.marginTop)*0.75));sv('mb',Math.round(parseFloat(bs.marginBottom)*0.75))}
}

/* ---------------- Layout: zoom, régua, páginas ---------------- */
function weLayout(){
  const sheet=document.getElementById('we-sheet'),zoomEl=document.getElementById('we-zoom'),canvas=document.getElementById('we-canvas');
  if(!sheet||!zoomEl||!canvas)return;
  const p=wePrefs(),d=weDoc();
  const pw=parseFloat(sheet.style.getPropertyValue('--pw')),ph=parseFloat(sheet.style.getPropertyValue('--ph'));
  let z=1;
  if(p.view==='web'){z=1}
  else if(p.zoom==='fit'){const avail=canvas.clientWidth-56;z=Math.max(.45,Math.min(1.3,avail/pw))}
  else z=Number(p.zoom)/100||1;
  if(p.view==='read'&&p.zoom==='fit')z=Math.max(.45,Math.min(1.2,(canvas.clientWidth-56)/pw));
  z=Math.round(z*100)/100;WE.z=z;
  zoomEl.style.zoom=z;
  // quebras de página reais: empurram o conteúdo até a próxima folha
  const mt=parseFloat(getComputedStyle(sheet).paddingTop)||0;
  sheet.style.minHeight=ph+'px';
  const sTop=sheet.getBoundingClientRect().top;
  const ratio=sheet.getBoundingClientRect().height/(sheet.offsetHeight||1)||z;
  WE.paper.querySelectorAll('.we-pb').forEach(pb=>{
    pb.style.height='0px';
    if(p.view==='web'){pb.style.height='';return}
    const top=(pb.getBoundingClientRect().top-sTop)/ratio;
    const B=Math.ceil((top+1)/ph)*ph;
    pb.style.height=Math.max(24,B+mt-top)+'px';
  });
  const h=sheet.scrollHeight;
  const n=Math.max(1,Math.ceil((h-2)/ph));
  WE.pages=n;
  if(p.view!=='web')sheet.style.minHeight=(n*ph)+'px';else sheet.style.minHeight='';
  const bd=document.getElementById('we-bounds');
  if(bd){let s='';for(let i=1;i<n;i++)s+=`<div class="we-bound" style="top:${i*ph}px"><span>Página ${i+1}</span></div>`;
    const pn=d.pageNum;if(pn!=='none'){for(let i=0;i<n;i++){const y=pn==='top-right'?i*ph+1.5*WE_CM:(i+1)*ph-1.5*WE_CM;s+=`<span class="we-pagenum ${pn}" style="top:${y}px">${d.pageFmt==='roman'?weRoman(i+1):i+1}</span>`}}
    bd.innerHTML=s}
  // régua
  const ru=document.getElementById('we-ruler');
  if(ru&&p.ruler&&p.view!=='web'){
    const m=WE_MARGINS[d.margins]||WE_MARGINS.abnt;const wcm=pw/WE_CM;let ticks='';
    for(let c=0;c<=Math.floor(wcm*2);c++){const x=c*0.5*WE_CM*z;const big=c%2===0;ticks+=`<i class="${big?'b':''}" style="left:${x}px">${big&&c>0&&c/2<wcm?`<em>${c/2}</em>`:''}</i>`}
    ru.style.width=(pw*z)+'px';
    ru.innerHTML=`<div class="rm l" style="width:${m.l*WE_CM*z}px"></div><div class="rm r" style="width:${m.r*WE_CM*z}px"></div>${ticks}`;
  }
  weNumbering();weFootnotes();weStatus();weNav();
}
function weRoman(n){const v=[[10,'x'],[9,'ix'],[5,'v'],[4,'iv'],[1,'i']];let s='';for(const [a,b] of v)while(n>=a){s+=b;n-=a}return s}
function weNumbering(){
  if(!WE.paper)return;
  const counts={};
  WE.paper.querySelectorAll('.we-cap').forEach(c=>{if(weInDel(c)&&wePrefs().markup!=='all')return;const k=c.dataset.k||'Figura';counts[k]=(counts[k]||0)+1;const n=c.querySelector('.we-capn');if(n&&n.textContent!==String(counts[k]))n.textContent=counts[k]});
  // citações
  const d=weDoc();const order=[];
  WE.paper.querySelectorAll('.we-cite').forEach(c=>{const id=c.dataset.src;if(!order.includes(id))order.push(id);const t=weCiteText(id,c.dataset.p,c.dataset.m,order.indexOf(id)+1,d.cite);if(c.textContent!==t)c.textContent=t});
}
function weFootnotes(){
  const box=document.getElementById('we-fns');if(!box||!WE.paper)return;
  const d=weDoc();const sups=[...WE.paper.querySelectorAll('.we-fn')];
  sups.forEach((s,i)=>{if(s.textContent!==String(i+1))s.textContent=i+1});
  if(!sups.length){box.innerHTML='';box.hidden=true;return}
  box.hidden=false;
  const focused=document.activeElement?.closest?.('#we-fns')?document.activeElement.dataset.fnid:null;
  const html=`<div class="we-fns-rule"></div>`+sups.map((s,i)=>{const f=d.fns.find(x=>x.id===s.dataset.fn)||{text:''};const gone=!!weInDel(s);return `<div class="we-fn-row ${gone?'gone':''}"><sup>${i+1}</sup><span class="we-fn-text" contenteditable="${canAccessEditor(WE.key)?'true':'false'}" data-fnid="${s.dataset.fn}" data-ph="Texto da nota de rodapé">${esc(f.text)}</span></div>`}).join('');
  if(box.dataset.sig!==html){if(!focused){box.innerHTML=html;box.dataset.sig=html}}
}
function weNav(){
  const nav=document.getElementById('we-nav');if(!nav||!WE.paper||!wePrefs().nav)return;
  const hs=[...WE.paper.querySelectorAll('h1,h2,h3')].filter(h=>!weInDel(h)&&h.textContent.trim());
  nav.innerHTML=`<div class="we-nav-h">Navegação</div>`+(hs.length?hs.map((h,i)=>`<button class="we-nav-i l${h.tagName[1]}" data-we="navgo" data-v="${i}">${esc(h.textContent.trim().slice(0,70))}</button>`).join(''):'<p class="we-nav-empty">Use “Título 1, 2 ou 3” para criar seções navegáveis.</p>');
}
function weFinalText(){
  if(!WE.paper)return '';
  const c=WE.paper.cloneNode(true);c.querySelectorAll('del.we-del,.we-delblk').forEach(x=>x.remove());
  return (c.innerText||c.textContent||'').replace(/​/g,'');
}
function weWords(t){return (t.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu)||[]).length}
function weStatus(){
  const st=document.getElementById('we-status');if(!st||!WE.paper)return;
  const p=wePrefs();const words=weWords(weFinalText());
  const ch=weChangeEls();const mine=ch.filter(x=>x.dataset.a==='client').length,wr=ch.filter(x=>x.dataset.a==='writer').length;
  const cm=(S.editorComments[WE.key]||[]).filter(c=>!c.resolved).length;
  const zp=Math.round((WE.z||1)*100);
  st.innerHTML=`<span>Página ${WE.curPage||1} de ${WE.pages||1}</span><span>${words.toLocaleString('pt-BR')} palavras</span><span>Português (Brasil)</span><button class="we-st-btn" data-we="changespanel">${weI('track')} ${mine+wr} sugest${mine+wr===1?'ão':'ões'}</button><button class="we-st-btn" data-we="side" data-v="comments">${weI('comment')} ${cm} comentário${cm===1?'':'s'}</button><span class="we-st-fill"></span><span class="we-st-mode">${({all:'Toda a marcação',simple:'Marcação simples',clean:'Sem marcação',original:'Original'})[p.markup]}</span><button class="we-st-btn" data-we="zoom" data-v="out" title="Diminuir zoom">−</button><input type="range" min="40" max="200" step="5" value="${zp}" data-we-zoom aria-label="Zoom"><button class="we-st-btn" data-we="zoom" data-v="in" title="Aumentar zoom">+</button><button class="we-st-btn zv" data-we="zoom" data-v="fit" title="Ajustar à largura">${zp}%</button>`;
  const cc=document.getElementById('we-ccount');if(cc)cc.textContent=cm;
  const pb=document.getElementById('fx-pend');if(pb){const pp=fxPendingMine();const n=pp.total+pp.cmt;pb.textContent=n;pb.hidden=!n}
  const xc=document.getElementById('we-xcount');if(xc)xc.textContent=mine+wr;
}

/* ---------------- Margem: comentários e alterações ---------------- */
function weRefreshSide(){
  const body=document.getElementById('we-side-body');if(!body||!WE.paper)return;
  const p=wePrefs();
  document.querySelectorAll('#we-side .rb-seg button').forEach(b=>b.classList.toggle('on',b.dataset.v===p.side));
  if(p.side==='changes'){weChangesList(body);weStatus();return}
  const list=(S.editorComments[WE.key]||[]);
  const canC=canAccessEditor(WE.key);
  const meId=weMe().id;
  const cards=[];
  const bTop=body.getBoundingClientRect().top;
  const z=1;
  list.forEach(c=>{
    if(c.resolved&&!WE.showResolved)return;
    const anc=WE.paper.querySelector(`.we-cmt[data-c="${c.id}"]`);
    const y=anc?anc.getBoundingClientRect().top-bTop:null;
    cards.push({c,y,anc});
  });
  if(WE.composer){const anc=WE.paper.querySelector(`.we-cmt[data-c="${WE.composer.id}"]`);cards.push({composer:true,y:anc?anc.getBoundingClientRect().top-bTop:0,c:WE.composer})}
  const anchored=cards.filter(x=>x.y!=null).sort((a,b)=>a.y-b.y),free=cards.filter(x=>x.y==null);
  const html=[];
  const ini=n=>esc(String(n||'?').replace(/^(Dra?\.|Prof\.?|Sr\.?|Sra\.?)\s*/,'').split(' ').slice(0,2).map(x=>x[0]).join('').toUpperCase());
  const card=(x)=>{
    if(x.composer){const k=x.c.kind;return `<div class="we-card composer ${k==='praise'?'praise':''}" data-cid="${x.c.id}"><div class="we-card-h"><span class="we-av me">${ini(weMe().name)}</span><b>${esc(weMe().name)}</b>${k==='praise'?'<span class="we-tag praise">'+weI('praise')+' Elogio</span>':''}</div>${k==='praise'?`<div class="we-chips">${['Muito bem escrito!','Argumento excelente.','Ótima escolha de fonte.','Ficou claro e objetivo.'].map(t=>`<button data-we="praisechip" data-v="${esc(t)}">${t}</button>`).join('')}</div>`:''}<textarea id="we-ctext" rows="3" placeholder="${k==='praise'?'Deixe um elogio (opcional)…':'Comente ou adicione @menção…'}">${esc(x.c.draft||'')}</textarea><div class="we-card-a"><button class="btn white small" data-we="ccancel">Cancelar</button><button class="btn small" data-we="csubmit">${k==='praise'?'Elogiar':'Comentar'}</button></div></div>`}
    const c=x.c;const mine=(c.authorId||'client')===meId;const praise=c.kind==='praise';
    const reps=(c.replies||[]).map(r=>`<div class="we-rep"><div class="we-card-h"><span class="we-av sm ${r.authorId==='writer'?'wr':''}">${ini(r.by)}</span><b>${esc(r.by)}</b><small>${weAgo(r.at)}</small></div><p>${esc(r.text)}</p></div>`).join('');
    return `<div class="we-card ${praise?'praise':''} ${c.resolved?'resolved':''} ${WE.activeC===c.id?'on':''} ${x.y==null?'free':''}" data-cid="${c.id}" data-we="cfocus" data-v="${c.id}">
      <div class="we-card-h"><span class="we-av ${c.authorId==='writer'?'wr':''}">${ini(c.by)}</span><div class="we-card-who"><b>${esc(c.by)}</b><small>${weAgo(c.at)}${x.y==null&&c.quote?' · trecho alterado':''}${x.y==null&&!c.quote?' · geral':''}</small></div>
      ${canC?`<span class="we-card-tools">${!c.resolved?`<button title="Resolver" data-we="cresolve" data-v="${c.id}">${weI('resolve')}</button>`:`<button title="Reabrir" data-we="creopen" data-v="${c.id}">${weI('undo')}</button>`}${mine?`<button title="Excluir" data-we="cdelete" data-v="${c.id}">${weI('trash')}</button>`:''}</span>`:''}</div>
      ${praise?`<span class="we-tag praise">${weI('praise')} Elogio</span>`:''}
      ${x.y==null&&c.quote?`<blockquote>“${esc(c.quote.slice(0,120))}”</blockquote>`:''}
      <p class="we-ctext">${esc(c.text)}</p>${reps}
      ${canC&&!c.resolved?`<div class="we-reply"><input placeholder="Responder…" data-reply="${c.id}"><button class="rb sm" data-we="creply" data-v="${c.id}" title="Responder">${weI('reply')}</button></div>`:''}
    </div>`};
  free.forEach(x=>html.push(card(x)));
  anchored.forEach(x=>html.push(card(x)));
  if(!cards.length)html.push(`<div class="we-side-empty">${weI('comment')}<b>Nenhum comentário</b><span>Selecione um trecho e use a barra que aparece para comentar ou elogiar.</span></div>`);
  if(list.some(c=>c.resolved))html.push(`<button class="we-resolved-t" data-we="toggleresolved">${WE.showResolved?'Ocultar':'Mostrar'} resolvidos (${list.filter(c=>c.resolved).length})</button>`);
  const keep=document.getElementById('we-ctext');const draft=keep?keep.value:null;const hadFocus=document.activeElement===keep;
  body.innerHTML=html.join('');
  if(draft!=null){const t=document.getElementById('we-ctext');if(t){t.value=draft;if(hadFocus)t.focus()}}
  // posicionamento estilo Google Docs
  if(window.innerWidth>1000&&p.comments){
    let last=0;const els=[...body.querySelectorAll('.we-card')];
    const want=new Map();anchored.forEach(x=>want.set(x.composer?x.c.id:x.c.id,Math.max(0,x.y-4)));
    els.forEach(el=>{const y=want.has(el.dataset.cid)&&!el.classList.contains('free')?want.get(el.dataset.cid):last;const top=Math.max(y,last);el.style.position='absolute';el.style.top=top+'px';last=top+el.offsetHeight+10});
    body.style.minHeight=last+'px';
    // card ativo alinha exatamente ao trecho
    if(WE.activeC&&want.has(WE.activeC)){const act=body.querySelector(`.we-card[data-cid="${WE.activeC}"]`);if(act){const shift=want.get(WE.activeC)-parseFloat(act.style.top);if(shift<0){els.forEach(el=>{el.style.top=(parseFloat(el.style.top)+shift)+'px'});let prevB=-Infinity;els.forEach(el=>{let t=parseFloat(el.style.top);if(el!==act&&els.indexOf(el)<els.indexOf(act)){}if(t<prevB+10)t=prevB+10;el.style.top=Math.max(0,t)+'px';prevB=t+el.offsetHeight})}}}
  }else{body.style.minHeight='';body.querySelectorAll('.we-card').forEach(el=>{el.style.position='';el.style.top=''})}
  WE.paper.querySelectorAll('.we-cmt').forEach(a=>{const c=list.find(x=>x.id===a.dataset.c);a.classList.toggle('on',WE.activeC===a.dataset.c);a.classList.toggle('res',!c||!!c.resolved);a.classList.toggle('praise',c?.kind==='praise');a.classList.toggle('pending',!c&&WE.composer?.id===a.dataset.c)});
  weStatus();
}
function weAgo(at){if(!at)return '';const s=(Date.now()-Date.parse(at))/1000;if(s<60)return 'agora';if(s<3600)return Math.floor(s/60)+' min';if(s<86400)return Math.floor(s/3600)+' h';return formatDate(at)}
function weChangeLabel(el){
  if(el.matches('ins.we-ins'))return el.querySelector('.we-obj')?'Objeto inserido':'Inserção';
  if(el.matches('del.we-del'))return el.querySelector('.we-obj')?'Objeto excluído':'Exclusão';
  if(el.matches('span.we-fmt'))return 'Formatação: '+(el.dataset.f||'texto');
  if(el.matches('.we-newpara'))return 'Novo parágrafo';
  if(el.matches('.we-pfmt'))return 'Formatação de parágrafo';
  if(el.matches('.we-insblk'))return 'Bloco inserido';
  if(el.matches('.we-insrow'))return 'Linha inserida';
  if(el.matches('.we-delblk'))return 'Exclusão de bloco';
  return 'Alteração';
}
function weChangesList(body){
  const ch=weChangeEls().filter(x=>!x.parentElement.closest('.we-insblk,ins.we-ins[data-a="'+x.dataset.a+'"]')||x.matches('del'));
  const w=wePrefs().role==='writer';const me=weMe().id;
  if(!ch.length){body.innerHTML=`<div class="we-side-empty">${weI('track')}<b>Nenhuma sugestão</b><span>Tudo o que você incluir ou excluir no texto aparece aqui, em azul, para o redator avaliar.</span></div>`;return}
  const head=`<div class="we-ch-sum"><span>${ch.filter(x=>x.dataset.a==='client').length} suas · ${ch.filter(x=>x.dataset.a==='writer').length} do redator</span>${w?`<button class="btn small" data-we="acceptall">${weI('check')} Aceitar todas</button>`:`<button class="btn white small" data-we="withdrawall">Retirar minhas</button>`}</div>`;
  body.innerHTML=head+ch.map((el,i)=>{el.dataset.cx=i;const own=el.dataset.a===me;const txt=(el.textContent||'').replace(/​/g,'').trim().slice(0,90)||'—';
    return `<div class="we-ch ${el.dataset.a==='writer'?'wr':''}" data-we="chgo" data-v="${i}"><div class="we-card-h"><span class="we-av sm ${el.dataset.a==='writer'?'wr':''}">${esc((el.dataset.n||'?').replace(/^(Dra?\.)\s*/,'').split(' ').map(x=>x[0]).slice(0,2).join(''))}</span><div class="we-card-who"><b>${esc(weChangeLabel(el))}</b><small>${esc(el.dataset.n||'')} · ${weAgo(el.dataset.t)}</small></div></div><p class="we-ch-t ${el.matches('del')?'del':el.matches('ins')?'ins':''}">${esc(txt)}</p><div class="we-ch-a">${w?`<button class="btn small" data-we="chaccept" data-v="${i}">Aceitar</button><button class="btn white small" data-we="chreject" data-v="${i}">Rejeitar</button>`:own?`<button class="btn white small" data-we="chreject" data-v="${i}">Retirar sugestão</button>`:'<small class="muted">Aguardando sua leitura</small>'}</div></div>`}).join('');
}
function weActivateComment(id,scroll=true){
  WE.activeC=id;weRefreshSide();
  if(scroll){const a=WE.paper.querySelector(`.we-cmt[data-c="${id}"]`);if(a)a.scrollIntoView({behavior:'smooth',block:'center'})}
}

/* ---------------- Barra flutuante de seleção ---------------- */
const WE_BUBBLE=[
 ['bold',weT('<b>N</b>'),'Negrito'],['italic',weT('<i>I</i>','serif'),'Itálico'],['underline',weT('<u>S</u>'),'Sublinhado'],['strike',weT('<s>ab</s>','tiny'),'Tachado'],
 ['|'],['bhl','hl','Destacar em amarelo'],['comment','cplus','Comentar'],['praise','praise','Elogiar'],['|'],['ai','ai','Perguntar à IA'],['websearch','globe','Pesquisar na web'],['|'],['remove','trash','Remover (sugerir exclusão)']
];
function weBubble(){
  const bb=document.getElementById('we-bubble');if(!bb||!WE.paper)return;
  const s=window.getSelection();
  if(!s.rangeCount||WE.composer||WE.composing){bb.classList.remove('on');return}
  const r=s.getRangeAt(0);
  if(r.collapsed||!WE.paper.contains(r.commonAncestorContainer)||!r.toString().trim()){bb.classList.remove('on');return}
  const ro=!weCanEdit();const bset=wePrefs().bubble;
  const items=WE_BUBBLE.filter(x=>x[0]==='|'||!bset||bset[x[0]]!==false).filter(x=>!ro||['|','ai','websearch','copy'].includes(x[0]));
  const list=ro?[['copy','copy','Copiar'],['|'],...items.filter(x=>x[0]!=='|')]:items;
  const html=list.map(x=>x[0]==='|'?'<span class="bsep"></span>':`<button data-we="${x[0]==='bhl'?'hl':x[0]}" ${x[0]==='bhl'?'data-v="#fff176"':''} title="${x[2]}" class="${x[0]==='praise'?'g':x[0]==='ai'?'ai':x[0]==='remove'?'r':''}">${x[1].startsWith('<')?x[1]:weI(x[1])}${['comment','praise','ai'].includes(x[0])?`<span>${x[0]==='comment'?'Comentar':x[0]==='praise'?'Elogiar':'IA'}</span>`:''}</button>`).join('').replace(/^<span class="bsep"><\/span>|<span class="bsep"><\/span>$/g,'');
  if(bb.dataset.sig!==html){bb.innerHTML=html;bb.dataset.sig=html}
  const rects=r.getClientRects();const rc=rects[0]||r.getBoundingClientRect();
  const all=r.getBoundingClientRect();
  bb.classList.add('on');
  const bw=bb.offsetWidth,bh=bb.offsetHeight;
  let x=Math.min(Math.max(8,(rc.left+(rects.length>1?all.left+all.width/2-rc.left:rc.width/2))-bw/2),window.innerWidth-bw-8);
  let y=rc.top-bh-10;let below=false;
  const topLimit=(document.getElementById('we-stage')?.getBoundingClientRect().top||0);
  if(y<topLimit){y=all.bottom+10;below=true}
  if(all.bottom<topLimit||all.top>window.innerHeight){bb.classList.remove('on');return}
  bb.style.left=x+'px';bb.style.top=y+'px';bb.classList.toggle('below',below);
}

/* ---------------- Eventos globais (uma vez) ---------------- */
let weRaf=0,weCtxSig='';
document.addEventListener('selectionchange',()=>{
  if(!WE.paper||!WE.paper.isConnected)return;
  cancelAnimationFrame(weRaf);
  weRaf=requestAnimationFrame(()=>{
    const s=window.getSelection();if(!s.rangeCount)return;
    const r=s.getRangeAt(0);
    if(!WE.paper.contains(r.commonAncestorContainer))return;
    WE.saved=r.cloneRange();
    if(WE.selObj&&WE.selAt&&(r.startContainer!==WE.selAt.c||r.startOffset!==WE.selAt.o||!r.collapsed)){WE.selAt=null;weSelectObj(null)}
    if(WE.pending&&r.collapsed&&WE.pendingAt&&(WE.pendingAt.node!==r.startContainer||WE.pendingAt.off!==r.startOffset)){WE.pending=null}
    weUpdateState();weBubble();
    const sig=weCtxTabs().map(t=>t.id).join();
    if(sig!==weCtxSig){weCtxSig=sig;if(sig.includes('table')&&!sig.includes('object')&&wePrefs().tab==='home'&&!WE.tableAuto){}weRenderRibbon()}
    // página atual
    const sheet=document.getElementById('we-sheet');if(sheet){const rc=r.getBoundingClientRect();const st=sheet.getBoundingClientRect();const ph=parseFloat(sheet.style.getPropertyValue('--ph'))*(WE.z||1);const pg=Math.min(WE.pages||1,Math.max(1,Math.floor((rc.top-st.top)/ph)+1));if(pg!==WE.curPage){WE.curPage=pg;weStatus()}}
    if(WE.painter&&!r.collapsed){weApplyPainter()}
  });
});
document.addEventListener('mousedown',e=>{
  if(e.target.closest('#we-ribbon [data-we], #we-bubble [data-we], #we-tabs [data-we], #we-pop [data-we]:not(input):not(textarea)')&&!e.target.closest('select,input,textarea'))e.preventDefault();
  const pop=document.getElementById('we-pop');
  if(pop&&!pop.hidden&&!e.target.closest('#we-pop,[data-pop]'))weClosePop();
});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-we]');
  if(!el||!document.getElementById('we')&&!el.closest('.modal-box'))return;
  if(el.disabled)return;
  const cmd=el.dataset.we;
  if(cmd==='pop'||el.dataset.pop&&cmd==='pop'){weOpenPop(el.dataset.pop,el);return}
  if(el.dataset.pop&&!['tab'].includes(cmd)&&cmd==='pop'){return}
  weCmd(cmd,el.dataset.v,el,e);
});
document.addEventListener('change',e=>{
  const el=e.target;if(!document.getElementById('we'))return;
  if(el.matches('[data-we-sel]'))weSel(el.dataset.weSel,el.value,el);
  if(el.matches('[data-we-num]'))weNum(el.dataset.weNum,el.value);
  if(el.matches('[data-we-chk]')){wePrefs()[el.dataset.weChk]=el.checked;save();weApplyView()}
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.matches?.('[data-we-zoom]')){wePrefs().zoom=Number(el.value);weLayout();weRefreshSide();save()}
  if(el.matches?.('.we-fn-text')){const d=weDoc();const f=d.fns.find(x=>x.id===el.dataset.fnid);if(f){f.text=el.textContent;save()}}
  if(el.id==='we-ctext'&&WE.composer)WE.composer.draft=el.value;
  if(el.id==='we-find-q')weFindRun();
});
document.addEventListener('keydown',e=>{
  if(!document.getElementById('we'))return;
  if(e.key==='Escape'){
    const pop=document.getElementById('we-pop');if(pop&&!pop.hidden){weClosePop();return}
    if(WE.composer){weCmd('ccancel');return}
    if(WE.focus){weCmd('focus');return}
    if(wePrefs().view==='read'){weCmd('view','print');return}
  }
  if(e.target.matches?.('[data-reply]')&&e.key==='Enter'){e.preventDefault();weCmd('creply',e.target.dataset.reply)}
  if(e.target.id==='we-ctext'&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();weCmd('csubmit')}
  if(e.target.matches?.('[data-we-sel="size"]')&&e.key==='Enter'){e.preventDefault();weSel('size',e.target.value,e.target)}
  if(e.target.matches?.('.we-fn-text')&&e.key==='Enter'){e.preventDefault()}
});
window.addEventListener('resize',()=>{if(WE.paper?.isConnected){weBubble();clearTimeout(WE.layoutT);WE.layoutT=setTimeout(()=>{weLayout();weRefreshSide()},80)}});
window.addEventListener('scroll',()=>{if(WE.paper?.isConnected)weBubble()},{passive:true});

/* =====================================================================
   FULLMARK WRITER — comandos, menus, inserções, referências, revisão
   ===================================================================== */
const WE_HL=[['#fff176','Amarelo'],['#b9f6ca','Verde'],['#b3e5fc','Azul'],['#f8bbd0','Rosa'],['#ffcc80','Laranja'],['#d1c4e9','Lilás'],['#e0e0e0','Cinza'],['#ffff00','Amarelo forte'],['#00ffff','Turquesa'],['#ff80ab','Pink']];
const WE_COLORS=['#000000','#434343','#666666','#999999','#c0c0c0','#ffffff','#c00000','#ff3b30','#ff9500','#ffcc00','#34c759','#00b050','#00b0f0','#0071e3','#0b3d91','#002060','#5e5ce6','#7030a0','#af52de','#ff2d55'];
const WE_SYMBOLS='§ ¶ © ® ™ ° ± × ÷ ≠ ≈ ≤ ≥ ∞ √ ∑ ∏ ∫ ∂ ∆ ∇ π α β γ δ ε θ λ μ σ φ ω Ω Δ Σ Φ → ← ↑ ↓ ↔ ⇒ ⇔ ∈ ∉ ⊂ ∪ ∩ ∀ ∃ ¬ ∧ ∨ • … – — « » “ ” ‘ ’ ¹ ² ³ ½ ¼ ¾ ‰ € £ ¥ ¢ ✓ ✗ ★ ☆ ♀ ♂ ℃ µ Å'.split(' ');
const WE_SYM_NAMES={'§':'parágrafo seção','¶':'pilcrow','©':'copyright','®':'registrado','™':'marca','°':'grau','±':'mais ou menos','×':'multiplicação vezes','÷':'divisão','≠':'diferente','≈':'aproximadamente','≤':'menor ou igual','≥':'maior ou igual','∞':'infinito','√':'raiz','∑':'somatório','∏':'produtório','∫':'integral','∂':'derivada parcial','∆':'delta variação','∇':'nabla','π':'pi','α':'alfa','β':'beta','γ':'gama','δ':'delta','ε':'épsilon','θ':'teta','λ':'lambda','μ':'mi micro','σ':'sigma desvio','φ':'fi','ω':'ômega','Ω':'ômega ohm','→':'seta direita','←':'seta esquerda','⇒':'implica','⇔':'equivalente','∈':'pertence','∉':'não pertence','∀':'para todo','∃':'existe','•':'marcador','…':'reticências','–':'traço meia-risca','—':'travessão','€':'euro','£':'libra','✓':'visto check','✗':'xis','★':'estrela','℃':'celsius','µ':'micro','‰':'por mil'};

function weCmd(cmd,v,el,ev){
  const p=wePrefs(),d=weDoc();
  const editCmds=new Set(['undo','redo','cut','paste','painter','bold','italic','underline','strike','sub','sup','hl','color','grow','shrink','clear','case','ul','ol','outdent','indent','align','firstline','replace','blankpage','pagebreak','image','link','textbox','date','equation','symbol','theme','margins','orient','size','cols','toc','tocupdate','footnote','citation','bibliography','caption','remove','comment','praise','objsize','objalign','objwrap','objfill','objcaption','objdelete','trow','tcol','tdelrow','tdelcol','tdeltable','tstyle','theader','tcaption','insertcover','inserttable','insertshape','inserticon','insertmodel','hfpreset','pagenum','wm','pagecolor','border','paraspace','linesp','spacebefore','spaceafter','pbreak','colbreak','capinsert','acceptsel','rejectsel','acceptall','withdrawall','chaccept','chreject','csubmit','sym','eqinsert','citeinsert']);
  if(editCmds.has(cmd)&&!canAccessEditor(WE.key)){toast('Documento somente para leitura.','error');return}
  if(editCmds.has(cmd)&&!['comment','praise','csubmit','acceptall','withdrawall','chaccept','chreject','acceptsel','rejectsel'].includes(cmd)&&!weCanEdit()&&!['undo','redo'].includes(cmd)){toast('Volte para “Toda a marcação” e o layout de impressão para editar.');return}
  weClosePopIf(cmd);
  switch(cmd){
   case 'tab':p.tab=v;save();weRenderRibbon();return;
   case 'undo':return weUndo();case 'redo':return weRedo();
   case 'savenow':weSaveNow();toast('Documento salvo neste navegador.','success');return;
   case 'copy':{weFocus();try{document.execCommand('copy');toast('Copiado.')}catch{toast('Use Ctrl+C para copiar.')}return}
   case 'cut':{weFocus();const r=weGetRange();if(!r||r.collapsed)return toast('Selecione um trecho.');try{navigator.clipboard?.writeText(r.toString())}catch{}weDeleteRange(r,'back');toast('Recortado (exclusão sugerida).');return}
   case 'paste':{if(navigator.clipboard?.readText){navigator.clipboard.readText().then(t=>{weFocus();if(WE.saved)weSetRange(WE.saved);wePaste(t)}).catch(()=>toast('Use Ctrl+V para colar.'))}else toast('Use Ctrl+V para colar.');return}
   case 'painter':{const r=weGetRange();if(!r)return;const cs=weComputed(r.startContainer);WE.painter={fontWeight:cs.fontWeight,fontStyle:cs.fontStyle,color:cs.color,fontFamily:cs.fontFamily,fontSize:cs.fontSize,backgroundColor:weBg(r.startContainer)};toast('Pincel ativo: selecione o texto que receberá a formatação.');weUpdateState();return}
   case 'bold':return weApplyInline({},'Negrito',{toggle:'bold'});
   case 'italic':return weApplyInline({},'Itálico',{toggle:'italic'});
   case 'underline':return weApplyInline({},'Sublinhado',{toggle:'underline'});
   case 'strike':return weApplyInline({},'Tachado',{toggle:'line-through'});
   case 'sub':return weApplyInline({},'Subscrito',{toggle:'sub'});
   case 'sup':return weApplyInline({},'Sobrescrito',{toggle:'sup'});
   case 'hl':{const c=v||p.recent.hl;p.recent.hl=c;save();weSwatches();weApplyInline({backgroundColor:c==='none'?'transparent':c},c==='none'?'Sem realce':'Realce');weBubble();return}
   case 'color':{const c=v||p.recent.color;p.recent.color=c;save();weSwatches();weApplyInline({color:c==='auto'?'inherit':c},'Cor da fonte');return}
   case 'grow':return weFontSizeStep(1);case 'shrink':return weFontSizeStep(-1);
   case 'clear':return weClearFormat();
   case 'case':return weCase(v);
   case 'ul':return weList('ul');case 'ol':return weList('ol');
   case 'outdent':return weIndent(-1);case 'indent':return weIndent(1);
   case 'align':return weBlockStyle({textAlign:v},'Alinhamento');
   case 'firstline':return weBlockStyle(b=>({textIndent:(parseFloat(getComputedStyle(b).textIndent)>1?'0':'1.25cm')}),'Recuo de primeira linha');
   case 'linesp':return weBlockStyle({lineHeight:v},'Espaçamento entre linhas');
   case 'spacebefore':return weBlockStyle(b=>({marginTop:parseFloat(getComputedStyle(b).marginTop)>2?'0pt':'12pt'}),'Espaço antes');
   case 'spaceafter':return weBlockStyle(b=>({marginBottom:parseFloat(getComputedStyle(b).marginBottom)>2?'0pt':'12pt'}),'Espaço depois');
   case 'pilcrow':p.pilcrow=!p.pilcrow;save();WE.paper.classList.toggle('show-marks',p.pilcrow);weUpdateState();return;
   case 'find':case 'replace':return weFindPanel(cmd==='replace');
   case 'findnext':return weFindStep(1);case 'findprev':return weFindStep(-1);
   case 'replaceone':return weReplaceOne();case 'replaceall':return weReplaceAll();
   case 'findclose':document.getElementById('we-find')?.remove();CSS.highlights?.delete('we-find');CSS.highlights?.delete('we-find-cur');return;
   case 'selall':{const r=document.createRange();r.selectNodeContents(WE.paper);weFocus();weSetRange(r);return}
   /* Inserir */
   case 'insertcover':return weInsertCover(v);
   case 'blankpage':{WE.batch++;wePush('op');try{weInsertNode(weMkPB(),{block:true});weInsertNode(weMkPB(),{block:true})}finally{WE.batch--}toast('Página em branco inserida.');return}
   case 'pagebreak':case 'pbreak':weInsertNode(weMkPB(),{block:true});return;
   case 'colbreak':{const x=document.createElement('div');x.className='we-colbreak';x.contentEditable='false';weInsertNode(x,{block:true});return}
   case 'inserttable':return weInsertTable(...String(v).split('x').map(Number));
   case 'image':document.getElementById('we-file').onchange=e=>{const f=e.target.files[0];if(f)weImageFile(f);e.target.value=''};document.getElementById('we-file').click();return;
   case 'insertshape':return weInsertFigure(weShapeSvg(v),'shape',{width:'40%'});
   case 'inserticon':return weInsertIcon(v);
   case 'insertmodel':return weInsertFigure(weModelHtml(v),'model',{width:'36%'},{model:v});
   case 'comment':return weStartComment('comment');
   case 'praise':return weStartComment('praise');
   case 'link':return weLinkModal();
   case 'hfpreset':return weHF(v,el);
   case 'pagenum':d.pageNum=v==='roman'?d.pageNum:v;if(v==='roman')d.pageFmt=d.pageFmt==='roman'?'arabic':'roman';save();weLayout();toast(v==='none'?'Numeração removida.':'Numeração de página atualizada.');return;
   case 'textbox':{const f=document.createElement('figure');f.className='we-obj we-textbox';f.contentEditable='false';f.style.width='60%';f.innerHTML='<div class="we-tbin" contenteditable="true">Digite o texto da caixa aqui.</div>';weInsertNode(f,{block:true});setTimeout(()=>{const tb=f.querySelector('.we-tbin');const r=document.createRange();r.selectNodeContents(tb);weSetRange(r);tb.focus()},30);return}
   case 'date':{const s=new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'});weInsertText(s,{kind:'op'});return}
   case 'equation':return weEqModal();
   case 'eqinsert':return weEqInsert(v);
   case 'sym':{weFocus();if(WE.saved)weSetRange(WE.saved);weInsertText(v,{kind:'op'});const rec=p.recentSym||(p.recentSym=[]);p.recentSym=[v,...rec.filter(x=>x!==v)].slice(0,10);save();return}
   case 'symadv':return weSymModal();
   /* Design */
   case 'theme':d.theme=v;save();weApplyDoc();weRenderRibbon();toast('Estilo “'+(WE_THEMES.find(t=>t.id===v)?.name||v)+'” aplicado.','success');return;
   case 'paraspace':d.ps=v;save();weApplyDoc();return;
   case 'wm':if(v==='custom'){const t=document.getElementById('we-wm-txt')?.value.trim();d.wm=t?t.toUpperCase().slice(0,30):''}else d.wm=v;save();weApplyDoc();return;
   case 'pagecolor':d.pageColor=v;save();weApplyDoc();return;
   case 'border':d.border=v;save();weApplyDoc();return;
   /* Layout */
   case 'margins':d.margins=v;save();weApplyDoc();toast('Margens: '+WE_MARGINS[v].n+'.');return;
   case 'orient':d.orient=v;save();weApplyDoc();return;
   case 'size':d.size=v;save();weApplyDoc();return;
   case 'cols':d.cols=Number(v);save();weApplyDoc();return;
   case 'objalign':case 'objwrap':case 'objsize':case 'objfill':case 'objcaption':case 'objdelete':return weObjCmd(cmd,v);
   case 'trow':case 'tcol':case 'tdelrow':case 'tdelcol':case 'tdeltable':case 'tstyle':case 'theader':case 'tcaption':return weTableCmd(cmd,v);
   /* Referências */
   case 'toc':return weInsertToc();
   case 'tocupdate':{const n=weUpdateToc();toast(n?'Sumário atualizado.':'Nenhum sumário no documento. Use “Sumário” para inserir.');return}
   case 'footnote':return weInsertFootnote();
   case 'nextnote':{const fns=[...WE.paper.querySelectorAll('.we-fn')];if(!fns.length)return toast('Nenhuma nota de rodapé.');WE.fnI=((WE.fnI??-1)+1)%fns.length;fns[WE.fnI].scrollIntoView({behavior:'smooth',block:'center'});fns[WE.fnI].classList.add('flash');setTimeout(()=>fns[WE.fnI]?.classList.remove('flash'),1200);return}
   case 'citation':return weCiteModal();
   case 'citeinsert':return weCiteInsert(v);
   case 'sources':return weSourcesModal();
   case 'srcadd':return weSourceAdd();
   case 'srcdel':d.sources=d.sources.filter(s=>s.id!==v);save();weSourcesModal();return;
   case 'bibliography':return weInsertBib();
   case 'capinsert':return weInsertCaption(v);
   /* Revisão */
   case 'spell':p.spell=!p.spell;save();WE.paper.spellcheck=p.spell;WE.paper.setAttribute('spellcheck',p.spell);WE.paper.blur();setTimeout(()=>weFocus(),20);weRenderRibbon();toast(p.spell?'Verificação ortográfica ativada (Português do Brasil).':'Verificação ortográfica desativada.');return;
   case 'wordcount':return weWordCount();
   case 'cprev':case 'cnext':{const ids=[...WE.paper.querySelectorAll('.we-cmt:not(.res)')].map(a=>a.dataset.c).filter((x,i,a)=>a.indexOf(x)===i);if(!ids.length)return toast('Nenhum comentário ancorado.');let i=ids.indexOf(WE.activeC);i=cmd==='cnext'?(i+1)%ids.length:(i<=0?ids.length-1:i-1);if(p.side!=='comments'){p.side='comments'}weActivateComment(ids[i]);return}
   case 'togglecomments':p.comments=!p.comments;save();weApplyView();weRenderRibbon();return;
   case 'trackinfo':toast('Controle de alterações sempre ativo: o que você inclui aparece sublinhado em azul e o que exclui, riscado em azul.');return;
   case 'changespanel':p.side='changes';p.comments=true;save();weApplyView();weRefreshSide();return;
   case 'side':p.side=v;p.comments=true;save();weApplyView();weRefreshSide();return;
   case 'acceptsel':case 'rejectsel':return weSelChanges(cmd==='acceptsel');
   case 'chprev':case 'chnext':{const ch=weChangeEls();if(!ch.length)return toast('Nenhuma alteração.');WE.chI=cmd==='chnext'?((WE.chI??-1)+1)%ch.length:((WE.chI??0)-1+ch.length)%ch.length;weGoChange(ch[WE.chI]);return}
   case 'chgo':{const el2=WE.paper.querySelector(`[data-cx="${v}"]`);if(el2)weGoChange(el2);return}
   case 'chaccept':case 'chreject':{const el2=WE.paper.querySelector(`[data-cx="${v}"]`);if(!el2)return;if(cmd==='chaccept'&&p.role!=='writer')return toast('Somente o redator aceita sugestões.');if(cmd==='chreject'&&p.role!=='writer'&&el2.dataset.a!==weMe().id)return toast('Você só pode retirar as suas sugestões.');wePush('op');(cmd==='chaccept'?weAccept:weReject)(el2);weChanged();weRefreshSide();toast(cmd==='chaccept'?'Alteração aceita.':p.role==='writer'?'Alteração rejeitada.':'Sugestão retirada.');return}
   case 'acceptall':{if(p.role!=='writer')return;wePush('op');let n=0;let guard=0;let list;while((list=weChangeEls()).length&&guard++<50){list.forEach(x=>{if(x.isConnected){weAccept(x);n++}})}weChanged();weRefreshSide();toast(n+' alterações aceitas.','success');log('Redator aceitou as sugestões','Documento '+WE.key);return}
   case 'withdrawall':{wePush('op');const me=weMe().id;let n=0;weChangeEls().reverse().forEach(x=>{if(x.isConnected&&x.dataset.a===me){weReject(x);n++}});weChanged();weRefreshSide();toast(n?n+' sugestões retiradas.':'Você não tem sugestões neste documento.');return}
   case 'role':p.role=v;save();weRenderRibbon();weRefreshSide();toast(v==='writer'?'Visão do redator: suas edições aparecem em roxo e você pode aceitar ou rejeitar.':'Visão do cliente: suas edições aparecem como sugestões em azul.');return;
   /* Exibir */
   case 'view':p.view=v;save();weApplyView();weRenderRibbon();if(v==='read')toast('Modo de leitura. Pressione Esc para sair.');return;
   case 'focus':WE.focus=!WE.focus;document.body.classList.toggle('we-focus-on',WE.focus);setTimeout(()=>{weLayout();weRefreshSide()},60);if(WE.focus)toast('Modo foco. Pressione Esc para sair.');return;
   case 'zoom':{let z=p.zoom==='fit'?Math.round((WE.z||1)*100):Number(p.zoom);if(v==='in')z=Math.min(200,z+10);else if(v==='out')z=Math.max(40,z-10);else if(v==='fit'){p.zoom='fit';save();weLayout();weRefreshSide();return}else z=Number(v);p.zoom=z;save();weLayout();weRefreshSide();return}
   case 'customize':return weCustomize();
   case 'custpreset':return weCustPreset(v);
   case 'custsave':return weCustSave();
   case 'navgo':{const hs=[...WE.paper.querySelectorAll('h1,h2,h3')].filter(h=>!weInDel(h)&&h.textContent.trim());hs[Number(v)]?.scrollIntoView({behavior:'smooth',block:'start'});return}
   /* Comentários */
   case 'csubmit':return weSubmitComment();
   case 'ccancel':return weCancelComment();
   case 'praisechip':{const t=document.getElementById('we-ctext');if(t){t.value=v;WE.composer.draft=v;t.focus()}return}
   case 'cfocus':if(ev&&ev.target.closest('button,input,textarea'))return;weActivateComment(v);return;
   case 'creply':{const inp=document.querySelector(`[data-reply="${v}"]`);const t=inp?.value.trim();if(!t)return inp?.focus();const c=(S.editorComments[WE.key]||[]).find(x=>x.id===v);if(c){c.replies ||= [];c.replies.push({by:weMe().name,authorId:weMe().id,text:t,at:new Date().toISOString()});save();log('Resposta a comentário do editor','Documento '+WE.key)}weRefreshSide();return}
   case 'cresolve':case 'creopen':{const c=(S.editorComments[WE.key]||[]).find(x=>x.id===v);if(c){c.resolved=cmd==='cresolve';save()}weRefreshSide();toast(cmd==='cresolve'?'Comentário resolvido.':'Comentário reaberto.');return}
   case 'cdelete':{const L=S.editorComments[WE.key];const i=L.findIndex(x=>x.id===v);if(i>-1)L.splice(i,1);WE.paper.querySelectorAll(`.we-cmt[data-c="${v}"]`).forEach(a=>a.replaceWith(...a.childNodes));save();weChanged();weRefreshSide();toast('Comentário excluído.');return}
   case 'toggleresolved':WE.showResolved=!WE.showResolved;weRefreshSide();return;
   /* Barra de seleção */
   case 'ai':return weAiModal();
   case 'aiask':return weAiRun(v);
   case 'aiapply':return weAiApply();
   case 'websearch':return weOpenPop('search',el||document.getElementById('we-bubble'));
   case 'websearchgo':{const q=(WE.saved?.toString()||'').trim().slice(0,200);const u={google:'https://www.google.com/search?q=',scholar:'https://scholar.google.com/scholar?q=',pubmed:'https://pubmed.ncbi.nlm.nih.gov/?term=',scielo:'https://search.scielo.org/?q='}[v];window.open(u+encodeURIComponent(q),'_blank','noopener');return}
   case 'remove':{const r=weGetRange();if(!r||r.collapsed)return;weDeleteRange(r,'back');document.getElementById('we-bubble')?.classList.remove('on');toast('Exclusão sugerida. O redator avaliará.');return}
   /* Exportar */
   case 'exp':return weExport(v);
   default:return;
  }
}
function weBg(n){let e=weEl(n);while(e&&e!==WE.paper){const b=getComputedStyle(e).backgroundColor;if(b&&b!=='rgba(0, 0, 0, 0)'&&b!=='transparent')return b;e=e.parentElement}return 'transparent'}
function weApplyPainter(){const st=WE.painter;WE.painter=null;weApplyInline(st,'Pincel de formatação');toast('Formatação copiada.')}
function weSel(k,v,el){
  const p=wePrefs(),d=weDoc();
  if(k==='font'){weFocus();if(WE.saved)weSetRange(WE.saved);weApplyInline({fontFamily:`'${v}'`},'Fonte: '+v);return}
  if(k==='size'){const n=parseFloat(String(v).replace(',','.'));if(!n||n<1||n>400){toast('Tamanho inválido.');return}weFocus();if(WE.saved)weSetRange(WE.saved);weApplyInline({fontSize:n+'pt'},'Tamanho: '+n+' pt');return}
  if(k==='block'){weFocus();if(WE.saved)weSetRange(WE.saved);weSetBlockTag(v);weNav();return}
  if(k==='markup'){p.markup=v;save();weApplyView();weRefreshSide();return}
  if(k==='citestyle'){d.cite=v;save();weNumbering();weUpdateBib();toast('Estilo de citação: '+v.toUpperCase()+'.');return}
}
function weNum(k,v){
  const n=parseFloat(v)||0;if(WE.saved)weSetRange(WE.saved);
  if(k==='ml')weBlockStyle({marginLeft:n+'cm'},'Recuo à esquerda');
  if(k==='mr')weBlockStyle({marginRight:n+'cm'},'Recuo à direita');
  if(k==='mt')weBlockStyle({marginTop:n+'pt'},'Espaço antes');
  if(k==='mb')weBlockStyle({marginBottom:n+'pt'},'Espaço depois');
}
function weApplyView(){
  const root=document.getElementById('we');if(!root)return;const p=wePrefs();
  root.className=root.className.replace(/\b(view|mk)-\w+/g,'').replace(/\bhas-(nav|cmts|ruler|bounds)\b/g,'').trim()+` view-${p.view} mk-${p.markup} ${p.nav?'has-nav':''} ${p.comments?'has-cmts':''} ${p.ruler?'has-ruler':''} ${p.bounds?'has-bounds':''}`;
  const ed=canAccessEditor(WE.key)&&p.view!=='read';
  if(WE.paper){if(ed)WE.paper.setAttribute('contenteditable','true');else WE.paper.removeAttribute('contenteditable')}
  weLayout();weRefreshSide();weNav();
}
function weApplyDoc(){
  const sheet=document.getElementById('we-sheet');if(!sheet)return;const d=weDoc();
  const m=WE_MARGINS[d.margins]||WE_MARGINS.abnt,sz=WE_SIZES[d.size]||WE_SIZES.a4,th=WE_THEMES.find(t=>t.id===d.theme)||WE_THEMES[0];
  const W=d.orient==='landscape'?sz.h:sz.w,H=d.orient==='landscape'?sz.w:sz.h;
  const ps={tight:['0pt',null],open:['12pt',null],double:['8pt','2'],abnt:['0pt','1.5'],single:['6pt','1.15']}[d.ps]||[null,null];
  const vars={'--pw':(W*WE_CM).toFixed(0)+'px','--ph':(H*WE_CM).toFixed(0)+'px','--mt':m.t+'cm','--mb':m.b+'cm','--ml':m.l+'cm','--mr':m.r+'cm','--bf':th.body,'--hf':th.head,'--hc':th.hc,'--lh':ps[1]||th.lh,'--fs':th.size,'--al':th.align,'--ti':th.indent,'--pc':d.pageColor,'--cols':d.cols,'--psp':ps[0]||'8pt'};
  Object.entries(vars).forEach(([k,v])=>sheet.style.setProperty(k,v));
  sheet.className='we-sheet border-'+d.border;
  WE.paper.className=WE.paper.className.replace(/\btheme-\w+|\b(uppercase|none|smallcaps)\b/g,'').trim()+` theme-${th.id} ${th.h1}`;
  let wm=sheet.querySelector('.we-wm');
  if(d.wm){if(!wm){wm=document.createElement('div');wm.className='we-wm';wm.setAttribute('aria-hidden','true');sheet.append(wm)}wm.textContent=d.wm}else if(wm&&canAccessEditor(WE.key))wm.remove();
  weLayout();weRefreshSide();
}

/* ---------------- Menus suspensos ---------------- */
function weClosePop(){const p=document.getElementById('we-pop');if(p){p.hidden=true;p.innerHTML='';p.dataset.k=''}document.querySelectorAll('[data-pop].open').forEach(b=>b.classList.remove('open'))}
function weClosePopIf(cmd){if(!['tgrid','pop'].includes(cmd))weClosePop()}
function weOpenPop(k,btn){
  const pop=document.getElementById('we-pop');if(!pop)return;
  if(pop.dataset.k===k&&!pop.hidden){weClosePop();return}
  const html=wePopHtml(k);if(!html)return;
  pop.innerHTML=html;pop.dataset.k=k;pop.hidden=false;pop.className='we-pop pop-'+k;
  document.querySelectorAll('[data-pop].open').forEach(b=>b.classList.remove('open'));btn?.classList.add('open');
  const r=(btn||document.body).getBoundingClientRect();
  const pw=pop.offsetWidth,ph=pop.offsetHeight;
  let x=Math.min(Math.max(8,r.left),window.innerWidth-pw-8),y=r.bottom+6;
  if(y+ph>window.innerHeight-8)y=Math.max(8,r.top-ph-6);
  pop.style.left=x+'px';pop.style.top=y+'px';
  if(k==='table')weTableGrid();
  if(k==='symbol'){}
  pop.querySelector('input[autofocus]')?.focus();
}
const popItem=(we,v,label,desc='',icon='',on=false)=>`<button class="pi ${on?'on':''}" data-we="${we}" data-v="${esc(v)}">${icon?`<span class="pi-ic">${icon}</span>`:''}<span class="pi-t"><b>${label}</b>${desc?`<small>${desc}</small>`:''}</span></button>`;
function wePopHtml(k){
  const p=wePrefs(),d=weDoc();
  switch(k){
   case 'color':return `<div class="pop-h">Cor da fonte</div><button class="pi slim" data-we="color" data-v="auto"><span class="sw" style="--c:#1d1d1f"></span> Automático</button><div class="pop-sw">${WE_COLORS.map(c=>`<button class="sw" data-we="color" data-v="${c}" style="--c:${c}" title="${c}"></button>`).join('')}</div><label class="pop-custom">Personalizada <input type="color" value="${p.recent.color}" onchange="this.closest('.we-pop').querySelector('[data-we=color][data-v=x]')?.remove()" data-we-colorpick="color"></label>`;
   case 'hl':return `<div class="pop-h">Cor do realce</div><div class="pop-sw hl">${WE_HL.map(([c,n])=>`<button class="sw" data-we="hl" data-v="${c}" style="--c:${c}" title="${n}"></button>`).join('')}</div><button class="pi slim" data-we="hl" data-v="none">${weI('x')} Sem realce</button>`;
   case 'case':return `<div class="pop-h">Maiúsculas e minúsculas</div>`+[['sentence','Primeira letra da frase em maiúscula.'],['lower','minúsculas'],['upper','MAIÚSCULAS'],['title','Colocar Cada Palavra Em Maiúscula'],['toggle','aLTERNAR mAIÚSC./mINÚSC.']].map(([v,l])=>popItem('case',v,l)).join('');
   case 'linesp':return `<div class="pop-h">Espaçamento entre linhas</div>`+['1.0','1.15','1.5','2.0','2.5','3.0'].map(v=>popItem('linesp',v,v.replace('.',','))).join('')+`<div class="pop-sep"></div>`+popItem('spacebefore','','Adicionar/remover espaço antes')+popItem('spaceafter','','Adicionar/remover espaço depois')+popItem('linesp','1.5','Padrão ABNT (1,5)','Texto do trabalho');
   case 'cover':return `<div class="pop-h">Folha de rosto</div><div class="pop-gal">${[['abnt-capa','Capa ABNT','Instituição, autor, título, cidade e ano'],['abnt-rosto','Folha de rosto ABNT','Com natureza do trabalho e orientador'],['moderna','Moderna','Faixa azul e tipografia forte'],['minimal','Minimalista','Título centralizado e limpo']].map(([v,l,ds])=>`<button class="cov-card cov-${v}" data-we="insertcover" data-v="${v}"><span class="cov-pg"><i></i><i></i><i></i><i></i></span><b>${l}</b><small>${ds}</small></button>`).join('')}</div><p class="pop-note">Preenchida com os dados da sua ficha de produção.</p>`;
   case 'table':return `<div class="pop-h" id="we-tg-l">Inserir tabela</div><div class="we-tgrid" id="we-tgrid">${Array.from({length:8},(_,r)=>Array.from({length:10},(_,c)=>`<button data-we="inserttable" data-v="${r+1}x${c+1}" data-r="${r+1}" data-c="${c+1}" aria-label="${r+1} por ${c+1}"></button>`).join('')).join('')}</div>`;
   case 'shapes':return `<div class="pop-h">Formas</div><div class="pop-icons shapes">${WE_SHAPES.map(([v,l])=>`<button data-we="insertshape" data-v="${v}" title="${l}">${weShapeSvg(v,true)}</button>`).join('')}</div>`;
   case 'icons':return `<div class="pop-h">Ícones</div><input class="pop-search" placeholder="Pesquisar ícones…" oninput="this.nextElementSibling.querySelectorAll('button').forEach(b=>b.hidden=!b.title.toLowerCase().includes(this.value.toLowerCase()))" autofocus><div class="pop-icons">${Object.entries(WE_ICONS).map(([v,[l,path]])=>`<button data-we="inserticon" data-v="${v}" title="${l}"><svg viewBox="0 0 24 24">${path}</svg></button>`).join('')}</div>`;
   case 'models':return `<div class="pop-h">Modelos 3D</div><div class="pop-gal three">${WE_MODELS.map(([v,l])=>`<button class="m3-card" data-we="insertmodel" data-v="${v}"><span class="m3-prev">${weModelHtml(v)}</span><b>${l}</b></button>`).join('')}</div><p class="pop-note">Arraste o modelo no documento para girá-lo.</p>`;
   case 'header':return `<div class="pop-h">Cabeçalho</div>`+popItem('hfpreset','h:blank','Em branco','Texto livre')+popItem('hfpreset','h:title','Título do trabalho','Alinhado à direita')+popItem('hfpreset','h:inst','Instituição e curso','Centralizado')+popItem('hfpreset','h:edit','Editar cabeçalho','Clique no topo da página')+popItem('hfpreset','h:remove','Remover cabeçalho');
   case 'footer':return `<div class="pop-h">Rodapé</div>`+popItem('hfpreset','f:blank','Em branco')+popItem('hfpreset','f:proto','Protocolo e documento','Fullmark · '+PROTOCOL)+popItem('hfpreset','f:city','Cidade e ano')+popItem('hfpreset','f:edit','Editar rodapé')+popItem('hfpreset','f:remove','Remover rodapé');
   case 'pagenum':return `<div class="pop-h">Número de página</div>`+popItem('pagenum','top-right','Superior direito','Padrão ABNT','',d.pageNum==='top-right')+popItem('pagenum','bottom-center','Inferior centralizado','','',d.pageNum==='bottom-center')+popItem('pagenum','bottom-right','Inferior direito','','',d.pageNum==='bottom-right')+popItem('pagenum','none','Sem numeração','','',d.pageNum==='none')+`<div class="pop-sep"></div>`+popItem('pagenum','roman','Formato: '+(d.pageFmt==='roman'?'i, ii, iii → 1, 2, 3':'1, 2, 3 → i, ii, iii'));
   case 'symbol':{const rec=(p.recentSym||[]);return `<div class="pop-h">Símbolos</div>${rec.length?`<div class="pop-sub">Recentes</div><div class="pop-syms">${rec.map(s=>`<button data-we="sym" data-v="${s}">${s}</button>`).join('')}</div>`:''}<div class="pop-syms">${WE_SYMBOLS.slice(0,40).map(s=>`<button data-we="sym" data-v="${s}" title="${esc(WE_SYM_NAMES[s]||s)}">${s}</button>`).join('')}</div><button class="pi slim" data-we="symadv">${weI('omega')} Símbolo avançado…</button>`}
   case 'paraspace':return `<div class="pop-h">Espaçamento de parágrafo</div>`+[['','Padrão do estilo',''],['abnt','ABNT','Entrelinhas 1,5, sem espaço extra'],['single','Simples','1,15 e 6 pt depois'],['tight','Compacto','Sem espaço entre parágrafos'],['open','Aberto','12 pt depois'],['double','Duplo','Entrelinhas 2,0']].map(([v,l,ds])=>popItem('paraspace',v,l,ds,'',(d.ps||'')===v)).join('');
   case 'wm':return `<div class="pop-h">Marca d'água</div>`+[['','Nenhuma'],['RASCUNHO','Rascunho'],['CONFIDENCIAL','Confidencial'],['NÃO COPIAR','Não copiar'],['AMOSTRA','Amostra']].map(([v,l])=>popItem('wm',v,l,'','',d.wm===v)).join('')+`<div class="pop-sep"></div><div class="pop-row"><input id="we-wm-txt" placeholder="Texto personalizado" maxlength="30"><button class="btn small" data-we="wm" data-v="custom">Aplicar</button></div>`;
   case 'pagecolor':return `<div class="pop-h">Cor da página</div><div class="pop-sw">${['#ffffff','#fbfaf7','#f6f8fb','#f3f7f3','#fff8ec','#f7f3fb','#fdf2f5','#eef6ff','#f2f2f2','#1d1d1f'].map(c=>`<button class="sw ${d.pageColor===c?'on':''}" data-we="pagecolor" data-v="${c}" style="--c:${c}"></button>`).join('')}</div>`;
   case 'border':return `<div class="pop-h">Bordas da página</div>`+[['none','Sem borda'],['simple','Linha simples'],['double','Linha dupla'],['accent','Destaque azul'],['shadow','Sombra suave']].map(([v,l])=>popItem('border',v,l,'','',d.border===v)).join('');
   case 'margins':return `<div class="pop-h">Margens</div>`+Object.entries(WE_MARGINS).map(([v,m])=>popItem('margins',v,m.n,m.d,weI('margins'),d.margins===v)).join('');
   case 'orient':return `<div class="pop-h">Orientação</div>`+popItem('orient','portrait','Retrato','',weI('size'),d.orient==='portrait')+popItem('orient','landscape','Paisagem','',weI('orient'),d.orient==='landscape');
   case 'size':return `<div class="pop-h">Tamanho do papel</div>`+Object.entries(WE_SIZES).map(([v,s])=>popItem('size',v,s.n,s.d,weI('size'),d.size===v)).join('');
   case 'cols':return `<div class="pop-h">Colunas</div>`+[[1,'Uma'],[2,'Duas'],[3,'Três']].map(([v,l])=>popItem('cols',v,l,'',`<span class="colprev c${v}">${'<i></i>'.repeat(v)}</span>`,d.cols==v)).join('');
   case 'breaks':return `<div class="pop-h">Quebras</div>`+popItem('pbreak','','Página','Inicia o texto na próxima página',weI('pbreak'))+popItem('colbreak','','Coluna','O texto continua na próxima coluna',weI('cols'))+popItem('blankpage','','Página em branco','',weI('blank'));
   case 'caption':return `<div class="pop-h">Inserir legenda</div>`+[['Figura','Acima da figura, com fonte abaixo'],['Tabela','Acima da tabela'],['Quadro','Para dados textuais'],['Gráfico','Acima do gráfico']].map(([v,ds])=>popItem('capinsert',v,v+' N – título',ds,weI('caption'))).join('');
   case 'export':return `<div class="pop-h">Exportar e compartilhar</div>`+popItem('exp','docx-track','Word (.docx) com revisões','Sugestões e comentários aparecem no Word',weI('file'))+popItem('exp','docx-clean','Word (.docx) versão limpa','Como ficaria aceitando as sugestões',weI('file'))+popItem('exp','print','PDF / Imprimir','Layout da página, sem marcações',weI('print'))+popItem('exp','pdf','PDF simples','Somente texto, gerado no navegador',weI('file'))+popItem('exp','txt','Texto (.txt)','',weI('file'))+`<div class="pop-sep"></div>`+popItem('exp','email','Reenviar por e-mail','',weI('mail'));
   case 'search':return `<div class="pop-h">Pesquisar “${esc((WE.saved?.toString()||'').trim().slice(0,40))}”</div>`+popItem('websearchgo','google','Google','Pesquisa geral',weI('globe'))+popItem('websearchgo','scholar','Google Acadêmico','Artigos científicos',weI('biblio'))+popItem('websearchgo','pubmed','PubMed','Ciências da saúde',weI('biblio'))+popItem('websearchgo','scielo','SciELO','Periódicos latino-americanos',weI('biblio'));
  }
  return '';
}
document.addEventListener('input',e=>{const el=e.target;if(el.matches?.('[data-we-colorpick]')){wePrefs().recent.color=el.value;}});
document.addEventListener('change',e=>{const el=e.target;if(el.matches?.('[data-we-colorpick]')){weCmd('color',el.value)}});
function weTableGrid(){
  const g=document.getElementById('we-tgrid');if(!g)return;
  g.addEventListener('mouseover',e=>{const b=e.target.closest('button');if(!b)return;const R=+b.dataset.r,C=+b.dataset.c;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.r<=R&&+x.dataset.c<=C));document.getElementById('we-tg-l').textContent=`Tabela ${C} × ${R}`});
}

/* ---------------- Inserções ---------------- */
function weMkPB(){const h=document.createElement('div');h.className='we-pb';h.contentEditable='false';h.innerHTML='<span>Quebra de página</span>';return h}
function weInsertCover(v){
  const f=S.form||{};const inst=esc(f.university||'Nome da instituição');const name=esc(f.name||S.profile.name);const title=esc((f.theme||'Título do trabalho').toUpperCase());const area=esc(f.area||'Curso');const kind=esc(f.kind||'Trabalho de Conclusão de Curso');const yr=new Date().getFullYear();
  let html='';
  if(v==='abnt-capa')html=`<p class="cv c b up">${inst.toUpperCase()}</p><p class="cv c up">${area.toUpperCase()}</p><p class="cv sp"></p><p class="cv c b up">${name.toUpperCase()}</p><p class="cv sp"></p><p class="cv c b big">${title}</p><p class="cv sp"></p><p class="cv sp"></p><p class="cv c up">Cidade</p><p class="cv c">${yr}</p>`;
  else if(v==='abnt-rosto')html=`<p class="cv c b up">${name.toUpperCase()}</p><p class="cv sp"></p><p class="cv c b big">${title}</p><p class="cv sp"></p><p class="cv nat">${kind} apresentado ao curso de ${area} da ${inst}, como requisito parcial para obtenção do título de bacharel em ${area}.</p><p class="cv nat">Orientador(a): Prof.(a) Dr.(a) Nome do orientador</p><p class="cv sp"></p><p class="cv c up">Cidade</p><p class="cv c">${yr}</p>`;
  else if(v==='moderna')html=`<div class="cv-band"><p class="cv k">${kind.toUpperCase()}</p><p class="cv t">${esc(f.theme||'Título do trabalho')}</p></div><p class="cv a">${name}</p><p class="cv i">${inst} · ${area}</p><p class="cv sp"></p><p class="cv i">${yr}</p>`;
  else html=`<p class="cv sp"></p><p class="cv sp"></p><p class="cv c t2">${esc(f.theme||'Título do trabalho')}</p><p class="cv c i">${name}</p><p class="cv sp"></p><p class="cv c i">${inst} · ${yr}</p>`;
  wePush('op');WE.batch++;
  try{
    const wrap=document.createElement('div');wrap.className='we-insblk we-cover cover-'+v;weStamp(wrap);wrap.innerHTML=html;
    WE.paper.prepend(wrap);wrap.after(weMkPB());
  }finally{WE.batch--}
  weChanged();WE.paper.scrollIntoView?.({block:'start'});document.getElementById('we-stage')?.scrollTo({top:0,behavior:'smooth'});
  toast('Folha de rosto inserida no início do documento.','success');
}
function weInsertTable(rows,cols){
  rows=Math.max(1,Math.min(30,rows||3));cols=Math.max(1,Math.min(12,cols||3));
  const t=document.createElement('table');t.className='we-table t-grid';
  t.innerHTML='<tbody>'+Array.from({length:rows},()=>'<tr>'+Array.from({length:cols},()=>'<td><br></td>').join('')+'</tr>').join('')+'</tbody>';
  weInsertNode(t,{block:true});
  const c=t.querySelector('td');if(c){const r=document.createRange();r.selectNodeContents(c);r.collapse(true);weSetRange(r)}
  wePrefs().tab='table';weRenderRibbon();
}
function weInsertFigure(inner,kind,style={},data={}){
  const f=document.createElement('figure');f.className='we-obj we-fig we-'+kind;f.contentEditable='false';f.dataset.kind=kind;Object.assign(f.dataset,data);
  Object.assign(f.style,{width:'50%',marginLeft:'auto',marginRight:'auto',...style});
  f.innerHTML=inner;
  weInsertNode(f,{block:true});weSelectObj(f);return f;
}
function weImageFile(file){
  if(file.size>15*1024*1024){toast('Imagem muito grande (máx. 15 MB).','error');return}
  const rd=new FileReader();
  rd.onload=()=>{
    const img=new Image();img.onload=()=>{
      const max=1400;let w=img.width,h=img.height;const s=Math.min(1,max/Math.max(w,h));w=Math.round(w*s);h=Math.round(h*s);
      const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);
      const png=file.type==='image/png'&&w*h<500000;const url=c.toDataURL(png?'image/png':'image/jpeg',.86);
      if(WE.saved)weSetRange(WE.saved);
      weInsertFigure(`<img src="${url}" alt="${esc(file.name)}">`,'image',{width:'70%'});
      toast('Imagem inserida como sugestão.','success');
    };img.onerror=()=>toast('Não foi possível ler a imagem.','error');img.src=rd.result;
  };rd.readAsDataURL(file);
}
const WE_SHAPES=[['rect','Retângulo'],['round','Retângulo arredondado'],['ellipse','Elipse'],['triangle','Triângulo'],['diamond','Losango'],['hexagon','Hexágono'],['star','Estrela'],['arrow','Seta'],['callout','Balão de fala'],['line','Linha'],['cylinder','Cilindro (banco de dados)'],['process','Fluxograma: processo']];
function weShapeSvg(v,preview=false){
  const s={rect:'<rect class="f" x="10" y="10" width="180" height="100" rx="2"/>',round:'<rect class="f" x="10" y="10" width="180" height="100" rx="22"/>',ellipse:'<ellipse class="f" cx="100" cy="60" rx="90" ry="50"/>',triangle:'<polygon class="f" points="100,8 192,112 8,112"/>',diamond:'<polygon class="f" points="100,6 194,60 100,114 6,60"/>',hexagon:'<polygon class="f" points="52,8 148,8 194,60 148,112 52,112 6,60"/>',star:'<polygon class="f" points="100,6 118,44 160,46 127,72 139,112 100,89 61,112 73,72 40,46 82,44"/>',arrow:'<polygon class="f" points="8,42 128,42 128,12 192,60 128,108 128,78 8,78"/>',callout:'<path class="f" d="M22 10h156a12 12 0 0 1 12 12v56a12 12 0 0 1-12 12H80l-30 24 6-24H22a12 12 0 0 1-12-12V22a12 12 0 0 1 12-12z"/>',line:'<line class="s" x1="10" y1="60" x2="190" y2="60" stroke-width="6" stroke-linecap="round"/>',cylinder:'<path class="f" d="M30 22c0-8 31-14 70-14s70 6 70 14v76c0 8-31 14-70 14s-70-6-70-14z"/><ellipse class="f2" cx="100" cy="22" rx="70" ry="14"/>',process:'<rect class="f" x="10" y="24" width="180" height="72" rx="10"/>'}[v]||'';
  return `<svg viewBox="0 0 200 120" ${preview?'':'preserveAspectRatio="xMidYMid meet"'}>${s}</svg>`;
}
const WE_ICONS={
 bulb:['Ideia lâmpada','<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'],book:['Livro leitura','<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>'],flask:['Ciência laboratório frasco','<path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 1.7 3h12.6A2 2 0 0 0 20 19l-6-10V3"/><path d="M6.5 15h11"/>'],
 micro:['Microscópio pesquisa','<path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>'],heart:['Coração saúde','<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'],tooth:['Dente odontologia','<path d="M12 5.5C10 3.5 6.5 3 5 5s-1 6 .5 9c.9 1.8 1.2 7 3 7s1.5-5 3.5-5 1.7 5 3.5 5 2.1-5.2 3-7c1.5-3 2-7 .5-9s-5-1.5-7 .5z"/>'],
 steth:['Estetoscópio medicina','<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>'],pill:['Remédio farmácia','<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7zM8.5 8.5l7 7"/>'],brain:['Cérebro psicologia','<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18zM12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18zM12 5v13"/>'],
 chart:['Gráfico barras','<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>'],pie:['Gráfico pizza','<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>'],trend:['Tendência crescimento','<path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6"/>'],users:['Pessoas grupo','<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'],
 user:['Pessoa usuário','<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'],school:['Formatura educação','<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'],globe:['Globo mundo','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'],target:['Alvo objetivo','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'],
 check:['Confirmado check','<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'],alert:['Alerta atenção','<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3zM12 9v4M12 17h.01"/>'],info:['Informação','<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'],clock:['Relógio tempo','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
 cal:['Calendário data','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],mail:['Email carta','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'],leaf:['Folha natureza','<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>'],star:['Estrela destaque','<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1z"/>'],
 shield:['Escudo segurança','<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'],dna:['DNA genética','<path d="M2 15c6.7-6 13.3 0 20-6M2 9c6.7 6 13.3 0 20 6M6.5 12.5l1 1M10 10l2 2M14 12l2 2M16.5 10.5l1 1"/>'],atom:['Átomo física','<circle cx="12" cy="12" r="1.5"/><path d="M20.2 20.2c2-2-.4-7.6-5.5-12.7S4 1.8 2 3.8s.4 7.6 5.5 12.7 12.7 5.6 12.7 3.7z"/><path d="M15.7 15.7c5.1-5.1 7.5-10.7 5.5-12.7s-7.6.4-12.7 5.5-7.5 10.7-5.5 12.7 7.6-.4 12.7-5.5z"/>'],quote:['Aspas citação','<path d="M3 21c3 0 7-1 7-8V5H3v7h4M14 21c3 0 7-1 7-8V5h-7v7h4"/>']
};
function weInsertIcon(v){
  const ico=WE_ICONS[v];if(!ico)return;
  const s=document.createElement('span');s.className='we-obj we-icon';s.contentEditable='false';s.dataset.kind='icon';s.style.setProperty('--objc','#0071e3');s.style.width='48px';
  s.innerHTML=`<svg viewBox="0 0 24 24" class="ic-s">${ico[1]}</svg>`;
  weInsertNode(s);weSelectObj(s);
}
const WE_MODELS=[['cube','Cubo'],['pyramid','Pirâmide'],['molecule','Molécula'],['atom','Átomo'],['globe','Globo']];
function weModelHtml(v){
  if(v==='cube')return `<div class="m3d"><div class="m3 cube">${['f','b','l','r','t','u'].map(x=>`<i class="${x}"></i>`).join('')}</div></div>`;
  if(v==='pyramid')return `<div class="m3d"><div class="m3 pyr">${['f','b','l','r'].map(x=>`<i class="${x}"></i>`).join('')}<i class="base"></i></div></div>`;
  if(v==='molecule')return `<div class="m3d"><div class="m3 mol"><i class="o"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="bnd b1"></i><i class="bnd b2"></i><i class="bnd b3"></i></div></div>`;
  if(v==='atom')return `<div class="m3d"><div class="m3 atom"><i class="nuc"></i><i class="orb o1"><b></b></i><i class="orb o2"><b></b></i><i class="orb o3"><b></b></i></div></div>`;
  return `<div class="m3d"><div class="m3 glb">${[0,30,60,90,120,150].map(a=>`<i class="mer" style="transform:rotateY(${a}deg)"></i>`).join('')}<i class="eq"></i><i class="core"></i></div></div>`;
}
/* rotação dos modelos 3D com o ponteiro */
document.addEventListener('pointerdown',e=>{
  const f=e.target.closest('#we-paper .we-model');if(!f)return;
  const m=f.querySelector('.m3');if(!m)return;
  const sx=e.clientX,sy=e.clientY;let rx=parseFloat(f.dataset.rx||'-18'),ry=parseFloat(f.dataset.ry||'30');
  f.classList.add('manual');
  const mv=ev=>{const nx=rx-(ev.clientY-sy)*.6,ny=ry+(ev.clientX-sx)*.6;m.style.transform=`rotateX(${nx}deg) rotateY(${ny}deg)`;f.dataset.nrx=nx;f.dataset.nry=ny};
  const up=()=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);if(f.dataset.nrx){f.dataset.rx=f.dataset.nrx;f.dataset.ry=f.dataset.nry;delete f.dataset.nrx;delete f.dataset.nry;weChanged(false)}};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);
});
function weHF(v,el){
  const d=weDoc(),[w,k]=v.split(':'),key=w==='h'?'header':'footer';const f=S.form||{};
  const presets={'h:title':`<p style="text-align:right">${esc(f.theme||'Título do trabalho')}</p>`,'h:inst':`<p style="text-align:center">${esc(f.university||'Instituição')} · ${esc(f.area||'Curso')}</p>`,'f:proto':`<p style="text-align:center">Fullmark · ${PROTOCOL}</p>`,'f:city':`<p style="text-align:center">Cidade, ${new Date().getFullYear()}</p>`};
  if(k==='remove')d[key]='';else if(k==='blank')d[key]='<p><br></p>';else if(presets[v])d[key]=presets[v];
  save();
  const box=document.querySelector(`#we [data-hf="${key}"]`);
  if(box){if(k!=='edit')box.innerHTML=cleanEditorHtml(d[key]);box.classList.add('flash');setTimeout(()=>box.classList.remove('flash'),1200);if(k!=='remove'){box.focus();const r=document.createRange();r.selectNodeContents(box);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}box.scrollIntoView({behavior:'smooth',block:'center'})}
  weLayout();
}
/* equações (MathML) */
const WE_EQ=[
 ['Fração','\\frac{a}{b}','<mfrac><mi>a</mi><mi>b</mi></mfrac>','a/b'],
 ['Potência','x^{2}','<msup><mi>x</mi><mn>2</mn></msup>','x²'],
 ['Raiz','\\sqrt{x}','<msqrt><mi>x</mi></msqrt>','√x'],
 ['Índice','x_{i}','<msub><mi>x</mi><mi>i</mi></msub>','xᵢ'],
 ['Bhaskara','x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}','<mi>x</mi><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi><mo>±</mo><msqrt><mi>Δ</mi></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac>','x = (−b ± √Δ) / 2a'],
 ['Pitágoras','a^2+b^2=c^2','<msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>=</mo><msup><mi>c</mi><mn>2</mn></msup>','a² + b² = c²'],
 ['Média','\\bar{x}=\\frac{1}{n}\\sum x_i','<mover><mi>x</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>x</mi><mi>i</mi></msub>','x̄ = (1/n) ∑ xᵢ'],
 ['Desvio padrão','s','<mi>s</mi><mo>=</mo><msqrt><mfrac><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>¯</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac></msqrt>','s = √(∑(xᵢ − x̄)² / (n − 1))'],
 ['Somatório','\\sum','<munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>a</mi><mi>i</mi></msub>','∑ aᵢ'],
 ['Integral','\\int','<msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>d</mi><mi>x</mi>','∫ₐᵇ f(x) dx'],
 ['Limite','\\lim','<munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo>','lim x→0 f(x)'],
 ['IMC','IMC','<mtext>IMC</mtext><mo>=</mo><mfrac><mtext>massa (kg)</mtext><msup><mtext>altura (m)</mtext><mn>2</mn></msup></mfrac>','IMC = massa / altura²']
];
function weLinearToMathML(src){
  const t=String(src).trim();if(!t)return '';
  const tok=t.match(/sqrt\([^()]*\)|[A-Za-zÀ-ÿα-ωΑ-Ω]+|\d+(?:[.,]\d+)?|\^\(?[^\s()]+\)?|_\(?[^\s()]+\)?|\S/g)||[];
  let out='';
  const atom=s=>{if(/^\d/.test(s))return `<mn>${esc(s)}</mn>`;if(/^[A-Za-zÀ-ÿα-ωΑ-Ω]+$/.test(s))return s.length>1&&!/^(sen|cos|tan|log|ln|lim)$/.test(s)?`<mi>${esc(s)}</mi>`:`<mi>${esc(s)}</mi>`;return `<mo>${esc(s.replace('-','−').replace('*','·'))}</mo>`};
  for(let i=0;i<tok.length;i++){
    const x=tok[i];
    if(x.startsWith('sqrt(')){out+=`<msqrt>${weLinearToMathML(x.slice(5,-1))}</msqrt>`;continue}
    if(x.startsWith('^')){const v=x.replace(/^\^\(?|\)$/g,'');out=out.replace(/(<m[ion]>[^<]*<\/m[ion]>|<msqrt>.*<\/msqrt>)$/,m=>`<msup>${m}${atom(v)}</msup>`);continue}
    if(x.startsWith('_')){const v=x.replace(/^_\(?|\)$/g,'');out=out.replace(/(<m[ion]>[^<]*<\/m[ion]>)$/,m=>`<msub>${m}${atom(v)}</msub>`);continue}
    if(x==='/'&&i+1<tok.length){const m=out.match(/(<m[ion]>[^<]*<\/m[ion]>|<msup>.*?<\/msup>)$/);const nx=tok[++i];if(m){out=out.slice(0,-m[0].length)+`<mfrac>${m[0]}${atom(nx)}</mfrac>`;continue}}
    out+=atom(x);
  }
  return out;
}
function weEqModal(){
  const p=wePrefs();WE.eqRange=weGetRange()?.cloneRange()||WE.saved;
  currentModal={kind:'we-eq'};
  modalFrame('Inserir equação',`<p class="muted small" style="margin-top:0">Escolha um modelo ou escreva no formato linear (ex.: <code>x^2 + y^2 = r^2</code>, <code>a/b</code>, <code>sqrt(x)</code>).</p><div class="we-eq-grid">${WE_EQ.map((e,i)=>`<button class="we-eq-card" data-we="eqinsert" data-v="${i}"><math display="block">${e[2]}</math><small>${e[0]}</small></button>`).join('')}</div><div class="field" style="margin-top:16px"><label>Equação personalizada</label><input id="we-eq-lin" placeholder="Ex.: E = m c^2" oninput="document.getElementById('we-eq-prev').innerHTML='<math display=&quot;block&quot;>'+(window.__weLin?window.__weLin(this.value):'')+'</math>'"></div><div class="we-eq-prev" id="we-eq-prev"></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-we="eqinsert" data-v="custom">Inserir equação</button>`,true);
  window.__weLin=weLinearToMathML;
}
function weEqInsert(v){
  let ml,lin;
  if(v==='custom'){lin=document.getElementById('we-eq-lin')?.value.trim();if(!lin)return toast('Escreva a equação.','error');ml=weLinearToMathML(lin)}
  else{const e=WE_EQ[Number(v)];ml=e[2];lin=e[3]}
  closeModal();
  const s=document.createElement('span');s.className='we-obj we-eq';s.contentEditable='false';s.dataset.kind='eq';s.dataset.lin=lin;s.innerHTML=`<math>${ml}</math>`;
  weFocus();if(WE.eqRange&&weRangeOk(WE.eqRange))weSetRange(WE.eqRange);
  weInsertNode(s);toast('Equação inserida.','success');
}
function weSymModal(){
  WE.symRange=weGetRange()?.cloneRange()||WE.saved;
  currentModal={kind:'we-sym'};
  modalFrame('Símbolo avançado',`<div class="field"><label>Pesquisar por nome ou código Unicode</label><input id="we-sym-q" placeholder="Ex.: grau, sigma, 00B0" autofocus oninput="const q=this.value.toLowerCase().trim();document.querySelectorAll('#we-sym-all button').forEach(b=>b.hidden=q&&!(b.title.toLowerCase().includes(q)||b.dataset.code.includes(q)))"></div><div class="pop-syms big" id="we-sym-all">${[...WE_SYMBOLS,'ª','º','¿','¡','†','‡','≡','∝','∅','∠','⊥','∥','°C','ℓ','℮','⌀','✔','✘','☐','☑','♥','♦','♣','♠','①','②','③','④','⑤'].map(s=>`<button data-we="symins" data-v="${esc(s)}" data-code="${[...s].map(c=>c.codePointAt(0).toString(16).padStart(4,'0')).join(' ')}" title="${esc(WE_SYM_NAMES[s]||s)} · U+${[...s].map(c=>c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ')}">${s}</button>`).join('')}</div><div class="field" style="margin-top:14px"><label>Inserir pelo código (hexadecimal)</label><div class="pop-row"><input id="we-sym-hex" placeholder="Ex.: 2211"><button class="btn small" data-we="symhex">Inserir</button></div></div>`,`<button class="btn white" data-action="modal-close">Fechar</button>`);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-we="symins"],[data-we="symhex"]');if(!b)return;
  let s=b.dataset.v;
  if(b.dataset.we==='symhex'){const h=document.getElementById('we-sym-hex')?.value.trim();const cp=parseInt(h,16);if(!cp||cp>0x10ffff)return toast('Código inválido.','error');s=String.fromCodePoint(cp)}
  closeModal();weFocus();if(WE.symRange&&weRangeOk(WE.symRange))weSetRange(WE.symRange);weCmd('sym',s);
},true);
function weLinkModal(){
  const r=weGetRange();if(!r)return toast('Posicione o cursor no texto.');WE.linkRange=r.cloneRange();
  currentModal={kind:'we-link'};
  modalFrame('Inserir link',`<div class="field"><label>Texto a exibir</label><input id="we-l-t" value="${esc(r.toString().trim())}"></div><div class="field"><label>Endereço (URL)</label><input id="we-l-u" placeholder="https://" autofocus></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-we="linkok">Inserir link</button>`);
}
document.addEventListener('click',e=>{
  if(!e.target.closest('[data-we="linkok"]'))return;
  let u=document.getElementById('we-l-u')?.value.trim(),t=document.getElementById('we-l-t')?.value.trim();
  if(!u)return toast('Informe o endereço.','error');if(!/^(https?:|mailto:)/i.test(u))u='https://'+u;
  closeModal();weFocus();const r=WE.linkRange;if(r&&weRangeOk(r))weSetRange(r);
  const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.textContent=t||u;
  const rr=weGetRange();if(rr&&!rr.collapsed){wePush('op');WE.batch++;try{weDeleteRange(rr,'replace',{push:false});weInsertNode(a)}finally{WE.batch--}}else weInsertNode(a);
  toast('Link inserido.','success');
},true);
function weCase(v){
  const r=weGetRange();if(!r||r.collapsed)return toast('Selecione o texto.');
  const t=r.toString();let n=t;
  if(v==='lower')n=t.toLocaleLowerCase('pt-BR');else if(v==='upper')n=t.toLocaleUpperCase('pt-BR');
  else if(v==='title')n=t.toLocaleLowerCase('pt-BR').replace(/(^|\s)(\p{L})/gu,(m,a,b)=>a+b.toLocaleUpperCase('pt-BR'));
  else if(v==='sentence')n=t.toLocaleLowerCase('pt-BR').replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(m,a,b)=>a+b.toLocaleUpperCase('pt-BR'));
  else if(v==='toggle')n=[...t].map(c=>c===c.toLocaleUpperCase('pt-BR')?c.toLocaleLowerCase('pt-BR'):c.toLocaleUpperCase('pt-BR')).join('');
  if(n===t)return;weReplaceRange(r,n);
}

/* ---------------- Objetos e tabelas ---------------- */
function weObjCmd(cmd,v){
  const o=WE.selObj;if(!o)return toast('Selecione um objeto no documento.');
  wePush('op');
  if(cmd==='objsize'){
    if(o.matches('.we-icon')){let w=parseFloat(o.style.width)||48;w=v==='+'?w*1.2:v==='-'?w/1.2:({25:24,50:48,75:72,100:110})[v]||48;o.style.width=Math.round(Math.max(16,Math.min(240,w)))+'px'}
    else{let w=parseFloat(o.style.width)||50;w=v==='+'?w+10:v==='-'?w-10:Number(v);o.style.width=Math.max(10,Math.min(100,w))+'%'}
  }
  if(cmd==='objalign'){o.style.float='';o.style.marginLeft=v==='left'?'0':'auto';o.style.marginRight=v==='right'?'0':'auto';if(o.matches('.we-icon')){const b=weBlock(o);if(b)b.style.textAlign=v}}
  if(cmd==='objwrap'){if(v==='none'){o.style.float='';o.style.margin='';o.style.marginLeft='auto';o.style.marginRight='auto'}else{o.style.float=v;o.style.margin=v==='left'?'4px 18px 10px 0':'4px 0 10px 18px'}}
  if(cmd==='objfill'){o.style.setProperty('--objc',v)}
  if(cmd==='objcaption'){const k=o.matches('.we-image')?'Figura':o.matches('table')?'Tabela':'Figura';WE.batch++;try{const cap=weCapEl(k);const blk=o.closest('.we-insblk')||o;blk.before(cap.title);blk.after(cap.src)}finally{WE.batch--}}
  if(cmd==='objdelete'){const rr=document.createRange();rr.selectNode(o);weDeleteRange(rr,'back',{push:false});weSelectObj(null);toast('Exclusão do objeto sugerida.')}
  weChanged();
}
function weCurCell(){const r=weGetRange();return r&&weClosest(r.startContainer,'td,th')}
function weTableCmd(cmd,v){
  const cell=weCurCell();const t=cell?.closest('table');
  if(!t&&!['tstyle'].includes(cmd))return toast('Posicione o cursor em uma tabela.');
  wePush('op');
  const tr=cell?.parentElement;const idx=cell?[...tr.children].indexOf(cell):0;
  const ownTable=!!t?.closest('.we-insblk')&&weIsOwn(t.closest('.we-insblk'));
  if(cmd==='trow'){const n=tr.cloneNode(false);[...tr.children].forEach(c=>{const x=document.createElement(c.tagName);x.innerHTML='<br>';if(c.colSpan>1)x.colSpan=c.colSpan;n.append(x)});if(!ownTable){n.classList.add('we-insrow');weStamp(n)}v==='above'?tr.before(n):tr.after(n)}
  if(cmd==='tcol'){[...t.rows].forEach(row=>{const ref=row.children[Math.min(idx,row.children.length-1)];const x=document.createElement(ref?.tagName||'TD');x.innerHTML='<br>';if(!ownTable){x.classList.add('we-inscell');weStamp(x)}v==='left'?ref.before(x):ref.after(x)})}
  if(cmd==='tdelrow'){if(ownTable||tr.classList.contains('we-insrow'))tr.remove();else{tr.classList.add('we-delblk');weStamp(tr)}}
  if(cmd==='tdelcol'){[...t.rows].forEach(row=>{const c=row.children[idx];if(!c)return;if(ownTable||c.classList.contains('we-inscell'))c.remove();else{c.classList.add('we-delblk');weStamp(c)}})}
  if(cmd==='tdeltable'){if(ownTable)t.closest('.we-insblk').remove();else{t.classList.add('we-delblk');weStamp(t)}}
  if(cmd==='tstyle'){t.className=t.className.replace(/\bt-\w+/g,'').trim()+' t-'+v}
  if(cmd==='theader'){const first=t.rows[0];if(!first)return;const toTh=first.children[0].tagName==='TD';[...first.children].forEach(c=>{const x=document.createElement(toTh?'th':'td');x.innerHTML=c.innerHTML;for(const a of c.attributes)x.setAttribute(a.name,a.value);c.replaceWith(x)})}
  if(cmd==='tcaption'){WE.batch++;try{const cap=weCapEl('Tabela');const blk=t.closest('.we-insblk')||t;blk.before(cap.title);blk.after(cap.src)}finally{WE.batch--}}
  if(t&&!t.querySelector('tr')){t.remove()}
  weChanged();weRenderRibbon();
}

/* ---------------- Referências ---------------- */
function weHeadings(){return [...WE.paper.querySelectorAll('h1,h2,h3')].filter(h=>!weInDel(h)&&!h.closest('.we-obj')&&h.textContent.trim())}
function weTocHtml(){
  const sheet=document.getElementById('we-sheet');const ph=parseFloat(sheet.style.getPropertyValue('--ph'));const st=sheet.getBoundingClientRect().top;const z=WE.z||1;
  const hs=weHeadings();
  const rows=hs.map(h=>{const pg=Math.floor((h.getBoundingClientRect().top-st)/z/ph)+1;const txt=h.cloneNode(true);txt.querySelectorAll('del').forEach(x=>x.remove());return `<div class="toc-r l${h.tagName[1]}"><span>${esc(txt.textContent.trim())}</span><i></i><b>${pg}</b></div>`}).join('');
  return `<div class="toc-h">SUMÁRIO</div>${rows||'<div class="toc-empty">Adicione títulos (Título 1, 2 ou 3) e clique em “Atualizar sumário”.</div>'}`;
}
function weInsertToc(){
  const t=document.createElement('div');t.className='we-obj we-toc';t.contentEditable='false';t.innerHTML=weTocHtml();
  weInsertNode(t,{block:true});
  setTimeout(()=>{weLayout();weUpdateToc()},50);
  toast('Sumário inserido. Ele se atualiza com “Atualizar sumário”.','success');
}
function weUpdateToc(){const ts=WE.paper.querySelectorAll('.we-toc');ts.forEach(t=>t.innerHTML=weTocHtml());if(ts.length)weChanged();return ts.length}
function weInsertFootnote(){
  const d=weDoc();const id='fn'+Date.now().toString(36);d.fns.push({id,text:''});save();
  const s=document.createElement('sup');s.className='we-obj we-fn';s.contentEditable='false';s.dataset.fn=id;s.textContent='?';
  weInsertNode(s);
  setTimeout(()=>{weFootnotes();const el=document.querySelector(`#we-fns [data-fnid="${id}"]`);if(el){el.focus();el.scrollIntoView({behavior:'smooth',block:'center'})}},60);
}
function weAllSources(){const d=weDoc();return [...A.map(a=>({id:a.id,author:a.author,title:a.title,journal:a.journal,year:a.year,doi:a.doi,fromResearch:true})),...d.sources]}
function weSurname(a){return String(a||'Autor').split(/[;,]| et al\.?| e /)[0].trim().split(' ').pop()}
function weCiteText(id,page,mode,num,style){
  const s=weAllSources().find(x=>x.id===id);if(!s)return '[fonte?]';
  const etal=/et al/i.test(s.author||'')||((s.author||'').split(/;| e /).length>2);
  const sur=weSurname(s.author);const pg=page?`, p. ${page}`:'';
  if(style==='vancouver')return `[${num}]`;
  if(style==='apa')return mode==='narr'?`${sur}${etal?' et al.':''} (${s.year}${page?`, p. ${page}`:''})`:`(${sur}${etal?' et al.':''}, ${s.year}${page?`, p. ${page}`:''})`;
  return mode==='narr'?`${sur}${etal?' et al.':''} (${s.year}${pg})`:`(${sur.toLocaleUpperCase('pt-BR')}${etal?' et al.':''}, ${s.year}${pg})`;
}
function weRefText(s,style,n){
  const sur=weSurname(s.author);const etal=/et al/i.test(s.author||'');
  if(style==='vancouver')return `${n}. ${esc(sur)}${etal?' et al':''}. ${esc(s.title)}. ${esc(s.journal||'')}. ${esc(s.year)}${s.doi?'. doi:'+esc(s.doi):''}.`;
  if(style==='apa')return `${esc(sur)}${etal?' et al.':''} (${esc(s.year)}). ${esc(s.title)}. <i>${esc(s.journal||'')}</i>.${s.doi?' https://doi.org/'+esc(s.doi):''}`;
  return `${esc(sur.toLocaleUpperCase('pt-BR'))}${etal?' et al.':''} ${esc(s.title)}. <b>${esc(s.journal||'')}</b>, ${esc(s.year)}.${s.doi?' DOI: '+esc(s.doi)+'.':''}`;
}
function weCiteModal(){
  WE.citeRange=weGetRange()?.cloneRange()||WE.saved;
  const src=weAllSources();
  currentModal={kind:'we-cite'};
  modalFrame('Inserir citação',`<div class="field"><input id="we-cite-q" placeholder="Pesquisar por autor, título ou ano…" autofocus oninput="const q=this.value.toLowerCase();document.querySelectorAll('.we-src').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q))"></div><div class="we-src-list">${src.map(s=>`<label class="we-src"><input type="radio" name="we-src" value="${s.id}"><span><b>${esc(s.author)} (${esc(s.year)})</b><small>${esc(s.title)}${s.journal?' · '+esc(s.journal):''}</small></span>${s.fromResearch?'<em>Pesquisa</em>':'<em class="own">Sua fonte</em>'}</label>`).join('')}</div><div class="field-row" style="margin-top:14px"><div class="field"><label>Formato</label><select id="we-cite-m"><option value="paren">Indireta — (AUTOR, ano)</option><option value="narr">Narrativa — Autor (ano)</option></select></div><div class="field"><label>Página (opcional)</label><input id="we-cite-p" placeholder="Ex.: 23"></div></div><button class="link-btn" data-we="sources">${weI('plus')} Adicionar nova fonte</button>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-we="citeinsert">Inserir citação</button>`,true);
}
function weCiteInsert(){
  const id=document.querySelector('input[name="we-src"]:checked')?.value;if(!id)return toast('Escolha uma fonte.','error');
  const m=document.getElementById('we-cite-m').value,pg=document.getElementById('we-cite-p').value.trim();
  closeModal();weFocus();if(WE.citeRange&&weRangeOk(WE.citeRange))weSetRange(WE.citeRange);
  const s=document.createElement('span');s.className='we-obj we-cite';s.contentEditable='false';s.dataset.src=id;s.dataset.m=m;if(pg)s.dataset.p=pg;s.textContent='…';
  const r=weGetRange();
  if(r&&r.collapsed&&r.startContainer.nodeType===3&&r.startOffset>0&&!/\s/.test(r.startContainer.data[r.startOffset-1]))weInsertText(' ',{kind:'op'});
  weInsertNode(s);weNumbering();weUpdateBib();toast('Citação inserida.','success');
}
function weSourcesModal(){
  const d=weDoc();currentModal={kind:'we-src'};
  modalFrame('Gerenciar fontes',`<p class="muted small" style="margin-top:0">Os ${A.length} artigos da sua pesquisa científica já estão disponíveis. Adicione livros, sites e outras fontes:</p>${d.sources.length?`<div class="we-src-list">${d.sources.map(s=>`<div class="we-src"><span><b>${esc(s.author)} (${esc(s.year)})</b><small>${esc(s.title)}</small></span><button class="rb sm" data-we="srcdel" data-v="${s.id}" title="Remover">${weI('trash')}</button></div>`).join('')}</div>`:''}<div class="field-row" style="margin-top:12px"><div class="field"><label>Autor(es) *</label><input id="src-a" placeholder="SOBRENOME, Nome"></div><div class="field"><label>Ano *</label><input id="src-y" placeholder="2024"></div></div><div class="field"><label>Título *</label><input id="src-t"></div><div class="field-row"><div class="field"><label>Periódico / editora</label><input id="src-j"></div><div class="field"><label>DOI ou URL</label><input id="src-d"></div></div>`,`<button class="btn white" data-action="modal-close">Fechar</button><button class="btn" data-we="srcadd">Adicionar fonte</button>`,true);
}
function weSourceAdd(){
  const g=id=>document.getElementById(id)?.value.trim();const a=g('src-a'),y=g('src-y'),t=g('src-t');
  if(!a||!y||!t)return toast('Preencha autor, ano e título.','error');
  weDoc().sources.push({id:'s'+Date.now().toString(36),author:a,year:y,title:t,journal:g('src-j'),doi:g('src-d')});save();toast('Fonte adicionada.','success');weSourcesModal();
}
function weBibHtml(){
  const d=weDoc();const ids=[];WE.paper.querySelectorAll('.we-cite').forEach(c=>{if(!weInDel(c)&&!ids.includes(c.dataset.src))ids.push(c.dataset.src)});
  let src=ids.map(id=>weAllSources().find(s=>s.id===id)).filter(Boolean);
  if(d.cite!=='vancouver')src=src.sort((a,b)=>weSurname(a.author).localeCompare(weSurname(b.author),'pt-BR'));
  return `<div class="bib-h">REFERÊNCIAS</div>${src.length?src.map((s,i)=>`<p class="bib-r">${weRefText(s,d.cite,i+1)}</p>`).join(''):'<p class="bib-empty">Insira citações no texto para gerar a lista de referências automaticamente.</p>'}`;
}
function weInsertBib(){
  const ex=WE.paper.querySelector('.we-bib');if(ex){weUpdateBib();ex.scrollIntoView({behavior:'smooth',block:'center'});toast('Referências atualizadas.');return}
  const b=document.createElement('div');b.className='we-obj we-bib';b.contentEditable='false';b.innerHTML=weBibHtml();
  // posiciona no fim do documento
  const r=document.createRange();r.selectNodeContents(WE.paper);r.collapse(false);weSetRange(r);
  weInsertNode(b,{block:true});toast('Lista de referências inserida no fim do documento.','success');
}
function weUpdateBib(){WE.paper?.querySelectorAll('.we-bib').forEach(b=>{const h=weBibHtml();if(b.innerHTML!==h)b.innerHTML=h})}
function weCapEl(k){
  const title=document.createElement('p');title.className='we-cap';title.dataset.k=k;title.innerHTML=`<b>${k} <span class="we-capn">1</span></b> – Título d${k==='Tabela'||k==='Figura'?'a':'o'} ${k.toLowerCase()}`;
  const src=document.createElement('p');src.className='we-cap-src';src.textContent=`Fonte: Elaborado pelo autor (${new Date().getFullYear()}).`;
  [title,src].forEach(x=>{x.classList.add('we-newpara');weStamp(x)});
  return {title,src};
}
function weInsertCaption(k){
  wePush('op');WE.batch++;
  try{const c=weCapEl(k);const r=weGetRange();let top=r?.startContainer;while(top&&top.parentNode!==WE.paper)top=top.parentNode;
    if(top&&top!==WE.paper){top.after(c.title);c.title.after(c.src)}else{WE.paper.append(c.title,c.src)}
    const t=c.title.lastChild;const rr=document.createRange();rr.setStart(t,t.length);rr.collapse(true);weSetRange(rr);
  }finally{WE.batch--}
  weChanged();weNumbering();toast(`Legenda de ${k.toLowerCase()} inserida (numeração automática).`,'success');
}

/* ---------------- Revisão ---------------- */
function weSelChanges(accept){
  const p=wePrefs();const r=weGetRange();if(!r)return;
  if(accept&&p.role!=='writer')return toast('Somente o redator aceita sugestões.');
  let list=weChangeEls().filter(el=>r.intersectsNode(el));
  if(!list.length){const c=weClosest(r.startContainer,'ins.we-ins,del.we-del,span.we-fmt,.we-newpara,.we-pfmt,.we-insblk');if(c)list=[c]}
  if(p.role!=='writer')list=list.filter(x=>x.dataset.a===weMe().id);
  if(!list.length)return toast(p.role==='writer'?'Nenhuma alteração no trecho selecionado.':'Nenhuma sugestão sua no trecho selecionado.');
  wePush('op');list.reverse().forEach(x=>x.isConnected&&(accept?weAccept(x):weReject(x)));
  weChanged();weRefreshSide();toast(accept?'Alteração aceita.':p.role==='writer'?'Alteração rejeitada.':'Sugestão retirada.');
}
function weGoChange(el){
  el.scrollIntoView({behavior:'smooth',block:'center'});
  const r=document.createRange();r.selectNodeContents(el);weSetRange(r);
  el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1200);
}
function weWordCount(){
  const t=weFinalText();const words=weWords(t);const chars=t.replace(/\n/g,'').length;const noSp=t.replace(/\s/g,'').length;
  const paras=[...WE.paper.querySelectorAll('p,h1,h2,h3,li')].filter(x=>x.textContent.trim()).length;
  const ch=weChangeEls();
  currentModal={kind:'we-wc'};
  modalFrame('Contar palavras',`<div class="we-wc">${[['Páginas',WE.pages||1],['Palavras',words],['Caracteres (sem espaços)',noSp],['Caracteres (com espaços)',chars],['Parágrafos',paras],['Sugestões pendentes',ch.length],['Comentários',(S.editorComments[WE.key]||[]).filter(c=>!c.resolved).length]].map(([l,v])=>`<div><span>${l}</span><b>${Number(v).toLocaleString('pt-BR')}</b></div>`).join('')}</div><p class="subtle">A contagem considera o texto como ficaria com as sugestões aceitas.</p>`,`<button class="btn" data-action="modal-close">Fechar</button>`);
}
function weCustomize(){
  const p=wePrefs();currentModal={kind:'we-cust'};
  const groups=WE_TABS.map(t=>`<div class="cust-tab"><div class="cust-h">${t.label}</div>${t.groups.map(g=>`<label class="cust-g ${g.lock?'lock':''}"><input type="checkbox" data-cust="${g.id}" ${weGroupOn(g)?'checked':''} ${g.lock?'disabled':''}><span>${g.label}</span>${g.def===false?'<em>extra</em>':''}</label>`).join('')}</div>`).join('');
  const bub=WE_BUBBLE.filter(x=>x[0]!=='|').map(x=>`<label class="cust-g"><input type="checkbox" data-custb="${x[0]}" ${(p.bubble?.[x[0]])!==false?'checked':''}><span>${x[2]}</span></label>`).join('');
  modalFrame('Personalizar ferramentas',`<p class="muted small" style="margin-top:0">Escolha quais grupos aparecem na faixa de opções. O layout padrão traz o essencial; os itens marcados como <em class="cust-x">extra</em> podem ser incluídos quando você precisar.</p><div class="cust-presets"><button class="btn white small" data-we="custpreset" data-v="min">Mínimo</button><button class="btn white small" data-we="custpreset" data-v="def">Padrão</button><button class="btn white small" data-we="custpreset" data-v="all">Completo</button></div><div class="cust-grid">${groups}<div class="cust-tab"><div class="cust-h">Barra de seleção</div>${bub}</div></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-we="custsave">Salvar layout</button>`,true);
}
function weCustPreset(v){
  const min=new Set(['history','font','paragraph','icomments','tables','rcomments','tracking','changes','views','zoom','custom','themes','toc','cite']);
  WE_TABS.forEach(t=>t.groups.forEach(g=>{const c=document.querySelector(`[data-cust="${g.id}"]`);if(!c||g.lock)return;c.checked=v==='all'?true:v==='min'?min.has(g.id):g.def!==false}));
  document.querySelectorAll('[data-custb]').forEach(c=>c.checked=true);
}
function weCustSave(){
  const p=wePrefs();document.querySelectorAll('[data-cust]').forEach(c=>{p.groups[c.dataset.cust]=c.checked});
  p.bubble={};document.querySelectorAll('[data-custb]').forEach(c=>{p.bubble[c.dataset.custb]=c.checked});
  save();closeModal();weRenderRibbon();toast('Layout das ferramentas salvo.','success');
}

/* ---------------- Comentários ---------------- */
function weStartComment(kind){
  const r=weGetRange();
  if(WE.composer)weCancelComment();
  const id='c'+Date.now().toString(36);
  const p=wePrefs();p.comments=true;p.side='comments';weApplyView();
  if(r&&!r.collapsed&&r.toString().trim()){
    wePush('op');
    const quote=r.toString().replace(/\s+/g,' ').trim().slice(0,260);
    const items=weTextItems(r.cloneRange());
    items.forEach(t=>{const s=document.createElement('span');s.className='we-cmt pending';s.dataset.c=id;t.parentNode.insertBefore(s,t);s.append(t)});
    WE.composer={id,kind,quote,draft:''};
  }else WE.composer={id,kind,quote:'',draft:''};
  window.getSelection()?.removeAllRanges();
  document.getElementById('we-bubble')?.classList.remove('on');
  weRefreshSide();
  setTimeout(()=>{const t=document.getElementById('we-ctext');t?.focus();t?.scrollIntoView({block:'nearest',behavior:'smooth'})},40);
}
function weCancelComment(){
  if(!WE.composer)return;const id=WE.composer.id;WE.composer=null;
  WE.paper.querySelectorAll(`.we-cmt[data-c="${id}"]`).forEach(a=>a.replaceWith(...a.childNodes));
  weRefreshSide();
}
function weSubmitComment(){
  const c=WE.composer;if(!c)return;const txt=(document.getElementById('we-ctext')?.value||'').trim();
  const text=txt||(c.kind==='praise'?'Excelente trecho!':'');
  if(!text)return toast('Escreva seu comentário.','error');
  S.editorComments[WE.key] ||= [];
  S.editorComments[WE.key].push({id:c.id,quote:c.quote,text,by:weMe().name,authorId:weMe().id,at:new Date().toISOString(),replies:[],kind:c.kind});
  WE.paper.querySelectorAll(`.we-cmt[data-c="${c.id}"]`).forEach(a=>a.classList.remove('pending'));
  WE.composer=null;WE.activeC=c.id;
  log(c.kind==='praise'?'Elogio registrado no documento':'Comentário publicado no editor',WE.key==='draft'?'Prévia inicial':'Trabalho final');
  save();weChanged();weRefreshSide();toast(c.kind==='praise'?'Elogio enviado ao redator.':'Comentário publicado.','success');
}

/* ---------------- Perguntar à IA (demonstração) ---------------- */
function weAiModal(){
  const r=weGetRange();const q=(r?.toString()||'').replace(/\s+/g,' ').trim();
  if(!q)return toast('Selecione um trecho.');
  WE.aiRange=r.cloneRange();WE.aiQuote=q;WE.aiSug=null;
  currentModal={kind:'we-ai'};
  modalFrame('Perguntar à IA',`<div class="we-ai-q">“${esc(q.slice(0,400))}${q.length>400?'…':''}”</div><div class="we-ai-chips">${[['explain','Explicar trecho'],['improve','Sugerir melhoria'],['cohesion','Verificar coesão'],['summary','Resumir'],['abnt','Conferir ABNT'],['sources','Sugerir fontes']].map(([v,l])=>`<button data-we="aiask" data-v="${v}">${weI(v==='improve'?'sparkle':'ai')} ${l}</button>`).join('')}</div><div class="chat-compose" style="margin-top:12px"><input id="we-ai-in" placeholder="Ou pergunte algo sobre o trecho…" onkeydown="if(event.key==='Enter'){event.preventDefault();this.nextElementSibling.click()}"><button class="btn" data-we="aiask" data-v="custom">${weI('ai')} Perguntar</button></div><div id="we-ai-out" class="we-ai-out"></div><p class="subtle" style="margin-bottom:0">Respostas demonstrativas do Mark (IA). Na versão em produção, a análise usa o modelo de IA integrado.</p>`,`<button class="btn white" data-action="modal-close">Fechar</button>`,true);
}
function weImprove(t){
  let s=t.replace(/\s+/g,' ').trim();
  const rep=[[/\bA presente\b/g,'Esta'],[/\bconsidera aspectos relacionados (à|ao|a)\b/gi,'aborda'],[/\bocupa um papel relevante\b/gi,'desempenha papel central'],[/\bmuito importante\b/gi,'fundamental'],[/\bde forma a\b/gi,'para'],[/\bno sentido de\b/gi,'para'],[/\bfazer uma análise\b/gi,'analisar'],[/\bé de suma importância\b/gi,'é essencial'],[/\batravés de\b/gi,'por meio de'],[/\bnos dias de hoje\b/gi,'atualmente'],[/\bvisa\b/gi,'busca'],[/\bdiscussão, revisão e aperfeiçoamento conjunto\b/gi,'discussão e revisão conjuntas'],[/\bexclusivamente\b/gi,'apenas']];
  rep.forEach(([a,b])=>s=s.replace(a,b));
  if(s===t.trim())s=s.replace(/^(\p{Ll})/u,m=>m.toLocaleUpperCase('pt-BR')).replace(/\s*,\s*e\s+/g,' e ');
  if(!/[.!?]$/.test(s))s+='.';
  return s;
}
function weAiRun(v){
  const q=WE.aiQuote||'';const out=document.getElementById('we-ai-out');if(!out)return;
  const custom=v==='custom'?document.getElementById('we-ai-in')?.value.trim():'';
  if(v==='custom'&&!custom)return toast('Escreva sua pergunta.');
  out.innerHTML=`<div class="we-ai-a typing"><span class="typing-bubble"><i></i><i></i><i></i></span> Mark está analisando o trecho…</div>`;
  const words=weWords(q),sent=q.split(/(?<=[.!?])\s+/).filter(Boolean);
  setTimeout(()=>{
    let html='';WE.aiSug=null;
    if(v==='explain')html=`<p><b>Em resumo:</b> o trecho apresenta ${sent.length>1?sent.length+' ideias encadeadas':'uma ideia central'} — ${esc(q.slice(0,160))}${q.length>160?'…':''}</p><p>Ele funciona como ${/objetivo/i.test(q)?'<b>delimitação do objetivo</b> do trabalho':/metodolog/i.test(q)?'<b>descrição do método</b>':'<b>contextualização</b> do tema'}, preparando o leitor para a seção seguinte.</p>`;
    else if(v==='improve'){WE.aiSug=weImprove(q);html=`<p><b>Sugestão de redação</b> (mais direta e objetiva):</p><blockquote class="we-ai-sug">${esc(WE.aiSug)}</blockquote><button class="btn small" data-we="aiapply">${weI('track')} Aplicar como sugestão</button><p class="subtle">A alteração entra em azul, como sugestão para o redator.</p>`}
    else if(v==='cohesion')html=`<ul><li>${words>45?'O período é longo ('+words+' palavras). Considere dividi-lo em duas frases.':'Extensão adequada ('+words+' palavras).'}</li><li>${/\b(além disso|portanto|assim|dessa forma|contudo|entretanto)\b/i.test(q)?'Há conectivos que ajudam a progressão do texto.':'Inclua um conectivo (ex.: “Além disso”, “Dessa forma”) para ligar este trecho ao anterior.'}</li><li>${/\b(eu|nós|meu|nosso)\b/i.test(q)?'Evite a 1ª pessoa: prefira a voz impessoal no texto acadêmico.':'A voz impessoal está adequada ao texto acadêmico.'}</li></ul>`;
    else if(v==='summary')html=`<p>${esc(weImprove(sent[0]||q).slice(0,220))}</p>`;
    else if(v==='abnt')html=`<ul><li>${/\([A-ZÀ-Ú]{2,}.*\d{4}\)/.test(q)?'A citação segue o padrão (SOBRENOME, ano).':'Não identifiquei citação no trecho. Se a ideia vem de um autor, use <b>Referências → Inserir citação</b>.'}</li><li>Citações diretas com mais de 3 linhas devem usar <b>Citação longa</b> (recuo de 4 cm, fonte menor).</li><li>Mantenha espaçamento 1,5 e texto justificado no corpo do trabalho.</li></ul>`;
    else if(v==='sources'){const kw=q.toLowerCase();const rel=A.filter(a=>kw.split(/\W+/).some(w=>w.length>5&&(a.title+' '+a.summary).toLowerCase().includes(w))).slice(0,3);html=`<p>Fontes da sua pesquisa relacionadas ao trecho:</p><ul>${(rel.length?rel:A.slice(0,2)).map(a=>`<li><b>${esc(a.author)} (${a.year})</b> — ${esc(a.title)}</li>`).join('')}</ul><p class="subtle">Use Referências → Inserir citação para citar.</p>`}
    else html=`<p>${esc(markAnswer(custom))}</p>`;
    out.innerHTML=`<div class="we-ai-a">${html}</div>`;
  },700);
}
function weAiApply(){
  const r=WE.aiRange;if(!WE.aiSug||!r||!weRangeOk(r))return toast('Não foi possível aplicar. Selecione o trecho novamente.','error');
  closeModal();weFocus();weSetRange(r);weReplaceRange(r,WE.aiSug);toast('Sugestão da IA aplicada em azul.','success');
}

/* ---------------- Localizar e substituir ---------------- */
function weFindPanel(rep){
  let f=document.getElementById('we-find');
  const sel=(weGetRange()?.toString()||'').trim().slice(0,80);
  if(!f){f=document.createElement('div');f.id='we-find';f.className='we-find';document.getElementById('we-canvas').append(f)}
  f.innerHTML=`<div class="we-find-r">${weI('find')}<input id="we-find-q" placeholder="Localizar no documento" value="${esc(sel)}"><span id="we-find-n">0/0</span><button class="rb sm" data-we="findprev" title="Anterior">${weI('prev')}</button><button class="rb sm" data-we="findnext" title="Próximo">${weI('next')}</button><button class="rb sm" data-we="findclose" title="Fechar">${weI('x')}</button></div>${rep?`<div class="we-find-r">${weI('replace')}<input id="we-rep-q" placeholder="Substituir por"><button class="btn white small" data-we="replaceone">Substituir</button><button class="btn small" data-we="replaceall">Tudo</button></div>`:''}`;
  const q=document.getElementById('we-find-q');q.focus();q.select();weFindRun();
}
function weFindRanges(q){
  const out=[];if(!q)return out;const ql=q.toLocaleLowerCase('pt-BR');
  const w=document.createTreeWalker(WE.paper,NodeFilter.SHOW_TEXT,{acceptNode:n=>weInDel(n)||weObj(n)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  while(w.nextNode()){const n=w.currentNode,t=n.data.toLocaleLowerCase('pt-BR');let i=0;while((i=t.indexOf(ql,i))>-1){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+q.length);out.push(r);i+=q.length}}
  return out;
}
function weFindRun(){
  const q=document.getElementById('we-find-q')?.value||'';WE.found=weFindRanges(q);WE.fi=WE.found.length?0:-1;
  if(window.CSS&&CSS.highlights&&window.Highlight){CSS.highlights.set('we-find',new Highlight(...WE.found))}
  weFindShow();
}
function weFindShow(){
  const n=document.getElementById('we-find-n');if(n)n.textContent=WE.found?.length?`${WE.fi+1}/${WE.found.length}`:'0/0';
  const r=WE.found?.[WE.fi];
  if(r){if(window.CSS&&CSS.highlights&&window.Highlight)CSS.highlights.set('we-find-cur',new Highlight(r));(r.startContainer.parentElement)?.scrollIntoView({block:'center',behavior:'smooth'});WE.saved=r.cloneRange()}
}
function weFindStep(d){if(!WE.found?.length)return;WE.fi=(WE.fi+d+WE.found.length)%WE.found.length;weFindShow()}
function weReplaceOne(){const r=WE.found?.[WE.fi];const t=document.getElementById('we-rep-q')?.value??'';if(!r)return toast('Nada encontrado.');weReplaceRange(r,t);weFindRun()}
function weReplaceAll(){const t=document.getElementById('we-rep-q')?.value??'';const list=WE.found||[];if(!list.length)return toast('Nada encontrado.');wePush('op');WE.batch++;try{[...list].reverse().forEach(r=>{if(r.startContainer.isConnected)weReplaceRange(r,t)})}finally{WE.batch--}weChanged();toast(list.length+' ocorrências substituídas como sugestão.','success');weFindRun()}

/* =====================================================================
   FULLMARK WRITER — exportação (.docx com revisões, PDF, texto)
   ===================================================================== */
function editorText(key){
  if(WE.paper&&WE.paper.isConnected&&WE.key===key)return weFinalText().replace(/\n{3,}/g,'\n\n').trim();
  ensureEditor(key);const div=document.createElement('div');div.innerHTML=cleanEditorHtml(S.editors[key]);
  div.querySelectorAll('del.we-del,.we-delblk').forEach(x=>x.remove());
  return [...div.querySelectorAll('h1,h2,h3,h4,p,li,td,.toc-r,.bib-r')].filter(x=>!x.querySelector('p,li')).map(x=>(x.textContent||'').replace(/[​]/g,'').replace(/ /g,' ').trim()).filter(Boolean).join('\n\n');
}
const WE_CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function weCrc(b){let c=0xffffffff;for(let i=0;i<b.length;i++)c=WE_CRC[(c^b[i])&255]^(c>>>8);return (c^0xffffffff)>>>0}
function weZip(files){
  const enc=new TextEncoder(),parts=[],cd=[];let pos=0;
  const u16=v=>{const a=new Uint8Array(2);new DataView(a.buffer).setUint16(0,v,true);return a},u32=v=>{const a=new Uint8Array(4);new DataView(a.buffer).setUint32(0,v>>>0,true);return a};
  for(const [name,val] of Object.entries(files)){
    const n=enc.encode(name),b=typeof val==='string'?enc.encode(val):val,crc=weCrc(b),off=pos;
    const loc=[u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(b.length),u32(b.length),u16(n.length),u16(0),n,b];
    parts.push(...loc);pos+=loc.reduce((s,a)=>s+a.length,0);
    cd.push(u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(b.length),u32(b.length),u16(n.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(off),n);
  }
  const start=pos,size=cd.reduce((s,a)=>s+a.length,0);parts.push(...cd);
  parts.push(u32(0x06054b50),u16(0),u16(0),u16(Object.keys(files).length),u16(Object.keys(files).length),u32(size),u32(start),u16(0));
  return new Blob(parts,{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function weB64(d){const s=atob(d.split(',')[1]||'');const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function weHex(c){if(!c)return null;const m=String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);if(m){if(m[4]!==undefined&&Number(m[4])===0)return null;return [m[1],m[2],m[3]].map(x=>Number(x).toString(16).padStart(2,'0')).join('').toUpperCase()}if(/^#[0-9a-f]{6}$/i.test(c))return c.slice(1).toUpperCase();if(/^#[0-9a-f]{3}$/i.test(c))return c.slice(1).split('').map(x=>x+x).join('').toUpperCase();return null}
async function weSvgPng(svg,w=600){
  const cl=svg.cloneNode(true);
  const src=[...svg.querySelectorAll('*')],dst=[...cl.querySelectorAll('*')];
  src.forEach((el,i)=>{const cs=getComputedStyle(el);const d=dst[i];['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'].forEach(p=>{const v=cs.getPropertyValue(p);if(v&&v!=='none'||p==='fill')d.setAttribute(p,v)})});
  const vb=svg.viewBox.baseVal;const ratio=vb&&vb.width?vb.height/vb.width:1;const h=Math.round(w*ratio);
  cl.setAttribute('width',w);cl.setAttribute('height',h);cl.setAttribute('xmlns','http://www.w3.org/2000/svg');
  const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(cl));
  return await new Promise(res=>{const img=new Image();img.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);res({data:weB64(c.toDataURL('image/png')),w,h})}catch(e){res(null)}};img.onerror=()=>res(null);img.src=url});
}
async function weExportDocx(track){
  try{weSaveNow()}catch{}
  const P=WE.paper;if(!P)return;
  const d=weDoc(),th=WE_THEMES.find(t=>t.id===d.theme)||WE_THEMES[0],m=WE_MARGINS[d.margins]||WE_MARGINS.abnt,sz=WE_SIZES[d.size]||WE_SIZES.a4;
  const W=d.orient==='landscape'?sz.h:sz.w,H=d.orient==='landscape'?sz.w:sz.h;
  const textWcm=W-m.l-m.r;
  const X=xmlEsc;
  const ctx={rid:1,rels:[],media:{},img:0,rev:1,cmt:new Map(),cmtOrder:[],fns:[],links:0};
  const relAdd=(type,target,ext=false)=>{const id='rId'+(100+ctx.rels.length);ctx.rels.push(`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${type}" Target="${X(target)}"${ext?' TargetMode="External"':''}/>`);return id};
  const comments=S.editorComments[WE.key]||[];
  const lastAnchor=new Map();P.querySelectorAll('.we-cmt[data-c]').forEach(a=>lastAnchor.set(a.dataset.c,a));
  const now=new Date().toISOString().replace(/\.\d+Z$/,'Z');
  const revAttr=el=>`w:id="${ctx.rev++}" w:author="${X(el?.dataset?.n||'Cliente')}" w:date="${X((el?.dataset?.t||now).replace(/\.\d+Z$/,'Z'))}"`;
  const colorOf=el=>{let e=el;while(e&&e!==P){if(e.style?.color&&e.style.color!=='inherit'){return weHex(getComputedStyle(e).color)}if(e.matches?.(WE_BLOCKS))break;e=e.parentElement}return null};
  const bgOf=el=>{let e=el;while(e&&e!==P){if(!e.matches('.we-cmt,ins.we-ins,del.we-del,.we-sel')&&e.style?.backgroundColor&&e.style.backgroundColor!=='transparent'){return weHex(getComputedStyle(e).backgroundColor)}if(e.matches?.(WE_BLOCKS))break;e=e.parentElement}return null};
  const rPr=(el,extra='')=>{
    const cs=getComputedStyle(el);const fam=(cs.fontFamily.split(',')[0]||'Arial').replace(/["']/g,'').trim();
    const hp=Math.max(2,Math.round(parseFloat(cs.fontSize)*0.75*2));
    let s=`<w:rFonts w:ascii="${X(fam)}" w:hAnsi="${X(fam)}" w:cs="${X(fam)}"/>`;
    if(parseInt(cs.fontWeight,10)>=600)s+='<w:b/>';if(cs.fontStyle==='italic')s+='<w:i/>';
    if(weDeco(el.firstChild||el,'line-through')||weDeco(el,'line-through'))s+='<w:strike/>';
    const c=colorOf(el);if(c)s+=`<w:color w:val="${c}"/>`;
    s+=`<w:sz w:val="${hp}"/><w:szCs w:val="${hp}"/>`;
    const bg=bgOf(el);if(bg)s+=`<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>`;
    if(weDeco(el.firstChild||el,'underline')||weDeco(el,'underline'))s+='<w:u w:val="single"/>';
    if(cs.verticalAlign==='super')s+='<w:vertAlign w:val="superscript"/>';else if(cs.verticalAlign==='sub')s+='<w:vertAlign w:val="subscript"/>';
    const fmt=el.closest('span.we-fmt');if(track&&fmt&&P.contains(fmt))s+=`<w:rPrChange ${revAttr(fmt)}><w:rPr/></w:rPrChange>`;
    return `<w:rPr>${extra}${s}</w:rPr>`;
  };
  const tRun=(text,el,st)=>{
    if(!text)return '';
    const parts=text.split('  ');
    const body=parts.map((t,i)=>(i?'<w:tab/>':'')+(t?(st.del?`<w:delText xml:space="preserve">${X(t)}</w:delText>`:`<w:t xml:space="preserve">${X(t)}</w:t>`):'')).join('');
    let r=`<w:r>${rPr(el)}${body}</w:r>`;
    if(st.del)return `<w:del ${revAttr(st.delEl)}>${r}</w:del>`;
    if(st.ins)return `<w:ins ${revAttr(st.insEl)}>${r}</w:ins>`;
    return r;
  };
  const wrapRev=(xml,st)=>st.del?`<w:del ${revAttr(st.delEl)}>${xml}</w:del>`:st.ins?`<w:ins ${revAttr(st.insEl)}>${xml}</w:ins>`:xml;
  const drawing=(rid,cx,cy,name)=>{const id=++ctx.img;return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${id}" name="${X(name)} ${id}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${id}" name="${X(name)}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`};
  const media=(bytes,ext)=>{const n=`media/image${Object.keys(ctx.media).length+1}.${ext}`;ctx.media['word/'+n]=bytes;return relAdd('image',n)};
  async function objXml(o,st){
    if(o.matches('.we-fn')){if(st.del&&!track)return '';const f=d.fns.find(x=>x.id===o.dataset.fn);const id=ctx.fns.length+1;ctx.fns.push({id,text:f?.text||''});return wrapRev(`<w:r><w:rPr><w:rStyle w:val="FootnoteReference"/></w:rPr><w:footnoteReference w:id="${id}"/></w:r>`,st)}
    if(o.matches('.we-cite'))return tRun(o.textContent,o,st);
    if(o.matches('.we-eq'))return wrapRev(`<w:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/><w:i/></w:rPr><w:t xml:space="preserve">${X(o.dataset.lin||o.textContent)}</w:t></w:r>`,st);
    const pct=(parseFloat(o.style.width)||50)/100;
    const img=o.querySelector('img');
    if(img&&/^data:image\/(png|jpe?g)/.test(img.src)){const ext=/png/.test(img.src)?'png':'jpeg';const rid=media(weB64(img.src),ext);const cx=Math.round(textWcm*pct*360000);const cy=Math.round(cx*(img.naturalHeight||3)/(img.naturalWidth||4));return wrapRev(drawing(rid,cx,cy,'Imagem'),st)}
    const svg=o.querySelector('svg');
    if(svg){const png=await weSvgPng(svg,o.matches('.we-icon')?192:800);if(png){const rid=media(png.data,'png');const wcm=o.matches('.we-icon')?(parseFloat(o.style.width)||48)/WE_CM:textWcm*pct;const cx=Math.round(wcm*360000),cy=Math.round(cx*png.h/png.w);return wrapRev(drawing(rid,cx,cy,o.matches('.we-icon')?'Ícone':'Forma'),st)}}
    if(o.matches('.we-model'))return tRun(`[Modelo 3D: ${({cube:'cubo',pyramid:'pirâmide',molecule:'molécula',atom:'átomo',globe:'globo'})[o.dataset.model]||'modelo'}]`,o,st);
    return tRun(o.textContent.trim(),o,st);
  }
  async function inline(node,st){
    let out='';
    for(const n of [...node.childNodes]){
      if(n.nodeType===3){const t=n.data.replace(/​/g,'');if(!t)continue;if(st.del&&!track)continue;out+=tRun(t,n.parentElement,st);continue}
      if(n.nodeType!==1)continue;
      if(n.matches('.we-pb'))continue;
      if(n.tagName==='BR'){if(n.classList.contains('we-fill')||(st.del&&!track))continue;out+=wrapRev('<w:r><w:br/></w:r>',st);continue}
      if(n.matches('.we-obj')){if(st.del&&!track&&!n.matches('.we-fn'))continue;out+=await objXml(n,st);continue}
      if(n.matches('del.we-del')){if(!track)continue;out+=await inline(n,{...st,del:true,delEl:n});continue}
      if(n.matches('ins.we-ins')){out+=await inline(n,track?{...st,ins:true,insEl:n}:st);continue}
      if(n.matches('.we-cmt[data-c]')&&track){const id=n.dataset.c;const c=comments.find(x=>x.id===id&&!x.resolved);if(!c){out+=await inline(n,st);continue}let cid=ctx.cmt.get(id);let s='';if(cid===undefined){cid=ctx.cmt.size;ctx.cmt.set(id,cid);ctx.cmtOrder.push(c);s+=`<w:commentRangeStart w:id="${cid}"/>`}s+=await inline(n,st);if(lastAnchor.get(id)===n)s+=`<w:commentRangeEnd w:id="${cid}"/><w:r><w:rPr><w:rStyle w:val="CommentReference"/></w:rPr><w:commentReference w:id="${cid}"/></w:r>`;out+=s;continue}
      if(n.tagName==='A'&&n.href){const rid=relAdd('hyperlink',n.href,true);out+=`<w:hyperlink r:id="${rid}">${(await inline(n,st)).replace(/<w:rPr>/g,'<w:rPr><w:rStyle w:val="Hyperlink"/>')}</w:hyperlink>`;continue}
      if(n.matches('p,h1,h2,h3,h4,li,blockquote,div,table,ul,ol,figure'))continue;
      out+=await inline(n,st);
    }
    return out;
  }
  const twip=px=>Math.round(px*15);
  async function para(el,o={}){
    const cs=getComputedStyle(el);
    const tag=el.tagName;let pPr='';
    const style=o.style||(tag==='H1'?'Heading1':tag==='H2'?'Heading2':tag==='H3'||tag==='H4'?'Heading3':tag==='BLOCKQUOTE'?'Quote':el.matches('.we-cap')?'Caption':el.matches('.we-cap-src')?'Source':null);
    if(style)pPr+=`<w:pStyle w:val="${style}"/>`;
    if(/^H/.test(tag))pPr+='<w:keepNext/>';
    if(o.pageBreakBefore)pPr+='<w:pageBreakBefore/>';
    const fs=parseFloat(cs.fontSize)||16,lh=cs.lineHeight==='normal'?1.15:parseFloat(cs.lineHeight)/fs;
    pPr+=`<w:spacing w:before="${twip(parseFloat(cs.marginTop)||0)}" w:after="${twip(parseFloat(cs.marginBottom)||0)}" w:line="${Math.round(lh*240)}" w:lineRule="auto"/>`;
    const ml=(parseFloat(cs.marginLeft)||0)+(o.indent||0),mr=parseFloat(cs.marginRight)||0,ti=parseFloat(cs.textIndent)||0;
    if(ml||mr||ti||o.hang)pPr+=`<w:ind w:left="${twip(ml)}" w:right="${twip(mr)}"${o.hang?` w:hanging="${twip(o.hang)}"`:ti?` w:firstLine="${twip(ti)}"`:''}/>`;
    const al={center:'center',right:'right',end:'right',justify:'both'}[cs.textAlign];if(al)pPr+=`<w:jc w:val="${al}"/>`;
    let markRev='';
    if(track&&el.matches('.we-newpara'))markRev=`<w:rPr><w:ins ${revAttr(el)}/></w:rPr>`;
    let runs=(o.prefix?`<w:r>${rPr(el)}<w:t xml:space="preserve">${X(o.prefix)}</w:t><w:tab/></w:r>`:'')+await inline(el,o.st||{});
    return `<w:p><w:pPr>${pPr}${markRev}</w:pPr>${runs}</w:p>`;
  }
  async function table(t,st){
    const rows=[...t.rows];const cols=Math.max(1,...rows.map(r=>[...r.cells].reduce((s,c)=>s+(c.colSpan||1),0)));
    const tw=Math.round(textWcm*567);const cw=Math.floor(tw/cols);
    const kind=(t.className.match(/t-(\w+)/)||[])[1]||'grid';
    const b=(v,sz=6,c='808080')=>`w:val="${v}" w:sz="${sz}" w:space="0" w:color="${c}"`;
    const borders=kind==='abnt'?`<w:top ${b('single',12,'000000')}/><w:bottom ${b('single',12,'000000')}/><w:left ${b('nil')}/><w:right ${b('nil')}/><w:insideH ${b('nil')}/><w:insideV ${b('nil')}/>`:kind==='stripe'?`<w:top ${b('single',4,'BFBFBF')}/><w:bottom ${b('single',4,'BFBFBF')}/><w:insideH ${b('single',4,'E0E0E0')}/><w:left ${b('nil')}/><w:right ${b('nil')}/><w:insideV ${b('nil')}/>`:`<w:top ${b('single')}/><w:left ${b('single')}/><w:bottom ${b('single')}/><w:right ${b('single')}/><w:insideH ${b('single')}/><w:insideV ${b('single')}/>`;
    let x=`<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>${borders}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${'<w:gridCol w:w="'+cw+'"/>'.repeat(cols)}</w:tblGrid>`;
    for(const [ri,r] of rows.entries()){
      const rdel=r.matches('.we-delblk')||t.matches('.we-delblk');if(rdel&&!track)continue;
      const rst=rdel?{...st,del:true,delEl:r.matches('.we-delblk')?r:t}:st;
      let trPr='';if(track&&rdel)trPr=`<w:trPr><w:del ${revAttr(rst.delEl)}/></w:trPr>`;else if(track&&r.matches('.we-insrow'))trPr=`<w:trPr><w:ins ${revAttr(r)}/></w:trPr>`;
      x+=`<w:tr>${trPr}`;
      for(const c of r.cells){
        const cdel=c.matches('.we-delblk');if(cdel&&!track)continue;
        const cst=cdel?{...rst,del:true,delEl:c}:rst;
        const fill=kind==='blue'&&ri===0?'0071E3':kind==='stripe'&&ri%2===1?'F2F5F9':(c.tagName==='TH'&&kind!=='blue')?'F2F2F2':null;
        x+=`<w:tc><w:tcPr><w:tcW w:w="${cw*(c.colSpan||1)}" w:type="dxa"/>${c.colSpan>1?`<w:gridSpan w:val="${c.colSpan}"/>`:''}${fill?`<w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>`:''}${kind==='abnt'&&ri===0?`<w:tcBorders><w:bottom ${b('single',6,'000000')}/></w:tcBorders>`:''}</w:tcPr>`;
        const inner=[...c.children].filter(e=>e.matches('p,h1,h2,h3,li'));
        if(inner.length){for(const e of inner)x+=await para(e,{st:cst})}
        else x+=`<w:p><w:pPr><w:spacing w:before="40" w:after="40" w:line="240" w:lineRule="auto"/>${c.tagName==='TH'?'<w:jc w:val="center"/>':''}</w:pPr>${await inline(c,cst)}</w:p>`;
        x+='</w:tc>';
      }
      x+='</w:tr>';
    }
    return x+'</w:tbl><w:p><w:pPr><w:spacing w:after="0"/></w:pPr></w:p>';
  }
  async function blocks(container,st={}){
    let out='';let pendingBreak=false;
    for(const n of [...container.childNodes]){
      if(n.nodeType===3){if(n.data.replace(/[\s​]/g,'')){out+=`<w:p>${await inline({childNodes:[n]},st)}</w:p>`}continue}
      if(n.nodeType!==1)continue;
      if(n.matches('.we-pb')){out+=`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;continue}
      if(n.matches('.we-colbreak')){out+=`<w:p><w:r><w:br w:type="column"/></w:r></w:p>`;continue}
      if(n.matches('del.we-del')){out+=await blocks(n,{...st,del:true,delEl:n});continue}
      if(n.matches('.we-insblk,.we-cover,div:not(.we-obj)')&&!n.matches('.we-tbin')){
        const ist=track&&n.matches('.we-insblk')?{...st,ins:true,insEl:n}:st;
        if([...n.children].some(c=>c.matches('p,h1,h2,h3,h4,ul,ol,table,blockquote,figure,div')))out+=await blocks(n,ist);
        else out+=await para(n,{st:ist});
        continue;
      }
      if(n.matches('ul,ol')){let i=0;for(const li of n.querySelectorAll(':scope>li')){i++;const lvl=(li.closest('ul,ol')!==n)?1:0;out+=await para(li,{prefix:n.tagName==='OL'?i+'.':'•',indent:0,hang:18,st})}
        for(const sub of n.querySelectorAll(':scope>li>ul,:scope>li>ol'))out+=await blocks(sub.parentElement,st);continue}
      if(n.tagName==='TABLE'){out+=await table(n,st);continue}
      if(n.matches('.we-toc')){out+=`<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:after="240"/></w:pPr><w:r><w:rPr><w:b/></w:rPr><w:t>SUMÁRIO</w:t></w:r></w:p>`;const tocRows=[...n.querySelectorAll('.toc-r')];tocRows.forEach((r,ri)=>{const lvl=Number((r.className.match(/l(\d)/)||[])[1]||1);out+=`<w:p><w:pPr><w:tabs><w:tab w:val="right" w:leader="dot" w:pos="${Math.round(textWcm*567)}"/></w:tabs><w:ind w:left="${(lvl-1)*360}"/><w:spacing w:after="60"/></w:pPr>${ri===0?'<w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-3" \\h \\z \\u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>':''}<w:r>${lvl===1?'<w:rPr><w:b/></w:rPr>':''}<w:t xml:space="preserve">${X(r.querySelector('span')?.textContent||'')}</w:t></w:r><w:r><w:tab/><w:t>${X(r.querySelector('b')?.textContent||'')}</w:t></w:r>${ri===tocRows.length-1?'<w:r><w:fldChar w:fldCharType="end"/></w:r>':''}</w:p>`});if(!tocRows.length)out+='<w:p><w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-3" \\h \\z \\u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';out+=`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;continue}
      if(n.matches('.we-bib')){out+=`<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="240" w:after="240"/></w:pPr><w:r><w:rPr><w:b/></w:rPr><w:t>REFERÊNCIAS</w:t></w:r></w:p>`;for(const r of n.querySelectorAll('.bib-r'))out+=`<w:p><w:pPr><w:spacing w:after="240" w:line="240" w:lineRule="auto"/></w:pPr>${await inline(r,st)}</w:p>`;continue}
      if(n.matches('figure.we-textbox')){const tb=n.querySelector('.we-tbin');out+=`<w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="6" w:space="4" w:color="0071E3"/><w:left w:val="single" w:sz="6" w:space="4" w:color="0071E3"/><w:bottom w:val="single" w:sz="6" w:space="4" w:color="0071E3"/><w:right w:val="single" w:sz="6" w:space="4" w:color="0071E3"/></w:pBdr><w:ind w:left="567" w:right="567"/></w:pPr>${await inline(tb,st)}</w:p>`;continue}
      if(n.matches('figure.we-obj')){const al=n.style.marginLeft==='0px'||n.style.float==='left'?'left':n.style.marginRight==='0px'||n.style.float==='right'?'right':'center';out+=`<w:p><w:pPr><w:jc w:val="${al}"/><w:spacing w:before="120" w:after="120"/></w:pPr>${await objXml(n,st)}</w:p>`;continue}
      if(n.matches('.we-obj')){out+=`<w:p>${await objXml(n,st)}</w:p>`;continue}
      if(n.matches('p,h1,h2,h3,h4,blockquote,li,figcaption')){if(!track&&n.matches('.we-delblk'))continue;out+=await para(n,{st});continue}
      out+=await blocks(n,st);
    }
    return out;
  }
  const body=await blocks(P);
  // cabeçalho e rodapé
  const hfPara=(html,withNum,align)=>{const div=document.createElement('div');div.innerHTML=html||'';const ps=[...div.querySelectorAll('p')];const txt=ps.length?ps.map(p=>({t:p.textContent,a:p.style.textAlign})):(div.textContent.trim()?[{t:div.textContent,a:''}]:[]);
    let x=txt.map(o=>`<w:p><w:pPr><w:jc w:val="${({center:'center',right:'right'})[o.a]||'left'}"/></w:pPr><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${X(o.t)}</w:t></w:r></w:p>`).join('');
    if(withNum)x+=`<w:p><w:pPr><w:jc w:val="${align}"/></w:pPr><w:fldSimple w:instr=" PAGE "><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t>1</w:t></w:r></w:fldSimple></w:p>`;
    return x||'<w:p/>'};
  const NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const files={};
  const hdrXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ${NS}>${hfPara(d.header,d.pageNum==='top-right','right')}</w:hdr>`;
  const ftrXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ${NS}>${hfPara(d.footer,d.pageNum.startsWith('bottom'),d.pageNum==='bottom-right'?'right':'center')}</w:ftr>`;
  const hRid=relAdd('header','header1.xml'),fRid=relAdd('footer','footer1.xml');
  files['word/header1.xml']=hdrXml;files['word/footer1.xml']=ftrXml;
  const tw=cm=>Math.round(cm*567);
  const sect=`<w:sectPr><w:headerReference w:type="default" r:id="${hRid}"/><w:footerReference w:type="default" r:id="${fRid}"/><w:pgSz w:w="${tw(W)}" w:h="${tw(H)}"${d.orient==='landscape'?' w:orient="landscape"':''}/><w:pgMar w:top="${tw(m.t)}" w:right="${tw(m.r)}" w:bottom="${tw(m.b)}" w:left="${tw(m.l)}" w:header="709" w:footer="709" w:gutter="0"/>${d.pageFmt==='roman'?'<w:pgNumType w:fmt="lowerRoman"/>':''}<w:cols w:num="${d.cols||1}" w:space="708"/>${d.border!=='none'?`<w:pgBorders w:offsetFrom="page"><w:top w:val="${d.border==='double'?'double':'single'}" w:sz="8" w:space="24" w:color="${d.border==='accent'?'0071E3':'7F7F7F'}"/><w:left w:val="${d.border==='double'?'double':'single'}" w:sz="8" w:space="24" w:color="${d.border==='accent'?'0071E3':'7F7F7F'}"/><w:bottom w:val="${d.border==='double'?'double':'single'}" w:sz="8" w:space="24" w:color="${d.border==='accent'?'0071E3':'7F7F7F'}"/><w:right w:val="${d.border==='double'?'double':'single'}" w:sz="8" w:space="24" w:color="${d.border==='accent'?'0071E3':'7F7F7F'}"/></w:pgBorders>`:''}</w:sectPr>`;
  const bgHex=weHex(d.pageColor);const bg=bgHex&&bgHex!=='FFFFFF'?`<w:background w:color="${bgHex}"/>`:'';
  files['word/document.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}>${bg}<w:body>${body||'<w:p/>'}${sect}</w:body></w:document>`;
  const bodyFont=(th.body.split(',')[0]||'Arial').replace(/'/g,''),headFont=(th.head.split(',')[0]||'Arial').replace(/'/g,''),hpt=Math.round(parseFloat(th.size)*2);const hc=th.hc.replace('#','').toUpperCase();
  files['word/styles.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${X(bodyFont)}" w:hAnsi="${X(bodyFont)}" w:cs="${X(bodyFont)}" w:eastAsia="${X(bodyFont)}"/><w:sz w:val="${hpt}"/><w:szCs w:val="${hpt}"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="${Math.round(th.lh*240)}" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
${[1,2,3].map(i=>`<w:style w:type="paragraph" w:styleId="Heading${i}"><w:name w:val="heading ${i}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="9"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${i===1?360:240}" w:after="${i===1?240:160}"/><w:outlineLvl w:val="${i-1}"/></w:pPr><w:rPr><w:rFonts w:ascii="${X(headFont)}" w:hAnsi="${X(headFont)}"/><w:b/>${i===1&&th.h1==='uppercase'?'<w:caps/>':''}${th.h1==='smallcaps'?'<w:smallCaps/>':''}<w:color w:val="${hc}"/><w:sz w:val="${i===1?hpt+4:i===2?hpt+2:hpt}"/></w:rPr></w:style>`).join('')}
<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="240" w:after="240" w:line="240" w:lineRule="auto"/><w:ind w:left="2268"/><w:jc w:val="both"/></w:pPr><w:rPr><w:sz w:val="${hpt-4}"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Caption"><w:name w:val="caption"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="120" w:after="60" w:line="240" w:lineRule="auto"/><w:jc w:val="center"/></w:pPr><w:rPr><w:sz w:val="${hpt-4}"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Source"><w:name w:val="Fonte"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="60" w:after="240" w:line="240" w:lineRule="auto"/><w:jc w:val="center"/></w:pPr><w:rPr><w:sz w:val="${hpt-4}"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="FootnoteText"><w:name w:val="footnote text"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:sz w:val="20"/></w:rPr></w:style>
<w:style w:type="character" w:styleId="FootnoteReference"><w:name w:val="footnote reference"/><w:rPr><w:vertAlign w:val="superscript"/></w:rPr></w:style>
<w:style w:type="character" w:styleId="CommentReference"><w:name w:val="annotation reference"/><w:rPr><w:sz w:val="16"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="CommentText"><w:name w:val="annotation text"/><w:basedOn w:val="Normal"/><w:rPr><w:sz w:val="20"/></w:rPr></w:style>
<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:rPr><w:color w:val="0563C1"/><w:u w:val="single"/></w:rPr></w:style></w:styles>`;
  let ctypes=`<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>`;
  relAdd('styles','styles.xml');relAdd('settings','settings.xml');
  if(ctx.fns.length){
    files['word/footnotes.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:footnotes ${NS}><w:footnote w:type="separator" w:id="-1"><w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:separator/></w:r></w:p></w:footnote><w:footnote w:type="continuationSeparator" w:id="0"><w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:continuationSeparator/></w:r></w:p></w:footnote>${ctx.fns.map(f=>`<w:footnote w:id="${f.id}"><w:p><w:pPr><w:pStyle w:val="FootnoteText"/></w:pPr><w:r><w:rPr><w:rStyle w:val="FootnoteReference"/></w:rPr><w:footnoteRef/></w:r><w:r><w:t xml:space="preserve"> ${X(f.text)}</w:t></w:r></w:p></w:footnote>`).join('')}</w:footnotes>`;
    relAdd('footnotes','footnotes.xml');ctypes+=`<Override PartName="/word/footnotes.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml"/>`;
  }
  if(track&&ctx.cmtOrder.length){
    const ini=n=>String(n||'?').replace(/^(Dra?\.)\s*/,'').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
    files['word/comments.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:comments ${NS}>${ctx.cmtOrder.map((c,i)=>`<w:comment w:id="${i}" w:author="${X(c.by)}" w:date="${X((c.at||now).replace(/\.\d+Z$/,'Z'))}" w:initials="${X(ini(c.by))}"><w:p><w:pPr><w:pStyle w:val="CommentText"/></w:pPr><w:r><w:rPr><w:rStyle w:val="CommentReference"/></w:rPr><w:annotationRef/></w:r><w:r><w:t xml:space="preserve">${c.kind==='praise'?'[Elogio] ':''}${X(c.text)}</w:t></w:r></w:p>${(c.replies||[]).map(r=>`<w:p><w:pPr><w:pStyle w:val="CommentText"/></w:pPr><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${X(r.by)}: </w:t></w:r><w:r><w:t xml:space="preserve">${X(r.text)}</w:t></w:r></w:p>`).join('')}</w:comment>`).join('')}</w:comments>`;
    relAdd('comments','comments.xml');ctypes+=`<Override PartName="/word/comments.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml"/>`;
  }
  files['word/settings.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${bg?'<w:displayBackgroundShape/>':''}${track?'<w:trackRevisions/>':''}<w:defaultTabStop w:val="709"/><w:characterSpacingControl w:val="doNotCompress"/>${ctx.fns.length?'<w:footnotePr><w:footnote w:id="-1"/><w:footnote w:id="0"/></w:footnotePr>':''}<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>`;
  files['word/_rels/document.xml.rels']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${ctx.rels.join('')}</Relationships>`;
  files['[Content_Types].xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">${ctypes}</Types>`;
  files['_rels/.rels']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`;
  files['docProps/core.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X((WE.key==='draft'?'Prévia inicial':'Trabalho final')+' · '+PROTOCOL)}</dc:title><dc:creator>Fullmark Hub</dc:creator><dc:language>pt-BR</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created></cp:coreProperties>`;
  Object.assign(files,ctx.media);
  const blob=weZip(files);
  WE.lastDocx=files;
  downloadBlob(blob,safeFilename(WE.key)+(track?'_com_revisoes':'_versao_limpa')+'.docx');
  log(track?'Word exportado com revisões':'Word exportado (versão limpa)',WE.key==='draft'?'Prévia inicial':'Trabalho final');
  toast(track?'Word exportado: as sugestões aparecem como “Controlar alterações”.':'Word exportado com as sugestões aplicadas.','success');
}
function exportDocx(key){if(WE.paper?.isConnected&&WE.key===key)return weExportDocx(true);S.editorKey=key;goto('editor');setTimeout(()=>weExportDocx(true),300)}
function wePrint(){
  weSaveNow();const d=weDoc(),m=WE_MARGINS[d.margins]||WE_MARGINS.abnt,sz=WE_SIZES[d.size]||WE_SIZES.a4;
  const c=WE.paper.cloneNode(true);c.querySelectorAll('del.we-del,.we-delblk').forEach(x=>x.remove());c.querySelectorAll('ins.we-ins,.we-cmt').forEach(x=>x.replaceWith(...x.childNodes));c.querySelectorAll('.we-sel').forEach(x=>x.classList.remove('we-sel'));c.removeAttribute('contenteditable');c.querySelectorAll('[contenteditable]').forEach(x=>x.removeAttribute('contenteditable'));
  c.querySelectorAll('.we-pb').forEach(x=>{x.style.height='0';x.innerHTML='';x.style.breakAfter='page'});
  const sheet=document.getElementById('we-sheet');const vars=sheet.getAttribute('style');
  const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n');
  const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(safeFilename(WE.key))}</title><style>${css}
  @page{size:${d.orient==='landscape'?sz.h+'cm '+sz.w+'cm':sz.w+'cm '+sz.h+'cm'};margin:${m.t}cm ${m.r}cm ${m.b}cm ${m.l}cm}
  html,body{background:#fff!important;margin:0}body:before,body:after{display:none!important}
  .we-sheet{box-shadow:none!important;padding:0!important;width:auto!important;min-height:0!important;margin:0!important;border:0!important}
  .we-paper{min-height:0!important}.we-hdr,.we-ftr{display:none}.we-pb{border:0!important;break-after:page}.we-pb span{display:none}</style></head><body><div class="we-sheet" style="${vars}">${c.outerHTML}</div></body></html>`;
  const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0';document.body.append(f);
  f.srcdoc=html;f.onload=()=>{setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('A impressão foi bloqueada neste ambiente. Use “PDF simples”.','error')}setTimeout(()=>f.remove(),60000)},250)};
  toast('Abrindo a janela de impressão… Escolha “Salvar como PDF”.');
}
function weExport(v){
  if(!weCanExport(WE.key))return toast('Acesso bloqueado: é necessário quitar o trabalho final.','error');
  if(v==='docx-track')return weExportDocx(true);
  if(v==='docx-clean')return weExportDocx(false);
  if(v==='print')return wePrint();
  if(v==='pdf'){weSaveNow();return exportPdf(WE.key)}
  if(v==='txt'){weSaveNow();return downloadTxt(WE.key)}
  if(v==='email')return modOpen({kind:'email-resend',key:WE.key});
}

/* =====================================================================
   FULLMARK HUB 3.4 — fluxo de aprovação, versões, prazos, notificações
   ===================================================================== */
const FX_ADJ_DAYS=3,FX_APPROVE_DAYS=5,FX_MAX_ROUNDS=2;
const FX_KEYS=['briefing','research','draft','final'];
function fxAddBiz(d,n){const x=new Date(d);let k=0;while(k<n){x.setDate(x.getDate()+1);if(![0,6].includes(x.getDay()))k++}return x}
function fxBizLeft(due){if(!due)return null;const now=new Date();now.setHours(0,0,0,0);const d=new Date(due);d.setHours(0,0,0,0);if(d<now)return -1;let n=0;const x=new Date(now);while(x<d){x.setDate(x.getDate()+1);if(![0,6].includes(x.getDay()))n++}return n}
function fxFmt(d,opt){return new Date(d).toLocaleDateString('pt-BR',opt||{day:'2-digit',month:'2-digit',year:'numeric'})}
function fxFmtS(d){return new Date(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','')}
function fxTime(d){return new Date(d).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
const fxI=n=>weI(n);
function fxMeta(k){
  return {
    briefing:{title:'Briefing acadêmico',short:'Briefing',sub:'Planejamento, objetivos e escopo do trabalho',icon:'clipboard',ready:S.briefReady,approved:S.briefApproved,editor:false,pdf:'assets/briefing-exemplo.pdf',ap:'brief'},
    research:{title:'Pesquisa científica',short:'Pesquisa',sub:'Metodologia e artigos selecionados',icon:'book',ready:S.researchReady,approved:S.researchApproved,editor:false,pdf:'assets/metodologia-exemplo.pdf',ap:'research'},
    draft:{title:'Prévia inicial',short:'Prévia',sub:'Estrutura e desenvolvimento preliminar do texto',icon:'file',ready:S.draftReady,approved:S.draftApproved,editor:true,pdf:'assets/previa-exemplo.pdf',ap:'draft'},
    final:{title:'Versão final',short:'Versão final',sub:'Consolidação e entrega do trabalho',icon:'shield',ready:S.finalReady,approved:S.finalApproved,editor:true,pdf:'assets/versao-final-exemplo.pdf',ap:'final'}
  }[k];
}
function fx(k){
  S.flow ||= {};
  const f=(S.flow[k] ||= {round:1,status:'review',versions:[],history:[],viewed:false});
  const m=fxMeta(k);
  if(m.ready&&!f.versions.length){
    const at=new Date().toISOString();
    if(m.editor){ensureEditor(k);weSeed(k)}
    f.versions.push({v:1,at,by:'writer',label:'Entrega inicial',html:m.editor?S.editors[k]:null});
    f.deliveredAt=at;f.approvalDue=fxAddBiz(at,FX_APPROVE_DAYS).toISOString();
    f.history.push({at,kind:'delivered',text:'Versão 1 entregue pelo redator'});
    fxNotify('delivered',m.title+' disponível','Revise e aprove até '+fxFmt(f.approvalDue,{day:'2-digit',month:'2-digit'})+'.',{page:m.editor?'editor':'documents',key:k},'del-'+k);
  }
  if(m.approved&&f.status!=='approved'){f.status='approved';f.approvedAt ||= new Date().toISOString()}
  return f;
}
function fxPendingMine(){
  const k=WE.key;const html=(WE.paper?.isConnected?WE.paper.innerHTML:S.editors[k])||'';
  const t=document.createElement('div');t.innerHTML=html;
  const me=t.querySelectorAll('[data-a="client"]');
  const c={ins:0,del:0,fmt:0,para:0};
  me.forEach(e=>{if(e.matches('ins'))c.ins++;else if(e.matches('del'))c.del++;else if(e.matches('.we-fmt'))c.fmt++;else c.para++});
  const f=fx(k);const since=f.sentAt&&f.status!=='adjusting'?Date.parse(f.versions.at(-1)?.at||0):0;
  const cm=(S.editorComments[k]||[]).filter(x=>(x.authorId||'client')==='client'&&!x.resolved&&!x.sent);
  c.cmt=cm.filter(x=>x.kind!=='praise').length;c.praise=cm.filter(x=>x.kind==='praise').length;
  c.total=c.ins+c.del+c.fmt+c.para;
  return c;
}

/* ---------------- Notificações ---------------- */
function fxNotify(kind,title,desc,go,uid){
  S.notifs ||= [];
  if(uid&&S.notifs.some(n=>n.uid===uid))return;
  S.notifs.unshift({id:'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),uid,kind,title,desc,go,at:new Date().toISOString(),read:false});
  S.notifs=S.notifs.slice(0,40);
}
function fxReminders(){
  FX_KEYS.forEach(k=>{const m=fxMeta(k);if(!m.ready||m.approved)return;const f=fx(k);if(f.status!=='review')return;const left=fxBizLeft(f.approvalDue);
    if(left!==null&&left<=1)fxNotify('due','Prazo de aprovação: '+m.short,left<0?'O prazo terminou. Fale com o suporte se precisar de mais tempo.':left===0?'O prazo termina hoje.':'Falta 1 dia útil para aprovar ou pedir ajustes.',{page:'documents'},'due-'+k+'-'+f.round+'-'+left)});
}
const FX_NICON={delivered:'file',adjust:'track',returned:'refresh',approved:'check',due:'clock',pay:'wallet',support:'comment',info:'info'};
function fxNotifyMenu(){
  const L=(S.notifs||[]).slice(0,12);
  return `<div class="notify-menu fx-notify"><div class="fxn-h"><b>Notificações</b>${L.some(n=>!n.read)?'<button data-fx="notif-read">Marcar como lidas</button>':''}</div>${L.length?L.map(n=>`<button class="fxn ${n.read?'':'unread'} k-${n.kind}" data-fx="notif-go" data-v="${n.id}"><span class="fxn-ic">${weI(FX_NICON[n.kind]==='refresh'?'undo':FX_NICON[n.kind]==='wallet'?'file':FX_NICON[n.kind]||'info')}</span><span class="fxn-t"><b>${esc(n.title)}</b><small>${esc(n.desc||'')}</small><em>${weAgo(n.at)}</em></span></button>`).join(''):'<div class="fxn-empty">Tudo em dia por aqui.</div>'}</div>`;
}

/* ---------------- Tema ---------------- */
function fxTheme(){const t=S.theme||'light';const dark=t==='dark'||(t==='auto'&&window.matchMedia?.('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';const mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.content=dark?'#0f1115':'#f3f6fb'}
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(S.theme==='auto')fxTheme()});

/* ---------------- Cabeçalho ---------------- */
function avatar(){const ph=S.profile.photo;return `<div class="avatar"${ph?` style="background-image:url('${ph}')"`:''}>${ph?'':esc(S.profile.name.split(' ').slice(0,2).map(x=>x[0]).join('').toUpperCase())}</div>`}
function header(){
  fxReminders();
  const title=NAV.find(x=>x[0]===S.page)?.[1]||'Área do cliente';const unread=(S.notifs||[]).filter(n=>!n.read).length;const th=S.theme||'light';
  return `<div class="topbar"><div style="display:flex;align-items:center;gap:14px"><button class="circle-btn mobile-menu" data-action="menu" aria-label="Menu">${ic('grid')}</button><div><div class="top-kicker">Painel do cliente / Fullmark Hub</div><div class="top-title">${esc(title)}</div></div></div><div class="top-actions"><div class="top-protocol">Protocolo ${PROTOCOL}</div><button class="circle-btn fx-theme-btn" data-fx="theme-toggle" title="Alternar tema claro/escuro">${weI(document.documentElement.dataset.theme==='dark'?'sun':'moon')}</button><button class="circle-btn" data-action="notifications" title="Notificações">${ic('bell')}${unread?`<span class="badge-count">${unread>9?'9+':unread}</span>`:''}</button><button class="profile-trigger" data-action="profile" aria-label="Menu de perfil">${avatar()}<span>${esc(S.profile.prefix)} ${esc(S.profile.name.split(' ')[0])}</span>${ic('chev','sm')}</button></div>${profileOpen?`<div class="profile-menu"><div class="menu-head fx-mh">${avatar()}<div><strong>${esc(S.profile.prefix)} ${esc(S.profile.name)}</strong><div class="subtle">${esc(S.profile.email)}</div></div></div><button class="menu-item" data-action="profile-edit">${ic('user','sm')} Meu perfil e dados</button><button class="menu-item" data-fx="photo">${ic('image','sm')} ${S.profile.photo?'Alterar':'Adicionar'} foto de perfil</button><div class="fx-appear"><span>Aparência</span><div class="rb-seg">${[['light','Claro'],['dark','Escuro'],['auto','Auto']].map(([v,l])=>`<button class="${th===v?'on':''}" data-fx="theme" data-v="${v}">${l}</button>`).join('')}</div></div><button class="menu-item" data-action="reset">${ic('refresh','sm')} Reiniciar demonstração</button><button class="menu-item" data-action="logout">${ic('logout','sm')} Sair</button></div>`:''}${notifyOpen?fxNotifyMenu():''}</div>`;
}

/* ---------------- Permissões do editor ---------------- */
function canAccessEditor(key){
  if(!canAccessEditorBase(key))return false;
  const f=fx(key),m=fxMeta(key);
  if(m.approved||f.status==='adjusting')return false;
  if(key==='draft'&&(S.finalReady||S.draftApproved))return false;
  if(WE.viewVer!=null&&WE.key===key)return false;
  return true;
}
function weCanExport(k){return readyEditor(k)&&(k!=='final'||isFullyPaid())}
function weLockReason(k){
  const f=fx(k),m=fxMeta(k);
  if(WE.viewVer!=null)return null;
  if(k==='draft'&&S.finalReady&&!m.approved)return {tone:'blue',icon:'lock',text:'A versão final já foi entregue. A prévia inicial fica disponível apenas para consulta.'};
  if(m.approved)return {tone:'green',icon:'check',text:`${m.title} aprovada em ${fxFmt(f.approvedAt||Date.now())}. Esta etapa fica disponível apenas para consulta.`};
  if(f.status==='adjusting')return {tone:'blue',icon:'clock',text:`Ajustes encaminhados em ${fxFmt(f.sentAt)}. A versão corrigida chega até <b>${fxFmt(f.dueAt)}</b> (${FX_ADJ_DAYS} dias úteis).`,demo:true};
  if(k==='final'&&!isFullyPaid())return {tone:'amber',icon:'lock',text:'Você pode visualizar o trabalho final. Edição, comentários e downloads são liberados após a confirmação do pagamento integral.',pay:true};
  return null;
}

/* ---------------- Próximo passo ---------------- */
function taskText(){
  for(const k of FX_KEYS){const m=fxMeta(k);if(!m.ready||m.approved)continue;const f=fx(k);
    if(f.status==='adjusting')return [`Ajustes em andamento: ${m.short}`,`O redator está aplicando suas correções. Previsão de entrega: ${fxFmt(f.dueAt)}.`,'documents'];
    const left=fxBizLeft(f.approvalDue);const pz=left==null?'':left<0?' O prazo de aprovação terminou.':` Prazo: ${fxFmt(f.approvalDue,{day:'2-digit',month:'2-digit'})} (${left} dia${left===1?'':'s'} út${left===1?'il':'eis'}).`;
    if(f.round>1)return [`Conferir a versão corrigida: ${m.short}`,`A versão ${f.versions.length} chegou com seus ajustes aplicados.${pz}`,m.editor?'editor':'documents'];
  }
  return taskTextBase();
}
function fxNowBar(k){
  const m=fxMeta(k),f=fx(k);if(!m.ready)return '';
  let ic2='info',t='',d='',cta='',tone='';
  const left=fxBizLeft(f.approvalDue);
  if(m.approved){ic2='check';tone='green';t=`${m.title} aprovada`;d=`Aprovada em ${fxFmt(f.approvedAt||Date.now())}. Nenhuma ação necessária.`}
  else if(f.status==='adjusting'){ic2='clock';tone='blue';t='Seus ajustes estão com o redator';d=`Enviados em ${fxFmt(f.sentAt)} · versão corrigida prevista até ${fxFmt(f.dueAt)}.`;cta=`<button class="btn white small" data-fx="sim-return" data-v="${k}">${fxI('undo')} Simular retorno do redator</button>`}
  else{const pend=k===WE.key&&m.editor?fxPendingMine():null;
    tone=left!=null&&left<=1?'amber':'';ic2='track';
    t=f.round>1?`Versão ${f.versions.length} disponível para conferência`:'Revise e decida';
    d=`Rodada ${Math.min(f.round,FX_MAX_ROUNDS)} de ${FX_MAX_ROUNDS} · aprovar até ${fxFmt(f.approvalDue,{day:'2-digit',month:'2-digit'})}${left!=null?` (${left<0?'prazo encerrado':left+' dia'+(left===1?' útil':'s úteis')})`:''}${pend?' · faça suas sugestões e clique em “Encaminhar ajustes”':''}`}
  return `<div class="fx-now ${tone}"><span class="fx-now-ic">${fxI(ic2)}</span><div class="fx-now-t"><b>${t}</b><small>${d}</small></div>${cta}</div>`;
}

/* ---------------- Simulações ---------------- */
function simulate(){
  const adj=FX_KEYS.find(k=>fxMeta(k).ready&&fx(k).status==='adjusting');
  if(adj)return fxSimReturn(adj);
  const before=FX_KEYS.map(k=>fxMeta(k).ready);
  simulateBase();
  FX_KEYS.forEach((k,i)=>{if(!before[i]&&fxMeta(k).ready){fx(k);save();render()}});
}
function fxCorrectHtml(html){
  const t=document.createElement('div');t.innerHTML=html;
  let guard=0,list;
  const sel='ins.we-ins,del.we-del,span.we-fmt,.we-newpara,.we-pfmt,.we-insblk,.we-insrow,.we-inscell,.we-delblk';
  while((list=[...t.querySelectorAll(sel)]).length&&guard++<40){
    list.forEach(el=>{if(!el.isConnected&&!t.contains(el))return;
      if(el.matches('ins.we-ins,.we-insblk'))el.replaceWith(...el.childNodes);
      else if(el.matches('del.we-del'))el.remove();
      else if(el.matches('.we-delblk'))el.remove();
      else{el.classList.remove('we-fmt','we-newpara','we-pfmt','we-insrow','we-inscell');['a','n','t','f','orig','cls','prev','cx'].forEach(x=>delete el.dataset[x]);if(el.tagName==='SPAN'&&!el.getAttribute('style')&&!el.className)el.replaceWith(...el.childNodes);else if(!el.className)el.removeAttribute('class')}
    });
  }
  return t.innerHTML;
}
function fxSimReturn(k){
  const m=fxMeta(k),f=fx(k);if(f.status!=='adjusting')return toast('Não há ajustes pendentes nesta etapa.');
  const at=new Date().toISOString();
  clearTimeout(WE.saveT);WE.paper=null;
  if(m.editor){
    const html=fxCorrectHtml(f.versions.at(-1).html||S.editors[k]);
    S.editors[k]=html;
    (S.editorComments[k]||[]).forEach(c=>{if(c.sent&&!c.resolved&&(c.authorId||'client')==='client'){c.resolved=true;c.replies ||= [];c.replies.push({by:'Redator Fullmark',authorId:'writer',text:c.kind==='praise'?'Obrigado pelo retorno!':'Ajuste realizado na versão '+(f.versions.length+1)+'.',at})}});
  }
  const v=f.versions.length+1;
  f.versions.push({v,at,by:'writer',label:'Corrigida pelo redator',html:m.editor?S.editors[k]:null});
  f.status='review';f.round++;f.returnedAt=at;f.approvalDue=fxAddBiz(at,FX_APPROVE_DAYS).toISOString();
  f.history.push({at,kind:'returned',text:`Versão ${v} entregue com os ajustes aplicados`});
  log('Versão corrigida disponível',m.title+' · versão '+v);
  fxNotify('returned',`${m.short}: versão ${v} disponível`,'Seus ajustes foram aplicados. Confira e aprove.',{page:m.editor?'editor':'documents',key:k});
  WE.viewVer=null;WE.undo=[];WE.redo=[];
  save();closeModal();
  if(m.editor){S.editorKey=k;if(S.page==='editor')render();}else render();
  fxOpen('fx-returned',{key:k,v});
}

/* ---------------- Ações sobre documentos ---------------- */
function fxOpen(kind,data={}){currentModal={kind,...data};fxDraw(currentModal)}
function fxSendAdjust(k){
  const m=fxMeta(k),f=fx(k);
  if(f.round>FX_MAX_ROUNDS)return fxOpen('fx-extra',{key:k});
  if(m.editor){
    if(S.page!=='editor'||WE.key!==k){S.editorKey=k;goto('editor');toast('Faça suas sugestões e comentários no texto e clique em “Encaminhar ajustes”.');return}
    const p=fxPendingMine();
    if(!p.total&&!p.cmt)return toast('Faça ao menos uma sugestão ou comentário antes de encaminhar.','error');
    return fxOpen('fx-send',{key:k,p});
  }
  fxOpen('fx-adjust',{key:k});
}
function fxConfirmSend(k){
  const m=fxMeta(k),f=fx(k);const at=new Date().toISOString();
  let note='';
  if(m.editor){weSaveNow();const p=fxPendingMine();f.versions.push({v:f.versions.length+0.5,at,by:'client',label:'Seus ajustes enviados',html:S.editors[k],sent:true,counts:p});(S.editorComments[k]||[]).forEach(c=>{if((c.authorId||'client')==='client'&&!c.resolved)c.sent=true});note=`${p.total} sugestões e ${p.cmt} comentários`}
  else{note=document.getElementById('fx-adj-text')?.value.trim();if(!note||note.length<10)return toast('Descreva os ajustes com pelo menos 10 caracteres.','error');f.requests ||= [];f.requests.push({at,text:note,round:f.round})}
  f.status='adjusting';f.sentAt=at;f.dueAt=fxAddBiz(at,FX_ADJ_DAYS).toISOString();
  f.history.push({at,kind:'adjust',text:`Ajustes encaminhados (rodada ${f.round})`});
  log('Ajustes encaminhados',m.title+' · '+note);
  fxNotify('adjust','Ajustes recebidos: '+m.short,`Versão corrigida prevista até ${fxFmt(f.dueAt,{day:'2-digit',month:'2-digit'})}.`,{page:'documents'});
  save();closeModal();WE.viewVer=null;render();
  fxOpen('fx-sent',{key:k});
}
function fxStartApprove(k){
  const m=fxMeta(k),f=fx(k);
  if(k==='research'){goto('research');toast('Avalie os artigos e a metodologia e conclua a aprovação no fim da página.');return}
  if(k==='final'&&!isFullyPaid())return fxOpen('fx-paywall',{key:k});
  if(f.status==='adjusting')return toast('Aguarde a versão corrigida para aprovar.');
  if(m.editor){const p=(WE.key===k)?fxPendingMine():{total:0,cmt:0};if(p.total||p.cmt)return fxOpen('fx-pending',{key:k,p})}
  fxOpen('fx-approve',{key:k});
}
function fxDoApprove(k){
  const boxes=[...document.querySelectorAll('[data-fx-chk]')];if(boxes.some(b=>!b.checked))return toast('Confirme todos os itens do checklist.','error');
  const m=fxMeta(k),f=fx(k);
  closeModal();
  approve(m.ap);
  if(!fxMeta(k).approved)return;
  fxOpen('fx-approved',{key:k});
}

function approve(ap){
  approveBase(ap);
  const k={brief:'briefing',research:'research',draft:'draft',final:'final'}[ap];if(!k||!fxMeta(k).approved)return;
  const f=fx(k);if(f.history.some(h=>h.kind==='approved'))return;
  const at=new Date().toISOString();f.status='approved';f.approvedAt=at;f.history.push({at,kind:'approved',text:`Versão ${f.versions.filter(v=>v.by==='writer').length} aprovada`});
  fxNotify('approved',fxMeta(k).title+' aprovada','Etapa concluída. A próxima entrega aparecerá aqui.',{page:'documents'});
  if(k==='draft'&&WE.key==='draft')WE.viewVer=null;
  save();render();
}
/* ---------------- Página Documentos ---------------- */
function fxStepper(k){
  const m=fxMeta(k),f=fx(k);const viewed=f.viewed,rev=m.editor?(f.edited||f.round>1||f.status!=='review'):viewed,dec=m.approved;
  const st=(on,cur)=>on?'done':cur?'cur':'';
  return `<ol class="fx-steps"><li class="${st(viewed,!viewed)}"><i>${viewed?fxI('check'):'1'}</i>Visualizar</li><li class="${st(rev,viewed&&!rev)}"><i>${rev?fxI('check'):'2'}</i>${m.editor?'Revisar no editor':'Conferir conteúdo'}</li><li class="${st(dec,rev&&!dec)}"><i>${dec?fxI('check'):'3'}</i>Aprovar ou ajustar</li></ol>`;
}
function fxDocCard(k){
  const m=fxMeta(k);
  if(!m.ready)return `<section class="panel fx-doc locked"><div class="fx-doc-h"><span class="fx-doc-ic g">${fxI('lock')}</span><div class="fx-doc-tt"><b>${m.title}</b><small>${m.sub}</small></div>${pill('Aguardando etapa anterior','gray')}</div></section>`;
  const f=fx(k);const gated=k==='final'&&!isFullyPaid();
  const left=fxBizLeft(f.approvalDue);
  const status=m.approved?pill('Aprovado','green'):f.status==='adjusting'?pill('Em ajuste','blue'):gated?pill('Pagamento pendente','amber'):pill(f.round>1?'Versão corrigida':'Aguardando sua revisão','amber');
  const lockDraft=k==='draft'&&S.finalReady&&!m.approved;
  const chips=[];
  if(!m.approved&&f.status==='review')chips.push(`<span class="fx-chip ${left!=null&&left<=1?'warn':''}">${fxI('clock')} Aprovar até ${fxFmt(f.approvalDue,{day:'2-digit',month:'2-digit'})}${left!=null&&left>=0?` · ${left} dia${left===1?' útil':'s úteis'}`:''}</span>`);
  if(f.status==='adjusting')chips.push(`<span class="fx-chip blue">${fxI('clock')} Correção prevista até ${fxFmt(f.dueAt,{day:'2-digit',month:'2-digit'})}</span>`);
  if(!m.approved)chips.push(`<span class="fx-chip">${fxI('track')} Rodada ${Math.min(f.round,FX_MAX_ROUNDS)} de ${FX_MAX_ROUNDS}</span>`);
  chips.push(`<span class="fx-chip">${fxI('file')} ${f.versions.filter(v=>v.by==='writer').length} versão(ões)</span>`);
  if(m.approved)chips.push(`<span class="fx-chip green">${fxI('check')} Aprovado em ${fxFmt(f.approvedAt||Date.now(),{day:'2-digit',month:'2-digit'})}</span>`);
  const sec=[`<button class="btn white small" data-fx="view" data-v="${k}">${fxI('markup')} Visualizar</button>`,`<button class="btn white small fx-ai" data-fx="mark" data-v="${k}">${fxI('ai')} Mark IA</button>`];
  if(m.editor)sec.push(`<button class="btn white small" data-fx="editor" data-v="${k}">${fxI('track')} ${canAccessEditor(k)?'Abrir no editor':'Consultar no editor'}</button>`);
  if(k==='research')sec.push(`<button class="btn white small" data-page="research">${fxI('biblio')} Avaliar artigos</button>`);
  let pri='';
  if(!m.approved&&!lockDraft){
    if(f.status==='adjusting')pri=`<button class="btn light small" data-fx="sim-return" data-v="${k}">${fxI('undo')} Simular retorno do redator</button>`;
    else pri=`<button class="btn white small fx-adj" data-fx="adjust" data-v="${k}">${fxI('track')} ${f.round>FX_MAX_ROUNDS?'Solicitar rodada extra':'Solicitar ajustes'}</button><button class="btn small fx-ok" data-fx="approve" data-v="${k}">${fxI('check')} ${k==='research'?'Concluir aprovação':'Aprovar '+(k==='final'?'versão final':m.short.toLowerCase())}</button>`;
  }
  const hist=f.history.slice(-4).reverse().map(h=>`<li><i class="k-${h.kind}"></i><span>${esc(h.text)}</span><em>${fxFmtS(h.at)} · ${fxTime(h.at)}</em></li>`).join('');
  return `<section class="panel fx-doc ${m.approved?'done':''} ${f.status==='adjusting'?'adj':''}" id="fx-doc-${k}">
   <div class="fx-doc-h"><span class="fx-doc-ic ${m.approved?'ok':''}">${fxI(m.approved?'check':m.icon==='clipboard'?'file':m.icon==='book'?'biblio':m.icon==='shield'?'lock':'file')}</span><div class="fx-doc-tt"><b>${m.title}</b><small>${m.sub}</small></div>${status}</div>
   ${m.approved||lockDraft?'':fxStepper(k)}
   <div class="fx-chips">${chips.join('')}</div>
   ${lockDraft?`<div class="hint">${ic('lock','sm')} A versão final já foi entregue, por isso a prévia inicial fica disponível apenas para consulta.</div>`:''}
   ${gated&&!m.approved?`<div class="hint amber">${ic('lock','sm')} Você pode visualizar a versão final. Edição, aprovação e downloads são liberados com o pagamento integral. <button class="link-btn" data-page="finance">Ver formas de pagamento →</button></div>`:''}
   <div class="fx-doc-a"><div class="fx-sec">${sec.join('')}</div><div class="fx-pri">${pri}</div></div>
   ${hist?`<details class="fx-hist"><summary>Histórico desta etapa</summary><ul>${hist}</ul></details>`:''}
  </section>`;
}
function documents(){
  FX_KEYS.forEach(k=>fxMeta(k).ready&&fx(k));
  const cur=FX_KEYS.find(k=>fxMeta(k).ready&&!fxMeta(k).approved);
  return `${pageHeader('Central de arquivos','Documentos','Cada entrega segue três passos simples: visualizar, revisar e decidir.')}
  ${cur?fxNowBar(cur):''}
  <div class="fx-docs-grid"><div>${FX_KEYS.map(fxDocCard).join('')}</div>
  <aside class="panel panel-pad fx-tips"><div class="panel-head"><h2>Como aprovar com segurança</h2></div>
   <ol class="fx-tiplist"><li><b>Visualize o documento inteiro.</b><span>Use as miniaturas para navegar e baixe o PDF de referência se quiser ler depois.</span></li>
   <li><b>Revise no editor.</b><span>Tudo o que você incluir ou excluir vira sugestão em azul. Selecione um trecho para comentar ou elogiar.</span></li>
   <li><b>Encaminhe tudo de uma vez.</b><span>Ao terminar, clique em “Encaminhar ajustes”. Você recebe a versão corrigida em até ${FX_ADJ_DAYS} dias úteis.</span></li>
   <li><b>Aprove quando estiver tudo certo.</b><span>Cada etapa tem ${FX_MAX_ROUNDS} rodadas de ajuste inclusas e ${FX_APPROVE_DAYS} dias úteis para decisão.</span></li></ol>
   <div class="hint" style="margin-top:6px">${ic('info','sm')} Dúvidas sobre o conteúdo? Use o <b>Mark IA</b> em cada documento ou fale com o <button class="link-btn" data-page="support">suporte</button>.</div>
  </aside></div>`;
}

/* ---------------- Leitor de PDF (páginas como imagem) ---------------- */
function fxPages(path){return (window.FX_PAGES||{})[path]||[]}
function fxViewerHtml(path,opt={}){
  const pages=fxPages(path);
  if(!pages.length)return `<div class="empty-state">Pré-visualização indisponível para este arquivo.</div>`;
  return `<div class="fx-viewer ${opt.wm?'wm':''}" data-path="${esc(path)}" style="--vz:1">
   <div class="fx-v-bar"><span class="fx-v-pg">Página <b id="fx-v-cur">1</b> de ${pages.length}</span><span class="fx-v-fill"></span><button class="rb sm" data-fx="vz" data-v="-" title="Diminuir zoom">${fxI('zout')}</button><span class="fx-v-z" id="fx-v-z">100%</span><button class="rb sm" data-fx="vz" data-v="+" title="Aumentar zoom">${fxI('zin')}</button><button class="rb sm" data-fx="vz" data-v="fit" title="Ajustar">${fxI('fit')}</button></div>
   <div class="fx-v-body">${pages.length>1?`<div class="fx-v-thumbs">${pages.map((p,i)=>`<button data-fx="vpage" data-v="${i}" class="${i===0?'on':''}"><img src="${p}" alt="" loading="lazy"><span>${i+1}</span></button>`).join('')}</div>`:''}
   <div class="fx-v-pages" id="fx-v-pages">${pages.map((p,i)=>`<div class="fx-v-page" data-i="${i}"><img src="${p}" alt="Página ${i+1}" ${i>2?'loading="lazy"':''}>${opt.wm?'<span class="fx-v-wm">PRÉ-VISUALIZAÇÃO</span>':''}</div>`).join('')}</div></div></div>`;
}
function fxBindViewer(){
  const pg=document.getElementById('fx-v-pages');if(!pg)return;
  pg.addEventListener('scroll',()=>{const ps=[...pg.querySelectorAll('.fx-v-page')];const top=pg.getBoundingClientRect().top;let cur=0;ps.forEach((p,i)=>{if(p.getBoundingClientRect().top-top<pg.clientHeight*.4)cur=i});const c=document.getElementById('fx-v-cur');if(c)c.textContent=cur+1;document.querySelectorAll('.fx-v-thumbs button').forEach((b,i)=>b.classList.toggle('on',i===cur))},{passive:true});
}

/* ---------------- Comparação de versões ---------------- */
function fxBlocks(html){const t=document.createElement('div');t.innerHTML=fxCorrectHtml(html||'');t.querySelectorAll('.we-cmt').forEach(a=>a.replaceWith(...a.childNodes));return [...t.querySelectorAll('h1,h2,h3,h4,p,li,td,.toc-r,.bib-r')].filter(x=>!x.querySelector('p,li,td')).map(x=>({tag:x.tagName,text:(x.textContent||'').replace(/​/g,'').replace(/ /g,' ').trim()})).filter(x=>x.text)}
function fxLcs(a,b,eq){const n=a.length,m=b.length;const dp=Array.from({length:n+1},()=>new Uint16Array(m+1));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=eq(a[i],b[j])?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);const out=[];let i=0,j=0;while(i<n&&j<m){if(eq(a[i],b[j])){out.push(['=',a[i],b[j]]);i++;j++}else if(dp[i+1][j]>=dp[i][j+1]){out.push(['-',a[i]]);i++}else{out.push(['+',b[j]]);j++}}while(i<n)out.push(['-',a[i++]]);while(j<m)out.push(['+',b[j++]]);return out}
function fxWordDiff(a,b){const ta=a.split(/(\s+)/),tb=b.split(/(\s+)/);if(ta.length*tb.length>400000)return `<del>${esc(a)}</del> <ins>${esc(b)}</ins>`;return fxLcs(ta,tb,(x,y)=>x===y).map(([op,x,y])=>op==='='?esc(x):op==='-'?(x.trim()?`<del>${esc(x)}</del>`:esc(x)):(x.trim()?`<ins>${esc(x)}</ins>`:esc(x))).join('')}
function fxDiffHtml(h1,h2){
  const A1=fxBlocks(h1),B1=fxBlocks(h2);
  const sim=(x,y)=>{if(x.text===y.text)return true;const wa=new Set(x.text.toLowerCase().split(/\s+/)),wb=y.text.toLowerCase().split(/\s+/);const c=wb.filter(w=>wa.has(w)).length;return c/Math.max(wa.size,wb.length)>.5};
  const ops=fxLcs(A1,B1,sim);let add=0,rem=0,chg=0;
  const rows=ops.map(([op,x,y])=>{const tg=(x||y).tag;const cls=/^H/.test(tg)?'h':'';
    if(op==='='){if(x.text===y.text)return `<p class="${cls}">${esc(y.text)}</p>`;chg++;return `<p class="${cls} chg">${fxWordDiff(x.text,y.text)}</p>`}
    if(op==='-'){rem++;return `<p class="${cls} rm"><del>${esc(x.text)}</del></p>`}
    add++;return `<p class="${cls} ad"><ins>${esc(x.text)}</ins></p>`}).join('');
  return {html:rows,add,rem,chg};
}

/* ---------------- Modais ---------------- */
function fxDraw(m){const had=!!document.querySelector('#modal-root .modal-overlay');fxDrawInner(m);if(had)document.querySelectorAll('#modal-root .modal-overlay,#modal-root .modal-box').forEach(e=>e.classList.add('still'))}
function fxDrawInner(m){
  const k=m.key,meta=k?fxMeta(k):null,f=k?fx(k):null;
  if(m.kind==='fx-view'){
    f.viewed=true;save();
    const gated=k==='final'&&!isFullyPaid();
    const tips={briefing:'Confira se tema, problema e objetivo representam o que você deseja pesquisar.',research:'Verifique se a estratégia de busca e as bases fazem sentido para o seu curso.',draft:'Leia a estrutura completa antes de sugerir mudanças pontuais.',final:'Confira dados pessoais, título e referências antes de aprovar.'}[k];
    modalFrame(meta.title+` · versão ${f.versions.filter(v=>v.by==='writer').length}`,`<div class="fx-v-top"><div class="hint">${ic('info','sm')} <b>Dica:</b> ${tips}</div><div class="fx-v-acts">${gated?`<span class="pill amber">Download liberado após quitação</span>`:`<a class="btn light small" href="${meta.pdf}" download>${fxI('export')} Baixar PDF de referência</a>`}${meta.editor?`<button class="btn white small" data-fx="editor" data-v="${k}">${fxI('track')} Abrir no editor</button>`:''}<button class="btn white small fx-ai" data-fx="mark" data-v="${k}">${fxI('ai')} Mark IA</button></div></div>${fxViewerHtml(meta.pdf,{wm:gated})}`,`<button class="btn white" data-action="modal-close">Fechar</button>${!meta.approved&&f.status==='review'&&!(k==='draft'&&S.finalReady)?`<button class="btn white fx-adj" data-fx="adjust" data-v="${k}">${fxI('track')} Solicitar ajustes</button><button class="btn fx-ok" data-fx="approve" data-v="${k}">${fxI('check')} ${k==='research'?'Concluir aprovação':'Aprovar'}</button>`:''}`,true);
    fxBindViewer();return;
  }
  if(m.kind==='fx-article'){
    const x=A.find(a=>a.id===m.id);modalFrame('Ficha do artigo',`<div class="kicker">${esc(x.author)} · ${esc(x.journal)} · ${esc(x.year)}</div><h3 class="modal-article-title">${esc(x.title)}</h3><div class="fx-v-acts" style="margin:10px 0"><a class="btn light small" href="${x.localPdf}" download>${fxI('export')} Baixar ficha</a>${x.htmlUrl?`<a class="btn white small" href="${x.htmlUrl}" target="_blank" rel="noopener">${fxI('globe')} Artigo no repositório</a>`:''}</div>${fxViewerHtml(x.localPdf)}`,`<button class="btn white" data-action="modal-close">Fechar</button>`,true);return;
  }
  if(m.kind==='fx-mark'){
    const qs=(S.docQuestions[k] ||= []);
    const sug={briefing:['O objetivo está claro?','Qual a diferença entre problema e objetivo?','Posso mudar o tema depois?'],research:['Por que essas bases de dados?','O que é revisão integrativa?','Quantos artigos são necessários?'],draft:['Como faço para sugerir mudanças?','O que acontece depois que eu aprovar?','A introdução segue a ABNT?'],final:['Como baixo a versão final?','Posso pedir mais ajustes?','O trabalho está pronto para entrega?']}[k];
    modalFrame('Mark IA · '+meta.title,`<div class="fx-mark-intro"><span class="robot">${robot()}</span><div><b>Olá! Sou o Mark.</b><p>Pergunte qualquer coisa sobre ${meta.title.toLowerCase()}: conteúdo, normas ou próximos passos.</p></div></div><div class="fx-mark-log" id="fx-mark-log">${qs.map(q=>`<div class="message mine"><div class="bubble">${esc(q.question)}</div></div><div class="message"><span class="robot mini">${robot()}</span><div class="bubble">${esc(q.answer)}</div></div>`).join('')}</div><div class="we-ai-chips">${sug.map(s=>`<button data-fx="mark-ask" data-v="${esc(s)}">${fxI('ai')} ${esc(s)}</button>`).join('')}</div><div class="chat-compose" style="margin-top:12px"><input id="fx-mark-in" placeholder="Escreva sua pergunta…" onkeydown="if(event.key==='Enter'){event.preventDefault();this.nextElementSibling.click()}"><button class="btn" data-fx="mark-ask">${fxI('ai')} Perguntar</button></div><p class="subtle" style="margin-bottom:0">Respostas demonstrativas. Comentários para o redator ficam no editor de textos.</p>`,`<button class="btn white" data-action="modal-close">Fechar</button>`,true);
    const lg=document.getElementById('fx-mark-log');if(lg)lg.scrollTop=lg.scrollHeight;return;
  }
  if(m.kind==='fx-adjust'){
    modalFrame('Solicitar ajustes · '+meta.title,`<div class="fx-round">${fxI('track')} Contador demonstrativo · rodada <b>${f.round}</b> de ${FX_MAX_ROUNDS}. Não há prazo real de correção neste protótipo.</div><div class="field" style="margin-top:14px"><label>O que precisa ser ajustado? *</label><textarea id="fx-adj-text" rows="5" placeholder="Ex.: ajustar o objetivo geral para focar em adultos de 30 a 59 anos; incluir a base SciELO…"></textarea></div><div class="hint amber">${ic('info','sm')} As sugestões ficam somente neste navegador. Nenhum redator será notificado.</div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-fx="send-confirm" data-v="${k}">${fxI('export')} Simular encaminhamento</button>`);return;
  }
  if(m.kind==='fx-send'){
    const p=m.p;const items=[['Inserções',p.ins],['Exclusões',p.del],['Formatações',p.fmt+p.para],['Comentários',p.cmt],['Elogios',p.praise]].filter(x=>x[1]);
    const last=f.round>=FX_MAX_ROUNDS;
    modalFrame('Simular encaminhamento de ajustes?',`<p class="fx-lead">Resumo das sugestões locais de <b>${meta.title.toLowerCase()}</b>. Nenhum documento será enviado ou redator avisado.</p><div class="fx-sum">${items.map(([l,v])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div><div class="fx-timeline"><div class="on"><i>${fxI('export')}</i><b>Agora</b><span>Salvo neste navegador</span></div><div><i>${fxI('track')}</i><b>Depois</b><span>Integração da equipe (futura)</span></div></div>${last?`<div class="hint amber">${ic('info','sm')} Contador demonstrativo: rodada ${f.round} de ${FX_MAX_ROUNDS}.</div>`:`<div class="hint">${ic('info','sm')} Contador demonstrativo: rodada ${f.round} de ${FX_MAX_ROUNDS}.</div>`}<label class="fx-check"><input type="checkbox" id="fx-send-ok"> Entendo que esta ação é apenas uma simulação local.</label>`,`<button class="btn white" data-action="modal-close">Continuar revisando</button><button class="btn" data-fx="send-confirm" data-v="${k}">${fxI('export')} Salvar simulação</button>`);return;
  }
  if(m.kind==='fx-sent'){
    modalFrame('Simulação salva localmente',`<div class="fx-success"><div class="fx-success-ic">${fxI('check')}</div><h3>Nenhum redator foi avisado.</h3><p>O estado de revisão foi atualizado somente neste navegador. Não há prazo, notificação ou versão corrigida real.</p><div class="fx-timeline"><div class="on"><i>${fxI('check')}</i><b>Agora</b><span>Estado local atualizado</span></div><div class="cur"><i>${fxI('track')}</i><b>Integração futura</b><span>Equipe ainda não conectada</span></div></div></div>`,`<button class="btn white" data-fx="sim-return" data-v="${k}">${fxI('undo')} Simular retorno do redator</button><button class="btn" data-action="modal-close">Fechar</button>`);return;
  }
  if(m.kind==='fx-returned'){
    modalFrame('Versão corrigida disponível',`<div class="fx-success"><div class="fx-success-ic blue">${fxI('file')}</div><h3>${meta.title}: versão ${m.v} chegou</h3><p>Seus ajustes foram aplicados${meta.editor?' e os comentários foram respondidos':''}. Confira o resultado e aprove, ou envie novos ajustes${f.round>FX_MAX_ROUNDS?' (rodada extra mediante orçamento)':` (rodada ${f.round} de ${FX_MAX_ROUNDS})`}.</p><div class="fx-due"><span>Prazo para aprovar</span><b>${fxFmt(f.approvalDue,{weekday:'long',day:'2-digit',month:'long'})}</b><small>${FX_APPROVE_DAYS} dias úteis</small></div></div>`,`${meta.editor&&f.versions.length>1?`<button class="btn white" data-fx="compare" data-v="${k}">${fxI('markup')} Comparar com a anterior</button>`:''}<button class="btn" data-fx="${meta.editor?'editor':'view'}" data-v="${k}">${fxI(meta.editor?'track':'markup')} ${meta.editor?'Abrir no editor':'Visualizar'}</button>`);return;
  }
  if(m.kind==='fx-pending'){
    modalFrame('Você tem sugestões não encaminhadas',`<p class="fx-lead">Há <b>${m.p.total}</b> sugestões e <b>${m.p.cmt}</b> comentários que ainda não foram enviados ao redator. Para aprovar, encaminhe-os ou retire-os.</p>`,`<button class="btn white" data-action="modal-close">Voltar</button><button class="btn" data-fx="adjust" data-v="${k}">${fxI('export')} Encaminhar ajustes</button>`);return;
  }
  if(m.kind==='fx-approve'){
    const items={briefing:['Li o briefing por completo','Tema, problema e objetivos estão corretos','Entendo que a ficha de produção será bloqueada'],draft:['Li a prévia por completo','A estrutura e as seções estão adequadas','Entendo que a prévia não poderá mais ser editada'],final:['Li a versão final por completo','Conferi meus dados, instituição e título','Conferi citações e referências','Entendo que a aprovação conclui o projeto']}[k]||['Revisei o documento'];
    modalFrame('Aprovar '+meta.title.toLowerCase(),`<p class="fx-lead">Antes de aprovar, confirme o checklist. A aprovação é definitiva para esta etapa.</p><div class="fx-checklist">${items.map((t,i)=>`<label class="fx-check"><input type="checkbox" data-fx-chk="${i}"> ${t}</label>`).join('')}</div><div class="hint">${ic('info','sm')} Versão ${f.versions.filter(v=>v.by==='writer').length} · entregue em ${fxFmt(f.versions.filter(v=>v.by==='writer').at(-1)?.at||Date.now())}</div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn success" data-fx="approve-confirm" data-v="${k}">${fxI('check')} Aprovar</button>`);return;
  }
  if(m.kind==='fx-approved'){
    const nxt={briefing:'A pesquisa científica começa agora. Você será avisado quando os artigos estiverem disponíveis.',research:'O redator vai preparar a prévia inicial.',draft:'O redator vai consolidar a versão final.',final:'Projeto concluído! Baixe seus arquivos quando quiser.'}[k];
    modalFrame('Etapa aprovada',`<div class="fx-success"><div class="fx-success-ic">${fxI('check')}</div><h3>${meta.title} aprovada</h3><p>${nxt}</p></div>`,`<button class="btn" data-action="modal-close">Continuar</button>`);return;
  }
  if(m.kind==='fx-extra'){
    modalFrame('Rodadas inclusas utilizadas',`<p class="fx-lead">As ${FX_MAX_ROUNDS} rodadas de ajuste inclusas desta etapa já foram usadas. Uma rodada extra pode ser solicitada ao suporte e está sujeita a orçamento.</p>`,`<button class="btn white" data-action="modal-close">Fechar</button><button class="btn" data-fx="extra-support" data-v="${k}">${fxI('comment')} Falar com o suporte</button>`);return;
  }
  if(m.kind==='fx-paywall'){
    modalFrame('Pagamento pendente',`<p class="fx-lead">A aprovação e o download da versão final são liberados após a confirmação do pagamento integral. Saldo atual: <b>${money(balance())}</b>.</p>`,`<button class="btn white" data-action="modal-close">Fechar</button><button class="btn" data-fx="pay" data-v="pix">${fxI('file')} Pagar saldo</button>`);return;
  }
  if(m.kind==='fx-versions'){
    const vs=f.versions;
    modalFrame('Histórico de versões · '+meta.title,`<div class="fx-vlist">${vs.slice().reverse().map((v,ri)=>{const i=vs.length-1-ri;const cur=i===vs.length-1;const n=vs.slice(0,i+1).filter(x=>x.by==='writer').length;return `<div class="fx-vrow ${v.by}"><span class="fx-vdot">${fxI(v.by==='client'?'export':'file')}</span><div class="fx-vt"><b>${v.by==='client'?'Seus ajustes enviados':'Versão '+n+' · '+esc(v.label)}</b><small>${fxFmt(v.at)} às ${fxTime(v.at)} · ${v.by==='client'?esc(weMe().name):'Redator Fullmark'}${v.counts?` · ${v.counts.total} sugestões, ${v.counts.cmt} comentários`:''}</small></div>${cur&&v.by==='writer'?pill('Atual','blue'):''}<div class="fx-va">${!cur||v.by==='client'?`<button class="btn white small" data-fx="ver-open" data-v="${k}:${i}">${fxI('markup')} Abrir</button>`:''}${i>0&&v.html?`<button class="btn white small" data-fx="compare" data-v="${k}:${i}">${fxI('track')} Comparar</button>`:''}</div></div>`}).join('')}</div>`,`<button class="btn" data-action="modal-close">Fechar</button>`,true);return;
  }
  if(m.kind==='fx-compare'){
    const vs=f.versions;const bi=m.i??vs.length-1;let ai=bi-1;while(ai>0&&vs[ai].by==='client')ai--;
    const a=vs[ai],b=vs[bi];const d=fxDiffHtml(a.html,b.html);
    const lab=(v,i)=>v.by==='client'?'Seus ajustes':'Versão '+vs.slice(0,i+1).filter(x=>x.by==='writer').length;
    modalFrame('Comparar versões',`<div class="fx-cmp-h"><span class="pill gray">${lab(a,ai)} · ${fxFmtS(a.at)}</span>${fxI('next')}<span class="pill blue">${lab(b,bi)} · ${fxFmtS(b.at)}</span><span class="fx-cmp-st"><b class="a">+${d.add}</b> adicionados · <b class="c">${d.chg}</b> alterados · <b class="r">−${d.rem}</b> removidos</span></div><div class="fx-cmp">${d.html||'<p>Sem diferenças de texto.</p>'}</div>`,`<button class="btn" data-action="modal-close">Fechar</button>`,true);return;
  }
  if(m.kind==='fx-pay')return fxPayDraw(m);
  if(m.kind==='fx-photo')return fxPhotoDraw(m);
  if(m.kind==='fx-ticket')return fxTicketDraw(m);
}
function drawModal(){
  if(currentModal?.kind?.startsWith('fx-'))return fxDraw(currentModal);
  drawModalBase();
  // fichas de artigos: troca o iframe bloqueado pelo leitor de páginas
  document.querySelectorAll('#modal-root iframe.pdf-frame').forEach(fr=>{const src=fr.getAttribute('src')||'';const key=Object.keys(window.FX_PAGES||{}).find(p=>src===p||src.endsWith(p.split('/').pop()));
    if(key){const d=document.createElement('div');d.innerHTML=fxViewerHtml(key);fr.replaceWith(d.firstElementChild);fxBindViewer()}
    else if(/^https?:/.test(src)&&A.find(a=>a.pdfUrl===src)?.localPdf&&fxPages(A.find(a=>a.pdfUrl===src).localPdf).length){const x=A.find(a=>a.pdfUrl===src);const d=document.createElement('div');d.innerHTML=`<div class="hint" style="margin-bottom:10px">${ic('info','sm')} Mostrando a ficha do artigo. O texto integral fica no repositório PMC: <a class="link-btn" href="${esc(src)}" target="_blank" rel="noopener">abrir PDF original</a>.</div>`+fxViewerHtml(x.localPdf);fr.replaceWith(...d.childNodes);fxBindViewer()}
    else if(/^https?:/.test(src)){const d=document.createElement('div');d.className='fx-ext';d.innerHTML=`${fxI('globe')}<b>O PDF original fica no repositório PMC</b><span>Alguns navegadores não exibem PDFs de outros sites dentro da página.</span><a class="btn small" href="${esc(src)}" target="_blank" rel="noopener">Abrir PDF original</a>`;fr.replaceWith(d)}});
}
function fxMarkAsk(q){
  const k=currentModal?.key;const inp=document.getElementById('fx-mark-in');q=q||inp?.value.trim();if(!q)return;
  const lg=document.getElementById('fx-mark-log');lg?.insertAdjacentHTML('beforeend',`<div class="message mine"><div class="bubble">${esc(q)}</div></div><div class="message fx-typing"><span class="robot mini">${robot()}</span><div class="bubble"><span class="typing-bubble"><i></i><i></i><i></i></span></div></div>`);if(inp)inp.value='';if(lg)lg.scrollTop=lg.scrollHeight;
  const ql=q.toLowerCase();
  let a='';
  if(/sugerir|mudan|ajust|corrig/.test(ql))a='Abra o documento no editor, selecione o trecho e altere o texto: tudo vira sugestão em azul. Depois clique em “Encaminhar ajustes”. A versão corrigida chega em até '+FX_ADJ_DAYS+' dias úteis.';
  else if(/aprov/.test(ql))a='Ao aprovar, esta etapa é concluída e passa a ficar disponível só para consulta. A próxima entrega aparece em Documentos e você recebe uma notificação.';
  else if(/prazo|quando|dias/.test(ql))a=`Você tem ${FX_APPROVE_DAYS} dias úteis para aprovar ou pedir ajustes após cada entrega. Cada etapa inclui ${FX_MAX_ROUNDS} rodadas de ajuste.`;
  else if(/baix|download|pdf/.test(ql))a='No botão Visualizar há a opção “Baixar PDF de referência”. No editor, use Exportar para baixar em Word ou PDF.';
  else a=markAnswer(q);
  setTimeout(()=>{S.docQuestions[k] ||= [];S.docQuestions[k].push({question:q,answer:a});save();document.querySelector('.fx-typing')?.remove();lg?.insertAdjacentHTML('beforeend',`<div class="message"><span class="robot mini">${robot()}</span><div class="bubble">${esc(a)}</div></div>`);if(lg)lg.scrollTop=lg.scrollHeight},750);
}

/* ---------------- Ações no editor ---------------- */
function weFlowHead(k){
  const f=fx(k),m=fxMeta(k);if(!m.ready)return '';
  const nW=f.versions.filter(v=>v.by==='writer').length;
  const canAct=!m.approved&&f.status==='review'&&!(k==='draft'&&S.finalReady)&&WE.viewVer==null;
  return `<button class="btn white small" data-fx="versions" data-v="${k}" title="Histórico de versões">${fxI('undo')} Versões <span class="fx-badge">${nW}</span></button>${canAct?`<button class="btn white small fx-adj" data-fx="adjust" data-v="${k}" ${k==='final'&&!isFullyPaid()?'disabled':''}>${fxI('export')} Encaminhar ajustes <span class="fx-badge" id="fx-pend" hidden>0</span></button><button class="btn small fx-ok" data-fx="approve" data-v="${k}">${fxI('check')} Aprovar</button>`:''}`;
}
function weVerBanner(k){
  if(WE.viewVer==null)return '';const f=fx(k);const v=f.versions[WE.viewVer];if(!v)return '';
  const n=f.versions.slice(0,WE.viewVer+1).filter(x=>x.by==='writer').length;
  return `<div class="we-banner fx-verb">${fxI('undo')}<span>Você está vendo <b>${v.by==='client'?'seus ajustes enviados':'a versão '+n}</b> de ${fxFmt(v.at)} · somente leitura.</span>${v.html&&WE.viewVer>0?`<button class="btn small white" data-fx="compare" data-v="${k}:${WE.viewVer}">Comparar</button>`:''}<button class="btn small" data-fx="ver-close">Voltar à versão atual</button></div>`;
}

/* ---------------- Financeiro de demonstração ---------------- */
function finance(){
  const pct=payPct(),b=balance(),fin=S.finance||{},tools=document.body.classList.contains('demo-tools');
  const proofs=(fin.proofs||[]).slice().reverse();
  return `${pageHeader('Financeiro demonstrativo','Financeiro','Confira os valores ilustrativos e teste os fluxos sem movimentar dinheiro.')}
  <div class="hint amber" role="note"><b>Protótipo local:</b> não há QR Pix, boleto registrado, link de checkout, confirmação bancária ou cobrança real. Use somente dados fictícios; nada é enviado à Fullmark.</div>
  <section class="panel fx-fin fx-fin-v4"><div class="fx-fin-main">
    <div class="fx-ring" style="--p:${pct}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="v" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${pct} 100"/></svg><div><b>${pct}%</b><small>simulado</small></div></div>
    <div class="fx-fin-t"><span class="eyebrow-light">CENÁRIO LOCAL · ${esc(PROTOCOL)}</span><h2>${b?money(b)+' de saldo ilustrativo':'Saldo ilustrativo zerado'}</h2><p>${money(fin.paidCents)} simulado de ${money(fin.totalCents)} · estes valores não são uma cobrança contratual.</p>
      <div class="fx-fin-a"><button class="btn" data-fx="pay" data-v="pix">${fxI('file')} Explorar pagamento simulado</button><button class="btn white" data-action="payment-claim">Registrar comprovante fictício</button></div>
    </div></div>
    ${b?`<div class="fx-methods"><button data-fx="pay" data-v="pix"><span class="m pix">PIX</span><b>Pix de teste</b><small>Sem QR ou chave pagável</small></button><button data-fx="pay" data-v="boleto"><span class="m bol">${fxI('table')}</span><b>Boleto de teste</b><small>Sem linha digitável real</small></button><button data-fx="pay" data-v="card"><span class="m card">${fxI('file')}</span><b>Cartão de teste</b><small>Sem checkout ou operadora</small></button></div>`:''}
  </section>
  <div class="grid two"><section class="panel panel-pad"><div class="panel-head"><h2>Atividade local</h2></div>
    <div class="finance-line"><div class="finance-line-icon ${fin.paidCents?'paid':'pending'}">${ic(fin.paidCents?'check':'clock')}</div><div style="flex:1"><strong>${fin.paidCents?'Valor de teste aplicado':'Nenhum pagamento confirmado'}</strong><small>${fin.paidCents?'Somente cenário local':'Nenhuma transação ocorreu'}</small></div><strong>${money(fin.paidCents)}</strong></div>
    ${proofs.map(p=>`<div class="finance-line"><div class="finance-line-icon pending">${ic('file')}</div><div style="flex:1"><strong>Registro fictício · não conferido</strong><small>${formatDate(p.at)} · ${esc(p.method||'Meio não informado')} · ${money(p.amountCents)}</small></div></div>`).join('')}
    ${!proofs.length?`<p class="subtle">Simulações e registros futuros aparecerão aqui. Nada será encaminhado para uma equipe.</p>`:''}
  </section><section class="panel panel-pad"><div class="panel-head"><h2>Etapas e acesso</h2></div>
    <div class="fx-perm"><span class="${S.draftReady?'ok':'lk'}">${fxI(S.draftReady?'check':'clock')}</span><div><b>Prévia inicial</b><small>${S.draftReady?'Disponível no cenário local.':'Ainda não liberada neste cenário.'}</small></div></div>
    <div class="fx-perm"><span class="${S.finalReady?'ok':'lk'}">${fxI(S.finalReady?'check':'lock')}</span><div><b>Versão final</b><small>${S.finalReady?'Disponível no cenário local.':'Aguardando etapas do projeto.'}</small></div></div>
    <p class="finance-note" style="margin-top:12px">${ic('info','sm')} A interface não valida pagamentos nem libera acesso por confirmação bancária.</p>
  </section></div>
  ${tools?`<details class="panel panel-pad test-lab fx-lab" open><summary><b>Ferramentas de preview local</b><span class="muted small"> · visíveis somente com ?demoTools=1</span></summary><p class="subtle">Controles de frontend para revisão visual; não são autenticação nem autorização de produção.</p><div class="scenario-grid" style="margin-top:14px">${[[0,'0% simulado','clock'],[50,'50% simulado','credit'],[100,'100% simulado','shield']].map(([v,l,i])=>`<button class="scenario ${pct===v?'chosen':''}" data-action="finance-scenario" data-level="${v}"><span class="scenario-icon">${ic(i)}</span><strong>${l}</strong></button>`).join('')}</div><div class="lab-actions"><button class="btn light small" data-action="demo-unlock-documents">${ic('refresh','sm')} Simular prévia e final</button>${proofs.some(p=>p.status==='pending')?`<button class="btn success small" data-action="payment-approve">${ic('check','sm')} Simular validação local</button>`:''}</div></details>`:''}`;
}
function fxPayDraw(m){
  const b=balance();const tab=['pix','boleto','card'].includes(m.tab)?m.tab:'pix';const cents=Math.max(0,Number(m.cents)||b);
  const tabs=`<div class="tab-bar fx-paytabs">${[['pix','Pix · teste'],['boleto','Boleto · teste'],['card','Cartão · teste']].map(([v,l])=>`<button class="tab ${tab===v?'on':''}" data-fx="pay-tab" data-v="${v}">${l}</button>`).join('')}</div>`;
  const amt=`<div class="fx-amt"><span>Valor ilustrativo</span><b>${money(cents)}</b>${cents!==b?`<button class="link-btn" data-fx="pay-amt" data-v="${b}">Usar saldo total</button>`:`<button class="link-btn" data-fx="pay-amt" data-v="${Math.round(b/2)}">Testar metade (${money(Math.round(b/2))})</button>`}</div>`;
  let method=tab==='pix'?'Pix':tab==='boleto'?'Boleto':'Cartão';
  let body=`<div class="hint amber" role="note"><b>Protótipo — sem cobrança.</b> Esta tela não cria QR Pix, boleto registrado, checkout ou movimentação financeira. Não escaneie nem pague nenhum código.</div><div class="panel panel-pad"><div class="kicker">Fluxo selecionado</div><h3 style="margin:6px 0">${method}</h3><p class="muted small">Use o botão abaixo apenas para testar como a confirmação aparece na interface. Nenhum banco, operadora ou equipe será contatado.</p>${m.demoRef?`<div class="hint blue">Referência fictícia: <code>${esc(m.demoRef)}</code></div>`:''}<button class="btn" data-fx="pay-gen" data-v="${tab}">${m.demoRef?'Gerar outra simulação':'Registrar simulação local'}</button></div>`;
  if(tab==='card')body+=`<div class="panel panel-pad" style="margin-top:12px"><div class="kicker">Fluxo de cartão (simulado)</div><p class="muted small">Nenhuma operadora, parcela ou taxa foi configurada. Não existe checkout.</p></div>`;
  modalFrame('Simulação de pagamento',tabs+amt+body,`<button class="btn white" data-action="modal-close">Fechar</button>`,true);
}
/* ---------------- Foto de perfil ---------------- */
function fxPhotoDraw(m){
  const ph=m.src||S.profile.photo;
  modalFrame('Foto de perfil',`<div class="fx-photo"><div class="fx-crop ${ph?'has':''}" id="fx-crop">${ph?`<img id="fx-crop-img" src="${ph}" alt="" draggable="false">`:`<div class="fx-crop-empty">${fxI('user')}<b>Arraste uma foto aqui</b><span>ou escolha um arquivo</span></div>`}<span class="fx-crop-ring"></span></div>
   <div class="fx-photo-side"><div class="fx-photo-prev"><div class="avatar big" id="fx-pv1"></div><div class="avatar" id="fx-pv2"></div><div class="avatar small" id="fx-pv3"></div></div>
   <label class="btn white small fx-file">${fxI('image')} Escolher imagem<input type="file" id="fx-photo-file" accept="image/png,image/jpeg,image/webp" hidden></label>
   ${ph?`<label class="fx-zoom">${fxI('zout')}<input type="range" id="fx-photo-z" min="1" max="3" step="0.01" value="${m.z||1}">${fxI('zin')}</label><p class="subtle">Arraste a foto para posicionar.</p>`:'<p class="subtle">PNG ou JPG. Recomendado: rosto centralizado.</p>'}
   ${S.profile.photo?`<button class="link-btn fx-rm" data-fx="photo-remove">${fxI('trash')} Remover foto</button>`:''}</div></div>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-fx="photo-save" ${ph?'':'disabled'}>Salvar foto</button>`);
  const crop=document.getElementById('fx-crop');const img=document.getElementById('fx-crop-img');
  const st=WE.photo ||= {x:0,y:0,z:1};if(m.src&&!m.keep){st.x=0;st.y=0;st.z=1}
  const apply=()=>{if(!img)return;img.style.transform=`translate(calc(-50% + ${st.x}px),calc(-50% + ${st.y}px)) scale(${st.z})`;fxPhotoPreview()};
  if(img){img.onload=apply;apply();
    let drag=null;crop.onpointerdown=e=>{drag={x:e.clientX-st.x,y:e.clientY-st.y};crop.setPointerCapture(e.pointerId)};crop.onpointermove=e=>{if(!drag)return;st.x=e.clientX-drag.x;st.y=e.clientY-drag.y;apply()};crop.onpointerup=()=>{drag=null};
    document.getElementById('fx-photo-z').oninput=e=>{st.z=Number(e.target.value);apply()};
    crop.onwheel=e=>{e.preventDefault();st.z=Math.max(1,Math.min(3,st.z-e.deltaY*.002));const z=document.getElementById('fx-photo-z');if(z)z.value=st.z;apply()}}
  const load=file=>{if(!file||!file.type.startsWith('image/'))return toast('Escolha uma imagem PNG ou JPG.','error');const r=new FileReader();r.onload=()=>fxOpen('fx-photo',{src:r.result});r.readAsDataURL(file)};
  document.getElementById('fx-photo-file').onchange=e=>load(e.target.files[0]);
  crop.ondragover=e=>{e.preventDefault();crop.classList.add('drag')};crop.ondragleave=()=>crop.classList.remove('drag');crop.ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0])};
  fxPhotoPreview();
}
function fxPhotoCanvas(){
  const img=document.getElementById('fx-crop-img'),crop=document.getElementById('fx-crop');if(!img||!img.naturalWidth)return null;
  const st=WE.photo,out=320,box=crop.clientWidth;const c=document.createElement('canvas');c.width=c.height=out;const x=c.getContext('2d');
  const base=Math.max(box/img.naturalWidth,box/img.naturalHeight);const s=base*st.z*(out/box);
  x.fillStyle='#fff';x.fillRect(0,0,out,out);
  x.translate(out/2+st.x*(out/box),out/2+st.y*(out/box));x.scale(s,s);x.drawImage(img,-img.naturalWidth/2,-img.naturalHeight/2);
  return c.toDataURL('image/jpeg',.88);
}
function fxPhotoPreview(){const url=fxPhotoCanvas()||S.profile.photo;['fx-pv1','fx-pv2','fx-pv3'].forEach(id=>{const e=document.getElementById(id);if(!e)return;if(url){e.style.backgroundImage=`url('${url}')`;e.textContent=''}else e.textContent=S.profile.name.split(' ').slice(0,2).map(x=>x[0]).join('').toUpperCase()})}

/* ---------------- Suporte: várias conversas ---------------- */
const FX_SUBJ=['Prazos e entregas','Documentos e aprovações','Pagamentos','Pesquisa científica','Editor de textos','Outro assunto'];
function newTicket(){fxOpen('fx-ticket')}
function fxTicketDraw(){
  modalFrame('Nova conversa',`<div class="field"><label>Assunto</label><div class="fx-subj">${FX_SUBJ.map((s,i)=>`<label><input type="radio" name="fx-subj" value="${esc(s)}" ${i===0?'checked':''}><span>${esc(s)}</span></label>`).join('')}</div></div><div class="field"><label>Sua mensagem *</label><textarea id="fx-tk-msg" rows="4" placeholder="Conte como podemos ajudar…"></textarea></div><p class="subtle">O Mark responde na hora. Se precisar, ele encaminha para a equipe.</p>`,`<button class="btn white" data-action="modal-close">Cancelar</button><button class="btn" data-fx="ticket-create">${fxI('comment')} Iniciar conversa</button>`);
  setTimeout(()=>document.getElementById('fx-tk-msg')?.focus(),50);
}
function fxTicketCreate(){
  const subj=document.querySelector('input[name="fx-subj"]:checked')?.value||'Assunto geral';const msg=document.getElementById('fx-tk-msg')?.value.trim();
  if(!msg)return toast('Escreva sua mensagem.','error');
  S.ticketCounter=(S.ticketCounter||S.tickets.length)+1;const id='SUP-2026-'+String(S.ticketCounter).padStart(4,'0');const at=new Date().toISOString();
  S.tickets.push({id,status:'open',createdAt:at,subject:subj,messages:[{who:'mark',text:`Olá! Abri a conversa ${id} sobre “${subj}”. Vou analisar sua mensagem.`,at}]});
  S.activeTicket=id;closeModal();log('Nova conversa de suporte',id+' · '+subj);fxNotify('support','Conversa iniciada',subj+' · '+id,{page:'support'});
  goto('support');sendTicketMessage(msg);
}
function support(){
  const html=supportBase();const t=document.createElement('template');t.innerHTML=html;
  const list=t.content.querySelector('.tickets');const sel=currentTicket();
  const sorted=S.tickets.slice().sort((a,b)=>Date.parse(b.messages.at(-1)?.at||b.createdAt)-Date.parse(a.messages.at(-1)?.at||a.createdAt));
  if(list)list.innerHTML=`<div class="panel-head" style="margin-bottom:4px"><h2>Conversas</h2><button class="btn small" data-action="new-ticket">${ic('plus','sm')} Nova</button></div><div class="fx-tk-filter"><span>${S.tickets.filter(x=>x.status==='open').length} abertas · ${S.tickets.filter(x=>x.status!=='open').length} encerradas</span></div>`+sorted.map(x=>{const last=x.messages.at(-1);return `<button class="ticket fx-tk ${sel?.id===x.id?'on':''} ${x.status}" data-action="select-ticket" data-id="${x.id}"><div class="fx-tk-r"><strong>${esc(x.subject||'Assistência geral')}</strong><em>${weAgo(last?.at||x.createdAt)}</em></div><small class="fx-tk-p">${last?.who==='client'?'Você: ':''}${esc((last?.text||'').slice(0,70))}</small><div class="fx-tk-r"><span class="fx-tk-id">${esc(x.id)}</span>${pill(ticketStatus(x),x.status==='open'?'green':'gray')}</div></button>`}).join('');
  const ph=t.content.querySelector('.page-title .btn[data-action="new-ticket"]');if(ph)ph.innerHTML=`${ic('plus','sm')} Nova conversa`;
  return [...t.content.childNodes].map(n=>n.outerHTML||n.textContent).join('');
}

/* ---------------- Despachante ---------------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-fx]');if(!el||el.disabled)return;
  const a=el.dataset.fx,v=el.dataset.v;
  switch(a){
   case 'view':return fxOpen('fx-view',{key:v});
   case 'mark':return fxOpen('fx-mark',{key:v});
   case 'mark-ask':return fxMarkAsk(v);
   case 'editor':closeModal();S.editorKey=v;WE.viewVer=null;fx(v).edited=true;return goto('editor');
   case 'adjust':closeModal();return fxSendAdjust(v);
   case 'send-confirm':{if(currentModal?.kind==='fx-send'&&!document.getElementById('fx-send-ok')?.checked)return toast('Confirme que revisou suas sugestões.','error');return fxConfirmSend(v)}
   case 'sim-return':return fxSimReturn(v);
   case 'approve':closeModal();return fxStartApprove(v);
   case 'approve-confirm':return fxDoApprove(v);
   case 'extra-support':closeModal();return fxOpen('fx-ticket');
   case 'versions':return fxOpen('fx-versions',{key:v});
   case 'ver-open':{const [k,i]=v.split(':');closeModal();S.editorKey=k;WE.viewVer=Number(i);if(fx(k).versions[WE.viewVer]?.html==null){WE.viewVer=null;return fxOpen('fx-view',{key:k})}if(WE.viewVer===fx(k).versions.length-1&&fx(k).versions[WE.viewVer].by==='writer')WE.viewVer=null;return S.page==='editor'?render():goto('editor')}
   case 'ver-close':WE.viewVer=null;return render();
   case 'compare':{const [k,i]=String(v).split(':');return fxOpen('fx-compare',{key:k,i:i!=null?Number(i):undefined})}
   case 'vz':{const vw=el.closest('.fx-viewer');let z=parseFloat(vw.style.getPropertyValue('--vz'))||1;z=v==='+'?Math.min(2.5,z+.2):v==='-'?Math.max(.5,z-.2):1;vw.style.setProperty('--vz',z);const zz=document.getElementById('fx-v-z');if(zz)zz.textContent=Math.round(z*100)+'%';return}
   case 'vpage':{const p=document.querySelector(`#fx-v-pages .fx-v-page[data-i="${v}"]`);p?.scrollIntoView({behavior:'smooth',block:'start'});return}
   case 'pay':return fxOpen('fx-pay',{tab:v});
   case 'pay-tab':currentModal.tab=v;currentModal.demoRef=null;return fxDraw(currentModal);
   case 'pay-amt':currentModal.cents=Number(v);currentModal.demoRef=null;currentModal.pix=null;currentModal.link=null;currentModal.bol=null;return fxDraw(currentModal);
   case 'pay-gen':{const m=currentModal,c=Math.max(0,Number(m.cents)||balance()),method={pix:'Pix',boleto:'Boleto',card:'Cartão'}[v]||'Pagamento';m.demoRef='DEMO-'+Date.now().toString(36).toUpperCase();log('Simulação de pagamento registrada',`${method} · ${money(c)} · nenhuma cobrança criada`);fxNotify('info','Simulação de pagamento',`${method} · ${money(c)} · referência ${m.demoRef}. Nenhum dinheiro foi movimentado.`,{page:'finance'});save();fxDraw(m);toast('Simulação salva neste navegador. Nenhuma cobrança foi criada.','success');return}
   case 'copy':{try{navigator.clipboard.writeText(v).then(()=>toast('Copiado!','success'),()=>toast('Selecione e copie manualmente.'))}catch{toast('Selecione e copie manualmente.')}return}
   case 'photo':profileOpen=false;render();return fxOpen('fx-photo');
   case 'photo-save':{const url=fxPhotoCanvas();if(!url)return;S.profile.photo=url;save();closeModal();render();toast('Foto de perfil atualizada.','success');return}
   case 'photo-remove':S.profile.photo=null;save();closeModal();render();toast('Foto removida.');return;
   case 'ticket-create':return fxTicketCreate();
   case 'notif-read':(S.notifs||[]).forEach(n=>n.read=true);save();return render();
   case 'notif-go':{const n=(S.notifs||[]).find(x=>x.id===v);if(!n)return;n.read=true;notifyOpen=false;if(n.go?.key)S.editorKey=n.go.key;save();return goto(n.go?.page||'home')}
   case 'theme':S.theme=v;save();fxTheme();return render();
   case 'theme-toggle':S.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';save();fxTheme();return render();
  }
});
document.addEventListener('change',e=>{const r=e.target.closest?.('[data-fx-inst]');if(r&&currentModal?.kind==='fx-pay'){currentModal.inst=Number(r.value);currentModal.link=null;fxDraw(currentModal)}});

/* =====================================================================
   FULLMARK HUB 3.5 — Ficha de produção (briefing de entrada)
   ===================================================================== */
const FF_KINDS=['TCC','Monografia','Artigo científico','Dissertação','Tese','Projeto de pesquisa'];
const FF_RESEARCH=['Revisão de literatura','Revisão integrativa','Revisão sistemática','Revisão sistemática com meta-análise','Relato de caso clínico','Estudo observacional','Pesquisa laboratorial','Ensaio clínico','Pesquisa de campo','Pesquisa documental','A definir'];
const FF_SPECIFIC={'Relato de caso clínico':'case','Estudo observacional':'obs','Pesquisa laboratorial':'lab','Ensaio clínico':'trial','Revisão sistemática com meta-análise':'meta'};
const FF_TOPICS=[['model','Seguir o modelo da faculdade (pular)'],['intro','Introdução'],['problem','Problema, hipótese e justificativa'],['goal','Objetivo geral'],['goals','Objetivos específicos'],['dev','Desenvolvimento'],['method','Metodologia'],['results','Resultados'],['discussion','Discussão'],['conclusion','Conclusão (responde de maneira direta ao objetivo)'],['final','Considerações finais (responde de maneira aberta ao objetivo)']];
const FF_REFS=['Até 10','Até 15','Até 20','Até 30','Até 35','Até 40','Até 45','Até 50','Outro'];
const FF_DB=[['PubMed','Base da Biblioteca Nacional de Medicina dos EUA (MEDLINE). Principal fonte internacional em ciências da saúde.'],['Portal BVS','Biblioteca Virtual em Saúde: reúne LILACS, BBO (odontologia) e outras bases latino-americanas.'],['Google Acadêmico','Buscador amplo de artigos, teses e livros. Útil para literatura em português.'],['PEDro','Physiotherapy Evidence Database: ensaios clínicos, revisões e diretrizes em fisioterapia.'],['Embase','Base europeia com forte cobertura em farmacologia e biomedicina (acesso institucional).'],['Web of Science','Base multidisciplinar com métricas de citação (acesso institucional).'],['Scopus','Grande base multidisciplinar da Elsevier (acesso institucional).'],['ScienceDirect','Plataforma de periódicos e livros da Elsevier.']];
const FF_PARAS=[['conceitual','Parágrafo conceitual','O estudo serve de alicerce para expor um conceito. Os dados da pesquisa não aparecem diretamente: o texto traz a compreensão do tema com base na leitura do artigo.'],['narrativo','Parágrafo narrativo','O estudo é apresentado por inteiro, em um resumo com objetivo, metodologia, resultados e conclusão. É um parágrafo objetivo, que expõe dados científicos de forma clara.'],['misto','Parágrafo misto','Une exposições conceituais e descrições narrativas dos estudos, no mesmo parágrafo ou em sequência. Ganha profundidade teórica e científica.'],['misto-n','Parágrafo misto, com ênfase narrativa','Mistura os dois tipos, mas a maior parte do texto descreve os estudos (autores, métodos e resultados).'],['misto-c','Parágrafo misto, com ênfase conceitual','Mistura os dois tipos, mas a maior parte do texto discute conceitos, usando os estudos como base.'],['outro','Outro','Use quando o trabalho não for uma revisão de literatura ou não usar referencial teórico.']];
const FF_FORMATS=[['ABNT','Associação Brasileira de Normas Técnicas. Padrão da maioria das faculdades brasileiras: citação (SOBRENOME, ano), fonte 12, espaçamento 1,5.'],['APA','American Psychological Association (7ª ed.). Comum em psicologia e periódicos internacionais: (Sobrenome, ano).'],['Vancouver','Estilo numérico usado em medicina e periódicos biomédicos: citações numeradas [1] na ordem de aparição.'],['MLA','Modern Language Association. Mais usado em letras e humanidades: (Sobrenome página).'],['Outro','Outra norma ou manual próprio da instituição.']];

/* ---------------- Base de conhecimento do Mark ---------------- */
const FF_KB={
 'protocolo':['O que é o protocolo do cliente?','É a chave de acesso enviada pela equipe Fullmark (ex.: FM-2026-0142). Ela vincula a sua ficha à sua demanda no nosso sistema e deve ser informada em todos os envios: ficha, ajustes e anexos.'],
 'conceitual':['O que é parágrafo conceitual?','No parágrafo conceitual, o estudo serve como alicerce para expor um conceito. Exemplo: “De acordo com Uppal et al. (2020), a categorização do sorriso gengival com base na causa pode ser dividida em duas categorias: dentária e gengival…”. Os dados da pesquisa não aparecem diretamente; o texto apresenta reflexões sobre o que se compreendeu com a leitura.'],
 'narrativo':['O que é parágrafo narrativo?','No parágrafo narrativo, o estudo é apresentado por inteiro, em um resumo com introdução, objetivo, metodologia, resultados e conclusão. Exemplo: “Zuiderveld et al. (2020) conduziram um ensaio clínico randomizado com 60 pacientes… A mudança média foi significativamente maior no grupo de teste (P = 0,02)…”. É objetivo e traz dados científicos de forma clara.'],
 'misto':['O que é parágrafo misto?','O parágrafo misto une os dois tipos: exposições conceituais e descrições narrativas dos estudos, no mesmo parágrafo ou em uma sequência de parágrafos. O texto ganha mais profundidade teórica e científica.'],
 'misto-n':['Misto com ênfase narrativa?','É o parágrafo misto em que predominam as descrições dos estudos (quem fez, como fez, o que encontrou), com conceitos usados para contextualizar. Indicado quando você quer mostrar muitas evidências.'],
 'misto-c':['Misto com ênfase conceitual?','É o parágrafo misto em que predominam a discussão de conceitos e a reflexão teórica, citando os estudos como apoio. Indicado para textos mais argumentativos.'],
 'abnt':['O que é ABNT?','Conjunto de normas brasileiras (NBR 6023, 10520, 14724). Citações no formato (SOBRENOME, ano), referências em ordem alfabética, fonte 12, espaçamento 1,5 e margens 3/2 cm. É o padrão da maioria das faculdades no Brasil.'],
 'apa':['O que é APA?','Norma da American Psychological Association (7ª edição). Citações (Sobrenome, ano), referências em ordem alfabética com recuo deslocado. Comum em psicologia e periódicos internacionais.'],
 'vancouver':['O que é Vancouver?','Estilo numérico do ICMJE, usado em medicina e periódicos biomédicos. As citações são números na ordem em que aparecem no texto, e as referências seguem essa numeração.'],
 'mla':['O que é MLA?','Norma da Modern Language Association, mais usada em letras e humanidades. Citações no formato (Sobrenome página). Pouco usada na área da saúde.'],
 'refs':['Quantas referências escolher?','Recomendamos cerca de 1 referência por página: para trabalhos de 10 a 30 páginas, de 10 a 30 artigos. Revisões sistemáticas costumam usar mais estudos na busca, mas o número incluído depende dos critérios. O número escolhido será seguido rigorosamente.'],
 'recorte':['Qual recorte cronológico usar?','Em revisões de literatura, recomendamos estudos dos últimos 5 anos, para garantir atualidade. Em revisões sistemáticas, a abrangência costuma ser de 10 a 15 anos. Temas com pouca produção podem exigir períodos maiores.'],
 'bases':['Quais bases escolher?','As bases indicadas são uma sugestão de ordem de busca: se a quantidade definida for encontrada no PubMed, por exemplo, as demais não serão utilizadas. Para odontologia, a BVS (BBO/LILACS) é ótima; para fisioterapia, a PEDro.'],
 'pubmed':['O que é o PubMed?','Base gratuita da Biblioteca Nacional de Medicina dos EUA, com mais de 37 milhões de citações, incluindo a MEDLINE. É a principal fonte internacional em ciências da saúde.'],
 'pedro':['O que é a PEDro?','Physiotherapy Evidence Database: base gratuita com ensaios clínicos, revisões sistemáticas e diretrizes em fisioterapia, com avaliação de qualidade metodológica (escala PEDro).'],
 'tcle':['O que são TCLE e TALE?','O TCLE (Termo de Consentimento Livre e Esclarecido) é assinado pelo participante ou responsável legal. O TALE (Termo de Assentimento Livre e Esclarecido) é usado para menores ou pessoas com capacidade reduzida, junto com o TCLE do responsável.'],
 'cep':['O que é o CEP e a Plataforma Brasil?','O CEP (Comitê de Ética em Pesquisa) avalia pesquisas com seres humanos (Resoluções CNS 466/2012 e 510/2016). A submissão é feita pela Plataforma Brasil, que gera o número CAAE. Algumas instituições também têm fluxos internos para relatos de caso.'],
 'ceua':['O que é a CEUA?','A Comissão de Ética no Uso de Animais aprova pesquisas com animais (Lei 11.794/2008). Estudos in vitro com células humanas podem exigir CEP.'],
 'pico':['O que é a pergunta PICO?','Estrutura da pergunta de pesquisa: P (população/paciente), I (intervenção), C (comparação) e O (desfecho, do inglês outcome). Ex.: em adultos com periodontite (P), a terapia fotodinâmica (I), comparada à raspagem isolada (C), reduz a profundidade de sondagem (O)?'],
 'prospero':['O que é o PROSPERO?','Registro internacional gratuito de protocolos de revisões sistemáticas. O registro prévio aumenta a transparência e é exigido por muitos periódicos.'],
 'rebec':['O que é o ReBEC?','Registro Brasileiro de Ensaios Clínicos. Ensaios clínicos devem ser registrados antes do recrutamento (ReBEC ou ClinicalTrials.gov).'],
 'pre':['O que são agradecimentos, dedicatória e epígrafe?','São elementos pré-textuais opcionais. A dedicatória homenageia alguém; os agradecimentos reconhecem quem contribuiu; a epígrafe é uma citação relacionada ao tema. Você pode escrevê-los agora, deixá-los genéricos para a equipe, incluir depois ou não incluir.'],
 'conclusao':['Conclusão ou considerações finais?','A conclusão responde de maneira direta ao objetivo (ex.: “a técnica X foi mais eficaz”). As considerações finais respondem de maneira aberta, trazendo reflexões e limites. Escolha a que combina com a sua pesquisa.'],
 'cenario':['O que é um cenário de resultados?','Um cenário é a análise de um aspecto do tema. Ex.: “Comparar a eficácia da rinoplastia em relação à rinomodelação, por meio de um gráfico de pizza”. Um dos cenários mais comuns é “Avaliar a síntese dos resultados dos estudos selecionados por meio de uma tabela”, com objetivo, metodologia, resultados e conclusão de cada estudo.'],
 'quadro':['Quadro ou tabela?','Pelas normas do IBGE, a tabela apresenta dados numéricos e tem as laterais abertas. O quadro organiza informações textuais e tem bordas fechadas.'],
 'desenv':['Desenvolvimento contínuo ou com capítulos?','No contínuo, o texto flui sem divisões internas, comum em artigos. Com capítulos/subcapítulos, o conteúdo é dividido por eixos temáticos, comum em TCCs e monografias mais longas.'],
 'intro':['Qual introdução escolher?','A introdução curta apresenta o tema e o objetivo. A extensa inclui problema, hipótese e justificativa. Alguns modelos pedem que a metodologia também apareça no fim da introdução.'],
 'modelo':['Por que enviar o modelo da faculdade?','Com o modelo, seguimos exatamente a estrutura e a formatação exigidas. Se ele for enviado depois do início, pode haver uma taxa de adequação.'],
 'indicacao':['Como funciona a indicação?','A cada indicação fechada, você recebe 10% do valor fechado, para abater no seu saldo ou receber em conta. Se o colega pedir orçamento e não fechar, você ganha 1% de desconto. O benefício é cumulativo até 50% do valor da sua demanda; depois disso, as comissões passam a ser de 7%.']
};
const FF_STEP_KB={access:['protocolo'],work:['refs','recorte'],specific:['tcle','cep','pico','prospero','rebec','ceua'],structure:['pre','conclusao','intro','desenv','conceitual','narrativo','misto','misto-n','misto-c'],results:['cenario','quadro'],biblio:['refs','recorte','bases','pubmed','pedro'],format:['modelo','abnt','apa','vancouver','mla'],feedback:['indicacao'],review:['protocolo']};

/* ---------------- Utilidades ---------------- */
const ffv=k=>S.form[k];
const ffArr=k=>Array.isArray(S.form[k])?S.form[k]:[];
function ffTip(t){return `<span class="field-tip" tabindex="0" data-tip="${esc(t)}">?</span>`}
function ffAskBtn(k,label){return `<button type="button" class="ff-askb" data-ff="ask" data-v="${k}">${weI('ai')} ${esc(label||'Perguntar ao Mark')}</button>`}
function ffQ(num,label,info,body,o={}){return `<div class="ff-q ${o.cls||''}" id="ffq-${o.id||num}"><div class="ff-ql"><span class="ff-n">${num}</span><div><b>${label}${o.req?'<em class="ff-req">*</em>':''}</b>${info?`<p class="ff-info">${weI('info')}<span>${info}</span></p>`:''}</div>${o.ask?ffAskBtn(o.ask,'IA'):''}</div><div class="ff-qb">${body}</div></div>`}
function ffInput(key,ph='',type='text'){return `<input class="ff-in" id="f-${key}" type="${type}" data-field="${key}" value="${esc(ffv(key)||'')}" placeholder="${esc(ph)}" autocomplete="off">`}
function ffText(key,ph='',rows=3){return `<textarea class="ff-in" id="f-${key}" data-field="${key}" rows="${rows}" placeholder="${esc(ph)}">${esc(ffv(key)||'')}</textarea>`}
function ffSelect(key,arr){return `<select class="ff-in" id="f-${key}" data-ff-sel="${key}"><option value="">Selecione…</option>${arr.map(x=>`<option ${x===ffv(key)?'selected':''}>${esc(x)}</option>`).join('')}</select>`}
function ffRadio(key,opts,o={}){return `<div class="ff-opts ${o.cols?'c'+o.cols:''} ${o.chips?'chips':''}">${opts.map(op=>{const [v,l,tip,kb]=Array.isArray(op)?op:[op,op];return `<label class="ff-opt ${ffv(key)===v?'on':''}"><input type="radio" name="ff-${key}" value="${esc(v)}" data-ff-r="${key}" ${ffv(key)===v?'checked':''}><span class="ff-dot"></span><span class="ff-ot">${esc(l)}</span>${tip?ffTip(tip):''}${kb?`<button type="button" class="ff-mini" data-ff="ask" data-v="${kb}" title="Perguntar ao Mark">${weI('ai')}</button>`:''}</label>`}).join('')}</div>`}
function ffCheck(key,opts,o={}){const cur=ffArr(key);return `<div class="ff-opts ${o.cols?'c'+o.cols:''} ${o.chips?'chips':''}">${opts.map(op=>{const [v,l,tip,kb]=Array.isArray(op)?op:[op,op];const on=cur.includes(v);return `<label class="ff-opt ck ${on?'on':''}"><input type="checkbox" value="${esc(v)}" data-ff-c="${key}" ${on?'checked':''}><span class="ff-box">${weI('check')}</span><span class="ff-ot">${esc(l)}</span>${tip?ffTip(tip):''}${kb?`<button type="button" class="ff-mini" data-ff="ask" data-v="${kb}" title="Perguntar ao Mark">${weI('ai')}</button>`:''}</label>`}).join('')}</div>`}
function ffScale(key){return `<div class="ff-scale">${Array.from({length:11},(_,i)=>`<label class="${String(ffv(key))===String(i)?'on':''} s${i<=6?'lo':i<=8?'mid':'hi'}"><input type="radio" name="ff-${key}" value="${i}" data-ff-r="${key}" ${String(ffv(key))===String(i)?'checked':''}>${i}</label>`).join('')}</div><div class="ff-scale-l"><span>Nada satisfeito</span><span>Muito satisfeito</span></div>`}
function ffProtoOk(){return String(ffv('protocol')||'').trim().toUpperCase().replace(/\s+/g,'')===PROTOCOL}
function ffPagesN(){return parseInt(String(ffv('pages')||'').replace(/\D/g,''),10)||0}
function ffRefSuggest(){const p=ffPagesN();if(!p)return null;const opts=[10,15,20,30,35,40,45,50];let n=p<=30?Math.max(10,p):Math.round(p*1.1);const pick=opts.find(o=>o>=n)||null;const sys=/sistem|meta/i.test(ffv('research')||'');return {pick:pick?'Até '+pick:'Outro',n,txt:p<=30?`Para ${p} páginas, sugerimos cerca de ${Math.max(10,p)} referências (aproximadamente 1 por página).`:`Para ${p} páginas, sugerimos cerca de ${n} referências, para manter a densidade sem comprometer a profundidade.`,extra:sys?' Em revisões sistemáticas, esse é o número de estudos incluídos, e não o total encontrado na busca.':''}}
function ffCutSuggest(){const r=ffv('research')||'';if(/sistem|meta/i.test(r))return 'Utilizar estudos dos últimos 10 anos';if(/caso|ensaio|laborat|observ/i.test(r))return 'Utilizar estudos dos últimos 10 anos';return 'Utilizar estudos dos últimos 5 anos'}
function ffDbSuggest(){const a=ffv('area')||'';const base=['PubMed'];if(/Odonto|Enferm|Saúde Coletiva|Nutri/.test(a))base.push('Portal BVS');if(/Fisio/.test(a))base.push('PEDro');base.push('Google Acadêmico');return base}
function ffHasTopic(t){const tp=ffArr('topics');return tp.includes('model')||tp.includes(t)||!tp.length}

/* ---------------- Etapas ---------------- */
function ffSteps(){
  const sp=FF_SPECIFIC[ffv('research')];
  const L=[
   {id:'access',title:'Acesso e identificação',sub:'Confirme seu protocolo e seus dados'},
   {id:'work',title:'Trabalho e pesquisa',sub:'Tipo, tema e extensão'},
   sp?{id:'specific',title:'Detalhes da pesquisa',sub:ffv('research')}:null,
   {id:'structure',title:'Estrutura do trabalho',sub:'Elementos, tópicos e desenvolvimento'},
   {id:'results',title:'Resultados e elementos gráficos',sub:'Como apresentar seus achados'},
   {id:'biblio',title:'Pesquisa bibliográfica',sub:'Referências, período, bases e filtros'},
   {id:'format',title:'Formatação e anexos',sub:'Normas, modelos, orientador e banca'},
   {id:'feedback',title:'Avaliação e benefícios',sub:'Sua opinião e programa de indicação'},
   {id:'review',title:'Revisão final',sub:'Confira tudo antes de enviar'}
  ].filter(Boolean);
  return L;
}
function ffStepBody(id){
  let n=0;const q=(...a)=>ffQ(++n,...a);
  const r=ffv('research');
  if(id==='access')return `
   ${q('Protocolo do cliente','Chave de acesso enviada pela equipe Fullmark. Ela confirma que este envio é seu e deve ser usada em <b>todos os envios</b> (ficha, ajustes e anexos).',`<div class="ff-proto">${ffInput('protocol','Ex.: FM-2026-0000')}<span class="ff-pstat ${ffv('protocol')?(ffProtoOk()?'ok':'bad'):''}" id="ff-pstat">${ffv('protocol')?(ffProtoOk()?weI('check')+' Protocolo confirmado':weI('x')+' Protocolo não encontrado'):''}</span></div><small class="ff-help">Na demonstração, use <b>${PROTOCOL}</b>.</small>`,{req:true,ask:'protocolo'})}
   <div class="ff-row">${q('Nome completo','Como deve aparecer na capa e nos documentos.',ffInput('name','Seu nome completo'),{req:true})}${q('E-mail','Usado para notificações e acesso ao Hub.',ffInput('email','voce@email.com','email'),{req:true})}</div>
   <div class="ff-row">${q('Instituição de ensino','',ffInput('university','Nome da faculdade ou universidade'),{req:true})}${q('Área da saúde','',ffSelect('area',AREA),{req:true})}</div>
   ${q('Nível do curso','',ffRadio('level',['Graduação','Especialização','Residência','Mestrado','Doutorado','Pós-doutorado'],{chips:true}),{req:true})}`;
  if(id==='work'){
   const sug=ffRefSuggest();
   return `
   ${q('Tipo de trabalho','O tipo define a estrutura acadêmica do entregável.',ffRadio('kind',FF_KINDS,{chips:true}),{req:true})}
   ${q('Tipo de pesquisa','Escolha o delineamento previsto. Alguns tipos abrem perguntas específicas na próxima etapa.',ffRadio('research',FF_RESEARCH.map(x=>[x,x,{"Revisão de literatura":'Síntese ampla da literatura sobre o tema, sem protocolo sistemático de busca.',"Revisão integrativa":'Reúne estudos com diferentes métodos para responder a uma pergunta, com busca estruturada.',"Revisão sistemática":'Busca exaustiva e reprodutível, com critérios e avaliação de qualidade dos estudos.',"Revisão sistemática com meta-análise":'Revisão sistemática que combina estatisticamente os resultados dos estudos.',"Relato de caso clínico":'Descrição detalhada de um caso atendido, com fotos, exames e evolução.',"Estudo observacional":'Coleta de dados sem intervenção: transversal, coorte ou caso-controle.',"Pesquisa laboratorial":'Experimentos in vitro, ex vivo ou com animais, em laboratório.',"Ensaio clínico":'Estudo com intervenção em seres humanos, com grupos comparados.',"Pesquisa de campo":'Coleta de dados no ambiente real, como entrevistas e questionários.',"Pesquisa documental":'Análise de documentos, prontuários ou bases de dados públicas.',"A definir":'A equipe ajuda a definir o melhor delineamento.'}[x]]),{cols:2}),{req:true})}
   ${FF_SPECIFIC[r]?`<div class="hint ff-next">${weI('info')} Como você escolheu <b>${esc(r)}</b>, a próxima etapa terá perguntas específicas para complementar o briefing.</div>`:''}
   ${q('Tema do trabalho','Descreva com suas palavras, mesmo que provisório. Uma boa delimitação indica população, contexto e desfecho.',ffText('theme','Ex.: Educação em saúde bucal na prevenção de doenças periodontais em adultos',2),{req:true})}
   ${q('Quantidade de páginas contratadas','Sem contar elementos pré-textuais, se assim estiver no contrato.',`<div class="ff-pages">${ffInput('pages','Ex.: 30','number')}<span>páginas</span></div>${sug?`<div class="ff-ai-sug">${weI('ai')} <span><b>Sugestão do Mark:</b> ${sug.txt}</span></div>`:''}`,{req:true})}`;
  }
  if(id==='specific'){
   const t=FF_SPECIFIC[r];
   if(t==='case')return `<div class="ff-sec-h">${weI('file')} Relato de caso clínico</div>
    ${q('O caso clínico já foi finalizado e fotografado?','',ffRadio('c_done',['Sim, finalizado e fotografado','Finalizado, mas sem todas as fotos','Ainda em andamento']),{req:true})}
    ${ffv('c_done')&&ffv('c_done')!=='Sim, finalizado e fotografado'?q('Qual é o prazo previsto para finalizar o caso?','Informe a data em que o tratamento e o registro fotográfico devem ser concluídos.',ffInput('c_deadline','','date'),{req:true}):''}
    ${q('Os documentos TCLE e TALE já foram coletados e assinados?','O TALE é necessário quando o paciente é menor de idade ou tem capacidade reduzida.',ffRadio('c_tcle',['Sim, todos assinados','Em andamento','Ainda não','O TALE não se aplica (paciente adulto); o TCLE está assinado']),{req:true,ask:'tcle'})}
    ${q('O trabalho já foi aprovado no CEP?','',ffRadio('c_cep',['Sim, já foi aprovado','Não, ainda precisa ser submetido','Minha instituição não exige CEP para relato de caso']),{req:true,ask:'cep'})}
    ${ffv('c_cep')==='Sim, já foi aprovado'?q('Número do CAAE','Número gerado pela Plataforma Brasil.',ffInput('c_caae','Ex.: 12345678.9.0000.1234')):''}
    ${ffv('c_cep')==='Não, ainda precisa ser submetido'?q('Em qual CEP será submetido?','',ffRadio('c_cep_where',['CEP interno da instituição','Plataforma Brasil','Ainda não sei']),{req:true}):''}
    ${q('Resumo do caso','Idade e sexo do paciente, queixa principal, diagnóstico, tratamento realizado e tempo de acompanhamento.',ffText('c_summary','Ex.: paciente do sexo feminino, 34 anos, com queixa de sorriso gengival…',4),{req:true})}
    ${q('Link da pasta com fotos e documentos','Compartilhe uma pasta (Google Drive, OneDrive ou Dropbox) com fotos do procedimento, exames, radiografias e termos assinados. Libere o acesso para quem tiver o link.',ffInput('c_drive','https://drive.google.com/…','url'))}
    ${q('O paciente autorizou o uso de imagem?','',ffRadio('c_image',['Sim, por escrito','Ainda não','As imagens não mostrarão o rosto'],{chips:true}))}`;
   if(t==='obs')return `<div class="ff-sec-h">${weI('chart')} Estudo observacional</div>
    ${q('Qual é o delineamento?','',ffRadio('o_design',[['Transversal','Transversal','Avalia exposição e desfecho em um único momento.'],['Coorte','Coorte','Acompanha um grupo ao longo do tempo.'],['Caso-controle','Caso-controle','Compara pessoas com e sem o desfecho.'],['Ecológico','Ecológico','Usa dados agregados de populações.'],['A definir','A definir']],{chips:true}),{req:true})}
    ${q('Os dados já foram coletados?','',ffRadio('o_data',['Sim, todos','Em andamento','Ainda não'],{chips:true}),{req:true})}
    ${ffv('o_data')&&ffv('o_data')!=='Sim, todos'?q('Prazo previsto para concluir a coleta','',ffInput('o_deadline','','date')):''}
    ${q('População e amostra','Quem são os participantes, quantos são (n) e quais os critérios de inclusão e exclusão.',ffText('o_sample','Ex.: 120 adultos atendidos na clínica-escola entre 2024 e 2025…',3),{req:true})}
    ${q('Instrumento de coleta','Questionário (validado ou próprio), prontuários, exames…',ffInput('o_tool','Ex.: OHIP-14 validado em português'))}
    ${q('O projeto foi aprovado no CEP?','',ffRadio('o_cep',['Sim, já foi aprovado','Não, ainda precisa ser submetido','Usa apenas dados públicos e anônimos'],{chips:true}),{req:true,ask:'cep'})}
    ${ffv('o_cep')==='Sim, já foi aprovado'?q('Número do CAAE','',ffInput('o_caae','Ex.: 12345678.9.0000.1234')):''}
    ${ffv('o_cep')==='Não, ainda precisa ser submetido'?q('Em qual CEP será submetido?','',ffRadio('o_cep_where',['CEP interno da instituição','Plataforma Brasil','Ainda não sei'],{chips:true})):''}
    ${q('Análise estatística desejada','',ffCheck('o_stats',['Estatística descritiva','Testes de associação (qui-quadrado, Fisher)','Comparação entre grupos (t, Mann-Whitney, ANOVA)','Correlação e regressão','A equipe pode definir'],{chips:true}))}
    ${q('Link dos dados ou da planilha','',ffInput('o_drive','https://…','url'))}`;
   if(t==='lab')return `<div class="ff-sec-h">${weI('flask')} Pesquisa laboratorial</div>
    ${q('Tipo de estudo','',ffRadio('l_type',['In vitro','Ex vivo','In vivo (animais)','In situ'],{chips:true}),{req:true})}
    ${q('Os experimentos já foram realizados?','',ffRadio('l_done',['Sim, concluídos','Em andamento','Ainda não'],{chips:true}),{req:true})}
    ${ffv('l_done')&&ffv('l_done')!=='Sim, concluídos'?q('Prazo previsto para concluir os experimentos','',ffInput('l_deadline','','date')):''}
    ${q('Grupos experimentais e tamanho da amostra','Ex.: 4 grupos com 10 corpos de prova cada.',ffText('l_groups','',3),{req:true})}
    ${q('Variáveis e testes realizados','Ex.: resistência de união por microtração, rugosidade, MEV.',ffText('l_tests','',3))}
    ${q('Aprovação ética','',ffRadio('l_ethics',['Aprovado na CEUA (animais)','Aprovado no CEP (material humano)','Não se aplica','Ainda precisa ser submetido']),{req:true,ask:'ceua'})}
    ${q('Link com dados, fotos e laudos','',ffInput('l_drive','https://…','url'))}`;
   if(t==='trial')return `<div class="ff-sec-h">${weI('check')} Ensaio clínico</div>
    ${q('Características do ensaio','',ffCheck('t_type',['Randomizado','Controlado','Cego (simples)','Duplo-cego','Boca dividida (split-mouth)','Paralelo','Cruzado (crossover)'],{chips:true}),{req:true})}
    ${q('O ensaio está registrado?','',ffRadio('t_reg',['Sim, no ReBEC','Sim, no ClinicalTrials.gov','Ainda não'],{chips:true}),{req:true,ask:'rebec'})}
    ${(ffv('t_reg')||'').startsWith('Sim')?q('Número do registro','',ffInput('t_regn','Ex.: RBR-xxxxxx')):''}
    ${q('O projeto foi aprovado no CEP?','',ffRadio('t_cep',['Sim, já foi aprovado','Não, ainda precisa ser submetido'],{chips:true}),{req:true,ask:'cep'})}
    ${ffv('t_cep')==='Sim, já foi aprovado'?q('Número do CAAE','',ffInput('t_caae')):''}
    ${q('A coleta de dados foi concluída?','',ffRadio('t_data',['Sim','Em andamento','Ainda não'],{chips:true}),{req:true})}
    ${q('Os TCLEs foram coletados e assinados?','',ffRadio('t_tcle',['Sim','Em andamento','Ainda não'],{chips:true}),{ask:'tcle'})}
    ${q('Grupos, amostra e desfechos','Desfecho primário, desfechos secundários e tempos de avaliação.',ffText('t_outcomes','Ex.: 2 grupos de 20 pacientes; desfecho primário: dor pós-operatória (EVA) em 24 h, 48 h e 7 dias…',4),{req:true})}
    ${q('Link com dados e documentos','',ffInput('t_drive','https://…','url'))}`;
   if(t==='meta')return `<div class="ff-sec-h">${weI('chart')} Revisão sistemática com meta-análise</div>
    ${q('Pergunta de pesquisa (PICO)','Preencha cada elemento da pergunta.',`<div class="ff-pico">${[['m_p','P · População'],['m_i','I · Intervenção'],['m_c','C · Comparação'],['m_o','O · Desfecho']].map(([k,l])=>`<label><span>${l}</span>${ffInput(k)}</label>`).join('')}</div>`,{req:true,ask:'pico'})}
    ${q('O protocolo está registrado no PROSPERO?','',ffRadio('m_prospero',['Sim','Não, mas desejo registrar','Não é necessário'],{chips:true}),{req:true,ask:'prospero'})}
    ${ffv('m_prospero')==='Sim'?q('Número do registro','',ffInput('m_prospero_n','CRD…')):''}
    ${q('Desfechos que deverão entrar na meta-análise','',ffText('m_outcomes','',2),{req:true})}
    ${q('Avaliação do risco de viés','',ffCheck('m_rob',['RoB 2 (ensaios randomizados)','ROBINS-I (não randomizados)','Newcastle-Ottawa (observacionais)','A equipe pode definir'],{chips:true}))}
    ${q('Deseja avaliar a certeza da evidência (GRADE)?','',ffRadio('m_grade',['Sim','Não','A equipe pode definir'],{chips:true}))}
    ${q('Software preferido','',ffRadio('m_soft',['RevMan','R (meta / metafor)','Stata','Indiferente'],{chips:true}))}`;
  }
  if(id==='structure'){
   const tp=ffArr('topics');
   return `
   ${q('Como deseja tratar os elementos de agradecimentos, dedicatória e epígrafe?','Esses componentes são opcionais e podem ser personalizados ou mantidos genéricos, conforme a sua preferência.',ffRadio('pre',[['now','Quero escrevê-los agora'],['generic','Deixar genéricos para a equipe redigir'],['later','Incluir depois'],['none','Não incluir']],{cols:2}),{req:true,ask:'pre'})}
   ${ffv('pre')==='now'?`<div class="ff-sub">${[['pre_ded','Dedicatória','Ex.: Aos meus pais, por todo o apoio…'],['pre_thanks','Agradecimentos','Ex.: Agradeço à minha orientadora…'],['pre_epi','Epígrafe','Citação e autor']].map(([k,l,ph])=>`<label class="ff-subf"><span>${l}</span>${ffText(k,ph,2)}</label>`).join('')}</div>`:''}
   ${q('Selecione os tópicos obrigatórios para o trabalho','Se você tem o modelo fornecido pela faculdade, marque “Seguir o modelo da faculdade (pular)”. Se nenhum modelo foi fornecido, indique quais tópicos devem estar no trabalho.',ffCheck('topics',FF_TOPICS.map(([v,l])=>[v,l,v==='conclusion'||v==='final'?FF_KB.conclusao[1]:null]),{cols:2}),{req:true,ask:'conclusao'})}
   ${tp.includes('conclusion')&&tp.includes('final')?`<div class="hint amber">${weI('info')} Você marcou conclusão e considerações finais. Normalmente o trabalho tem apenas uma delas.</div>`:''}
   ${ffHasTopic('intro')?q('Informe as preferências para a sua Introdução','Se você tem o modelo da faculdade, marque “Seguir o modelo da faculdade (pular)”. Caso contrário, escolha como a introdução deve ser.',ffRadio('intro_pref',[['model','Seguir o modelo da faculdade (pular)'],['short','Quero uma introdução objetiva e curta, apresentando o tema e o objetivo'],['long','Quero uma introdução mais extensa, com tema, problema, hipótese, justificativa e objetivo'],['method','Quero uma introdução que contenha também a metodologia']]),{req:true,ask:'intro'}):''}
   ${q('Como será o Desenvolvimento?','',ffRadio('dev_struct',[['continuous','Desenvolvimento contínuo, sem capítulos'],['chapters','Desenvolvimento com capítulos e/ou subcapítulos']],{cols:2}),{req:true,ask:'desenv'})}
   ${ffv('dev_struct')==='chapters'?`<div class="ff-sub"><label class="ff-subf"><span>Sugestão de capítulos (opcional)</span>${ffText('dev_chapters','Ex.: 2.1 Etiologia do sorriso gengival; 2.2 Opções de tratamento…',3)}</label></div>`:''}
   ${q('Informe as preferências para o seu Desenvolvimento','A maior parte dos trabalhos acadêmicos da área da saúde são revisões da literatura, por isso estas opções consideram esse tipo de pesquisa. Se o seu trabalho não for uma revisão e não usar referencial teórico em nenhum tópico, escolha “Outro”.<br><a class="ff-link" href="https://doc.clickup.com/9017138254/d/h/8cqd72e-5517/5ea37be2d368fc7" target="_blank" rel="noopener">📑 Leia o guia com exemplos de cada tipo de parágrafo</a>',ffRadio('dev_para',FF_PARAS.map(([v,l,d])=>[v,l,d,v==='outro'?null:v]),{cols:2}),{req:true})}
   ${ffv('dev_para')==='outro'?`<div class="ff-sub"><label class="ff-subf"><span>Descreva como deseja o desenvolvimento</span>${ffText('dev_para_other','',2)}</label></div>`:''}`;
  }
  if(id==='results'){
   const has=ffHasTopic('results');
   return `${!has?`<div class="hint">${weI('info')} Você não marcou <b>Resultados</b> nos tópicos do trabalho. Se quiser, pule as duas primeiras perguntas desta etapa.</div>`:''}
   ${q('Como deseja o tópico de Resultados?','Escolha a forma de apresentação. Você pode combinar opções.',ffCheck('res_fmt',[['text','Resultados apenas com texto'],['tables','Resultados com tabelas',FF_KB.quadro[1]],['both','Resultados com quadros e tabelas',FF_KB.quadro[1]],['frames','Resultados com quadros',FF_KB.quadro[1]],['figs','Acrescentar gráficos e demais figuras'],['other','Outro'],['none','Meu trabalho não tem Resultados']],{cols:2}),{req:has,ask:'quadro'})}
   ${ffArr('res_fmt').includes('other')?`<div class="ff-sub"><label class="ff-subf"><span>Descreva o formato desejado</span>${ffText('res_fmt_other','',2)}</label></div>`:''}
   ${ffArr('res_fmt').includes('none')?'':q('Informe as preferências para os seus Resultados','Descreva os cenários que você imaginou. Um cenário é a análise de um aspecto do tema. Ex.: “Comparar a eficácia da rinoplastia em relação à rinomodelação, por meio de um gráfico de pizza”. Um dos cenários mais importantes e comuns é “Avaliar a síntese dos resultados dos estudos selecionados por meio de uma tabela”, com objetivo, metodologia, resultados e conclusão de cada estudo.',`${ffText('res_scen','Cenário 1: …\nCenário 2: …',4)}<div class="ff-chips-add"><span>Adicionar exemplo:</span><button type="button" data-ff="scen" data-v="Avaliar a síntese dos resultados dos estudos selecionados por meio de uma tabela (objetivo, metodologia, resultados e conclusão de cada estudo).">${weI('plus')} Tabela-síntese dos estudos</button><button type="button" data-ff="scen" data-v="Apresentar a distribuição dos estudos por ano e país de publicação em um gráfico de barras.">${weI('plus')} Estudos por ano e país</button><button type="button" data-ff="scen" data-v="Comparar os desfechos entre as intervenções em um quadro comparativo.">${weI('plus')} Quadro comparativo</button></div>`,{req:has,ask:'cenario'})}
   ${q('Você deseja utilizar algum elemento gráfico?','Elementos gráficos ajudam a ilustrar o tema e a apresentar os resultados. Escolha o que deve aparecer ao longo do trabalho.',ffRadio('graphics',[['figs','Desejo figuras, imagens ou gravuras'],['data','Desejo tabelas, quadros ou gráficos que apresentem os resultados da pesquisa'],['both','Desejo ambos: figuras/gravuras e tabelas/gráficos'],['none','Não desejo elementos gráficos']]),{req:true})}`;
  }
  if(id==='biblio'){
   const sug=ffRefSuggest(),cut=ffCutSuggest(),dbs=ffDbSuggest();
   return `
   ${q('Quantas referências/artigos você quer selecionar?','O número informado será seguido rigorosamente durante a elaboração do trabalho. Leve em consideração a quantidade de páginas escolhida.',`${sug?`<div class="ff-ai-sug">${weI('ai')}<span><b>Sugestão do Mark:</b> ${sug.txt}${sug.extra}</span><button type="button" class="btn small light" data-ff="use-ref" data-v="${esc(sug.pick)}">Usar ${esc(sug.pick.toLowerCase())}</button></div>`:''}${ffRadio('refs',FF_REFS,{chips:true})}${ffv('refs')==='Outro'?`<div class="ff-sub">${ffInput('refs_other','Quantidade desejada','number')}</div>`:''}`,{req:true,ask:'refs'})}
   ${q('Qual recorte cronológico deseja aplicar?','O recorte cronológico é o período de publicação dos estudos usados no trabalho. Em revisões de literatura, recomenda-se usar artigos mais recentes, dos últimos 5 anos; em revisões sistemáticas, a abrangência costuma ser de 10 a 15 anos.',`<div class="ff-ai-sug">${weI('ai')}<span><b>Para ${esc(r||'o seu tipo de pesquisa')}:</b> ${esc(cut.replace('Utilizar estudos','estudos'))}.</span><button type="button" class="btn small light" data-ff="use-cut" data-v="${esc(cut)}">Usar sugestão</button></div>${ffRadio('cut',['Utilizar estudos dos últimos 5 anos','Utilizar estudos dos últimos 10 anos','Utilizar estudos dos últimos 15 anos','Utilizar estudos de qualquer época','Outro'],{cols:2})}${ffv('cut')==='Outro'?`<div class="ff-sub">${ffInput('cut_other','Ex.: de 2010 a 2025')}</div>`:''}`,{req:true,ask:'recorte'})}
   ${q('Selecione as bases de dados em que os artigos devem ser coletados','Veja as principais bases de dados em saúde neste <a class="ff-link" href="https://blog.miotec.com.br/bases-de-dados-em-saude/" target="_blank" rel="noopener">guia</a>. <b>Esta é apenas uma sugestão de ordem de busca:</b> se encontrarmos a quantidade definida no PubMed, por exemplo, não usaremos as demais bases.',`<div class="ff-ai-sug">${weI('ai')}<span><b>Sugestão para ${esc(ffv('area')||'sua área')}:</b> ${dbs.join(', ')}.</span><button type="button" class="btn small light" data-ff="use-db">Usar sugestão</button></div>${ffCheck('dbs',[...FF_DB.map(([v,t])=>[v,v,t,v==='PubMed'?'pubmed':v==='PEDro'?'pedro':null]),['Outras','Outras (digitar)']],{cols:2})}${ffArr('dbs').includes('Outras')?`<div class="ff-sub">${ffInput('dbs_other','Ex.: Cochrane Library, SciELO, LILACS')}</div>`:''}`,{req:true,ask:'bases'})}
   ${q('Descreva as características dos estudos que deseja incluir','Se esta seção não for detalhada, o redator ficará livre para selecionar os estudos que julgar mais interessantes (artigos, teses, dissertações, livros e outros documentos). Seja específico: se quiser artigos em português e em inglês, informe uma estimativa de proporção (ex.: metade em cada idioma). Isso vale também para o tipo de pesquisa. Essas informações definirão os critérios de inclusão e exclusão e guiarão a seleção da bibliografia.',`
    <div class="ff-filters">
     <div><span class="ff-fl">Idiomas</span>${ffCheck('f_lang',['Português','Inglês','Espanhol'],{chips:true})}</div>
     ${ffArr('f_lang').length>1?`<div><span class="ff-fl">Proporção entre idiomas</span>${ffRadio('f_prop',['Metade em cada idioma','Maioria em português','Maioria em inglês','Indiferente'],{chips:true})}</div>`:''}
     <div><span class="ff-fl">Tipos de estudo</span>${ffCheck('f_types',['Ensaio clínico','Ensaio clínico randomizado','Revisão sistemática','Meta-análise','Revisão de literatura','Estudo observacional','Relato de caso','Estudo in vitro','Diretrizes e consensos'],{chips:true})}</div>
     <div><span class="ff-fl">Espécie</span>${ffCheck('f_species',['Seres humanos','Animais'],{chips:true})}</div>
     <div><span class="ff-fl">Sexo</span>${ffCheck('f_sex',['Feminino','Masculino','Ambos'],{chips:true})}</div>
     <div><span class="ff-fl">Faixa etária</span>${ffCheck('f_age',['Crianças (0–12 anos)','Adolescentes (13–18 anos)','Adultos (19–64 anos)','Idosos (65+ anos)','Todas as idades'],{chips:true})}</div>
     <div><span class="ff-fl">Tipos de documento</span>${ffCheck('f_docs',['Somente artigos de periódicos','Aceitar teses e dissertações','Aceitar livros e capítulos','Não incluir monografias e TCCs','Somente com texto completo gratuito'],{chips:true})}</div>
    </div>
    <label class="ff-subf" style="margin-top:10px"><span>Detalhes adicionais</span>${ffText('f_desc','Ex.: Quero artigos publicados em português e em inglês, do tipo revisão sistemática, estudo clínico ou pesquisa qualitativa. Não quero monografias ou TCCs, apenas artigos de revistas.',3)}</label>`)}`;
  }
  if(id==='format'){
   const ack='<b>Observação:</b> caso não seja fornecido nenhum modelo ou normatização, o trabalho contratado será feito conforme a formatação indicada neste formulário. Se depois for enviado um novo modelo para adequação (com outra norma ou particularidades da instituição), será cobrada uma taxa extra de adequação, a ser acordada entre as partes.';
   return `
   ${q('Você possui algum modelo ou norma fornecido pela faculdade?',ack,ffRadio('has_model',[['yes','Sim, vou adicionar em “Anexos” abaixo'],['no','Não, a formatação é livre com base na opção que escolherei a seguir']]),{req:true,ask:'modelo'})}
   ${ffv('has_model')==='no'?q('Escolha a formatação para o seu trabalho',ack,ffRadio('rules',FF_FORMATS.map(([v,d])=>[v,v,d,v==='Outro'?null:v.toLowerCase()]),{cols:2}),{req:true}):''}
   ${ffv('has_model')==='no'&&ffv('rules')==='Outro'?`<div class="ff-sub">${ffInput('rules_other','Qual norma?')}</div>`:''}
   ${q('Anexos','Envie modelos, normas e materiais auxiliares que possam ser considerados na elaboração do trabalho.'+(ffv('has_model')==='yes'?' <b>Inclua aqui o modelo da faculdade.</b>':''),`<div class="dropzone" id="dropzone"><div>${ic('paperclip','lg')}</div><b>Arraste arquivos ou clique para escolher</b><div class="muted small">PDF, DOC, DOCX, imagens e planilhas.</div><button type="button" class="btn light small" data-action="pick-form-file" style="margin-top:12px">Escolher arquivos</button><input type="file" id="form-files" hidden multiple accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.xlsx"></div><div id="form-files-list" style="margin-top:10px">${S.files.map(f=>fileChip(f,true)).join('')}</div>`,{req:ffv('has_model')==='yes'})}
   ${q('Orientador(a) e banca','Informe o nome completo, a titulação e a cidade (se houver). Se não for informado, esse campo ficará em branco no trabalho.',ffText('advisor','Ex.: Orientadora: Profa. Dra. Maria Souza (Salvador/BA). Banca: Prof. Me. João Lima…',3))}
   ${q('Observações gerais','Se houver alguma informação relevante que não foi abordada no formulário, inclua aqui. Qualquer detalhe que ajude o redator a entender melhor as suas necessidades é bem-vindo.',ffText('notes','',3))}`;
  }
  if(id==='feedback'){
   const wa='https://wa.me/?text='+encodeURIComponent(`Olá! Estou fazendo meu trabalho acadêmico com a Fullmark e recomendo muito. Se precisar de ajuda com TCC, artigo ou revisão, fale com eles e diga que foi indicação de ${S.form.name||S.profile.name} (protocolo ${PROTOCOL}).`);
   return `
   ${q('De 0 a 10, como você avalia este formulário?','',ffScale('rate_form'),{req:true})}
   ${q('De 0 a 10, como você avalia todo o nosso atendimento até agora?','',ffScale('rate_service'),{req:true})}
   ${q('Quer ganhar um desconto?','A cada indicação fechada, você recebe uma comissão de 10% proporcional ao valor fechado, que pode ser abatida do valor restante da sua demanda ou depositada em sua conta. Se o seu colega pedir um orçamento, mas não quiser continuar, você ainda ganha 1% de desconto! A condição é cumulativa até atingir 50% do valor total da demanda contratada. Depois disso, as comissões passam a ser pagas em uma porcentagem fixa de 7% do valor fechado com a indicação.',`${ffRadio('referral',[['yes','Conheço alguém que também precisa de ajuda e vou indicar'],['later','No momento, não conheço ninguém que precise dos serviços, mas indicarei se souber']])}${ffv('referral')==='yes'?`<div class="ff-ref"><div><b>Obrigado! Envie a mensagem pronta para quem você vai indicar:</b><p>“Olá! Estou fazendo meu trabalho acadêmico com a Fullmark e recomendo muito. Diga que foi indicação de ${esc(S.form.name||S.profile.name)} (protocolo ${PROTOCOL}).”</p></div><a class="btn" href="${wa}" target="_blank" rel="noopener">${weI('comment')} Enviar pelo WhatsApp</a></div>`:''}`,{req:true,ask:'indicacao'})}
   ${q('Deseja receber promoções, notícias e conteúdos inéditos por e-mail?','',ffRadio('newsletter',['Sim','Não'],{chips:true}),{req:true})}`;
  }
  if(id==='review')return ffReviewHtml(true)+`<div class="ff-final"><div class="hint amber">${weI('info')} <b>Antes de enviar:</b> revise cada resposta acima e use “Editar” para atualizar o que for necessário. Depois do envio, você poderá editar a ficha por até 24 horas, enquanto o briefing não for aprovado.</div><label class="fx-check"><input type="checkbox" id="ff-confirm" ${S.ffConfirm?'checked':''}> Revisei todas as respostas e confirmo o envio vinculado ao protocolo <b>${esc(ffv('protocol')||'—')}</b>.</label></div>`;
  return '';
}

/* ---------------- Resumo das respostas ---------------- */
function ffLabel(key,v){
  if(key==='protocol')return String(v).trim().toUpperCase();
  if(/deadline$/.test(key)&&/^\d{4}-\d{2}-\d{2}$/.test(v))return v.split('-').reverse().join('/');
  const maps={pre:{now:'Escrever agora',generic:'Genéricos (equipe redige)',later:'Incluir depois',none:'Não incluir'},intro_pref:{model:'Seguir o modelo da faculdade',short:'Objetiva e curta',long:'Extensa (tema, problema, hipótese, justificativa e objetivo)',method:'Com metodologia'},dev_struct:{continuous:'Contínuo, sem capítulos',chapters:'Com capítulos e/ou subcapítulos'},graphics:{figs:'Figuras, imagens ou gravuras',data:'Tabelas, quadros ou gráficos',both:'Ambos',none:'Nenhum'},has_model:{yes:'Sim, enviado em anexos',no:'Não; formatação livre'},referral:{yes:'Vou indicar alguém',later:'Indicarei se souber de alguém'}};
  const lists={topics:FF_TOPICS,res_fmt:[['text','Apenas texto'],['tables','Tabelas'],['both','Quadros e tabelas'],['frames','Quadros'],['figs','Gráficos e figuras'],['other','Outro'],['none','Sem Resultados']],dev_para:FF_PARAS.map(x=>[x[0],x[1]])};
  if(Array.isArray(v)){const L=lists[key];return v.map(x=>L?(L.find(y=>y[0]===x)?.[1]||x):x).join(', ')}
  if(maps[key]?.[v])return maps[key][v];
  if(lists[key])return lists[key].find(y=>y[0]===v)?.[1]||v;
  return v;
}
function ffReviewGroups(){
  const sp=FF_SPECIFIC[ffv('research')];
  const G=[
   ['access','Acesso e identificação',[['protocol','Protocolo'],['name','Nome'],['email','E-mail'],['university','Instituição'],['area','Área'],['level','Nível']]],
   ['work','Trabalho e pesquisa',[['kind','Tipo de trabalho'],['research','Tipo de pesquisa'],['theme','Tema'],['pages','Páginas']]],
   sp?['specific','Detalhes da pesquisa',{case:[['c_done','Caso finalizado e fotografado?'],['c_deadline','Prazo para finalizar'],['c_tcle','TCLE e TALE'],['c_cep','Aprovação no CEP'],['c_caae','CAAE'],['c_cep_where','CEP de submissão'],['c_summary','Resumo do caso'],['c_drive','Pasta com fotos'],['c_image','Uso de imagem']],obs:[['o_design','Delineamento'],['o_data','Coleta de dados'],['o_deadline','Prazo da coleta'],['o_sample','População e amostra'],['o_tool','Instrumento'],['o_cep','CEP'],['o_caae','CAAE'],['o_cep_where','CEP de submissão'],['o_stats','Análise estatística'],['o_drive','Dados']],lab:[['l_type','Tipo de estudo'],['l_done','Experimentos'],['l_deadline','Prazo'],['l_groups','Grupos e amostra'],['l_tests','Variáveis e testes'],['l_ethics','Aprovação ética'],['l_drive','Dados e fotos']],trial:[['t_type','Características'],['t_reg','Registro'],['t_regn','Nº do registro'],['t_cep','CEP'],['t_caae','CAAE'],['t_data','Coleta'],['t_tcle','TCLEs'],['t_outcomes','Grupos e desfechos'],['t_drive','Dados']],meta:[['m_p','População'],['m_i','Intervenção'],['m_c','Comparação'],['m_o','Desfecho'],['m_prospero','PROSPERO'],['m_prospero_n','Nº PROSPERO'],['m_outcomes','Desfechos da meta-análise'],['m_rob','Risco de viés'],['m_grade','GRADE'],['m_soft','Software']]}[sp]]:null,
   ['structure','Estrutura do trabalho',[['pre','Agradecimentos, dedicatória e epígrafe'],['pre_ded','Dedicatória'],['pre_thanks','Agradecimentos'],['pre_epi','Epígrafe'],['topics','Tópicos obrigatórios'],['intro_pref','Introdução'],['dev_struct','Desenvolvimento'],['dev_chapters','Capítulos sugeridos'],['dev_para','Tipo de parágrafo'],['dev_para_other','Outro (desenvolvimento)']]],
   ['results','Resultados e elementos gráficos',[['res_fmt','Formato dos Resultados'],['res_fmt_other','Outro formato'],['res_scen','Cenários'],['graphics','Elementos gráficos']]],
   ['biblio','Pesquisa bibliográfica',[['refs','Referências'],['refs_other','Quantidade (outro)'],['cut','Recorte cronológico'],['cut_other','Recorte (outro)'],['dbs','Bases de dados'],['dbs_other','Outras bases'],['f_lang','Idiomas'],['f_prop','Proporção'],['f_types','Tipos de estudo'],['f_species','Espécie'],['f_sex','Sexo'],['f_age','Faixa etária'],['f_docs','Documentos'],['f_desc','Detalhes']]],
   ['format','Formatação e anexos',[['has_model','Modelo da faculdade'],['rules','Formatação'],['rules_other','Outra norma'],['advisor','Orientador(a) e banca'],['notes','Observações gerais']]],
   ['feedback','Avaliação',[['rate_form','Nota do formulário'],['rate_service','Nota do atendimento'],['referral','Indicação'],['newsletter','Receber e-mails']]]
  ].filter(Boolean);
  return G;
}
function ffReviewHtml(editable){
  const steps=ffSteps().map(s=>s.id);
  return `<div class="ff-review">${ffReviewGroups().map(([id,title,rows])=>{const vals=rows.map(([k,l])=>{const v=ffv(k);const empty=v==null||v===''||(Array.isArray(v)&&!v.length);return empty?'':`<div class="ff-rv"><span>${l}</span><b>${esc(ffLabel(k,v))}</b></div>`}).join('');
    return `<section class="ff-rg"><div class="ff-rg-h"><b>${title}</b>${editable?`<button type="button" class="link-btn" data-ff="goto" data-v="${steps.indexOf(id)}">${weI('track')} Editar</button>`:''}</div>${vals||'<p class="muted small">Sem respostas.</p>'}${id==='format'&&S.files.length?`<div class="ff-rv"><span>Anexos</span><b>${S.files.map(f=>esc(f.name)).join(', ')}</b></div>`:''}</section>`}).join('')}</div>`;
}

/* ---------------- Validação ---------------- */
function ffValidate(id){
  const need=(k,msg)=>{const v=ffv(k);if(v==null||v===''||(Array.isArray(v)&&!v.length)){ffErr(k,msg);return false}return true};
  const sp=FF_SPECIFIC[ffv('research')];
  if(id==='access'){if(!ffv('protocol'))return ffErr('protocol','Informe o protocolo enviado pela equipe.');if(!ffProtoOk())return ffErr('protocol','Protocolo não encontrado. Confira o código enviado pela equipe Fullmark.');if(!need('name','Preencha seu nome completo.'))return false;if(!/^\S+@\S+\.\S+$/.test(ffv('email')||''))return ffErr('email','Informe um e-mail válido.');return need('university','Informe a instituição.')&&need('area','Selecione a área.')&&need('level','Selecione o nível do curso.')}
  if(id==='work')return need('kind','Selecione o tipo de trabalho.')&&need('research','Selecione o tipo de pesquisa.')&&need('theme','Descreva o tema.')&&(ffPagesN()>0||ffErr('pages','Informe a quantidade de páginas.'));
  if(id==='specific'){
    const req={case:['c_done','c_tcle','c_cep','c_summary'],obs:['o_design','o_data','o_sample','o_cep'],lab:['l_type','l_done','l_groups','l_ethics'],trial:['t_type','t_reg','t_cep','t_data','t_outcomes'],meta:['m_p','m_i','m_c','m_o','m_prospero','m_outcomes']}[sp]||[];
    for(const k of req)if(!need(k,'Responda esta pergunta para continuar.'))return false;
    if(sp==='case'&&ffv('c_done')!=='Sim, finalizado e fotografado'&&!need('c_deadline','Informe o prazo previsto para finalizar o caso.'))return false;
    if(sp==='case'&&ffv('c_cep')==='Não, ainda precisa ser submetido'&&!need('c_cep_where','Indique em qual CEP o trabalho será submetido.'))return false;
    return true;
  }
  if(id==='structure'){if(!need('pre','Escolha como tratar os elementos pré-textuais.')||!need('topics','Selecione ao menos um tópico.'))return false;if(ffHasTopic('intro')&&!need('intro_pref','Informe a preferência para a introdução.'))return false;return need('dev_struct','Escolha como será o desenvolvimento.')&&need('dev_para','Escolha o tipo de parágrafo do desenvolvimento.')}
  if(id==='results'){if(ffHasTopic('results')&&!need('res_fmt','Escolha o formato dos Resultados.'))return false;if(ffHasTopic('results')&&!ffArr('res_fmt').includes('none')&&!need('res_scen','Descreva ao menos um cenário de resultados.'))return false;return need('graphics','Indique se deseja elementos gráficos.')}
  if(id==='biblio'){if(!need('refs','Escolha a quantidade de referências.'))return false;if(ffv('refs')==='Outro'&&!need('refs_other','Informe a quantidade.'))return false;return need('cut','Escolha o recorte cronológico.')&&need('dbs','Selecione ao menos uma base de dados.')}
  if(id==='format'){if(!need('has_model','Informe se possui modelo da faculdade.'))return false;if(ffv('has_model')==='no'&&!need('rules','Escolha a formatação.'))return false;if(ffv('has_model')==='yes'&&!S.files.length)return ffErr('has_model','Anexe o modelo da faculdade em “Anexos”.');return true}
  if(id==='feedback')return need('rate_form','Avalie o formulário.')&&need('rate_service','Avalie o atendimento.')&&need('referral','Responda sobre a indicação.')&&need('newsletter','Responda sobre os e-mails.');
  if(id==='review'){if(!document.getElementById('ff-confirm')?.checked){toast('Confirme que revisou todas as respostas.','error');return false}return true}
  return true;
}
function ffErr(k,msg){toast(msg,'error');const el=document.getElementById('f-'+k)||document.querySelector(`[data-ff-r="${k}"],[data-ff-c="${k}"],[data-ff-sel="${k}"]`);const box=el?.closest('.ff-q');if(box){box.classList.remove('err');void box.offsetWidth;box.classList.add('err');box.scrollIntoView({behavior:'smooth',block:'center'})}el?.focus?.({preventScroll:true});return false}

/* ---------------- Página ---------------- */
function ffSide(id){
  const keys=FF_STEP_KB[id]||[];const log=(S.ffChat||[]).slice(-6);
  const tips={access:'Seu protocolo é a chave que liga esta ficha à sua demanda. Use o mesmo código em todos os envios.',work:'Uma boa delimitação do tema indica população, contexto e desfecho. Pode ser provisória.',specific:'Quanto mais detalhes sobre o seu caso ou coleta, mais fiel será o briefing.',structure:'Na dúvida sobre os parágrafos, pergunte ao Mark: ele mostra exemplos de cada tipo.',results:'Pense em cada cenário como uma pergunta que seus resultados vão responder.',biblio:'As bases são uma ordem de busca: se a quantidade definida for atingida na primeira, as demais não serão usadas.',format:'Se a faculdade tem modelo, enviá-lo agora evita taxas de adequação depois.',feedback:'Sua avaliação nos ajuda a melhorar o atendimento.',review:'Revise com calma. Você pode editar qualquer etapa antes de enviar.'};
  return `<aside class="panel panel-pad ff-side"><div class="panel-head"><h2>O Mark ajuda você</h2>${robot(true)}</div><div class="hint"><b>Dica desta etapa</b><div style="margin-top:4px">${tips[id]||''}</div></div>
   ${keys.length?`<div class="ff-side-h">Perguntas rápidas</div><div class="ff-side-q">${keys.map(k=>`<button type="button" data-ff="ask" data-v="${k}">${weI('ai')} ${esc(FF_KB[k][0])}</button>`).join('')}</div>`:''}
   <div class="ff-chat" id="ff-chat">${log.map(m=>`<div class="message mine"><div class="bubble">${esc(m.q)}</div></div><div class="message"><span class="robot mini">${robot()}</span><div class="bubble">${esc(m.a)}</div></div>`).join('')}</div>
   <div class="chat-compose ff-ask"><input id="ff-ask-in" placeholder="Pergunte sobre qualquer campo…" onkeydown="if(event.key==='Enter'){event.preventDefault();this.nextElementSibling.click()}"><button type="button" class="btn small" data-ff="ask-free">${weI('ai')}</button></div>
  </aside>`;
}
function form(){
  if(S.sent&&!S.editing){
    return `${pageHeader('Ficha de produção','Ficha enviada',S.briefApproved?'As informações foram consolidadas após a aprovação do briefing.':'Consulte as informações enviadas e o prazo de edição.')}<div class="panel panel-pad"><div class="panel-head"><h2>Respostas registradas</h2>${pill(S.briefApproved?'Bloqueada após briefing aprovado':canEdit()?'Edição disponível: '+remainText():'Período de edição encerrado',canEdit()?'green':'gray')}</div><div class="hint ${S.briefApproved?'':'amber'}">${S.briefApproved?'O briefing foi aprovado. Para manter a rastreabilidade, a ficha não pode mais ser alterada. Novas necessidades devem ser enviadas ao suporte.':canEdit()?'Você pode editar a ficha por até 24 horas após o envio, enquanto o briefing não for aprovado.':'A janela de 24 horas foi encerrada. Envie uma solicitação ao suporte para avaliar alterações.'}</div><div style="margin-top:16px">${ffReviewHtml(false)}</div><div class="doc-actions" style="margin-top:20px">${canEdit()?`<button class="btn" data-action="edit-form">${ic('edit','sm')} Editar respostas</button>`:''}<button class="btn light" data-page="support">${ic('headset','sm')} Pedir orientação</button></div></div>`;
  }
  const steps=ffSteps();S.formStep=Math.min(Math.max(0,S.formStep||0),steps.length-1);const st=steps[S.formStep];const last=S.formStep===steps.length-1;
  return `${pageHeader(S.sent?'Edição da ficha':'Etapa inicial','Ficha de produção',S.sent?'Atualize os dados antes do bloqueio definitivo.':'Responda com calma: estas informações orientam todo o seu trabalho.')}
  <div class="ff-grid"><div class="panel ff-main">
   <div class="ff-stepper">${steps.map((s,i)=>`<button type="button" class="${i<S.formStep?'done':i===S.formStep?'cur':''}" data-ff="goto" data-v="${i}" ${i>S.formStep&&!S.ffMax?.[i]?'disabled':''} title="${esc(s.title)}"><i>${i<S.formStep?weI('check'):i+1}</i><span>${esc(s.title)}</span></button>`).join('')}</div>
   <form id="ff-form" class="ff-body" novalidate>
    <div class="wizard-head"><div><div class="kicker">Etapa ${S.formStep+1} de ${steps.length}</div><h2>${esc(st.title)}</h2><p class="ff-stsub">${esc(st.sub||'')}</p></div>${pill(S.sent?'Editando ficha':'Rascunho salvo','blue')}</div>
    ${ffStepBody(st.id)}
    <div class="wizard-actions"><button type="button" class="btn light" data-ff="back" ${S.formStep===0?'disabled':''}>Voltar</button><button type="submit" class="btn ${last?'fx-ok':''}">${last?(S.sent?'Salvar alterações':'Enviar ficha de produção'):'Continuar'} ${ic(last?'send':'external','sm')}</button></div>
   </form></div>${ffSide(st.id)}</div>`;
}
function ffAsk(k,free){
  let q,a;
  if(free){q=document.getElementById('ff-ask-in')?.value.trim();if(!q)return;const ql=q.toLowerCase();const hit=Object.entries(FF_KB).find(([key,[t]])=>ql.includes(key.replace('-',' '))||t.toLowerCase().split(/\W+/).filter(w=>w.length>5).some(w=>ql.includes(w)));a=hit?hit[1][1]:markAnswer(q)}
  else{[q,a]=FF_KB[k]||['Dúvida','Fale com o suporte para orientações específicas.']}
  S.ffChat ||= [];S.ffChat.push({q,a});S.ffChat=S.ffChat.slice(-10);save();
  const box=document.getElementById('ff-chat');if(!box)return;
  box.insertAdjacentHTML('beforeend',`<div class="message mine"><div class="bubble">${esc(q)}</div></div><div class="message ff-typing"><span class="robot mini">${robot()}</span><div class="bubble"><span class="typing-bubble"><i></i><i></i><i></i></span></div></div>`);
  const inp=document.getElementById('ff-ask-in');if(inp&&free)inp.value='';
  box.lastElementChild.scrollIntoView({block:'nearest',behavior:'smooth'});
  setTimeout(()=>{box.querySelector('.ff-typing')?.remove();box.insertAdjacentHTML('beforeend',`<div class="message"><span class="robot mini">${robot()}</span><div class="bubble">${esc(a)}</div></div>`);box.lastElementChild.scrollIntoView({block:'nearest',behavior:'smooth'})},600);
}
async function ffSubmit(){
  const edit=S.sent;
  modOpen({kind:'simple',title:edit?'Salvando ficha':'Salvando ficha',html:`<div class="success-panel"><span class="spinner"></span><h3>${edit?'Salvando suas alterações…':'Salvando sua ficha…'}</h3><p class="muted small">Registrando somente neste navegador; não há envio para a equipe.</p><div class="loading-line"><i></i></div></div>`,footer:''});
  const {cpf,phone,whatsapp,...formSafe}=S.form;
  const payload={event:edit?'production_form.updated':'production_form.submitted',clientProtocol:String(ffv('protocol')).trim().toUpperCase(),form:formSafe,attachments:S.files.map(x=>({id:x.id,name:x.name,size:x.size})),demo:true};
  const out=await Promise.all([forward('/api/events',payload),new Promise(r=>setTimeout(r,450))]);
  if(out[0].status==='error'){closeModal();toast('Não foi possível registrar a simulação local.','error');return}
  if(!edit){S.sent=true;S.submittedAt=new Date().toISOString();log('Ficha salva no protótipo','Dados locais · nenhum redator foi notificado');fxNotify('info','Ficha salva localmente','A equipe não recebeu a ficha; as próximas etapas são demonstrativas.',{page:'journey'})}
  else log('Ficha atualizada no protótipo','Dados locais · nenhum redator foi notificado');
  S.editing=false;S.formStep=0;S.ffConfirm=false;save();
  modOpen({kind:'simple',title:edit?'Alterações salvas localmente':'Ficha salva localmente',html:`<div class="fx-success"><div class="fx-success-ic">${weI('check')}</div><h3>${edit?'Suas alterações foram salvas neste navegador.':'Sua ficha foi salva neste navegador.'}</h3><p>Nenhum redator recebeu ou revisou esses dados. A equipe, os prazos e as próximas etapas ainda não estão conectados a um backend.</p><div class="fx-due"><span>Referência demonstrativa</span><b>${bizday(S.submittedAt)}</b><small>Sem prazo real · protocolo local ${esc(payload.clientProtocol)}</small></div><div class="fx-timeline"><div class="on"><i>${weI('check')}</i><b>Agora</b><span>Salvo neste aparelho</span></div><div class="cur"><i>${weI('track')}</i><b>Próximo passo</b><span>Fluxo de preview, sem envio</span></div><div><i>${weI('file')}</i><b>Depois</b><span>Integração futura da equipe</span></div></div><p class="subtle">O conteúdo permanece neste navegador até você apagar os dados ou importar outro backup.</p></div>`,footer:`<button class="btn white" data-action="modal-close">Fechar</button><button class="btn" data-page="journey">Ver jornada demonstrativa</button>`});
  render();
}

/* ---------------- Eventos ---------------- */
function ffRerender(){if(WE.rendering){setTimeout(ffRerender,0);return}const y=window.scrollY;render();window.scrollTo(0,y)}
document.addEventListener('change',e=>{
  const el=e.target;if(!el.closest?.('#ff-form'))return;
  if(el.matches('[data-ff-r]')){S.form[el.dataset.ffR]=el.value;save();ffRerender();return}
  if(el.matches('[data-ff-c]')){const k=el.dataset.ffC;let a=ffArr(k).slice();
    if(el.checked){a.push(el.value);if(k==='topics'&&el.value==='model')a=['model'];else if(k==='topics')a=a.filter(x=>x!=='model');if(k==='res_fmt'&&el.value==='none')a=['none'];else if(k==='res_fmt')a=a.filter(x=>x!=='none');if(k==='f_sex'&&el.value==='Ambos')a=['Ambos'];else if(k==='f_sex')a=a.filter(x=>x!=='Ambos');if(k==='f_age'&&el.value==='Todas as idades')a=['Todas as idades'];else if(k==='f_age')a=a.filter(x=>x!=='Todas as idades')}
    else a=a.filter(x=>x!==el.value);
    S.form[k]=[...new Set(a)];save();ffRerender();return}
  if(el.matches('[data-ff-sel]')){S.form[el.dataset.ffSel]=el.value;save();ffRerender();return}
  if(el.id==='ff-confirm'){S.ffConfirm=el.checked;save()}
  if(el.id==='f-pages'&&S.form.pages){ffRerender()}
});
document.addEventListener('input',e=>{
  if(e.target.id==='f-protocol'){S.form.protocol=e.target.value.trim().toUpperCase();save();const s=document.getElementById('ff-pstat');if(s){const v=e.target.value.trim();s.className='ff-pstat '+(v?(ffProtoOk()?'ok':'bad'):'');s.innerHTML=v?(ffProtoOk()?weI('check')+' Protocolo confirmado':(v.replace(/\s/g,'').length>=PROTOCOL.length?weI('x')+' Protocolo não encontrado':'')):''}}
});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='ff-form')return;e.preventDefault();
  if(S.sent&&!canEdit()){toast('Ficha bloqueada após a aprovação do briefing ou o fim do prazo.','error');return}
  const steps=ffSteps(),st=steps[S.formStep];
  if(!ffValidate(st.id))return;
  if(S.formStep<steps.length-1){S.ffMax ||= {};S.ffMax[S.formStep+1]=true;S.formStep++;save();render();window.scrollTo({top:0,behavior:'smooth'})}
  else await ffSubmit();
});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-ff]');if(!el)return;
  const a=el.dataset.ff,v=el.dataset.v;
  if(a==='ask'){e.preventDefault();return ffAsk(v)}
  if(a==='ask-free')return ffAsk(null,true);
  if(a==='back'){S.formStep=Math.max(0,S.formStep-1);save();render();window.scrollTo({top:0,behavior:'smooth'});return}
  if(a==='goto'){const i=Number(v);if(i>S.formStep){const steps=ffSteps();for(let j=S.formStep;j<i;j++){S.formStep=j;if(!ffValidate(steps[j].id)){render();return}}}S.formStep=i;S.ffMax ||= {};S.ffMax[i]=true;save();render();window.scrollTo({top:0,behavior:'smooth'});return}
  if(a==='use-ref'){S.form.refs=v;save();return ffRerender()}
  if(a==='use-cut'){S.form.cut=v;save();return ffRerender()}
  if(a==='use-db'){S.form.dbs=[...new Set([...ffArr('dbs'),...ffDbSuggest()])];save();return ffRerender()}
  if(a==='scen'){const cur=(S.form.res_scen||'').trim();const n=(cur.match(/Cenário \d+/g)||[]).length+1;S.form.res_scen=(cur?cur+'\n':'')+`Cenário ${n}: ${v}`;save();return ffRerender()}
});


function render(){
  fxTheme();
  if(WE.paper&&WE.paper.isConnected){try{weSaveNow()}catch(e){}}
  const changed=S.page!==WE.lastRendered;WE.lastRendered=S.page;
  if(S.page!=='editor'&&WE.focus){WE.focus=false;document.body.classList.remove('we-focus-on')}
  document.getElementById('we-bubble')?.classList.remove('on');
  WE.rendering=true;try{renderBase()}finally{WE.rendering=false}
  if(S.logged&&changed){const c=document.querySelector('.content');if(c){c.classList.add('page-in');setTimeout(()=>c.classList.remove('page-in'),800)}}
  if(S.logged&&S.page==='editor')weMount();else WE.paper=null;
}

render();
})();
