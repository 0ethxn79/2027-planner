// LINE 對話記帳 Worker — Cheng 專用
// Secrets: LINE_CHANNEL_SECRET, LINE_CHANNEL_ACCESS_TOKEN
// D1 binding: DB (table tx: id, user_id, type, category, note, amount, created_at)
const CATS = [
  [/星巴克|すき家|UberEats|foodpanda|麥當勞|肯德基|可不可|7-11|全家|萊爾富|吃到飽|手搖|外送|宵夜|點心|火鍋|燒肉|拉麵|聚餐|請客|水果|超市|全聯|奶茶|紅茶|午餐|晚餐|早餐|飲料|咖啡|便當|外食|吃|餐|飯|麵/, '餐飲'],
  [/台灣大車隊|LINE Taxi|55688|機場捷運|新幹線|悠遊卡|TPASS|過路費|eTag|YouBike|Uber|捷運|公車|高鐵|台鐵|加油|中油|機油|換輪胎|維修|洗車|月票|地鐵|機捷|停車|計程車|機車|汽車|油/, '交通'],
  [/中華電信|台灣大哥大|生活用品|洗衣精|洗髮精|管理費|第四台|電話費|手機費|衛生紙|垃圾袋|日用品|傢俱|寬頻|水電|電費|水費|瓦斯|網路|房租|遠傳|牙膏|五金|小北|寶雅/, '居住'],
  [/健身工廠|物理治療|看醫生|營養品|維他命|健身|跆拳道|乳清|蛋白|肌酸|保健|掛號|牙醫|按摩|推拿|健保|月費|道服|護具|醫院|診所|保養|藥/, '健康'],
  [/Disney\+|Apple One|YouTube|Netflix|Spotify|Booking|Agoda|Klook|KKday|eSIM|iCloud|演唱會|電影|遊戲|旅遊|機票|住宿|門票|展覽|KTV|唱歌|酒吧|桌遊|夾娃娃|扭蛋|公仔|模型|黑膠|唱片|飯店|旅館|民宿|網卡|保險|訂閱|YT/, '娛樂'],
  [/Coupang|PChome|Uniqlo|ZARA|博客來|周年慶|保護貼|手機殼|充電線|迪卡儂|酷澎|淘寶|無印|MUJI|IKEA|百貨|配件|耳機|蝦皮|momo|衣服|購物|鞋|Net|3C/, '購物'],
  [/線上課|報名費|筆記本|Quizlet|Hahow|JLPT|課程|考試|檢定|日文|文具|教材|書/, '學習'],
  [/伴手禮|父親節|母親節|孝親費|禮金|禮物|送禮|生日|聚會/, '社交'],
];
const KW=[]; for(const [re,c] of CATS){ for(const k of re.source.split('|')) KW.push([k.replace(/\\/g,'').toLowerCase(),c]); }
KW.sort((a,b)=>b[0].length-a[0].length);
function classify(note){ const n=note.toLowerCase().replace(/\s+/g,''); for(const [k,c] of KW) if(n.includes(k)) return c; return '其他'; }
async function verify(req, body, secret){
  const sig = req.headers.get('x-line-signature'); if(!sig) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  const b64 = btoa(String.fromCharCode(...new Uint8Array(mac)));
  return b64 === sig;
}
async function quickItems(env, uid){ const uri=uid?`https://line-ledger.wshun870705.workers.dev/report?u=${uid}&t=${await reportToken(env,uid)}`:null; return [{type:'action',action:{type:'message',label:'💰 明細',text:'明細'}},{type:'action',action:uri?{type:'uri',label:'📊 分析',uri}:{type:'message',label:'📊 分析',text:'分析'}},{type:'action',action:{type:'message',label:'↩️ 撤銷',text:'撤銷'}}]; }
async function reply(env, token, text, uid){
  await fetch('https://api.line.me/v2/bot/message/reply', {method:'POST',
    headers:{'Content-Type':'application/json', Authorization:`Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`},
    body: JSON.stringify({replyToken: token, messages:[{type:'text', text, quickReply:{items:await quickItems(env,uid)}}]})});
}

