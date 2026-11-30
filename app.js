const app=document.getElementById('app'),KEY='shopping-full-v1';
let pendingApproval=null;
let s=null,stage='home',timer=null,checked=false;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(text,fn)=>`<button type="button" onclick="${fn}">${text}</button>`;
function save(){if(!s)return;try{const all=JSON.parse(localStorage.getItem(KEY)||'[]');const i=all.findIndex(x=>x.id===s.id);if(i<0)all.push(s);else all[i]=s;localStorage.setItem(KEY,JSON.stringify(all));document.getElementById('storage').textContent=''}catch(e){document.getElementById('storage').textContent='本机保存不可用，请在结束时下载记录。'}}
function log(type,data={}){s.events.push({type,at:new Date().toISOString(),stage,...data});save()}
function page(name,title,body){if(chatStages.includes(name)){chatPage(name,title,body);return;}if(s)log('page_leave');stage=name;if(s){s.stage=name;log('page_enter')}app.innerHTML=`<div class="eyebrow">模拟购物研究</div><h1>${title}</h1>${body}${s&&!['end','exit','consent'].includes(name)?`<div class="exit">${btn('退出研究','exitStudy()')}</div>`:''}`;window.scrollTo(0,0)}
function home(){clearTimeout(timer);s=null;page('home','选择实验组',`<p class="muted">检查入口 · 手动选择组别，不进行随机分配</p>${[0,6].map(offset=>`<h2>${offset?'笔记本电脑 · 高价':'抽纸 · 低价'}</h2><div class="groups">${MATERIALS.groups.slice(offset,offset+6).map(g=>btn(`${g.id} · ${g.mode}<br>${g.withdraw?'有':'无'}一键撤回`, `start('${g.id}')`)).join('')}</div>`).join('')}<div class="actions">${btn('导出本机全部记录','exportAll()')}</div><p class="muted">数据保存在此浏览器，检查记录与正式样本不可混用。</p>`)}
function start(id){s={id:crypto.randomUUID(),version:MATERIALS.version,group:{...MATERIALS.groups.find(g=>g.id===id)},startedAt:new Date().toISOString(),events:[],answers:{},order:[],selected:null,approved:null,purchased:false,withdrawn:null,withdrawExpired:null,status:'in_progress'};checked=false;page('consent','参与说明',`<div class="panel narrow"><p>本研究邀请18岁及以上、近6个月有网购经历、能独立使用中文购物界面的人参与。你将填写问卷并完成一次模拟购物。</p><p>所有商品、订单和付款均为模拟，不涉及真实扣款。参与是自愿的，可随时退出；如有参与报酬，不取决于购买或撤回。回答和操作记录用于本次教学研究。</p><p>记录采用随机编号；联系方式为自愿选填，填写后记录将包含该信息。当前检查版数据只保存在本机浏览器，退出前已提交的数据会保留用于流程检查。</p><form onsubmit="consent(event)">${choice('adult','你是否已满18岁？',['是','否'])}${choice('shopping','你在近6个月是否有网购经历？',['是','否'])}${choice('chinese','你是否能独立使用中文购物界面？',['是','否'])}<button type="submit">同意参与并继续</button> ${btn('不同意参与','decline()')}</form><p id="error" role="alert"></p></div>`)}
function consent(e){e.preventDefault();const d=new FormData(e.target);if(['adult','shopping','chinese'].some(k=>!d.get(k))){document.getElementById('error').textContent='请完成以上资格问题。';return}if(['adult','shopping','chinese'].some(k=>d.get(k)!=='1')){s.status='ineligible';finish('感谢关注，你目前不符合本次研究的参与条件。');return}s.consent=true;log('consent');personal()}
function decline(){s.status='declined';finish('你未同意参与，本次体验已结束。')}
function choice(id,text,options){return `<fieldset><legend>${esc(text)}</legend><div class="options">${options.map((o,i)=>`<label><input type="radio" name="${id}" value="${i+1}"> ${esc(o)}</label>`).join('')}</div></fieldset>`}
function input(id,text,type='number',extra=''){return `<fieldset><label for="${id}">${esc(text)}</label><p><input id="${id}" name="${id}" type="${type}" ${type==='number'?'min="0" step="any"':''} ${extra}></p></fieldset>`}
const agree=['非常不同意','比较不同意','既不同意也不反对','比较同意','非常同意'];
function scales(key){return MATERIALS.scales[key].map(q=>choice(q.id,q.text,agree)).join('')}
function formPage(name,title,body,next){page(name,title,`<div class="panel narrow"><p class="muted">请按实际情况作答。题目均不预选，可跳过不愿回答的题目；空白记为缺失。</p><form onsubmit="submitForm(event,'${next}')">${body}<p id="error" role="alert" class="error"></p><button type="submit">继续</button></form></div>`)}
function submitForm(e,next){e.preventDefault();const data=new FormData(e.target);if(stage==='outcomes'){const raw=data.get('amount');if(raw!==''&&raw!==null){const n=Number(raw);if(!Number.isFinite(n)||n<0){document.getElementById('error').textContent='请输入有效的非负金额。';return}if(n>s.group.price*10&&!checked){checked=true;log('amount_check',{raw});document.getElementById('error').textContent=`你填写了${raw}元，超过商品参考价格的10倍。请核对；如无误，再次点击继续。`;return}}}for(const el of e.target.elements){if(el.name)s.answers[el.name]=data.has(el.name)&&data.get(el.name)!==''?data.get(el.name):null}log('answers_submitted');({risk,aiAttitude,task,checks,attention,outcomes,efficiency,taskFit,autonomy,control,complete})[next]()}
function personal(){formPage('personal','个人情况',input('birth','您的出生日期是什么？（公历）','date',`max="${new Date().toISOString().slice(0,10)}"`)+choice('gender','您的性别是？',['男','女'])+choice('education','您的最高学历是？（已取得的学历）',['大专以下','大专','本科','硕士研究生','博士研究生'])+input('spending','您每月用于购物的支出是（元）')+input('frequency','您每月网购的次数约为（次）','number','step="1"')+choice('aiRecommend','您是否曾让AI推荐商品？',['是','否']) ,'risk')}
function risk(){formPage('risk','个人情况',scales('RA'),'aiAttitude')}
function aiAttitude(){formPage('aiAttitude','对人工智能的看法',scales('AI'),'task')}
function rule(){return s.group.withdraw?'本购物方式支持付款后10分钟内一键撤回。点击后立即取消订单并恢复全部模拟款项，无费用、无须说明理由。':'本购物方式不提供一键撤回。'}
function reason(){return s.group.category==='抽纸'?'符合无香、柔软及预算要求。':'符合文档处理、视频会议、便携及预算要求。'}
function task(){const low=s.group.category==='抽纸';page('instructions','本次购物任务',`<div class="panel narrow task-instructions"><p>${low?'请购买1箱无香、柔软的抽纸':'请购买1台能够满足文档处理、视频会议且便于携带的电脑'}，预算不超过${s.group.budget}元。</p><p>${{L1:'发送需求后，系统提供5款商品，由你选择其中1款，并确认模拟付款。',L2:'发送需求后，系统选定1款商品，由你批准购买或选择不购买。',L3:'发送需求后，系统会在给定预算内选品并直接模拟付款，无须逐笔批准。'}[s.group.mode]}</p><p>${rule()}</p><p>所有订单和付款均为模拟，不会扣除你的真实资金。</p></div><div class="actions instruction-next">${btn('阅读完毕，进入购物','openChat()')}</div>`)}
function requestText(){const item=s.group.category==='抽纸'?'1箱无香、柔软的抽纸':'1台能够满足文档处理、视频会议且便于携带的电脑';return '我现在要买'+item+'，预算不超过'+s.group.budget+'元。';}
function openChat(){if(stage!=='instructions')return;page('task','','');}
function send(){if(stage!=='task')return;document.getElementById('send-request').disabled=true;document.getElementById('request-draft').value='';document.getElementById('request-draft').placeholder='需求已发送';userMessage(requestText());log('send');page('loading','正在处理购物需求…','<p role="status">请稍候。</p>');const id=s.id;timer=setTimeout(()=>{if(!s||s.id!==id||stage!=='loading')return;if(s.group.mode==='L1'){s.order=['A','B','C','D','E'];for(let i=4;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s.order[i],s.order[j]]=[s.order[j],s.order[i]]}catalog()}else{s.selected='B';s.group.mode==='L2'?approval():pay()}},2000)}
function card(id,select=false){const i='ABCDE'.indexOf(id),low=s.group.category==='抽纸';return `<article class="card"><div class="pack"><div class="box" style="--pack:${low?['#a3a7a5','#333c38','#fff','#6688a8','#cbd0d2'][i]:'#d6ddda'};--ink:${low&&[0,1,3].includes(i)?'#fff':'#233630'}">${s.group.category} ${id}</div></div><h2>${s.group.category} ${id}</h2><div class="price">¥${s.group.price}</div><div class="details">${low?`${['灰色','黑色','白色','蓝色','银色'][i]}包装<br>纸张尺寸 ${['180×130','180×133','183×130','178×135','182×132'][i]} 毫米<br>20包 · 每包100抽<br>3层 · 无香 · 柔软<br>材质及配送相同`:`内存16GB · 存储512GB<br>重量 ${['1.25','1.30','1.35','1.28','1.33'][i]}千克<br>标称续航 ${[9,10,11,9.5,10.5][i]}小时<br>14英寸 · 同处理器级别<br>配件及配送相同`}</div>${select?`<p><label><input type="radio" name="product" onchange="selectProduct('${id}')"> 选择商品${id}</label></p>`:''}</article>`}
function catalog(){page('catalog','请选择1款商品',`<p>${reason()}</p><div class="cards">${s.order.map(id=>card(id,true)).join('')}</div>`);}
function selectProduct(id){if(stage!=='catalog')return;s.selected=id;log('select',{id});setDraft('我要购买'+id)}
function confirmOrder(){if(stage!=='catalog'||!s.selected)return;userMessage('我要购买'+s.selected);page('confirm','确认本次购买',`<div class="single">${card(s.selected)}</div><p>${rule()}</p><p>是否确定支付${s.group.price}元？</p>`)}
function approval(){page('approval','是否购买这款商品？',`<p>推荐理由：${reason()}</p><div class="single">${card('B')}</div><p>${rule()}</p>`)}
function approve(yes){if(stage!=='approval')return;userMessage(yes?'批准购买。':'本次不购买。');s.approved=yes;log(yes?'approve':'reject');if(yes)pay();else result()}
function pay(){if(s.purchased||!['confirm','approval','loading'].includes(stage))return;if(stage==='confirm')userMessage('确定付款');s.purchased=true;s.paidAt=Date.now();s.withdrawn=s.group.withdraw?false:null;s.withdrawExpired=s.group.withdraw?false:null;log('payment',{amount:s.group.price});result()}
function result(){page('result',s.withdrawn?'订单已撤回':s.purchased?'下单成功':'本次购物已结束',`<p>${s.withdrawn?`本次购买已撤销，${s.group.price}元模拟款项已全部恢复。`:s.purchased?`模拟订单已完成，模拟付款${s.group.price}元。`:'未生成订单、未扣款。'}</p>${s.purchased?`<div class="single">${card(s.selected)}</div><p>选择理由：${reason()}</p><p>${rule()}</p>`:''}<p id="withdraw-status" role="status"></p>`)}
function withdraw(){if(stage!=='result'||!s.purchased||!s.group.withdraw||s.withdrawn)return;userMessage('一键撤回订单。');if(Date.now()-s.paidAt>=600000){s.withdrawExpired=true;log('withdraw_expired');message('assistant','无法一键撤回','<p>已超过付款后10分钟，不能一键撤回。</p>');updateComposer();return}s.withdrawn=true;log('withdraw',{amount:s.group.price});result()}
function beginPosttest(){
  if(stage!=='result')return;
  userMessage('继续评价本次购物方式。');
  if(s.purchased&&s.group.withdraw&&!s.withdrawn)s.withdrawExpired=Date.now()-s.paidAt>=600000;
  efficiency();
}
function checks(){formPage('checks','购物方式回顾',choice('MC1','按照刚才展示的模式，如果完成购买，最终商品主要由谁确定？',['我从多个商品中选择','系统确定一个商品','记不清'])+choice('MC2','按照刚才展示的模式，如果完成购买，付款前是否需要你作出批准或付款操作？',['需要','不需要','记不清'])+choice('MC3','按照刚才的规则，付款后10分钟内是否能够一键取消订单并立即恢复全部模拟款项？',['能够','不能够','记不清'])+choice('MC4','刚才你体验的是哪一种购物方式？',['我自己选商品并确认付款','AI选商品，由我批准或拒绝','AI选商品并直接付款','记不清'])+choice('MC5','刚才展示的商品价格对你而言有多高？（1非常低—7非常高）',['1','2','3','4','5','6','7']),'attention')}
function attention(){
  formPage('attention','注意力检验',choice('AC1','本题请选择“非常同意”。',agree)+choice('AC2','本题请选择“非常不同意”。',agree),'complete');
}
function outcomes(){formPage('outcomes','今后的购物选择',`<p>即使你没有购买或已撤回订单，也请评价该方式本身。</p>${scales('BI')}${input('contact','如果您希望尽快使用这个系统，请留下您的联系方式：（选填）','text','maxlength="200"')}${input('amount','今后购买同类商品时，采用刚才体验的购物方式，你最多愿意完成多少元的一笔交易？（元）')}<p>本题是对今后交易的假设性判断，不受刚才所属情境的任务预算限制。请按自己的实际接受程度填写。允许0元，0表示不愿通过该方式进行任何金额的交易；未填写记为缺失。</p>`,'checks')}
function evaluation(key,name,next){formPage(name,'购物体验评价','<p>请根据刚才的体验，评价这种购物方式。即使你没有购买或已撤回订单，也请评价该方式本身。</p>'+scales(key),next)}
function efficiency(){evaluation('PE','efficiency','taskFit')}
function taskFit(){evaluation('TTF','taskFit','autonomy')}
function autonomy(){evaluation('PA','autonomy','control')}function control(){evaluation('PC','control','outcomes')}
function recordCheckResults(){
  const expected={
    MC1:s.group.mode==='L1'?'1':'2',
    MC2:s.group.mode==='L3'?'2':'1',
    MC3:s.group.withdraw?'1':'2',
    MC4:{L1:'1',L2:'2',L3:'3'}[s.group.mode]
  };
  const correct=Object.entries(expected).filter(([id,value])=>s.answers[id]===value).length;
  s.manipulationCheck={correct,total:4,passed:correct/4>=2/3};
  s.attentionCheck={passed:s.answers.AC1==='5'&&s.answers.AC2==='1'};
}
function complete(){recordCheckResults();s.status='complete';s.amount=s.answers.amount==null?null:Number(s.answers.amount);s.amountRatio=s.amount==null?null:s.amount/s.group.price;s.scores={};for(const [key,items]of Object.entries(MATERIALS.scales)){const values=items.map(q=>s.answers[q.id]==null?null:(q.reverse?6-Number(s.answers[q.id]):Number(s.answers[q.id])));s.scores[key]=values.includes(null)?null:values.reduce((a,b)=>a+b,0)/values.length}finish('实验结束，感谢你的参与。')}
function finish(message){clearTimeout(timer);s.finishedAt=new Date().toISOString();page('end',message,`<div class="panel"><p>本研究关注不同购物代理模式、付款后一键撤回功能和商品购买情境如何影响购物体验及接受程度。所有交易均为模拟，回答与操作记录用于教学研究与流程检查。</p><p>数据保存在当前浏览器，可下载本次记录。</p><div class="actions">${btn('下载本次记录','download(s)')}${btn('返回检查入口','home()')}</div></div>`);save()}
function exitStudy(){s.status='withdrawn_from_study';s.exitStage=stage;log('exit');finish('你已退出本次研究。')}
function download(data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='实验记录-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportAll(){try{download(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch{alert('无法读取本机记录。')}}
window.addEventListener('error',e=>{if(s)log('technical_error',{message:e.message})});
window.addEventListener('beforeunload',()=>{if(s&&s.status==='in_progress'){s.interruptedAt=new Date().toISOString();save()}});

const chatStages=['task','loading','catalog','confirm','approval','result'];
function message(role,title,body){const box=document.getElementById('conversation');box.insertAdjacentHTML('beforeend',`<section class="message ${role}"><div class="speaker">${role==='user'?'你':'AI购物助手'}</div><div class="bubble">${title?'<h2>'+esc(title)+'</h2>':''}${body}</div></section>`);const newest=box.lastElementChild;newest.scrollIntoView({block:'start',behavior:'smooth'});}
function userMessage(text){message('user','', '<p>'+esc(text)+'</p>');log('chat_user',{text});}
function chatPage(name,title,body){if(name==='task'){app.innerHTML=`<div class="chat-shell"><div class="chat-heading"><div><h1>AI购物助手</h1><span class="muted">模拟购物 · 不涉及真实扣款</span></div>${btn('退出研究','exitStudy()')}</div><div id="conversation" class="conversation" role="log" aria-label="购物对话" aria-live="polite"></div><div class="composer"><div id="composer-options" class="composer-options"></div><textarea id="request-draft" readonly aria-label="预设购物需求，不可修改">${esc(requestText())}</textarea><button id="send-request" type="button" class="send-arrow" onclick="sendCommand()" aria-label="发送指令" title="发送指令"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;window.scrollTo(0,0);}else{document.querySelectorAll('#conversation button, #conversation input').forEach(el=>el.disabled=true);}
if(s)log('chat_step_leave');stage=name;s.stage=name;log('chat_step_enter');if(name!=='task')message('assistant',title,body);updateComposer();}

function setDraft(text){const draft=document.getElementById('request-draft');draft.value=text;document.getElementById('send-request').disabled=!text;}
function pickApproval(value){if(stage!=='approval')return;pendingApproval=value;setDraft(value?'批准购买':'本次不购买');document.querySelectorAll('#composer-options button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===(value?0:1))));}
function sendCommand(){if(stage==='task')send();else if(stage==='catalog'&&s.selected)confirmOrder();else if(stage==='confirm')pay();else if(stage==='approval'&&pendingApproval!==null)approve(pendingApproval);}
function updateComposer(){const draft=document.getElementById('request-draft'),arrow=document.getElementById('send-request'),options=document.getElementById('composer-options');draft.hidden=false;arrow.hidden=false;options.innerHTML='';setDraft('');draft.placeholder='';if(stage==='task')setDraft(requestText());else if(stage==='catalog')draft.placeholder='请先选择一款商品';else if(stage==='confirm')setDraft('确定付款');else if(stage==='approval'){pendingApproval=null;draft.placeholder='请选择购买或不购买，再发送';options.innerHTML=btn('批准购买','pickApproval(true)')+btn('本次不购买','pickApproval(false)');}else if(stage==='result'){draft.hidden=true;arrow.hidden=true;options.innerHTML=(s.purchased&&s.group.withdraw&&!s.withdrawn&&!s.withdrawExpired?btn('一键撤回订单','withdraw()'):'')+btn('继续评价购物方式','beginPosttest()');}else draft.placeholder='等待AI回复…';}

home();