async function replyCard(env, token, cat, note, amount, income, tag='日常', id=0, uid){
  const d = new Date(Date.now()+8*3600e3);
  const date = d.toISOString().slice(0,10);
  const cheers = income? ['收入入帳，離目標又近一步！💪','賺錢辛苦了，記好每一筆 ✨'] : ['記好囉，掌控花費就是掌控人生 💪','每一筆都記下，月底不心慌 ✨'];
  const cheer = cheers[Math.floor(Math.random()*cheers.length)];
  const flex = {type:'flex', altText:`已記：${cat} ${note} NT$${amount.toLocaleString()}`, contents:{type:'bubble', body:{type:'box', layout:'vertical', spacing:'md', contents:[
    {type:'box', layout:'horizontal', contents:[
      {type:'text', text:cat, color:'#06C755', weight:'bold', size:'lg', flex:1},
      {type:'box', layout:'vertical', backgroundColor:'#06C755', cornerRadius:'md', paddingAll:'6px', flex:0, contents:[{type:'text', text:income?'收入':'預設帳本', color:'#ffffff', size:'sm', align:'center'}]}]},
    {type:'box', layout:'baseline', contents:[
      {type:'text', text:amount.toLocaleString(), weight:'bold', size:'4xl', flex:0},
      {type:'text', text:' NT$', color:'#999999', size:'lg', flex:0}]},
    {type:'separator'},
    {type:'box', layout:'horizontal', contents:[{type:'text', text:'備註', color:'#666666', flex:1},{type:'text', text:note, align:'end', flex:2}]},
    {type:'box', layout:'horizontal', contents:[{type:'text', text:'標籤', color:'#666666', flex:1},{type:'text', text:'#'+tag, align:'end', flex:2}]},
    {type:'box', layout:'horizontal', contents:[{type:'text', text:'日期', color:'#666666', flex:1},{type:'text', text:date, align:'end', flex:2}]},
    {type:'separator'},
    {type:'button', style:'secondary', action:{type:'postback', label:'刪除這筆', data:'del:'+id}},
    {type:'button', style:'secondary', action:{type:'postback', label:'編輯這筆', data:'edit:'+id}},
    {type:'button', style:'primary', color:'#06C755', action:{type:'message', label:'本月統計', text:'分析'}}
  ]}}};
  await fetch('https://api.line.me/v2/bot/message/reply', {method:'POST',
    headers:{'Content-Type':'application/json', Authorization:`Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`},
    body: JSON.stringify({replyToken: token, messages:[flex, {type:'text', text:cheer, quickReply:{items:await quickItems(env,uid)}}]})});
}

function monthRange(){ const n=new Date(Date.now()+8*3600e3); const y=n.getUTCFullYear(), m=n.getUTCMonth();
  return [Date.UTC(y,m,1)-8*3600e3, Date.UTC(y,m+1,1)-8*3600e3]; }
async function reportToken(env, uid){
  const buf=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(uid+env.SYNC_KEY));
  return [...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,32);
}
export default {
  async fetch(req, env){
    const url = new URL(req.url);
    if (url.pathname === '/jp-progress') {
      const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,OPTIONS'};
      if(req.method==='OPTIONS') return new Response(null,{headers:cors});
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS jp_progress (id INTEGER PRIMARY KEY, data TEXT, updated INTEGER)").run();
      if(req.method==='GET'){const r=await env.DB.prepare("SELECT data FROM jp_progress WHERE id=1").first();return Response.json(r?JSON.parse(r.data):{lessonsDone:[]},{headers:cors})}
      const body=await req.json();await env.DB.prepare("INSERT INTO jp_progress(id,data,updated) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,updated=excluded.updated").bind(JSON.stringify(body),Date.now()).run();
      return Response.json({ok:true},{headers:cors});
    }
    if (url.pathname === '/export') {
      if (url.searchParams.get('key') !== env.SYNC_KEY) return new Response('forbidden', {status:403});
      const since = parseInt(url.searchParams.get('since')||'0',10);
      const r = await env.DB.prepare("SELECT * FROM tx WHERE id>? ORDER BY id ASC").bind(since).all();
      return Response.json({rows: r.results});
    }

    if (url.pathname === '/report') {
      const uid=url.searchParams.get('u')||'', tk=url.searchParams.get('t')||'';
      if (!uid || tk !== await reportToken(env,uid)) return new Response('forbidden',{status:403});
      const ym=url.searchParams.get('ym')||'';
      const n=new Date(Date.now()+8*3600e3);
      let y=n.getUTCFullYear(), m=n.getUTCMonth();
      const mm=ym.match(/^(\d{4})-(\d{2})$/); if(mm){ y=+mm[1]; m=+mm[2]-1; }
      const a=Date.UTC(y,m,1)-8*3600e3, b=Date.UTC(y,m+1,1)-8*3600e3;
      const rows=(await env.DB.prepare("SELECT * FROM tx WHERE user_id=? AND note NOT LIKE '%測試%' AND created_at>=? AND created_at<? ORDER BY created_at DESC").bind(uid,a,b).all()).results;
      const data=JSON.stringify(rows.map(r=>({type:r.type,cat:r.category,note:r.note,amt:r.amount,at:r.created_at})));
      const months=[]; for(let i=0;i<12;i++){ const d=new Date(Date.UTC(y,m-i,1)); months.push(d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')); }
      const opts=months.map(x=>`<option value="${x}"${x===y+'-'+String(m+1).padStart(2,'0')?' selected':''}>${x.slice(0,4)}年${x.slice(5)}月</option>`).join('');
      const html=`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>錢錢｜分析</title>
<style>body{font-family:-apple-system,sans-serif;background:#f2f3f5;margin:0;padding:16px;color:#222}select{width:100%;padding:16px;border:0;border-radius:16px;font-size:20px;background:#fff}.card{background:#12c95c;color:#fff;border-radius:20px;padding:20px;margin:16px 0}.big{font-size:44px;font-weight:700}.row{display:flex;justify-content:space-between}.toggle{display:flex;background:#fff;border-radius:16px;padding:6px}.toggle button{flex:1;border:0;padding:14px;border-radius:12px;font-size:18px;background:#fff}.toggle button.on{background:#12c95c;color:#fff;font-weight:700}.box{background:#fff;border-radius:20px;padding:20px;margin:16px 0}canvas{max-width:320px;margin:auto;display:block}.item{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee}.bar{height:10px;background:#e8f8ee;border-radius:6px}.bar i{display:block;height:100%;background:#12c95c;border-radius:6px}</style>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script></head><body>
<select onchange="location.search='?u=${uid}&t=${tk}&ym='+this.value">${opts}</select>
<div class="card"><div>月結餘 (NT$)</div><div class="big" id="bal">0</div><div class="row"><span>月支出 <b id="exp">0</b></span><span>月收入 <b id="inc">0</b></span></div></div>
<div class="toggle"><button id="be" class="on" onclick="show('expense')">支出</button><button id="bi" onclick="show('income')">收入</button></div>
<div class="box"><canvas id="donut"></canvas><div id="cats"></div></div>
<div class="box"><h3>分類樹狀圖</h3><div id="tree"></div></div>
<div class="box"><h3>明細</h3><div id="list"></div></div>
<script>const rows=${data};let chart;
const inc=rows.filter(r=>r.type==='income').reduce((s,r)=>s+r.amt,0),exp=rows.filter(r=>r.type==='expense').reduce((s,r)=>s+r.amt,0);
bal.textContent=(inc-exp).toLocaleString();document.getElementById('exp').textContent=exp.toLocaleString();document.getElementById('inc').textContent=inc.toLocaleString();
function show(type){be.classList.toggle('on',type==='expense');bi.classList.toggle('on',type==='income');
const map={};rows.filter(r=>r.type===type).forEach(r=>map[r.cat]=(map[r.cat]||0)+r.amt);
const labels=Object.keys(map),vals=labels.map(k=>map[k]),total=vals.reduce((a,b)=>a+b,0);
if(chart)chart.destroy();
chart=new Chart(donut,{type:'doughnut',data:{labels,datasets:[{data:vals,backgroundColor:['#12c95c','#ffb020','#4a90d9','#e94f7a','#7c5cd6','#20b2aa','#f07830','#888','#5cb85c','#d94f4f']}]},options:{plugins:{legend:{position:'bottom'}}}});
cats.innerHTML=labels.length?labels.map((k,i)=>'<div class="item"><span>'+k+'</span><span>NT$'+vals[i].toLocaleString()+' '+(total?Math.round(vals[i]/total*100):0)+'%</span></div>').join(''):'找不到交易記錄';
tree.innerHTML=labels.map((k,i)=>'<div style="margin:10px 0"><div class="row"><span>'+k+'</span><span>NT$'+vals[i].toLocaleString()+'</span></div><div class="bar"><i style="width:'+(total?vals[i]/total*100:0)+'%"></i></div></div>').join('')||'找不到交易記錄';
list.innerHTML=rows.filter(r=>r.type===type).map(r=>'<div class="item"><span>'+new Date(r.at+8*3600e3).toISOString().slice(5,10)+' '+r.note+'（'+r.cat+'）</span><span>'+(type==='income'?'+':'-')+'NT$'+r.amt.toLocaleString()+'</span></div>').join('')||'找不到交易記錄';}
show('expense');</script></body></html>`;
      return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}});
    }
    if (req.method !== 'POST') return new Response('ok');
    const body = await req.text();
    if (!(await verify(req, body, env.LINE_CHANNEL_SECRET))) return new Response('bad sig', {status:401});
    const {events=[]} = JSON.parse(body);
    try{ await env.DB.prepare("ALTER TABLE tx ADD COLUMN tag TEXT DEFAULT '日常'").run(); }catch(e){}
    try{ await env.DB.prepare("CREATE TABLE IF NOT EXISTS pending_edit (user_id TEXT PRIMARY KEY, tx_id INTEGER, field TEXT, created_at INTEGER)").run(); }catch(e){}
    for (const ev of events){
      if (ev.type==='postback'){
        const uid=ev.source.userId, data=ev.postback.data||'';
        if (data.startsWith('del:')){
          const id=parseInt(data.slice(4),10);
          const row=await env.DB.prepare("SELECT * FROM tx WHERE id=? AND user_id=?").bind(id,uid).first();
          if(row){ await env.DB.prepare("DELETE FROM tx WHERE id=?").bind(id).run(); await reply(env,ev.replyToken,`已刪除：${row.note} NT$${row.amount.toLocaleString()}`,uid); }
          else await reply(env,ev.replyToken,'這筆已經不在了',uid);
        } else if (data.startsWith('edit:')){
          const id=data.slice(5);
          const row=await env.DB.prepare("SELECT * FROM tx WHERE id=? AND user_id=?").bind(parseInt(id,10),uid).first();
          if(!row){ await reply(env,ev.replyToken,'這筆已經不在了',uid); continue; }
          await fetch('https://api.line.me/v2/bot/message/reply',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`},
            body:JSON.stringify({replyToken:ev.replyToken,messages:[{type:'text',text:`編輯：${row.note} NT$${row.amount.toLocaleString()}（${row.category}）\n要改哪個？`,quickReply:{items:[
              {type:'action',action:{type:'postback',label:'改金額',data:`editamt:${id}`}},
              {type:'action',action:{type:'postback',label:'改備註',data:`editnote:${id}`}},
              {type:'action',action:{type:'postback',label:'改分類',data:`cat:${id}`}}]}}]})});
        } else if (data.startsWith('editamt:') || data.startsWith('editnote:')){
          const field=data.startsWith('editamt:')?'amount':'note';
          const id=parseInt(data.split(':')[1],10);
          await env.DB.prepare("INSERT INTO pending_edit(user_id,tx_id,field,created_at) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET tx_id=excluded.tx_id,field=excluded.field,created_at=excluded.created_at").bind(uid,id,field,Date.now()).run();
          await reply(env,ev.replyToken,field==='amount'?'輸入新金額（只要數字，例：90）':'輸入新備註（例：載 早餐 7-11）',uid);
        } else if (data.startsWith('cat:')){
          const id=data.slice(4);
          await fetch('https://api.line.me/v2/bot/message/reply',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`},
            body:JSON.stringify({replyToken:ev.replyToken,messages:[{type:'text',text:'選新分類',quickReply:{items:['餐飲','交通','居住','健康','娛樂','購物','學習','社交','其他','收入'].map(c=>({type:'action',action:{type:'postback',label:c,data:`setcat:${id}:${c}`}}))}}]})});
        } else if (data.startsWith('setcat:')){
          const [,id,c]=data.split(':');
          await env.DB.prepare("UPDATE tx SET category=?, type=? WHERE id=? AND user_id=?").bind(c,c==='收入'?'income':'expense',parseInt(id,10),uid).run();
          await reply(env,ev.replyToken,`分類已改為：${c}`,uid);
        }
        continue;
      }
      if (ev.type!=='message' || ev.message.type!=='text') continue;
      const uid = ev.source.userId, text = ev.message.text.trim();
      const now = Date.now();
      const pending=await env.DB.prepare("SELECT * FROM pending_edit WHERE user_id=?").bind(uid).first();
      if(pending && now-pending.created_at<10*60e3 && !['明細','分析','撤銷','今天','本月'].includes(text)){
        await env.DB.prepare("DELETE FROM pending_edit WHERE user_id=?").bind(uid).run();
        if(pending.field==='amount'){
          const amt=Math.round(parseFloat(text.replace(/[^0-9.]/g,'')));
          if(!amt){ await reply(env,ev.replyToken,'金額沒看懂，請按編輯這筆再試一次',uid); continue; }
          await env.DB.prepare("UPDATE tx SET amount=? WHERE id=? AND user_id=?").bind(amt,pending.tx_id,uid).run();
          const row=await env.DB.prepare("SELECT * FROM tx WHERE id=?").bind(pending.tx_id).first();
          await reply(env,ev.replyToken,`已改金額：${row.note} NT$${amt.toLocaleString()}（${row.category}）`,uid);
        } else {
          await env.DB.prepare("UPDATE tx SET note=? WHERE id=? AND user_id=?").bind(text,pending.tx_id,uid).run();
          const row=await env.DB.prepare("SELECT * FROM tx WHERE id=?").bind(pending.tx_id).first();
          await reply(env,ev.replyToken,`已改備註：${text} NT$${row.amount.toLocaleString()}（${row.category}）`,uid);
        }
        continue;
      }
      if (text==='本月' || text==='今天'){
        const [a,b]= text==='今天'? (()=>{const n=new Date(Date.now()+8*3600e3);const t=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-8*3600e3;return [t,t+86400e3];})() : monthRange();
        const r = await env.DB.prepare("SELECT type, SUM(amount) s FROM tx WHERE user_id=? AND note NOT LIKE '%測試%' AND created_at>=? AND created_at<? GROUP BY type").bind(uid,a,b).all();
        let inc=0, exp=0; for(const row of r.results){ if(row.type==='income') inc=row.s; else exp=row.s; }
        await reply(env, ev.replyToken, `${text}收入 NT$${inc.toLocaleString()}\n${text}支出 NT$${exp.toLocaleString()}\n結餘 NT$${(inc-exp).toLocaleString()}`, uid);
      } else if (text==='分析'){
        const [a,b]=monthRange();
        const tot = await env.DB.prepare("SELECT type, SUM(amount) s FROM tx WHERE user_id=? AND note NOT LIKE '%測試%' AND created_at>=? AND created_at<? GROUP BY type").bind(uid,a,b).all();
        let inc=0, exp=0; for(const row of tot.results){ if(row.type==='income') inc=row.s; else exp=row.s; }
        const cats = await env.DB.prepare("SELECT category, SUM(amount) s FROM tx WHERE user_id=? AND type='expense' AND note NOT LIKE '%測試%' AND created_at>=? AND created_at<? GROUP BY category ORDER BY s DESC").bind(uid,a,b).all();
        const rows = cats.results.map(c=>({type:'box', layout:'horizontal', contents:[
          {type:'text', text:c.category, flex:2},
          {type:'text', text:`NT$${c.s.toLocaleString()}`, align:'end', flex:2},
          {type:'text', text:exp? Math.round(c.s/exp*100)+'%':'0%', align:'end', color:'#06C755', flex:1}]}));
        const flex={type:'flex', altText:'本月分析', contents:{type:'bubble', body:{type:'box', layout:'vertical', spacing:'md', contents:[
          {type:'text', text:'本月分析', weight:'bold', size:'xl', color:'#06C755'},
          {type:'box', layout:'horizontal', contents:[{type:'text', text:'月結餘', flex:1},{type:'text', text:`NT$${(inc-exp).toLocaleString()}`, align:'end', weight:'bold', size:'lg', flex:2}]},
          {type:'box', layout:'horizontal', contents:[{type:'text', text:'月支出', flex:1},{type:'text', text:`NT$${exp.toLocaleString()}`, align:'end', flex:2}]},
          {type:'box', layout:'horizontal', contents:[{type:'text', text:'月收入', flex:1},{type:'text', text:`NT$${inc.toLocaleString()}`, align:'end', flex:2}]},
          {type:'separator'},
          ...(rows.length? rows : [{type:'text', text:'本月還沒有支出紀錄', color:'#999999'}]),
          {type:'separator'},
          {type:'button', style:'primary', color:'#06C755', action:{type:'uri', label:'開啟當月報告', uri:`https://line-ledger.wshun870705.workers.dev/report?u=${uid}&t=${await reportToken(env,uid)}`}}
        ]}}};
        await fetch('https://api.line.me/v2/bot/message/reply', {method:'POST',
          headers:{'Content-Type':'application/json', Authorization:`Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`},
          body: JSON.stringify({replyToken: ev.replyToken, messages:[{...flex, quickReply:{items:await quickItems(env,uid)}}]})});
      } else if (text==='明細'){
        const n=new Date(Date.now()+8*3600e3); const t=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-8*3600e3;
        const r = await env.DB.prepare("SELECT * FROM tx WHERE user_id=? AND note NOT LIKE '%測試%' AND created_at>=? AND created_at<? ORDER BY created_at ASC").bind(uid,t,t+86400e3).all();
        const date=n.toISOString().slice(0,10);
        let inc=0,exp=0; const lines=r.results.map(x=>{ if(x.type==='income')inc+=x.amount; else exp+=x.amount; return `${x.type==='income'?'+':'-'} NT$${x.amount.toLocaleString()} ${x.category} ${x.note}`; });
        await reply(env, ev.replyToken, lines.length? `${date} 明細\n${lines.join('\n')}\n支出 NT$${exp.toLocaleString()}／收入 NT$${inc.toLocaleString()}` : `${date} 明細\n今天還沒有紀錄，傳「午餐150」開始記`, uid);
      } else if (['刪除上一筆','刪除上筆','撤銷'].includes(text)){
        const last = await env.DB.prepare("SELECT * FROM tx WHERE user_id=? ORDER BY id DESC LIMIT 1").bind(uid).first();
        if(!last){ await reply(env, ev.replyToken, '沒有可刪除的紀錄', uid); continue; }
        await env.DB.prepare("DELETE FROM tx WHERE id=?").bind(last.id).run();
        await reply(env, ev.replyToken, `已刪除：${last.note} NT$${last.amount.toLocaleString()}`, uid);
      } else {
        const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
        const done=[];
        for(const line of lines){
          let t=line, tag='日常';
          const tm=t.match(/#([^\s#]+)/); if(tm){ tag=tm[1]; t=t.replace(tm[0],'').trim(); }
          let force=null;
          if(t.startsWith('+')){ force='income'; t=t.slice(1).trim(); }
          else if(t.startsWith('-')){ force='expense'; t=t.slice(1).trim(); }
          // 金額取最後一個數字；7-11 等商家名先保護，避免把 7 當金額（Cheng 2027-01-02 載 早餐 7-11 85）
          const protectedTokens=[];
          let tp=t.replace(/7\s*-\s*11|7\s*-\s*ELEVEN|55688/gi, s=>{ protectedTokens.push(s.replace(/\s+/g,'')); return `\u0001${protectedTokens.length-1}\u0001`; });
          const nums=[...tp.matchAll(/[0-9]+(?:\.[0-9]+)?/g)];
          if(!nums.length) continue;
          const last=nums[nums.length-1];
          let amount=Math.round(parseFloat(last[0]));
          let note=(tp.slice(0,last.index)+' '+tp.slice(last.index+last[0].length)).replace(/\s+/g,' ').trim();
          note=note.replace(/\u0001(\d+)\u0001/g,(_,i)=>protectedTokens[+i]);
          if(!note) note='未命名';
          if(note.includes('測試')){ done.push('測試成功，這筆不入帳'); continue; }
          const income = force? force==='income' : /現金股利|資本利得|刷卡回饋|現金回饋|轉帳收入|薪水|薪資|收入|獎金|退款|利息|配息|股息|賣股|發票|中獎|回饋|兼職|外快|退稅|補助/.test(note);
          const cat = income? '收入' : classify(note);
          const ins=await env.DB.prepare("INSERT INTO tx(user_id,type,category,note,amount,created_at,tag) VALUES(?,?,?,?,?,?,?)")
            .bind(uid, income?'income':'expense', cat, note, amount, now, tag).run();
          done.push({cat,note,amount,income,tag,id:ins.meta.last_row_id});
        }
        if(!done.length){ await reply(env, ev.replyToken, '格式：午餐150／+5000股息／-150咖啡\n指令：今天、本月、明細、分析、撤銷', uid); continue; }
        if(done.length===1 && typeof done[0]==='object'){ const d=done[0]; await replyCard(env, ev.replyToken, d.cat, d.note, d.amount, d.income, d.tag, d.id, uid); }
        else await reply(env, ev.replyToken, done.map(d=>typeof d==='string'? d : `已記：${d.income?'+':'-'}NT$${d.amount.toLocaleString()} ${d.cat} ${d.note} #${d.tag}`).join('\n'), uid);
      }
    }
    return new Response('ok');
  }
};
