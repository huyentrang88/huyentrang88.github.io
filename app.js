{
const $=s=>document.querySelector(s),app=$('#app'),DAY=864e5;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(TK.pre+k))??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem(TK.pre+k,JSON.stringify(v))}catch{}};
/* tìm chữ: gõ không dấu cũng ra; gõ có dấu thì khớp đúng dấu. Kết quả khớp trọn từ xếp trước */
const kdN=new Map(),kd=s=>{let v=kdN.get(s);if(v===undefined){v=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/đ/g,'d');kdN.set(s,v)}return v};
const timT=q=>{q=q.trim().toLowerCase().normalize('NFC');const tho=kd(q)===q,f=tho?kd:s=>s.toLowerCase().normalize('NFC');const lt=s=>!!s&&f(s).includes(q),tr=s=>!!s&&(' '+f(s).replace(/[^\p{L}\p{N}]+/gu,' ')+' ').includes(' '+q+' ');
  return{q,lt,loc:(L,g)=>{const a=[[],[],[]];for(const x of L){const F=g(x);if(!F.some(lt))continue;a[F.some(y=>y&&f(y)===q)?0:F.some(tr)?1:2].push(x)}return a.flat()}}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const num=n=>n.toLocaleString('vi-VN'),ko=s=>`<span lang="ko">${esc(s)}</span>`;
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SPK=svg('<path d="M11 5 6 9H3v6h3l5 4zM15.5 9a4 4 0 0 1 0 6M18.5 6a8 8 0 0 1 0 12"/>');
const NAV=[['home','nha','Trang chủ'],['giao-trinh','book','Giáo trình tổng hợp'],['topik','topik','TOPIK II'],['luyen-tap','gym','Luyện tập'],['gio-hoc','gio','Giờ học'],['nhiem-vu','chest','Nhiệm vụ'],['ho-so','me','Hồ sơ']];if(TK.co)NAV.splice(-1,0,['quan-ly','lop','Quản lý lớp']);

/* phần nào được mở: bản có tài khoản hỏi theo lớp cô đã chọn cho học sinh, bản thường thì mở hết.
   s1 s2 t1 t2: bốn cuốn giáo trình; b np h de: từ vựng, ngữ pháp, Hán Hàn, luyện đề TOPIK II */
const duoc=k=>window.TK?.duoc?.(k)??true,BO=()=>BOOKS.filter(b=>duoc(b.id)),TQ={'topik-tu-vung':'b','topik-ngu-phap':'np','topik-han-han':'h','luyen-de':'de','theo-dang':'dang'},npB=()=>duoc('b')&&duoc('np'),TM=()=>TT.filter(x=>duoc(TQ[x[0]])&&!(x[0]==='topik-ngu-phap'&&npB()));
const ttGo=()=>TM().some(x=>x[0]===cfg.tt)?cfg.tt:duoc('b')?'topik':TM()[0]?.[0]||'topik';

/* ---- dữ liệu ---- */
const LES={};
// mỗi từ: [tiếng Hàn, nghĩa, Hán Việt, nhóm]
BOOKS.forEach(b=>{b.lessons=[];let L,g='';for(const t of b.text.trim().split('\n')){
  if(t.startsWith('= ')){const[n,k,v]=t.slice(2).split(' | ');L={id:b.id+'-'+n,n:+n,b,k,v,no:+n?'Bài '+n:'Nhập môn',base:[]};b.lessons.push(L);LES[L.id]=L}
  else if(t.startsWith('# '))g=t.slice(2);else{const[k,h,v]=t.split(' | ').map(s=>s.trim());L.base.push([k,v,h,g])}}});
// từ vựng TOPIK II theo buổi
const TB={id:'b',name:'TOPIK II',back:'topik-tu-vung',lessons:[]};{let L,g;for(const t of TWORDS.trim().split('\n')){
  if(t.startsWith('= ')){const[n,v]=t.slice(2).split(' | ');L={id:'b-'+n,n:+n,b:TB,k:'Buổi '+n,v,no:'Buổi '+n,base:[]};TB.lessons.push(L);LES[L.id]=L}
  else if(t.startsWith('# '))g=t.slice(2);else{const[k,h,v,nt]=t.split(' | ').map(s=>s.trim());L.base.push([k,v,h,g,nt])}}
 // từ hay gặp trong đề, học thêm ở vài buổi (lo-trinh.js); L.xt = tên các nhóm từ thêm
 for(const t of TTHEM.trim().split('\n')){if(t.startsWith('= '))L=LES['b-'+t.slice(2)];else if(t.startsWith('# '))(L.xt??=[]).push(g=t.slice(2));else{const[k,h,v,nt]=t.split(' | ').map(s=>s.trim());L.base.push([k,v,h,g,nt])}}}
// Hán Hàn: một từ có thể nằm ở nhiều âm, tiến độ học tính chung ở âm đầu tiên
const HB={id:'h',name:'Từ vựng Hán Hàn',back:'topik-han-han',lessons:[]},HK=new Map();{let L,g;for(const t of HANHAN.trim().split('\n')){
  if(t.startsWith('= ')){const[n,k]=t.slice(2).split(' | ');L={id:'h-'+n,n:+n,b:HB,k,no:'Âm '+k,base:[],han:[],hh:1};HB.lessons.push(L);LES[L.id]=L}
  else if(t.startsWith('# ')){const[c,hv,m]=t.slice(2).split(' | ');g=c;L.han.push({c,hv,m});L.v=[...new Set(L.han.map(h=>h.hv))].join(', ')}
  else{const[k,h,v,b]=t.split('|');L.base.push([k,v,h,g,b?'Buổi '+b:'']);const x=HK.get(k);if(!x)HK.set(k,{l:L.id,k,v,h});else{if(!x.h.split(' / ').includes(h))x.h+=' / '+h;if(!x.v.split('; ').includes(v))x.v+='; '+v}}}}
let srs=load('srs',{}),own=load('own',{}),log=load('log',[]),cfg=load('cfg',{book:'s1',dir:'kv'}),ex=load('exam',{}),kq=load('kq',{}),S=null,find='',draft='';
const words=L=>{const seen=new Set();return[...L.base,...(own[L.id]?.w||[])].filter(w=>!seen.has(w[0])&&seen.add(w[0]))};
/* từ trùng: cùng chữ và cùng nghĩa ở nhiều bài (cả giáo trình, TOPIK II, Hán Hàn) thì tính chung tiến độ ở bài gặp đầu tiên.
 Cùng chữ mà khác nghĩa (이사 chuyển nhà, 이사 giám đốc) thì vẫn là hai từ. RIENG: từ có nghĩa na ná nhưng thật ra khác nhau */
const GOC=new Map(),RIENG=new Set('공사 크다 지나치다 동요 보육원 수입 시기 한식 인도 머리'.split(' '));
/* danh từ và động từ thêm 하다 (결혼, 결혼하다) là một từ: chung một thẻ, học dạng này rồi thì không dạy lại dạng kia. Khác nghĩa (부인 vợ, 부인하다 phủ nhận) thì vẫn là hai từ.
 CHUNG: cùng một từ dù hai chỗ dịch bằng chữ khác nhau. TEN: 'bài|từ' → từ giữ thẻ trong bài đó */
const TEN=new Map(),CAPD=new Set(),CHUNG=new Set('출발 주문 격려 적당 철저 설정 풍성 치열 성대 담담 담당'.split(' ')),goc=k=>{const r=k.replace(/(?:[을를] )?하다$/,'');return r!==k&&nsyl1(r)>1?r:k},ten=(l,k)=>TEN.get(l+'|'+k)||k,the=x=>x.l+'|'+ten(x.l,x.k);
function nsyl1(k){return(k.match(/[가-힣]/g)||[]).length}
{const bo=new Set('sự việc cái con một được bị các của và có là cho người ở ra làm đi trong trên những này đó lên vào với không đồ nhà chỉ nói thứ rất tính'.split(' ')),ng=v=>v.toLowerCase().replace(/\(.*?\)/g,'').split(/[,;\/]/).map(s=>s.trim()).filter(Boolean),ch=a=>a.flatMap(s=>s.match(/[\p{L}\d]+/gu)||[]).filter(t=>!bo.has(t)),F=new Map();
 const cung=(a,b,k)=>{const A=ng(a),W=ch(A);return b.split(';').every(g=>{const N=ng(g);return!N.length||N.some(t=>A.includes(t))||!RIENG.has(k)&&ch(N).some(t=>W.includes(t))})};
 const co=new Set([...BOOKS.flatMap(b=>b.lessons),...TB.lessons].flatMap(L=>L.base.map(w=>L.id+'|'+w[0])));
 const xet=(k,v,l)=>{const r=goc(k),a=F.get(r)||F.set(r,[]).get(r),i=e=>e.l+'|'+k;
  const e=a.find(e=>e.k===k&&cung(e.v,v,r))||a.find(e=>e.k!==k&&(e.k===r||k===r)&&(CHUNG.has(r)||cung(e.v,v,r))&&(TEN.has(i(e))?TEN.get(i(e))===e.k:e.l===l||!co.has(i(e))));
  if(!e)return a.push({k,v,l});if(e.l!==l)GOC.set(l+'|'+k,e.l);if(e.k!==k){TEN.set(i(e),e.k);CAPD.add(r)}};
 for(const L of[...BOOKS.flatMap(b=>b.lessons),...TB.lessons]){const c=new Set();for(const w of L.base)if(!c.has(w[0])){c.add(w[0]);xet(w[0],w[1],L.id)}}
 for(const[k,x]of HK)xet(k,x.v,x.l)}
const cid=(L,k)=>{const l=L.hh&&HK.get(k)?.l||L.id;return GOC.get(l+'|'+k)||l};    // nơi lưu tiến độ của từ
const card=(l,w)=>srs[l]?.[ten(l,w)];               // {iv,ef,due,t,m,g}: iv = số ngày, 0 = vừa quên; m = khoảng cách dài nhất (ngày) mà vẫn nhớ; g = đã tự gõ đúng
const nho=c=>c.m??(c.iv>=14?7:c.iv>=2?1:0),hocR=c=>!!c&&c.iv>=1;
const muc=c=>!c?0:!c.iv||nho(c)<1?1:nho(c)<7?2:3,MUC=['','Mới học','Đang nhớ','Đã thuộc'],known=c=>muc(c)===3;
/* chuyển tiến độ cũ của từ trùng về một chỗ */
const hon=(a,b)=>{if(!a||!b)return a||b;const[n,o]=a.t>=b.t?[a,b]:[b,a];return n.iv&&o.iv>n.iv?o:n};
{let d=0;if(!cfg.hl){cfg.hl={};for(const l in srs)cfg.hl[l]=1;store('cfg',cfg)}
 for(const l of Object.keys(srs))if(LES[l])for(const k of Object.keys(srs[l])){const n=cid(LES[l],k),m=ten(n,k);if(n!==l||m!==k){(srs[n]??={})[m]=hon(srs[n][m],srs[l][k]);delete srs[l][k];d=1}}
 /* TOPIK II: từ đổi tên (확인 thành 확인하다) hoặc chuyển sang buổi khác thì tiến độ đi theo */
 const T=new Map(),doi=Object.fromEntries((window.TDOI||'').split(' ').map(x=>x.split('=')));for(const L of TB.lessons)for(const[k]of L.base)T.has(k)||T.set(k,L);
 for(const l of Object.keys(srs))if(LES[l]?.b===TB){const co=new Set(words(LES[l]).map(w=>w[0]));for(const k of Object.keys(srs[l]))if(!co.has(k)&&!TEN.has(l+'|'+k)){const m=T.has(k)?k:doi[k],L=T.get(m);if(!L)continue;const n=cid(L,m),t=ten(n,m);if(n===l&&t===k)continue;(srs[n]??={})[t]=hon(srs[n][t],srs[l][k]);delete srs[l][k];d=1}}
 if(d)store('srs',srs)}
const stat=L=>{const w=words(L);let k=0,d=0,s=0;for(const[x]of w){const c=card(cid(L,x),x);if(c){s++;if(known(c))k++;if(c.due<=Date.now())d++}}return{n:w.length,k,d,s}};
/* câu ví dụ và cụm từ của từ TOPIK II (vi-du.js), chỉ tải khi mở phần này */
/* câu có file đọc trong vd/, từ chưa có thì ghi ở vd-am.js; VA: câu → file */
const VD=new Map(),VA=new Map();let taiVD;const napVD=()=>taiVD??=Promise.all([nap('vi-du.js'),nap('vd-am.js').catch(()=>{})]).then(()=>{for(const t of VIDU.trim().split('\n')){const[k,c,h,v]=t.split('|');VD.set(k,{c,h,v})}if(window.VDT!=null){const T=new Set(VDT.split('|'));for(const[k,x]of VD)if(!T.has(k))VA.set(x.h,'vd/'+maF(k))}}).catch(()=>{taiVD=null});
const coVD=x=>LES[x.o]?.b===TB?VD.get(x.k):null,viduH=(x,c)=>{const d=coVD(x);return d?`<div class="vd">${c&&d.c?`<p>${esc(d.c)}</p>`:''}<p><b lang="ko">${esc(d.h)}</b> <span>${esc(d.v)}</span></p>${VA.has(d.h)?spk(d.h):''}</div>`:''};
const item=(L,w)=>{const x=L.hh&&HK.get(w[0]),l=cid(L,w[0]);return x?{...x,l,o:x.l}:{l,o:L.id,k:w[0],v:w[1],h:w[2]||''}};   // l = nơi lưu tiến độ, o = bài có từ này
const AL=new Map(),all=b=>{let a=AL.get(b);if(!a){const c=new Set();a=[...(b?b.lessons:Object.values(LES))].flatMap(L=>words(L).map(w=>item(L,w)).filter(x=>{const i=the(x);return!c.has(i)&&c.add(i)}));AL.set(b,a)}return a};
const due=()=>all().filter(x=>card(x.l,x.k)?.due<=Date.now()).sort((a,b)=>card(a.l,a.k).due-card(b.l,b.k).due);

/* ---- điểm, chuỗi ngày ----
 G = {d:{'2026-12-24':{x điểm,l bài học,w từ mới,r từ đã ôn,p bài không sai}}, n:{'mã bài/bước':1 xong | 2 không sai}} */
let G=load('game',{});G={d:{},n:{},...G};
const dk=t=>{const d=new Date(t??Date.now());return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dayOf=k=>G.d[k]||{},today=()=>dayOf(dk());
const gain=o=>{const d=G.d[dk()]??={};for(const k in o)if(o[k])d[k]=(d[k]||0)+o[k];save('game')};
const sum=k=>Object.values(G.d).reduce((s,d)=>s+(d[k]||0),0);
function streak(){let n=0,t=new Date();t.setHours(12,0,0,0);if(!today().x)t.setDate(t.getDate()-1);while(dayOf(dk(t)).x){n++;t.setDate(t.getDate()-1)}return n}
const best=()=>{let m=0;for(const k of Object.keys(G.d)){const y=new Date(k+'T12:00');if(!G.d[k].x)continue;y.setDate(y.getDate()-1);if(dayOf(dk(y)).x)continue;let n=0;const t=new Date(k+'T12:00');while(dayOf(dk(t)).x){n++;t.setDate(t.getDate()+1)}m=Math.max(m,n)}return m};

/* ---- đồng bộ theo tài khoản Claude (nếu có) ---- */
let col=null,ready=false,busy=false;const dirty=new Set();
/* bài làm đề: ex = đọc, nghe, luyện theo dạng; exv = bài viết (cô đọc và chấm). laV: mã bài làm có phải bài viết không */
const laV=k=>{const e=EX[k.replace(/\.\w+$/,'')];return e?isV(e):/^viet-/.test(k)},exP=k=>Object.fromEntries(Object.entries(ex).filter(([i])=>laV(i)===(k==='exv')));
/* gộp bài làm của hai máy: lượt làm mới hơn thắng; cùng một lượt thì gộp câu trả lời, bản đã nộp thắng bản đang làm. x = câu đã bỏ chọn */
const gopB=(a,b)=>{if(a.t0!==b.t0)return{...(a.t0>b.t0?a:b)};const[n,o]=!a.done===!b.done?(a.u||0)>=(b.u||0)?[a,b]:[b,a]:a.done?[a,b]:[b,a],g={...o,...n,u:Math.max(a.u||0,b.u||0),el:Math.max(a.el||0,b.el||0)};
  if(!n.done){g.a={...o.a,...n.a};for(const i in n.x||{})if(n.a[i]===undefined)delete g.a[i];if(o.r||n.r)g.r={...o.r,...n.r};if(o.s||n.s)g.s={...o.s,...n.s}}return g};
/* so hai bài làm, bỏ qua thứ chỉ có nghĩa trên từng máy: đồng hồ, bài nghe đang phát, chỉ xem câu sai */
const chuB=o=>JSON.stringify({...o,el:0,tr:0,w:0,u:0},(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([p],[q])=>p<q?-1:1)):v);
const val=k=>k==='log'?log:k==='ex'||k==='exv'?exP(k):k==='kq'?kq:k==='game'?{d:G.d,n:G.n,h:G.h}:k.startsWith('srs-')?srs[k.slice(4)]:own[k.slice(4)];
function save(k){k==='log'?store('log',log):k==='kq'?store('kq',kq):k==='game'?store('game',G):k.startsWith('srs-')?store('srs',srs):store('own',own);dirty.add(k);hen(k==='kq')}
/* đang làm dở bài thì gom 3 phút mới gửi một lần, đỡ tốn lượt ghi của gói miễn phí; nộp bài, xong bước học hay rời trang thì gửi ngay */
function hen(cham){if(cham&&save.t)return;clearTimeout(save.t);save.t=setTimeout(push,cham?18e4:5000)}
async function push(){clearTimeout(save.t);save.t=0;if(!ready||busy)return;busy=true;let bad=false;
  for(const k of[...dirty]){dirty.delete(k);try{await col.doc(k).set({j:JSON.stringify(val(k))})}catch{dirty.add(k);bad=true;break}}
  busy=false;$('#sync').textContent=bad?'Chưa đồng bộ được, tiến độ vẫn lưu trên máy này.':'Tiến độ được đồng bộ theo tài khoản của bạn.';TK.tom();if(dirty.size){clearTimeout(save.t);save.t=setTimeout(push,bad?15000:900)}}
function merge(k,r){ // trả về true nếu máy này có dữ liệu mới hơn
  let mine=false;
  if(k==='log'){const ids=new Set(r.map(x=>x.t));mine=log.some(x=>!ids.has(x.t));for(const x of r){const o=log.find(y=>y.t===x.t);if(o){if((x.u||0)>(o.u||0))Object.assign(o,x);else if((o.u||0)>(x.u||0))mine=true}}const m=new Set(log.map(x=>x.t));log=[...log,...r.filter(x=>!m.has(x.t))].sort((a,b)=>b.t-a.t).slice(0,200);store('log',log);if(r.length>=200)mine=log.some(x=>!ids.has(x.t))}
  else if(k==='game'){const D=r.d||{},N=r.n||{};for(const t in G.d)for(const f in G.d[t])if((G.d[t][f]||0)>(D[t]?.[f]||0))mine=true;for(const i in G.n)if(G.n[i]>(N[i]||0))mine=true;if((r.h?.t||0)>(G.h?.t||0))G.h=r.h;else if((G.h?.t||0)>(r.h?.t||0))mine=true;
    for(const t in D){const o=G.d[t]??={};for(const f in D[t])o[f]=Math.max(o[f]||0,+D[t][f]||0)}for(const i in N)G.n[i]=Math.max(G.n[i]||0,+N[i]||0);store('game',G)}
  else if(k.startsWith('srs-')){const l=k.slice(4),a=srs[l]||{};for(const w in a)if(!r[w]||a[w].t>r[w].t)mine=true;for(const w in r){const n=LES[l]?cid(LES[l],w):l,m=ten(n,w);if(n!==l||m!==w){const z=n===l?a:srs[n]??={},b=hon(z[m],r[w]);if(b!==z[m]){z[m]=b;dirty.add('srs-'+n)}}else if(!a[w]||r[w].t>a[w].t)a[w]=r[w];else if(r[w].g&&!a[w].g&&a[w].t===r[w].t)a[w].g=1}srs[l]=a;store('srs',srs)}
  else if(k==='kq'){for(const i in kq)if(!r[i])mine=true;for(const i in r){const a=kq[i],b=r[i];if(!a||a[1]===b[1]){kq[i]=a&&a[0]>b[0]?a:b;continue}const[n,o]=a[0]>=b[0]?[a,b]:[b,a],s=Array.from({length:Math.max(a[1].length,b[1].length)},(_,j)=>+n[1][j]?n[1][j]:o[1][j]||'0').join('');if(s!==b[1])mine=true;kq[i]=[n[0],s]}store('kq',kq)}
  else if(k==='ex'||k==='exv'){let v=0;for(const i in r){const a=ex[i],b=r[i];if(!b?.m||!b.a)continue;if(!a){ex[i]=b;continue}const g=gopB(a,b),j=chuB(g);if(j!==chuB(b))mine=true;if(j!==chuB(a)){for(const f in a)delete a[f];Object.assign(a,g);if(cur?.st===a)v=1}}
    if(Object.keys(exP(k)).some(i=>!r[i]))mine=true;store('exam',ex);if(k==='exv')apCham();if(v&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))redraw()}
  else if(k.startsWith('own-')){const l=k.slice(4);if(!own[l]||r.t>own[l].t)own[l]=r;else mine=own[l].t>r.t;store('own',own);AL.clear()}
  return mine}
(async()=>{try{const[db,user]=await Promise.all([TK.db,TK.user]);const id=await user?.id();if(!db||!id)return;
  col=db.collection('data/users/'+id);
  col.onSnapshot(s=>{const seen=new Set();s.docs.forEach(d=>{try{seen.add(d.id);if(merge(d.id,JSON.parse(d.data().j)))dirty.add(d.id)}catch{}});
    if(s.metadata?.fromCache)return;
    if(!ready){ready=true;for(const l in srs)if(!seen.has('srs-'+l))dirty.add('srs-'+l);for(const l in own)if(!seen.has('own-'+l))dirty.add('own-'+l);if(log.length&&!seen.has('log'))dirty.add('log');if((Object.keys(G.d).length||G.h)&&!seen.has('game'))dirty.add('game');if(Object.keys(kq).length&&!seen.has('kq'))dirty.add('kq');for(const k of['ex','exv'])if(!seen.has(k)&&Object.keys(exP(k)).length)dirty.add(k);if(!S&&!P&&!dh&&!$('#dlg').open&&/^(|home|gio-hoc|giao-trinh|danh-sach|ngu-phap|on-cau|topik.*|luyen-.*|theo-dang|dang-.*|nhiem-vu|ho-so|lich-su)$/.test(location.hash.slice(1))&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))draw()}
    push()},()=>{ready=false;$('#sync').textContent='Chưa đồng bộ được, tiến độ vẫn lưu trên máy này.'})}catch{}})();

/* ---- lặp lại ngắt quãng ---- */
function next(c,g){const now=Date.now(),m=c&&c.iv&&g>1?Math.max(nho(c),Math.round((now-c.t)/DAY)):0;c=c?{...c}:{iv:0,ef:2.5};
  if(g===1){c.ef=Math.max(1.3,c.ef-.2);c.iv=0}
  else if(c.iv<1)c.iv=g===2?0:g===3?1:4;
  else{c.iv=Math.min(365,Math.max(c.iv+1,Math.round(c.iv*(g===2?1.2:g===3?c.ef:c.ef*1.3))));c.ef=Math.max(1.3,c.ef+(g===2?-.15:g===4?.1:0))}
  c.due=now+(c.iv?c.iv*DAY-36e5*4:g===1?6e4:6e5);c.t=now;c.m=m;return c}
/* xem lại khi chưa đến hạn mà vẫn nhớ thì giữ nguyên lịch, để học thẻ nhiều lần trong ngày không đẩy ngày ôn ra xa */
const som=c=>!!c&&c.iv>0&&c.due>Date.now(),cham=(c,g)=>som(c)&&g>1?c:next(c,g);
const when=c=>c.iv?c.iv<30?c.iv+' ngày':Math.round(c.iv/30)+' tháng':c.due-c.t<=6e4?'1 phút':'10 phút';
const setCard=(l,w,c)=>{(srs[l]??={})[ten(l,w)]=c;save('srs-'+l)};
/* chữ và từ của bài bảng chữ cái có sẵn file đọc trong am/, tên file là mã chữ; máy không có giọng tiếng Hàn vẫn nghe được */
const CH=window.CHU,amS=new Set(CH.am.split('|')),nguyen=c=>jV.includes(c),amC=c=>nguyen(c)?amT(11,jV.indexOf(c)):amT(jC.indexOf(c),0);let amO;
const amK=t=>{t=t.replace(/\(.*?\)/g,'').trim();return t.length===1&&(nguyen(t)||jC.includes(t))?amC(t):t.replace(/[^가-힣]/g,'')},coAm=t=>amS.has(amK(t));
/* từ vựng: file đọc trong tu/, tên file là mã chữ, từ chưa có file thì ghi trong tu-am.js. Chữ cái và từ một chữ của bài bảng chữ cái vẫn dùng am/ */
const TA=window.TUAM||{co:'',thieu:''},tuK=t=>t.replace(/\(.*?\)/g,'').replace(/[^가-힣A-Za-z0-9]/g,'');let tuS;
const tuCo=k=>{if(!tuS){tuS=new Set();for(const id in LES)if((' '+TA.co+' ').includes(' '+LES[id].b.id+' '))for(const w of LES[id].base)tuS.add(tuK(w[0]));for(const x of TA.thieu.split('|'))tuS.delete(x)}return tuS.has(k)};
const maF=k=>[...k].map(c=>c.charCodeAt(0).toString(16)).join('-')+'.mp3',amF=t=>{const a=amK(t),k=tuK(t);return amS.has(a)&&(!k||a===k)&&(a.length===1||!tuCo(k))?'am/'+maF(a):tuCo(k)?'tu/'+maF(k):''};
/* câu ngữ pháp: file đọc trong np/, tên file là mã tính từ câu; np-am.js ghi những mã đã có file. Câu cô sửa trên web thì mã khác, web tự đọc bằng giọng máy */
const maN=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of t.replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim()){const x=c.charCodeAt(0);a=Math.imul(a^x,2654435761);b=Math.imul(b^x,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)},NPA=new Set((window.NPAM||'').split(' ')),npF=t=>{if(!NPA.size)return'';const h=maN(t);return NPA.has(h)?`np/${h}.mp3`:''};
const fileA=t=>VA.get(t)||amF(t)||npF(t);
function say(t){bkS();const f=fileA(t);if(!f)return doc(t);window.speechSynthesis?.cancel();amO??=new Audio;amO.src=f;amO.play()?.catch(e=>{if(e.name!=='AbortError'&&e.name!=='NotAllowedError'&&amO.src.endsWith(f))doc(t)})}
let voice;
/* hội thoại "가: … 나: …" hoặc "A: … B: …": tách từng lượt nói, không đọc tên người nói; người thứ hai giọng trầm hơn */
const luotN=t=>{const o=[];for(const x of t.replace(/\(.*?\)/g,'').replace(/[·\/~]/g,', ').split(/(?:^|\s)(?=[가나다라A-D] ?: )/)){const m=/^([가나다라A-D]) ?: /.exec(x),c=x.slice(m?m[0].length:0).trim();if(c)o.push([c,m&&/[나라BD]/.test(m[1])?1:0])}return o};
function doc(t){amO?.pause();const s=window.speechSynthesis;if(!s)return toast('Trình duyệt này không hỗ trợ đọc.');s.cancel();voice=s.getVoices().find(v=>/^ko/i.test(v.lang));if(!voice&&s.getVoices().length)toast('Máy chưa có giọng đọc tiếng Hàn. Hãy cài trong phần cài đặt giọng nói.');for(const[c,b]of luotN(t)){const u=new SpeechSynthesisUtterance(c);u.lang='ko-KR';u.rate=.9;if(b)u.pitch=.75;if(voice)u.voice=voice;s.speak(u)}}
function toast(t){$('#msg').textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>$('#msg').textContent='',3500)}
const spk=t=>`<button class="ic" data-a="say" data-v="${esc(t)}" aria-label="Nghe ${esc(t)}">${SPK}</button>`;

/* ---- trang ---- */
/* ---- nhân vật: hổ con và chim ác là (theo tranh dân gian Hàn Quốc) ---- */
const eye=(x,y,m)=>m==='sad'?`<path d="M${x-5} ${y+1}q5-5 10 0" fill="none" stroke="#3b2208" stroke-width="3" stroke-linecap="round"/>`:m==='yay'?`<path d="M${x-6} ${y+3}q6-9 12 0" fill="none" stroke="#3b2208" stroke-width="3.6" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="${y}" rx="5.4" ry="6.6" fill="#3b2208"/><circle cx="${x+1.8}" cy="${y-2.4}" r="2" fill="#fff"/>`;
const TIGER=(m='hi')=>{const arm=(d)=>`<path d="${d}" fill="none" stroke="#f08a00" stroke-width="13" stroke-linecap="round"/>`,paw=(x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff0d6"/>`;
 return`<svg class="ch" viewBox="0 0 128 136" aria-hidden="true"><ellipse cx="62" cy="130" rx="36" ry="5" fill="#000" opacity=".13"/><path d="M88 114c22 5 30-12 20-27" fill="none" stroke="#f08a00" stroke-width="10" stroke-linecap="round"/><path d="M110 94c0-3-1-5-2-7" stroke="#6b3a0a" stroke-width="10" stroke-linecap="round"/>
 ${m==='hi'?arm('M86 92C98 88 104 78 106 66')+paw(106,64)+arm('M38 94C32 100 30 104 32 110')+paw(33,111):m==='yay'?arm('M86 90C100 84 106 74 107 60')+paw(107,58)+arm('M38 90C24 84 18 74 17 60')+paw(17,58):m==='sad'?arm('M38 94C32 100 30 106 32 114')+paw(33,115)+arm('M86 94C92 100 94 106 92 114')+paw(91,115):''}
 <path d="M34 104c0-20 11-32 28-32s28 12 28 32c0 17-10 25-28 25s-28-8-28-25z" fill="#ff9f0f"/><path d="M45 109c0-12 7-20 17-20s17 8 17 20c0 11-7 18-17 18s-17-7-17-18z" fill="#fff0d6"/><path d="M36 97l9 3M35 107l8 1M88 97l-9 3M89 107l-8 1" stroke="#6b3a0a" stroke-width="4" stroke-linecap="round"/><ellipse cx="48" cy="127" rx="11" ry="6" fill="#f08a00"/><ellipse cx="76" cy="127" rx="11" ry="6" fill="#f08a00"/>
 <circle cx="28" cy="20" r="13" fill="#f08a00"/><circle cx="96" cy="20" r="13" fill="#f08a00"/><circle cx="29" cy="21" r="6.5" fill="#ffd9b0"/><circle cx="95" cy="21" r="6.5" fill="#ffd9b0"/>
 <path d="M17 46C17 22 36 11 62 11s45 11 45 35c0 23-18 36-45 36S17 69 17 46z" fill="#ff9f0f"/><path d="M62 13v14M50 15l3 11M74 15l-3 11M54 32h16" stroke="#6b3a0a" stroke-width="4.4" stroke-linecap="round"/><path d="M18 42l12 3M18 54l12-1M106 42l-12 3M106 54l-12-1" stroke="#6b3a0a" stroke-width="4.4" stroke-linecap="round"/>
 <path d="M38 64c0-9 9-13 24-13s24 4 24 13-10 16-24 16-24-7-24-16z" fill="#fff0d6"/>${eye(44,46,m)}${eye(80,46,m)}<path d="M56 56h12l-6 7z" fill="#6b3a0a" stroke="#6b3a0a" stroke-width="2" stroke-linejoin="round"/>${m==='sad'?'<path d="M54 74q8-7 16 0" fill="none" stroke="#6b3a0a" stroke-width="3" stroke-linecap="round"/><path d="M84 54c4 6 5 9 1 11-4 0-5-4-1-11z" fill="#1cb0f6"/>':'<path d="M51 67q11 13 22 0z" fill="#8c2f2f"/><path d="M56 71q6 5 12 0-6-3-12 0z" fill="#ff8a8a"/>'}<circle cx="34" cy="60" r="5" fill="#ff7a59" opacity=".55"/><circle cx="90" cy="60" r="5" fill="#ff7a59" opacity=".55"/>
 ${m==='read'?'<path d="M22 96c14-6 28-5 40 2 12-7 26-8 40-2v26c-14-5-28-4-40 3-12-7-26-8-40-3z" fill="#1cb0f6"/><path d="M28 98c12-4 23-3 33 3v20c-10-6-21-7-33-4zM96 98c-12-4-23-3-33 3v20c10-6 21-7 33-4z" fill="#fff"/><path d="M34 105q10-2 20 2M34 112q10-2 20 2M90 105q-10-2-20 2M90 112q-10-2-20 2" stroke="#b9c6cf" stroke-width="2.4" fill="none"/>'+paw(24,110)+paw(100,110):''}</svg>`};
const BIRD=(m='hi')=>`<svg class="ch" viewBox="0 0 128 136" aria-hidden="true"><ellipse cx="60" cy="130" rx="30" ry="5" fill="#000" opacity=".13"/><path d="M82 92l36 28-8 6-38-18z" fill="#1899d6"/><path d="M80 100l28 26-10 3-26-16z" fill="#243447"/><path d="M50 116v10M68 116v10" stroke="#f08a00" stroke-width="5" stroke-linecap="round"/><path d="M42 128h14M60 128h14" stroke="#f08a00" stroke-width="5" stroke-linecap="round"/>
 <path d="M24 82c0-24 14-40 36-40s34 18 34 42-14 36-34 36-36-14-36-38z" fill="#2f4257"/><path d="M34 90c0-14 9-22 24-22s24 10 24 24-9 26-24 26-24-12-24-28z" fill="#fff"/>
 ${m==='yay'?'<path d="M88 74c14-4 22-16 24-32-16 2-28 10-32 24zM30 74C16 70 8 58 6 42c16 2 28 10 32 24z" fill="#1cb0f6"/>':'<path d="M80 70c14 6 16 24 8 38-12-4-18-18-14-34zM36 72c-10 8-12 22-6 34 10-4 14-16 12-30z" fill="#1cb0f6"/>'}
 <path d="M24 42C24 22 38 10 58 10s36 12 36 32-14 30-36 30S24 62 24 42z" fill="#2f4257"/><path d="M54 12c-2-6 2-9 8-10-2 4-1 7 1 9z" fill="#2f4257"/><circle cx="45" cy="38" r="10.5" fill="#fff"/><circle cx="73" cy="38" r="10.5" fill="#fff"/>${m==='yay'?'<path d="M39 40q6-9 12 0M67 40q6-9 12 0" fill="none" stroke="#243447" stroke-width="3.6" stroke-linecap="round"/>':'<circle cx="47" cy="39" r="5.4" fill="#243447"/><circle cx="71" cy="39" r="5.4" fill="#243447"/><circle cx="49" cy="37" r="1.9" fill="#fff"/><circle cx="73" cy="37" r="1.9" fill="#fff"/>'}<path d="M50 50c5-4 13-4 18 0-2 8-5 12-9 12s-7-4-9-12z" fill="#ffb020"/><path d="M50 50c6 4 12 4 18 0" fill="none" stroke="#cc7800" stroke-width="2"/></svg>`;
/* biểu tượng màu */
/* hình nút: khung 48×48, vẽ phẳng nhiều lớp. s nét, f mảng, r khung bo góc, o tròn, e bầu dục */
const{I,STAR}=(()=>{const s=(d,c,w=2,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`,f=(d,c,x='')=>`<path d="${d}" fill="${c}"${x}/>`,r=(x,y,w,h,q,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`,o=(x,y,q,c)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${c}"/>`,e=(x,y,a,b,c,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${t}/>`;
return{I:{// nhà hanok
nha:r(5,40,38,4,2,'#b9a48f')+r(9,22,30,19,1,'#fff1d6')+r(9,22,4,19,1,'#a8542c')+r(35,22,4,19,1,'#a8542c')+r(17,26,14,15,1,'#a8542c')+r(18.8,27.8,4.6,13.2,.5,'#ffd98a')+r(24.6,27.8,4.6,13.2,.5,'#ffd98a')+s('M18.800 32h4.600M18.800 36.500h4.600M24.600 32h4.600M24.600 36.500h4.600','#a8542c',1.2)+f('M1.500 19.500C8 19 12.500 14 15 8.500h18c2.500 5.500 7 10.500 13.500 11-1 3.500-3.500 5-6.500 4.500-10-1.600-22-1.600-32 0-3 .5-5.500-1-6.500-4.500z','#2f7d8c')+f('M13.500 11.500L15 8.500h18l1.500 3z','#256472')+s('M19 12.500c-.8 3.500-2.500 6.500-5 9M24 12.500v8.700M29 12.500c.8 3.500 2.500 6.500 5 9','#7cc4cf',1.7)+r(13,5,22,4.5,2.2,'#1d4f5b')+s('M8 24c10-1.600 22-1.600 32 0','#ff7a5c',2),
// sách mở có chữ 가
book:f('M24 41c-6-4-13-4.500-20-3V12c7-1.500 14-1 20 3 6-4 13-4.500 20-3v26c-7-1.500-14-1-20 3z','#3f9a02')+f('M24 38.500c-6-4-13-4.500-20-3V8.500c7-1.500 14-1 20 3 6-4 13-4.500 20-3v27c-7-1.500-14-1-20 3z','#58cc02')+f('M24 37.500c-5-3.500-11-4-17-3V9.500c6-1 12-.5 17 3z','#fffaf0')+f('M24 37.500c5-3.500 11-4 17-3V9.500c-6-1-12-.5-17 3z','#fff')+f('M24 12.500c-2.500-1.700-5-2.700-8-3.100v25c3 .4 5.500 1.400 8 3.100z','#000',' opacity=".05"')+s('M10 16.500h5.500c0 4.500-2 8-5 10','#ff7a5c',2.8)+s('M19.500 14.500v14M19.500 20.500h2.300','#ff7a5c',2.6)+s('M28.500 17.500c3-1.300 6-1.600 9-1.400M28.500 22.500c3-1.300 6-1.600 9-1.400M28.500 27.500c2-.9 4-1.300 6-1.400','#8fd44a',2.4)+f('M34 5.500h5.500v9.500l-2.750-2.500-2.750 2.500z','#ffc800'),
// tờ đề, bút chì, dấu tích
topik:r(7,5,28,38,5,'#8f4fc0')+r(7,3,28,37.500,5,'#ce82ff')+r(11,9,20,27,2.5,'#fff')+r(15,1.500,12,6.500,3,'#ffc800')+o(16,16,2.4,'#58cc02')+o(16,23,2.4,'#e3d3f0')+o(16,30,2.4,'#e3d3f0')+s('M21 16h6.500M21 23h6.500M21 30h3','#b9a3cc',2.2)+`<g transform="rotate(38 36 30)">`+r(32.500,13,7,5,2,'#ff86d0')+r(32.500,16.500,7,19,0,'#ffb020')+r(34.800,16.500,2.400,19,0,'#ffd36b')+f('M32.500 35.500h7L36 43z','#ffe2bd')+f('M34.700 40.200h2.600L36 43z','#3a3a3a')+r(32.500,16.500,7,2,0,'#d8dde0')+'</g>',
// võ phục taekwondo, đai
gym:f('M15 5L5.500 12 2.500 28l7 1.500L12 22v21h24V22l2.500 7.500 7-1.500-3-16L33 5l-9 5z','#9db8c9')+f('M15 5L5.500 12 2.500 26l7 1.500L12 20v20h24V20l2.500 7.500 7-1.500-3-14L33 5l-9 5z','#eef7fd')+s('M15 5L5.500 12 2.500 26l7 1.500L12 20v20h24V20l2.500 7.500 7-1.500-3-14L33 5','#7d9db1',2.2)+f('M15 5h18l-2 4-7 9-7-9z','#ffd9b0')+f('M14.500 4.500l4-.500L31 24l-3.500 3z','#1cb0f6')+f('M33.500 4.500l-4-.500L17 24l3.500 3z','#1899d6')+r(11.500,26,25,5.500,1.5,'#2b3640')+f('M22 30l-6 10 4 1.500 5-10zM26 30l6 10-4 1.500-5-10z','#2b3640')+r(20.500,25,7,7.500,2.5,'#46545f')+s('M17.800 38.200l2.800 1M30.200 38.200l-2.800 1','#ffc800',1.8),
// túi phúc bokjumeoni
chest:f('M15 13C6 19 3 27 4 34c1 7 8 10 20 10s19-3 20-10c1-7-2-15-11-21z','#d92f45')+f('M15 13C6 19 3 27 4 33c1 6 8 8.500 20 8.500S43 39 44 33c1-6-2-14-11-20z','#ff5468')+f('M13 4.500c3 1.500 4.500 0 6-1 2 1.800 3.500 2 5 0 1.500 2 3 1.800 5 0 1.500 1 3 2.500 6 1L32 14H16z','#ff8a98')+r(12.500,11.500,23,4.500,2.2,'#ffc800')+s('M15 15.500c-3 2-4 5-3.500 8M33 15.500c3 2 4 5 3.500 8','#ffc800',2)+o(11.500,25,2,'#1cb0f6')+o(36.500,25,2,'#1cb0f6')+o(24,29,8,'#ffe08a')+f('M16 29a8 8 0 0 1 16 0 4 4 0 0 1-8 0 4 4 0 0 0-8 0z','#e8304a')+f('M32 29a8 8 0 0 1-16 0 4 4 0 0 1 8 0 4 4 0 0 0 8 0z','#1c6fd0'),
// mặt hổ
me:o(10,12,7,'#f08a00')+o(38,12,7,'#f08a00')+o(10.500,12.500,3.6,'#ffd3da')+o(37.500,12.500,3.6,'#ffd3da')+e(24,26,20,18.5,'#ff9f1c')+e(16,32,8.5,7.5,'#fff4e0')+e(32,32,8.5,7.5,'#fff4e0')+e(24,36,9,7,'#fff4e0')+s('M24 9v6M18.500 10.500l1.500 4M29.500 10.500l-1.500 4M5.500 24l4.500 1M42.500 24l-4.500 1M6 30l4-.5M42 30l-4-.5','#6b3d10',2.4)+e(16.500,24,2.7,3.4,'#2b2b2b')+e(31.500,24,2.7,3.4,'#2b2b2b')+o(17.400,22.700,1,'#fff')+o(32.400,22.700,1,'#fff')+f('M21 29.500h6c0 2-1.500 3.200-3 3.200s-3-1.200-3-3.200z','#e2607a')+s('M24 32.500v1.500c-1 2.200-4 2.200-5 .5M24 34c1 2.200 4 2.200 5 .5','#6b3d10',1.8),
// cúp
cup:s('M13 9H5c0 8 4 12 10 12.500M35 9h8c0 8-4 12-10 12.500','#e0a800',4)+f('M12 4h24v14c0 7.500-5 12.500-12 12.500S12 25.500 12 18z','#ffc800')+f('M12 4h7v14c0 6 1.500 10 5 12.500-7 0-12-5-12-12.500z','#ffe08a')+f('M21.500 29h5v7h-5z','#e0a800')+r(14,35,20,4.5,2.2,'#ffc800')+r(11,39,26,5.500,2.500,'#a8542c')+f('M24 9l2.200 4.500 5 .7-3.600 3.500.9 5L24 20.300l-4.500 2.400.9-5-3.600-3.500 5-.7z','#fff'),
// tai nghe, nốt nhạc
ear:s('M7 30v-6a17 17 0 0 1 34 0v6','#8f4fc0',5)+s('M7.500 23a17 17 0 0 1 33 0','#ce82ff',2.4)+r(3,26,12,17,5.5,'#8f4fc0')+r(3,25,12,16,5.5,'#ce82ff')+r(33,26,12,17,5.5,'#8f4fc0')+r(33,25,12,16,5.5,'#ce82ff')+r(5.500,29,3,8,1.5,'#f0d9ff')+r(35.500,29,3,8,1.5,'#f0d9ff')+s('M21.500 34V22l7.500-2v12','#ff9600',2.6)+e(19.500,34.300,2.9,2.3,'#ff9600')+e(27,32.300,2.9,2.3,'#ff9600'),
// quân ghép chữ
tile:`<g transform="rotate(-8 14 26)">`+r(3,15,21,24,5,'#c96a00')+r(3,12.500,21,23.500,5,'#ff9600')+s('M8.500 19h10c0 6-2 9.500-6 12','#fff',3.6)+'</g><g transform="rotate(8 34 24)">'+r(25,13,20,24,5,'#c79a00')+r(25,10.500,20,23.500,5,'#ffc800')+s('M33 15v14.500M33 22.200h5.500','#6b4a00',3.6)+'</g>'+s('M22 6.500V3M17.500 8l-2-2.800M26.500 8l2-2.800','#ff7a5c',2.4),
// hai người nói chuyện
talk:f('M20 17h20a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-1l1 6.500-8-6.500H20z','#00a37c')+f('M8 4h23a5.500 5.500 0 0 1 5.500 5.500v14A5.500 5.500 0 0 1 31 29H18l-9.500 8 1-8H8a5.500 5.500 0 0 1-5.500-5.500v-14A5.500 5.500 0 0 1 8 4z','#19d6a8')+o(12,16.500,2.5,'#fff')+o(19.500,16.500,2.5,'#fff')+o(27,16.500,2.5,'#fff'),
// bút lông, nét mực
but:s('M5 41c6-3 9 2 15 0s9-3 14-1','#6f8fa3',4.4)+`<g transform="rotate(42 26 20)">`+r(23,-3,6,24,2.500,'#c97a35')+r(24.200,-3,1.800,24,.9,'#e8a765')+r(22.500,19,7,5,1.5,'#e8304a')+f('M22.500 24h7c1.500 5-1 9-3.500 13-2.500-4-5-8-3.500-13z','#fff1d6')+f('M22.700 30c1-.8 5.600-.8 6.600 0-.6 2.700-2 4.800-3.300 7-1.300-2.200-2.700-4.300-3.300-7z','#4b6373')+s('M26-3v-3','#e8304a',2)+'</g>',
// con dấu chữ Hán
han:r(5,9,38,36,8,'#c93a2a')+r(5,5,38,36,8,'#ff6b52')+`<rect x="9.500" y="9.500" width="29" height="27" rx="4" fill="none" stroke="#fff" stroke-width="1.800"/>`+s('M24 13v3.500M15 18.500h18M18 18.500c2 6.500 7 11.500 14 14M30 18.500c-2 6.500-7 11.500-14 14','#fff',3),
// sai, đúng
x:o(24,25.500,20,'#c92f2f')+o(24,23.500,20,'#ff4b4b')+s('M17 16.500l14 14M31 16.500l-14 14','#fff',5.2)+s('M10 17c2-5 6-8 11-9','#fff',2.4,' opacity=".45"'),
ok:o(24,25.500,20,'#3f9a02')+o(24,23.500,20,'#58cc02')+s('M15 24.500l6.500 6.500L33.500 17','#fff',5.4)+s('M10 17c2-5 6-8 11-9','#fff',2.4,' opacity=".45"'),
// ghép hình: từng dạng
dg:f('M5 5h16v5.500a4 4 0 1 0 0 8V24h-5.500a4 4 0 1 1-8 0H5z','#1cb0f6')+f('M25 5h18v19h-5.500a4 4 0 1 0-8 0H25v-5.500a4 4 0 1 1 0-8z','#ffc800')+f('M5 28h3a4 4 0 1 0 7 0h6v5.500a4 4 0 1 1 0 8V43H5z','#58cc02')+`<g transform="translate(2 2) rotate(8 34 36)">`+f('M25 28h5.500a4 4 0 1 1 7 0H43v15H25v-3.500a4 4 0 1 0 0-8z','#ff7a5c')+'</g>',
// lửa, ngọc
gio:f('M7 45l5-7 4 3-5 6zM41 45l-5-7-4 3 5 6z','#c77700')+o(11,10,7,'#ff9600')+o(37,10,7,'#ff9600')+o(24,27,19,'#e8840a')+o(24,26,18,'#ffc800')+o(24,26,13.500,'#fff')+s('M24 15.500v1.500M24 35v1.500M13.500 26h1.500M33 26h1.500','#b9c4cb',2)+s('M24 18.500V26l5.500 3.500','#2b3640',3)+o(24,26,2,'#ff4b4b')+r(22,3,4,5,1.5,'#c77700'),
fire:f('M26 2c1.500 7-3.500 9.500-5.500 15-2.500-1.500-3.500-4-3.500-7C10 16 7 22 7 28.500 7 39 14.500 46 24 46s17-7 17-17.500C41 17 31.500 14 26 2z','#ff7a1a')+f('M26 2c1.500 7-3.500 9.500-5.500 15-2.500-1.500-3.500-4-3.500-7C10 16 7 22 7 28.500c0 3.500.8 6.600 2.300 9.200C9 27 15 24 19 22c4-5 9-9 7-20z','#ffa02e')+f('M24 44c-6.500 0-10-4-10-9 0-6 6-8 8.500-14.500C27 25 34 28 34 35c0 5-3.500 9-10 9z','#ffd21f')+f('M24 44c-3.500 0-5.500-2.200-5.500-5 0-3.500 3.500-4.500 5-8.500 2.500 3 6 5 6 8.500 0 2.800-2 5-5.500 5z','#fff6c9'),
gem:f('M13 5h22l10 13-21 26L3 18z','#1899d6')+f('M13 5h22l-4 13H17z','#9fe3ff')+f('M13 5L3 18h14z','#5cc8f8')+f('M35 5l10 13H31z','#38b6f0')+f('M17 18h14l-7 26z','#4cc3fa')+f('M3 18h14l7 26z','#1cb0f6')+s('M18.500 9h7','#fff',2.2),
// lớp học: bảng và học sinh
lop:r(5,3,38,26,4,'#a8542c')+r(8,6,32,20,2,'#2f8f5b')+s('M17 11.500h7c0 4-1.700 6.800-5 9M29 10.500v11M29 15.800h3.500','#fff',2.4)+o(13,32,5.5,'#ff9600')+o(35,32,5.5,'#ce82ff')+f('M3.500 46c0-6 4-9 9.500-9s9.500 3 9.500 9z','#ff9600')+f('M25.500 46c0-6 4-9 9.500-9s9.500 3 9.500 9z','#ce82ff')+o(24,29.500,6,'#1cb0f6')+f('M13 46c0-7 4.500-10.500 11-10.500S35 39 35 46z','#1cb0f6'),
// lá cờ
flag:'<g transform="scale(2)"><rect x="1" y="4" width="22" height="16" rx="3" fill="#fff" stroke="#cfd6da"/><g transform="rotate(34 12 12)"><path d="M7.600 12a4.400 4.400 0 0 1 8.800 0z" fill="#cd2e3a"/><path d="M7.600 12a4.400 4.400 0 0 0 8.800 0z" fill="#0047a0"/><circle cx="9.800" cy="12" r="2.200" fill="#cd2e3a"/><circle cx="14.200" cy="12" r="2.200" fill="#0047a0"/></g><path d="M3.300 8.200l2-2.600M4.200 8.900l2-2.600M18.700 5.600l2 2.600M17.800 6.300l2 2.600M3.300 15.800l2 2.600M4.200 15.100l2 2.600M18.700 18.400l2-2.600M17.800 17.700l2-2.600" stroke="#222" stroke-width=".8"/></g>'},
STAR:'<svg viewBox="0 0 48 48" aria-hidden="true">'+f('M24 4.500l6 12.300 13.500 1.900-9.800 9.500 2.400 13.400L24 35.200 11.900 41.600l2.400-13.400-9.800-9.500L18 16.800z','currentColor',' stroke="currentColor" stroke-width="3.500" stroke-linejoin="round"')+f('M24 7l5 10.500-5 7.500zM24 25l5.500 5.500 4.500 9.300-10-5.500zM24 25l-14.500 2.500L6.500 19.500l11.500-2z','#000',' opacity=".09"')+s('M14.500 20.500l4.500-.7 2-4','#fff',2.6,' opacity=".7"')+'</svg>'}})();
const ico=(k,c='')=>`<svg class="ci ${c}" viewBox="0 0 48 48" aria-hidden="true">${I[k]}</svg>`;
const XIC=svg('<path d="M5 5l14 14M19 5L5 19"/>'),CUP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v7a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H3c0 4 2 6 5 6M17 5h4c0 4-2 6-5 6" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 14v4M8 21h8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5 9.500-10.500" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const GDE=svg('<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM9 8h6M9 12h6"/>');

/* ---- liên hệ cô Huyền Trang ---- */
const ZURL='https://zaloapp.com/qr/p/1hnxwb83sk99q';
const zalo=()=>`<button class="qr" data-a="qr" aria-label="Phóng to mã QR Zalo"><img src="zalo-qr.png" alt="Mã QR Zalo cô Huyền Trang" width="104" height="104"></button><div><h2>Liên hệ với cô Huyền Trang</h2><p>Quét mã bằng Zalo để hỏi bài hoặc đăng ký học. Đang dùng điện thoại thì bấm nút bên dưới.</p></div><a class="b s" href="${ZURL}" target="_blank" rel="noopener">Mở Zalo</a>`;
/* ---- khung: chỉ số, cột phải ---- */
const MOI=30,MOI1=15,ONM=150,TRE=100; // số từ mới mỗi ngày; số từ mới khi còn nợ hơn TRE từ quá hạn; số từ ôn nhiều nhất một ngày
/* từ đáng lẽ phải ôn từ hôm trước. Số từ mới của ngày chốt một lần (sau khi đã lấy tiến độ từ tài khoản) để không nhảy giữa ngày */
const tre=()=>{const t=new Date().setHours(0,0,0,0);return due().filter(x=>card(x.l,x.k).due<t).length};
const moiN=()=>{if(cfg.mn?.[0]===dk())return cfg.mn[1];const n=tre()>TRE?MOI1:MOI;if(ready||!(window.TK?.db||window.claude?.use)){cfg.mn=[dk(),n];store('cfg',cfg)}return n};
const nhacOn=f=>{const n=cfg.nho===dk()?0:tre();if(n<=TRE)return f();cfg.nho=dk();store('cfg',cfg);ask(`Còn ${num(n)} từ chưa ôn`,`Bạn ôn trước để không quên từ cũ nhé. Hôm nay từ mới chỉ còn ${moiN()} từ.`,[['Học từ mới',f],['Ôn trước',()=>prac('due'),1]])};
/* [mã, đích, tên, hình, đã làm]. Hết từ mới trong các phần được mở, hoặc chưa có từ đến hạn, thì nhiệm vụ đó tự bớt */
const nvu=()=>{const t=today(),B=[...BO(),...(duoc('b')?[TB]:[]),...(duoc('h')?[HB]:[])],w=t.w||0,m=Math.min(moiN(),w+B.reduce((s,b)=>s+all(b).filter(x=>!card(x.l,x.k)).length,0)),r=Math.min(ONM,(t.r||0)+(B.length?due().length:0));
  return(B.length?[...(m?[['w',m,`Học ${m} từ mới`,'book']]:[]),...(r?[['r',r,`Ôn ${r} từ đến hạn`,'gym']]:[]),['x',50,'Kiếm 50 điểm','gem']]:[['l',2,'Làm xong 2 bài','book'],['x',40,'Kiếm 40 điểm','gem']]).map(q=>[...q,Math.min(q[1],t[q[0]]||0)])};
const moiT=()=>{const q=nvu().find(q=>q[0]==='w');return q?`<p class="tmn">${ico('chest')}<span>${q[4]<q[1]?`Hôm nay đã học <b>${q[4]}/${q[1]}</b> từ mới`:`Đã đủ <b>${q[1]} từ mới</b> của hôm nay. Giỏi lắm!`}</span></p>`:''};
const qRows=()=>nvu().map(([k,n,t,i,v])=>{return`<div class="qu">${ico(i)}<div><b>${t}</b><div class="pb"><u style="width:${v/n*100}%"></u><span>${v===n?'Đã xong':v+'/'+n}</span></div></div></div>`}).join('');
const weekRow=()=>{const t=new Date();t.setHours(12,0,0,0);t.setDate(t.getDate()-(t.getDay()+6)%7);return`<div class="wk">${['T2','T3','T4','T5','T6','T7','CN'].map(n=>{const k=dk(t),on=!!dayOf(k).x,now=k===dk();t.setDate(t.getDate()+1);return`<span class="${now?'now':''}"><small>${n}</small>${ico('fire',on?'':'off')}</span>`}).join('')}</div>`};
const runEx=()=>Object.keys(ex).map(k=>[k,ex[k]]).filter(([k,s])=>{const e=EX[k.replace(/\.\w+$/,'')];return!s.done&&e&&(duoc(e.dang?'dang':'de')||e.dang?.bu&&duoc('de'))&&(s.m==='thi'||nDone(e,s)>0)}).sort((a,b)=>b[1].t0-a[1].t0)[0];
function rightHTML(h){const o=h==='home',d=o?0:due().length,run=o?0:runEx();
  return`${h==='nhiem-vu'?'':`<section class="cd"><div class="row sp"><h2>Nhiệm vụ hằng ngày</h2><a href="#nhiem-vu">Xem</a></div>${qRows()}</section>`}<section class="cd"><h2>Chuỗi ${streak()} ngày</h2>${weekRow()}<p class="mute">${today().x?'Hôm nay bạn đã học. Mai quay lại để giữ chuỗi nhé.':'Học một bài hôm nay để nối dài chuỗi.'}</p></section>${d?`<section class="cd"><h2>${num(d)} từ cần ôn</h2><p class="mute">Ôn đúng lúc sắp quên thì nhớ lâu hơn.</p><button class="b s" data-a="review">Ôn ngay</button></section>`:''}${run?`<section class="cd"><h2>${EX[run[0].replace(/\.\w+$/,'')].dang?'Dạng câu đang luyện dở':'Đề đang làm dở'}</h2><p class="mute">${esc(EX[run[0].replace(/\.\w+$/,'')].name)}, ${SK[EX[run[0].replace(/\.\w+$/,'')].skill][0]}</p><a class="b s" href="#${run[1].m}-${run[0].replace(/\.\w+$/,'')}">Làm tiếp</a></section>`:''}${h==='ho-so'?'':`<section class="cd zl">${zalo()}</section>`}`}

/* ---- lộ trình: mỗi bài chia thành các bước khoảng 10 từ, cuối bài có kiểm tra ---- */
const parts=L=>L.pt??=(()=>{const g=[],o=[];for(const w of L.base){if(L.xt?.includes(w[3]))continue;const z=g.at(-1);z&&z.g===w[3]?z.w.push(w):g.push({g:w[3],w:[w]})}
  let c=null;const flush=()=>{if(c)o.push(c);c=null};
  for(const x of g){if(x.w.length>11){flush();const n=Math.ceil(x.w.length/10),s=x.w.length/n;for(let i=0;i<n;i++)o.push({g:[x.g],w:x.w.slice(Math.round(i*s),Math.round((i+1)*s))})}else if(c&&c.w.length+x.w.length<=11){c.w.push(...x.w);c.g.push(x.g)}else{flush();c={g:[x.g],w:[...x.w]}}}flush();
  for(let i=o.length-1;i>0;i--)if(o[i].w.length<4&&o[i-1].w.length+o[i].w.length<=13){o[i-1].w.push(...o[i].w);o[i-1].g.push(...o[i].g);o.splice(i,1)}
  return o})();
/* buổi TOPIK II học liền mạch: từ vựng, ngữ pháp, cách làm dạng câu, câu trong đề (lo-trinh.js). Bước lt: g ngữ pháp, c cách làm, b câu trong đề, e đề trọn, m thi thử.
 Buổi có đề trọn hoặc thi thử buổi 60 thì làm đề trước, học từ sau. Phần nào cô chưa mở thì không có bước đó */
const SKT={n:'nghe',d:'doc',v:'viet'},SKN={nghe:'Nghe',doc:'Đọc',viet:'Viết'},soC=s=>{const o=[];for(const x of[...new Set(s.split(' '))].sort((a,b)=>parseInt(a)-parseInt(b))){const[a,b]=x.split('-').map(Number),z=o.at(-1);z&&a===z[1]+1?z[1]=b||a:o.push([a,b||a])}return o.map(([a,b])=>a===b?a:b===a+1?`${a}, ${b}`:`${a} đến ${b}`).join(', ')};
const ltB=L=>{if(L.b!==TB)return[[],[]];const n=L.n,p=LTR.b[n]||{},i=L.id,A=[],B=[],de=LTR.de[n],M=LTR.moc[n],q=duoc('dang')||duoc('de');
  if(de&&duoc('de'))A.push({id:i+'/e',lt:'e',k:de,t:`Làm đề số ${EX[de].ky}, phần ${SKN[EX[de].skill]}`});
  if(duoc('np')&&GB.includes(n))B.push({id:i+'/g',lt:'g',t:'Ngữ pháp buổi '+n});
  if(duoc('dang'))for(const k of p.c||[])B.push({id:`${i}/c-${k}`,lt:'c',k,t:'Cách làm: '+DG[k].t});
  if(q)for(const s of'ndv')if(p[s]){const e=EX[`dang-b${n}-${SKT[s]}`];B.push({id:i+'/'+s,lt:'b',k:e.id,t:e.dang.t})}
  if(M&&duoc('de'))(n===60?A:B).push({id:i+'/m',lt:'m',t:`Thi thử sau buổi ${n}`});return[A,B].map(a=>a.map(x=>({...x,w:[],end:1})))};
const ltXong=(L,s)=>s.lt==='g'?G.n['np-'+L.n]:s.lt==='c'?DG[s.k].s!=='viet'&&tienD(DG[s.k]).a>4&&1:s.lt==='e'?log.some(x=>x.e===s.k)&&1:s.lt==='m'?mocO(L.n).du&&1:0;
const idB=id=>id?.replace(/^np-(\d+)$/,'b-$1/g');
const steps=L=>{const mine=(own[L.id]?.w||[]),[lt1,lt2]=ltB(L);return[...lt1,...xenChu(L,parts(L).map((p,i)=>({id:L.id+'/'+i,t:p.g.filter(Boolean).join(', ')||'Từ của bài',w:p.w}))),...(L.xt||[]).map((g,i)=>({id:L.id+'/x'+i,t:g,w:L.base.filter(w=>w[3]===g)})),...(mine.length?[{id:L.id+'/o',t:'Từ bạn thêm',w:mine}]:[]),{id:L.id+'/t',t:L.b===TB?'Kiểm tra từ của buổi':'Kiểm tra cuối bài',end:1},...onNam(L),...lt2]};
/* cứ 5 bài có một bài ôn tổng hợp, nằm cuối bài thứ năm (hoặc bài cuối cùng nếu còn lẻ từ 2 bài) */
const onNam=L=>L.on5??=(()=>{if(L.hh)return[];const N=L.b.lessons.filter(x=>x.n),i=N.indexOf(L),d=i%5;if(i<0||d!==4&&!(i===N.length-1&&d>0))return[];const r=N.slice(i-d,i+1);return[{id:L.id+'/r',t:`Ôn tổng hợp ${L.b===TB?'buổi':'bài'} ${r[0].n} đến ${L.n}`,end:1,r}]})();
/* bài 0: các bước học chữ xen vào trước bước từ vựng cần tới chữ đó */
const CHB=Object.fromEntries(CH.buoc.map(b=>['s1-0/'+b.id,b]));
const xenChu=(L,W)=>L.id!=='s1-0'?W:[...W,0].flatMap((s,i)=>[...CH.buoc.filter(b=>s?b.truoc===i:b.truoc>=i).map(b=>({id:'s1-0/'+b.id,t:b.t,w:[],chu:1})),...(s?[s]:[])]);
/* ai đã học bước từ vựng phía sau từ trước khi có phần này thì coi như đã biết chữ */
const chuXong=(L,s)=>{const b=CHB[s.id];return G.n[L.id+'/t']||Object.keys(G.n).some(k=>/^s1-0\/\d+$/.test(k)&&+k.slice(5)>=b.truoc)?1:0};
const stepDone=(L,s)=>G.n[s.id]||(s.lt?ltXong(L,s)||0:s.chu?chuXong(L,s):!s.end&&s.w.every(w=>hocR(card(cid(L,w[0]),w[0])))?1:0);
/* phần đang học dở: giữ trên máy trong 3 ngày, mở lại là học tiếp đúng câu */
let dodang=load('dodang',{});
const doT=id=>{const d=dodang[id];return d&&d.qs?.length>d.i&&Date.now()-d.at<3*DAY?d:null};
const giuDo=()=>{if(P?.kind!=='hoc'||P.end||!P.i)return;dodang[P.id]={...P,at:Date.now(),el:Date.now()-P.t0};for(const k of Object.keys(dodang).sort((a,b)=>dodang[b].at-dodang[a].at).slice(5))delete dodang[k];store('dodang',dodang)};
const cauKT=(L,s)=>s.r?`25 câu lấy từ ${s.r.length} ${L.b===TB?'buổi':'bài'} vừa học`:`${Math.min(20,words(L).length+soCau(L))} câu`;
const COL=[['#58cc02','#46a302'],['#ce82ff','#a568cc'],['#00cd9c','#00a47d'],['#1cb0f6','#1899d6'],['#ff86d0','#cc6ba6'],['#ff9600','#cc7800']];
const WAVE=[0,-46,-72,-46,0,46,72,46];let np='',vao='';
/* các phần của cùng một bài nằm chung một chỗ: bài giáo trình có tu, np, cau, nd; buổi TOPIK II có tu, np, de (cách làm, câu trong đề, đề trọn, thi thử).
 phanL = [mã, tên, hình, đã xong, tổng, chữ thay cho số]; phần đang mở ghi ở cfg.ph = [mã bài, mã phần] */
const coP=L=>L.b===TB||!!NPF[L.b.id]&&!!L.n,PHAN={tu:'Từ vựng',np:'Ngữ pháp',cau:'Luyện câu',nd:'Nghe đọc',de:'Luyện đề'},phS=s=>!s?.lt?'tu':s.lt==='g'?'np':'de',mauB=n=>GRAMMAR.filter(g=>cuaB(g,n));
const phanT=L=>{const S=steps(L),f=k=>S.filter(s=>phS(s)===k),m=(k,i,t)=>{const X=f(k);return X.length?[[k,PHAN[k],i,X.filter(s=>stepDone(L,s)).length,X.length,t]]:[]},A=[...m('tu','tile'),...m('np','talk',mauB(L.n).length+' mẫu')],D=m('de','topik');return S[0].lt?[...D,...A]:[...A,...D]};
const phanL=L=>{if(L.b===TB)return phanT(L);const b=L.b.id,n=L.n,S=steps(L),M=Object.entries(srs['g-'+b]||{}).filter(([k])=>k.startsWith(n+'-')),t=soM(b,n);return[['tu','tile',S.filter(s=>stepDone(L,s)).length,S.length],['np','talk',Math.min(t,M.length),t],['cau','but',M.filter(([,c])=>c.g).length,t],['nd','ear',['a','b','c'].filter(x=>G.n[`bk-${b}/${n}${x}`]).length,3]].map(([k,i,x,y])=>[k,PHAN[k],i,x,y])};
const phMo=L=>{const A=phanL(L);return cfg.ph?.[0]===L.id&&A.some(p=>p[0]===cfg.ph[1])?cfg.ph[1]:(A.find(p=>p[3]<p[4])||['tu'])[0]},datP=(L,k)=>{if(BOOKS.includes(L.b))cfg.book=L.b.id;cfg.op=L.id;cfg.ph=[L.id,k];store('cfg',cfg)};
const phTab=(L,k)=>{const A=phanL(L);return A.length<2?'':`<div class="phan" style="--n:${A.length}" role="group" aria-label="Các phần của ${esc(L.no.toLowerCase())}">${A.map(([m,t,i,x,y,z])=>`<button data-a="phan" data-v="${L.id}|${m}" ${m===k?'aria-current="true"':''}>${ico(i)}<b>${t}</b><small>${x>=y?'đã xong':z||x+'/'+y}</small></button>`).join('')}</div>`};
/* phần kế tiếp sau phần k (phần nào bỏ qua thì mời quay lại): đi hết các phần rồi mới sang bài sau */
const keP=(L,k)=>{const A=phanL(L),i=A.findIndex(p=>p[0]===k),p=[...A.slice(i+1),...A.slice(0,Math.max(0,i))].find(p=>p[3]<p[4]);if(p)return[`Tiếp theo của ${lname(L)}: <b>${p[1]}</b>`,`<button class="b p" id="nx" data-a="hocp" data-v="${L.id}|${p[0]}">${{tu:'Học từ vựng',np:'Học ngữ pháp',cau:'Luyện câu',nd:'Học nghe đọc',de:'Luyện đề'}[p[0]]}</button>`];
  const n=L.b.lessons[L.b.lessons.indexOf(L)+1];return n?[`Bạn đã học xong ${lname(L)}.`,`<button class="b p" id="nx" data-a="phan" data-v="${n.id}|">Sang ${lname(n)}</button>`]:[`Bạn đã học xong ${lname(L)}, cũng là ${L.b===TB?'buổi':'bài'} cuối của ${L.b===TB?'TOPIK II':L.b.name}.`,'']};
const quayI='<p class="mute"><i class="quay" aria-hidden="true"></i></p>';
/* phần ngữ pháp, luyện câu, nghe đọc của một bài; ngữ pháp, luyện đề của một buổi */
function phanH(L,k){const b=L.b.id,n=L.n;
  if(b===TB.id&&k==='np'){const M=mauB(n),on=NPON[n],x=G.n['np-'+n];return`<p class="mute">${on?`Buổi này không có mẫu mới, ôn lại ${M.length} mẫu đã học.`:'Đọc cách dùng từng mẫu trước, rồi làm bài điền mẫu vào câu.'}</p>${on?'':`<div>${M.map(gItem).join('')}</div>`}<button class="b p hoc1" data-a="np" data-v="${n}"><b>${x?'Luyện lại ngữ pháp':on?'Ôn ngữ pháp':'Luyện ngữ pháp'}</b><small>điền ${M.length} mẫu của ${lname(L)} vào câu</small></button>${on?`<div>${M.map(gItem).join('')}</div>`:''}<a class="b npl" href="#topik-ngu-phap">Tra ngữ pháp của mọi buổi</a>`}
  if(k==='de'){const S=steps(L).filter(s=>phS(s)==='de'),c=S.find(s=>!stepDone(L,s));return`${S[0]===steps(L)[0]&&S.length&&phanL(L).length>1?'<p class="mute">Buổi này làm đề trước để biết sức mình, học từ vựng sau.</p>':''}<ol class="ltr">${S.map((s,i)=>{const x=stepDone(L,s);return`<li><button data-a="step" data-v="${s.id}" class="${x?'xo':s===c?'nay':''}"><i>${x?TICK:i+1}</i><span><b>${esc(s.t)}</b><small>${esc(ltT(L,s))}</small></span>${NEXT}</button></li>`}).join('')}</ol>`}
  if(k==='nd'){if(!window.BK?.[b])return taiP(()=>napB(b));const X=BK[b].filter(x=>x.n===n);return`<p class="mute">Nghe, trả lời câu hỏi, điền từ rồi tự nói lại bằng câu của mình.</p><div class="bls">${X.map(x=>`<a class="bl" href="#nd-${b}-${x.i}"><i>${laDoc(x)?ico('book'):ico('talk')}</i><span><b>${esc(x.t)}</b><small>${tenB(x)}, ${x.L.length} câu</small></span>${G.n[bkX(x)]?ico('ok'):NEXT}</a>`).join('')}</div>`}
  if(!NPB[b])return taiP(()=>napM([b]));const M=NPB[b].filter(m=>m.n===n),z=M.filter(theM).length,x=M.find(m=>!theM(m)),g=M.filter(m=>theM(m)?.g).length;
  if(k==='np')return`<button class="b p hoc1" ${x?`data-a="mau" data-k="mau" data-v="${b}|${x.id}"`:`data-a="phan" data-v="${L.id}|cau"`}><b>${x?z?'Học tiếp':'Học ngữ pháp':'Sang Luyện câu'}</b><small ${x?'lang="ko"':''}>${x?esc(x.t):`đã học đủ ${M.length} mẫu của bài`}</small></button><div>${M.map(mauI).join('')}</div>`;
  return`<p class="mute">Toàn câu mới, chưa gặp ở phần Ngữ pháp. Nhìn nghĩa tiếng Việt, tự chọn mẫu rồi viết cả câu.</p><button class="b p hoc1" data-a="mau" data-k="bai" data-v="${b}|${n}"><b>${g===M.length?'Luyện lại':g?'Luyện tiếp':'Luyện câu'}</b><small>${z<M.length?`mới học ${z}/${M.length} mẫu ngữ pháp`:g?`viết được câu với ${g}/${M.length} mẫu`:'đã học đủ mẫu, sẵn sàng viết câu'}</small></button><ul class="mds">${M.map(m=>`<li><span lang="ko">${esc(m.t)}</span><small>${theM(m)?.g?'viết được cả câu':theM(m)?'đã học, chưa viết':'chưa học'}</small></li>`).join('')}</ul>`}
let hongP=0;const taiP=f=>{if(hongP){hongP=0;return'<p>Chưa tải được bài. Bạn xem lại mạng nhé.</p><button class="b p" data-a="thulai">Thử lại</button>'}const h=location.hash,xong=()=>{if(location.hash===h){redraw();const m=moM2;moM2='';if(m)cuonM(m)}};f().then(xong,()=>{hongP=1;xong();hongP=0});return quayI};
const cuonM=m=>{const x=document.getElementById(m);if(x?.matches('.unit'))scrollTo(0,0);else x?.scrollIntoView({block:'center'});return!!x};
/* hàng nút chọn bài: chỉ hiện một bài, không xếp dọc cả cuốn. TOPIK II có 100 buổi nên chia từng 10 buổi; daiB = nhóm đang xem khi khác nhóm của buổi đang mở */
let daiB=null;
const xongL=L=>{const A=coP(L)?phanL(L).map(p=>[p[3],p[4]]):[[steps(L).filter(s=>stepDone(L,s)).length,steps(L).length]];return A.every(a=>a[0]>=a[1])?2:A.some(a=>a[0])?1:0};
function chonBai(U,op){const n=U.length>20?10:U.length,k=n<U.length?daiB??Math.floor(U.indexOf(op)/10):0,D=U.slice(k*n,k*n+n),b=op.b===TB?'Buổi':'Bài',g=Math.ceil(U.length/n);
  return`<nav class="cb" aria-label="Chọn ${b.toLowerCase()}">${g>1?`<div class="cbd"><button class="b" data-a="dai" data-v="${k-1}" ${k?'':'disabled'} aria-label="10 buổi trước">‹</button><select id="den" aria-label="Chọn nhóm buổi">${[...Array(g)].map((_,i)=>`<option value="${i}" ${i===k?'selected':''}>Buổi ${U[i*n].n}–${U[Math.min(U.length,i*n+n)-1].n}</option>`).join('')}</select><button class="b" data-a="dai" data-v="${k+1}" ${k<g-1?'':'disabled'} aria-label="10 buổi sau">›</button></div>`:''}
  <div class="cbn ${g>1?'n5':''}">${D.map(L=>{const x=xongL(L);return`<button data-a="unit" data-v="${L.id}" class="x${x}" ${L===op?'aria-current="true"':''} aria-label="${L.n?`${b} ${L.n}`:'Bảng chữ cái'}, ${esc(L.b===TB?L.v:L.k)}${['','; đang học','; đã xong'][x]}">${L.n||'<span lang="ko">한글</span>'}</button>`}).join('')}</div></nav>`}
function road(U){let cu=null;for(const L of U){const s=steps(L).find(s=>!stepDone(L,s));if(s){cu=[L,s];break}}
  const L=U.find(L=>L.id===cfg.op)||cu?.[0]||U[0],ui=U.indexOf(L),S=steps(L).filter(s=>!s.lt),n=S.filter(s=>stepDone(L,s)).length,A=coP(L)?phanL(L):[],cp=A.length>1,k=cp?phMo(L):'tu',xp=A.filter(p=>p[3]>=p[4]).length,[c,d]=COL[ui%6],cs=S.find(s=>!stepDone(L,s));
   return`${chonBai(U,L)}<section class="unit" id="u-${L.id}" style="--c:${c};--d:${d}"><div class="un"><div><small>${L.b===TB?'TOPIK II':L.b.name}, ${L.no.toLowerCase()} · ${cp?xp===A.length?'đã xong':`xong ${xp}/${A.length} phần`:n===S.length?'đã xong':n+'/'+S.length+' bước'}</small><b ${L.b===TB?'':'lang="ko"'}>${esc(L.k)}</b><span>${esc(L.v)}</span></div>${cp?'':`<a href="#bai-${L.id}" aria-label="Từ vựng ${esc(L.k)}">${GDE}<span>Từ vựng</span></a>`}</div>
   ${cp?phTab(L,k):''}${k!=='tu'?`<div class="phb">${phanH(L,k)}</div>`:`${cp?`<a class="b npl" href="#bai-${L.id}">Xem danh sách từ của ${L.b===TB?'buổi':'bài'}</a>`:L.id==='s1-0'?'<a class="b npl" href="#bang-chu">Bảng chữ cái: nghe và xem cách viết</a>':''}<div class="path">${S.map((s,i)=>{const dn=stepDone(L,s),now=cs===s,x=WAVE[i%8],o=np===s.id;
     return`<div class="nd ${dn?'dx':now?'now':'lk'} ${dn===2?'gold':''}" style="--x:${x}px" ${now?'id="cur"':''}>${now&&!o?'<span class="go">Bắt đầu</span>':''}<button data-a="node" data-v="${s.id}" aria-expanded="${o}" aria-label="${esc(s.t)}${dn?', đã xong':now?', bước tiếp theo':', chưa học'}">${dn?TICK:s.end?CUP:STAR}</button>${i%8===2?`<i class="mate r">${(ui+i>>3)%2?BIRD('hi'):TIGER(ui%2?'read':'hi')}</i>`:i%8===6?`<i class="mate">${ui%2?TIGER('yay'):BIRD('yay')}</i>`:''}
     ${o?`<div class="pop" role="dialog" aria-label="${esc(s.t)}"><b>${esc(s.t)}</b><p>${s.end?`${cauKT(L,s)}, ưu tiên từ hay sai và từ chưa gõ được. Đúng 80% là qua.`:s.chu?`Bước ${i+1} trong ${S.length}. ${CHB[s.id].g}`:`Bước ${i+1} trong ${S.length}, ${s.w.length} từ.${dn?'':trungT(L,s)}`}${dn||now?'':' Bạn chưa học các bước trước, nhưng vẫn mở được.'}</p><button class="b wh" data-a="step" data-v="${s.id}">${doT(s.id)?`Học tiếp từ câu ${doT(s.id).i+1}`:`${dn?s.end?'Làm lại':'Học lại':'Bắt đầu'} +${s.end?20:10} điểm`}</button>${s.end||s.chu?'':`<button class="b o" data-a="flash" data-v="${s.id}">Học bằng thẻ</button>`}</div>`:''}</div>`}).join('')}</div>`}</section>`}
const trungT=(L,s)=>{const n=s.w.length-tuBuoc(L,s).length;return n?` ${n} từ đã học hoặc trùng nhau (결혼 và 결혼하다 là một) nên không phải học lại.`:''};
const toCur=()=>{const c=$('#cur');if(c&&c.getBoundingClientRect().bottom>innerHeight-90)c.scrollIntoView({block:'center'})};
function course(){app.innerHTML=`<section class="band tb"><div class="in mid"><h1 class="h">Giáo trình tổng hợp</h1><div class="row sp gtd">${tabs()}<a class="b" href="#danh-sach">Tra cứu</a></div>${road(book().lessons)}</div></section>`}
/* trang chủ: chọn phần học, ai đang học dở thì học tiếp ngay */
const NEXT='<svg class="nx1" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const dang=L=>cfg.hl[L.id]||steps(L).some(s=>G.n[s.id]);
const nextOf=U=>{const f=L=>steps(L).find(s=>!stepDone(L,s)),i=U.findLastIndex(dang);if(i<0)return;const L=U.find(L=>L.id===cfg.op&&f(L))||U.slice(i).find(f)||U.find(f);return L&&[L,f(L)]};
const cRow=(i,t,d,b)=>`<article class="pr ct">${ico(i)}<div><b>${t}</b><p>${d}</p></div>${b}</article>`;
function home(){const B=book(),R=[],run=runEx(),d=due().length,W=B?.lessons||[],g=nextOf(W),t=duoc('b')&&nextOf(TB.lessons),tiep=x=>`<button class="b s" data-a="tiep" data-v="${x[1].id}">Học tiếp</button>`;
  if(run){const e=EX[run[0].replace(/\.\w+$/,'')];R.push(['tp',cRow('topik',`${esc(e.name)}, ${SK[e.skill][0]}`,`${ten1(run[1])}, đã làm ${nDone(e,run[1])}/${tong(e,run[1])} câu${run[1].end?`, còn ${conT(run[1])}`:''}.`,`<a class="b s" href="#${run[1].m}-${e.id}">Làm tiếp</a>`),1])}
  if(g)R.push(['gt',cRow('book',`${B.name}, ${g[0].no.toLowerCase()}`,`${ko(g[0].k)} · ${esc(g[1].t)}`,tiep(g))]);
  if(t)R.push(['tp',cRow('tile',`TOPIK II, ${t[0].no.toLowerCase()}`,`${esc(t[0].k)} · ${esc(t[1].t)}`,tiep(t))]);
  R.sort((a,b)=>(run?.[1].m==='thi'?!!b[2]-!!a[2]:0)||(b[0]===cfg.ar)-(a[0]===cfg.ar));
  /* nhiều từ cần ôn thì ôn trước rồi mới học từ mới; đang thi có đồng hồ thì bài thi vẫn đứng đầu */
  if(d){const x=['',cRow('gym',`${num(d)} từ cần ôn`,d>=20?'Ôn xong rồi hãy học từ mới, để không quên từ cũ.':'Ôn đúng lúc sắp quên thì nhớ lâu hơn.','<button class="b s" data-a="review">Ôn ngay</button>')];d>=20?R.splice(run?.[1].m==='thi'&&R[0][2]?1:0,0,x):R.push(x)}
  {const C=chamC();for(const k in C)if(ex[k]&&cfg.cx?.[k]!==C[k].t){const id=k.replace(/\.\w+$/,''),e=EX[id];if(e)R.unshift(['',cRow('but','Cô đã chấm bài viết',`${esc(e.name)}: ${tongC(C[k])} điểm. Xem cô nhận xét gì nhé.`,`<a class="b s" href="#${ex[k].m}-${id}">Xem</a>`)])}}
  const dm=dueM().length;if(dm)R.push(['',cRow('talk',`${num(dm)} mẫu ngữ pháp cần ôn`,'Làm vài câu để không quên mẫu đã học.','<button class="b s" data-a="mau" data-k="due">Ôn ngay</button>')]);
  const n=k=>EXAMS.filter(e=>e.skill===k).length,
   tl=(a,i,b,c)=>`<${a[0]==='#'?`a href="${a}"`:`button ${a}`} class="onut">${ico(i)}<b>${b}</b><small>${c}</small></${a[0]==='#'?'a':'button'}>`,
   bo=BO(),de=duoc('de'),dgT=duoc('dang')?`<a href="#theo-dang" class="onut rong">${ico('dg')}<span><b>Luyện theo dạng</b><small>${DANG.length} dạng câu, có cách giải từng dạng</small></span></a>`:'',buT=duoc('b')?`<a href="#topik-tu-vung" class="onut rong">${ico('tile')}<span><b>Học theo buổi</b><small>100 buổi, ${num(all(TB).length)} từ${duoc('np')?', có ngữ pháp từng buổi':''}</small></span></a>`:'',oT=[...(de?[tl('data-a="de" data-v="doc"','book','Đề Đọc',n('doc')+' đề'),tl('data-a="de" data-v="nghe"','ear','Đề Nghe',n('nghe')+' đề'),tl('data-a="de" data-v="viet"','but','Đề Viết',n('viet')+' đề')]:[]),...(duoc('np')&&!duoc('b')?[tl('#topik-ngu-phap','talk','Ngữ pháp',GRAMMAR.length+' mẫu')]:[]),...(duoc('h')?[de?`<a href="#topik-han-han" class="onut rong">${ico('han')}<span><b>Hán Hàn</b><small>${HB.lessons.length} âm, biết một chữ đoán được cả nhóm từ</small></span></a>`:tl('#topik-han-han','han','Hán Hàn',HB.lessons.length+' âm')]:[])],cot=n=>n===4?2:Math.min(3,n),
   gt=!bo.length?'':`<section class="hc"><a class="hh" href="#giao-trinh">${ico('book')}<span><h2>Giáo trình tổng hợp</h2><small>Mỗi bài có từ vựng, ngữ pháp, luyện câu và nghe đọc.${bo.length>1?' Bạn đang học cuốn nào?':''}</small></span>${NEXT}</a><div class="hq q${Math.min(2,bo.length)}">${bo.map(b=>{const a=all(b),k=a.filter(x=>card(x.l,x.k)).length;return`<button class="onut" data-a="cuon" data-v="${b.id}"><b>${b.name}</b><small>${k?`đã học ${num(k)}/${num(a.length)} từ`:`${b.lessons.length} bài, ${num(a.length)} từ`}</small></button>`}).join('')}</div></section>`,
   nv=R.length?nvu().find(q=>q[0]==='w'):0,
   tp=!oT.length&&!dgT&&!buT?'':`<section class="hc"><a class="hh" href="#${ttGo()}">${ico('topik')}<span><h2>TOPIK II</h2><small>${de?`Luyện đề có giải thích từng câu${buT?', học từ và ngữ pháp để thi':''}.`:'Học để thi TOPIK II.'}</small></span>${NEXT}</a><div class="hq q${de?3:cot(oT.length||1)}">${buT}${oT.slice(0,de?3:0).join('')}${dgT}${oT.slice(de?3:0).join('')}</div></section>`,mo=gt||tp;
  app.innerHTML=`<section class="band"><div class="in mid"><div class="say top">${TIGER('hi')}<div class="bb"><h1>Lớp tiếng Hàn cô Huyền Trang</h1><p>${!mo?'Chào bạn! Bạn đợi cô chọn lớp nhé.':nv?nv[4]>=nv[1]?`Hôm nay bạn đã học đủ ${nv[1]} từ mới. Giỏi lắm!`:nv[4]?`Hôm nay bạn đã học ${nv[4]}/${nv[1]} từ mới. Còn ${nv[1]-nv[4]} từ nữa nhé.`:nv[1]===MOI1&&moiN()===MOI1?`Chào bạn quay lại. Còn nhiều từ chưa ôn nên hôm nay mình ôn trước, rồi học ${nv[1]} từ mới nhé.`:`Chào bạn quay lại. Hôm nay mình học ${nv[1]} từ mới nhé.`:R.length?'Chào bạn quay lại. Hôm nay mình học gì nào?':'Chào bạn! Chọn phần bạn muốn học nhé.'}</p></div></div>${R.length?`<h2 class="h2">Học tiếp</h2><div class="prs">${R.map(x=>x[1]).join('')}</div>${mo?'<h2 class="h2">Chọn phần học</h2>':''}`:''}<div class="hub">${!mo?`<section class="cd"><h2>Cô chưa chọn lớp cho bạn</h2><p>Cô chọn xong là bài học hiện ra ở đây ngay. Đợi lâu thì bạn nhắn cô.</p><button class="b p" data-a="qr">Nhắn cô trên Zalo</button></section>`:cfg.ar==='tp'?tp+gt:gt+tp}</div></div></section>`}
const stepOf=id=>{id=idB(id);const L=LES[id.split('/')[0]];return[L,steps(L).find(s=>s.id===id)]};

/* ================= giờ học: đồng hồ đếm một buổi ngồi học, và đếm ngược tới ngày hẹn =================
   Chỉ đếm khi trang này đang mở trên màn hình, không có nút tạm dừng: để học sinh không cầm điện thoại. Sang tab khác của web là buổi đó kết thúc, đồng hồ về 0.
   Trang bị che (cuộc gọi, app khác, tắt màn hình: trình duyệt không cho biết là cái nào) thì tạm ngưng (dh.tn), quay lại là tự đếm tiếp.
   Mỗi buổi chỉ được LANR lần, cộng lại không quá NGUNG, quá là về 0. Không hỏi lý do: hỏi thì học sinh nói dối được.
   Buổi nào từ 1 phút trở lên thì ghi vào G.d[ngày]['b'+phút bắt đầu trong ngày] = số giây, thoát ra giữa chừng thì ['t'+phút] = số giây lúc thoát (lớn hơn hoặc bằng b),
   rời màn hình rồi quay lại thì ['c'+phút] = số lần, ['g'+phút] = tổng số giây tạm ngưng (gộp hai máy lấy số lớn hơn nên các ô này chỉ tăng; chung kho với điểm hằng ngày nên tự đồng bộ; cô xem ở trang của từng học sinh).
   Ngày hẹn: G.h = {t: lúc sửa, L: [[tên, 'năm-tháng-ngày']…]}, máy nào sửa sau thì theo máy đó */
let dh=null,dhX=null;const GT=(n,z=2)=>String(n).padStart(z,'0'),dhS=()=>dh?dh.tn?dh.tn.s:Math.floor((performance.now()-dh.p)/1e3):0,
 dhT=s=>`${GT(Math.floor(s/3600))}:${GT(Math.floor(s/60)%60)}:${GT(s%60)}`,
 lau=s=>{const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return h?`${h} giờ${m?` ${m} phút`:''}`:m?`${m} phút`:`${s} giây`},
 buoiO=o=>Object.entries(o||{}).filter(([f])=>/^b\d+$/.test(f)).map(([f,s])=>{const b=f.slice(1),t=o['t'+b];return[+b,s,t===1||t>=s,o['c'+b]||0,o['g'+b]||0]}).sort((a,b)=>a[0]-b[0]),buoiD=k=>buoiO(dayOf(k)),gioP=b=>`${GT(Math.floor(b/60))}:${GT(b%60)}`,
 tongD=k=>buoiD(k).reduce((s,x)=>s+x[1],0),nhatD=(k0,b0)=>Object.keys(G.d).reduce((m,k)=>Math.max(m,...buoiD(k).filter(x=>k!==k0||x[0]!==b0).map(x=>x[1])),0),goiT=(c,g)=>c?`, rời màn hình ${c} lần, ${lau(g)}`:'';
function dhGhi(x){if(!x||!(x.s>=60))return;const d=G.d[x.k]??={},b=x.b,s=!x.t&&d['t'+b]>=x.s?d['t'+b]+1:x.s;if((d['b'+b]||0)>s)return;d['b'+b]=s;if(x.t)d['t'+b]=s;if(x.c){d['c'+b]=x.c;d['g'+b]=x.g}save('game')}
/* lỡ trình duyệt bị tắt ngang thì lần mở sau vẫn ghi được buổi đang học; đang tạm ngưng chưa hết giờ cho phép (máy đóng trang trong lúc nghe điện thoại) thì mở lại đúng chỗ đó */
const NGUNG=3e5,LANR=2,dhO=()=>({k:dh.k,b:dh.b,s:dhS(),c:dh.c,g:dh.g}),dhNho=()=>store('dh',dh?{...dhO(),luc:dh.tn?.luc}:0);
const dhGiu=async()=>{try{const w=await navigator.wakeLock.request('screen');if(!dh)return w.release();dh.w=w;w.addEventListener('release',()=>{if(dh&&dh.w===w&&document.visibilityState==='visible')dhGiu()})}catch{if(dh){dh.kg=1;$('.dhk')?.removeAttribute('hidden')}}};
function dhTam(){if(!dh||dh.tn)return;const s=dhS();dh.tn={s,luc:Date.now()};dhGhi({...dhO(),t:1});dhNho();if($('#dlg').open)$('#dlg').close()}
/* quay lại màn hình: còn lượt và còn giờ thì đếm tiếp, không thì hết buổi */
function dhTiep(){if(!dh?.tn)return;const r=Math.max(0,Date.now()-dh.tn.luc);if(dh.c>=LANR)dhDung('lan');else if(dh.g*1e3+r>NGUNG)dhDung('lau');else{dh.g+=Math.max(1,Math.round(r/1e3));dh.c++;dh.p=performance.now()-dh.tn.s*1e3;dh.tn=null;dhNho();dhGiu()}}
const dhMay=()=>{dh.i=setInterval(()=>{if(!dh||dh.tn)return;const s=dhS();dhVe(s);if(s%10===0)dhNho()},500)};
function dhChay(){if(dh)return;const t=new Date;dhX=null;dh={p:performance.now(),k:dk(),b:t.getHours()*60+t.getMinutes(),c:0,g:0};dhMay();dhGiu();draw();scrollTo(0,0);$('#dhk')?.focus({preventScroll:true})}
/* mặt đồng hồ là vầng trăng: chấm vàng chạy hết một vòng là một phút, cung vàng khép kín là một giờ */
const dhC=s=>dhT(s).replace(/:\d\d$/,'<i>$&</i>'),dhVe=s=>{const e=$('#dhs');if(!e)return;e.innerHTML=dhC(s);$('#dhv').setAttribute('stroke-dasharray',s%3600+' 3600');$('#dhg').style.transform=`rotate(${s*6}deg)`};
const CANH=`<svg class="canh" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 158Q130 104 260 138T500 116Q590 98 680 122T920 112Q1040 88 1150 118T1440 112V260H0Z" fill="#1f5f56"/><path d="M0 196Q160 142 330 180T640 158Q760 136 900 168T1180 154Q1310 134 1440 172V260H0Z" fill="#154a45"/><path d="M0 226Q200 178 420 214T900 200T1440 206V260H0Z" fill="#0e3836"/>
<g fill="#08272a"><path d="M948 262Q954 190 938 128l9-3Q966 190 962 262Z"/><ellipse cx="930" cy="124" rx="44" ry="13"/><ellipse cx="962" cy="104" rx="36" ry="12"/><ellipse cx="972" cy="146" rx="38" ry="11"/><ellipse cx="926" cy="164" rx="28" ry="8"/>
<path d="M606 168h228v66H606z"/><path d="M590 230h260v14H590z"/><path d="M646 106Q720 117 794 106L802 112Q822 146 872 152Q870 168 850 170Q720 184 590 170Q570 168 568 152Q618 146 638 112Z"/></g><path d="M646 106Q720 117 794 106L802 112Q720 122 638 112Z" fill="#2f7468"/>
<g fill="#f7cf77"><path d="M632 186h48v42h-48zM696 186h48v42h-48zM760 186h48v42h-48z"/></g><path d="M644 186v42M656 186v42M668 186v42M632 200h48M632 214h48M708 186v42M720 186v42M732 186v42M696 200h48M696 214h48M772 186v42M784 186v42M796 186v42M760 200h48M760 214h48" stroke="#08272a" stroke-width="1.6"/><path d="M0 246Q360 226 720 240T1440 238V262H0Z" fill="#08272a"/></svg>`;
/* x: 'thoat' là rời trang, 'lau' là rời màn hình quá lâu, 'lan' là quá số lần, còn lại là bấm Kết thúc */
function dhDung(x){if(!dh)return;const s=dhS(),o=dh,cu=nhatD(o.k,o.b),q=!!x;dh=null;clearInterval(o.i);o.w?.release?.().catch(()=>{});dhGhi({k:o.k,b:o.b,s,t:q,c:o.c,g:o.g});dhNho();dhX={s,x,kl:!q&&s>=60&&s>cu&&cu>0};if($('#dlg').open)$('#dlg').close()}
document.addEventListener('visibilitychange',()=>{if(!dh)return;if(document.visibilityState==='hidden')return dhTam();dhTiep();if(location.hash==='#gio-hoc')draw()});
addEventListener('pagehide',dhTam);
{const x=load('dh',0);if(x&&x.k){if(x.luc&&(x.c||0)<LANR&&(x.g||0)*1e3+Date.now()-x.luc<NGUNG){dh={k:x.k,b:x.b,c:x.c||0,g:x.g||0,p:0,tn:{s:x.s,luc:x.luc}};dhMay();history.replaceState(null,'','#gio-hoc');if(document.visibilityState==='visible')dhTiep()}else{dhGhi({...x,t:1});store('dh',0)}}}
const HEN=()=>G.h?.L||[],conN=d=>{const[y,m,n]=d.split('-').map(Number),t=new Date;return Math.round((Date.UTC(y,m-1,n)-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/DAY)},
 thuN=d=>{const[y,m,n]=d.split('-').map(Number);return`${['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][new Date(y,m-1,n).getDay()]}, ${n}/${m}/${y}`},
 henL=()=>HEN().map((x,i)=>[...x,i,conN(x[1])]).sort((a,b)=>(a[3]<0)-(b[3]<0)||(a[3]<0?b[3]-a[3]:a[3]-b[3])),conC=n=>n>0?`Còn ${num(n)} ngày`:n?`Đã qua ${num(-n)} ngày`:'Hôm nay';
function henGhi(L){G.h={t:Date.now(),L};save('game')}
function gio(){
 if(dh){const h=henL().find(x=>x[3]>=0);app.innerHTML=`<section class="dhc"><div class="dht1"><div class="trang"><svg viewBox="0 0 440 440" aria-hidden="true"><g fill="none"><circle cx="220" cy="220" r="187" stroke="#a58a4e" stroke-width="7" pathLength="60" stroke-dasharray=".16 .84" stroke-dashoffset=".08"/><circle cx="220" cy="220" r="184" stroke="#6f5a2a" stroke-width="13" pathLength="12" stroke-dasharray=".05 .95" stroke-dashoffset=".025"/><circle cx="220" cy="220" r="212" stroke="#fff" stroke-opacity=".16" stroke-width="3"/><circle id="dhv" cx="220" cy="220" r="212" stroke="#f3cd7c" stroke-width="5" pathLength="3600" stroke-dasharray="${dhS()%3600} 3600"/></g><g id="dhg" style="transform:rotate(${dhS()*6}deg)"><circle cx="432" cy="220" r="8" fill="#ffe9b3"/></g></svg><p class="dhl">Đang học</p><div id="dhs" role="timer" aria-label="Thời gian đã học">${dhC(dhS())}</div><p class="dhm1">từ ${gioP(dh.b)}</p></div></div>${CANH}<div class="dhd1"><p class="dhb">${h?`${h[3]?`Còn <b>${num(h[3])}</b> ngày tới`:'Hôm nay là'} ${esc(h[0])}`:'Tập trung nhé, bạn làm được!'}</p><button class="b" id="dhk" data-a="dhket">Kết thúc buổi học</button><p class="dhn">Để máy sang một bên và học nhé. ${!dh.c?'Có điện thoại gọi đến thì đồng hồ tạm ngưng: mỗi buổi được 2 lần, tổng 5 phút.':dh.c<LANR?`Bạn đã rời màn hình ${lau(dh.g)}. Còn ${LANR-dh.c} lần, ${lau(Math.max(1,NGUNG/1e3-dh.g))}.`:'<b>Hết lượt tạm ngưng. Rời màn hình lần nữa là đồng hồ về 0.</b>'}</p><p class="dhn dhk" ${dh.kg?'':'hidden'}>Máy này không tự giữ sáng màn hình. Bạn vào Cài đặt, phần Màn hình, chọn thời gian tự tắt lâu nhất.</p></div></section>`;return}
 const B=buoiD(dk()),T=tongD(dk()),nh=nhatD(),t7=[...Array(7)].reduce((s,_,i)=>{const d=new Date;d.setHours(12,0,0,0);d.setDate(d.getDate()-i);return s+tongD(dk(d))},0),H=henL(),h=H.find(x=>x[3]>=0),K=H.filter(x=>x!==h),x=dhX;
 app.innerHTML=`<section class="band"><div class="in gioh"><h1 class="h">Giờ học</h1>${h?`<p class="hntop">${h[3]?`Còn <b>${num(h[3])}</b> ngày tới`:'Hôm nay là'} ${esc(h[0])}</p>`:''}
 ${x?`<div class="dhx ${x.x?'':'ok'}" role="status"><b>${x.x==='thoat'?'Bạn vừa thoát ra nên đồng hồ về 0':x.x==='lau'?'Bạn rời màn hình quá 5 phút nên đồng hồ về 0':x.x==='lan'?'Bạn rời màn hình quá 2 lần nên đồng hồ về 0':x.kl?'Buổi dài nhất từ trước tới nay!':'Xong một buổi học'}</b><span>${x.x?`Buổi đó bạn ngồi được ${lau(x.s)}.`:`Bạn đã ngồi học ${lau(x.s)}.`}${x.s<60?' Dưới 1 phút nên không ghi lại.':''}</span></div>`:''}
 <div class="gio2"><section class="cd dhm"><div class="dhn1"><h2>Đồng hồ học</h2><button class="dhbt trang" data-a="dhbat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600a1 1 0 0 0 1.500.86l11-6.800a1 1 0 0 0 0-1.720l-11-6.800A1 1 0 0 0 8 5.200Z" fill="currentColor"/></svg><b>Bắt đầu học</b></button>${CANH}</div><p>Bấm nút rồi để máy sang một bên mà học. Có điện thoại gọi đến thì đồng hồ tạm ngưng, quay lại là đếm tiếp. <b>Mỗi buổi chỉ được rời màn hình 2 lần, cộng lại 5 phút. Quá là đếm lại từ đầu.</b></p>
 <div class="gs dht">${[[T,'hôm nay'],[t7,'7 ngày qua'],[nh,'buổi dài nhất']].map(([v,t])=>`<div><span><b>${v?lau(v):'–'}</b><small>${t}</small></span></div>`).join('')}</div>
 ${B.length?`<h3>Các buổi hôm nay</h3><ol class="dhd">${B.map(([b,s,t,c,g])=>`<li><span>${gioP(b)}${goiT(c,g)}${t?', thoát ra':''}</span><b>${lau(s)}</b></li>`).join('')}</ol>`:''}${window.TK&&!TK.co?'<p class="mute">Cô Huyền Trang xem được giờ học của bạn.</p>':''}</section>
 <section class="cd hen"><h2>Đếm ngược</h2>${h?`<div class="hent"><p class="hn1">${esc(h[0])}</p>${h[3]?`<p class="hn2"><b>${num(h[3])}</b> ngày nữa</p>`:'<p class="hn2"><b>Hôm nay</b></p>'}<p class="mute">${thuN(h[1])}${h[3]>13?`, khoảng ${Math.floor(h[3]/7)} tuần`:''}</p><button class="b" data-a="hen" data-v="${h[2]}" aria-label="Sửa ngày ${esc(h[0])}">Sửa</button></div>`:'<p>Bạn sắp thi TOPIK, thi cuối kỳ hay phỏng vấn? Đặt ngày ở đây để biết còn bao lâu.</p>'}
 ${K.length?`<ul class="henk">${K.map(k=>`<li><span><b>${esc(k[0])}</b><small>${conC(k[3])} · ${k[1].split('-').reverse().map(Number).join('/')}</small></span><button class="b" data-a="hen" data-v="${k[2]}" aria-label="Sửa ngày ${esc(k[0])}">Sửa</button></li>`).join('')}</ul>`:''}
 ${H.length<5?`<button class="b ${H.length?'':'s'}" data-a="hen" data-v="-1">${H.length?'Thêm ngày khác':'Đặt ngày'}</button>`:''}</section></div></div></section>`}
function henMo(i){const x=HEN()[i],d=$('#dlg');dlgF=[()=>{},()=>{henGhi(HEN().filter((_,j)=>j!==i));redraw()}];
 d.innerHTML=`<h2>${x?'Sửa ngày':'Đặt ngày cần đếm ngược'}</h2><label class="hnl" for="hten">Tên</label><input id="hten" maxlength="40" autocomplete="off" placeholder="Ví dụ: Thi TOPIK" value="${esc(x?.[0]||'')}"><div class="hgoi">${['Thi TOPIK','Thi cuối kỳ','Phỏng vấn','Ngày bay'].map(t=>`<button class="b" data-a="henten" data-v="${t}">${t}</button>`).join('')}</div><label class="hnl" for="hngay">Ngày</label><input id="hngay" type="date" min="${dk()}" max="2099-12-31" value="${x?.[1]||''}"><p id="hloi" class="hloi" role="alert"></p><div class="row">${x?'<button class="b" data-a="dlg" data-v="1">Xóa</button>':'<button class="b" data-a="dlg" data-v="0">Đóng</button>'}<button class="b p" data-a="henluu" data-v="${i}">Lưu</button></div>${x?'<button class="b hdong" data-a="dlg" data-v="0">Đóng, không sửa</button>':''}`;if(!d.open)d.showModal();if(!x)$('#hten').focus()}

/* luyện tập, nhiệm vụ, hồ sơ */
const learned=()=>all().filter(x=>card(x.l,x.k)),weak=()=>learned().filter(x=>{const c=card(x.l,x.k);return!c.iv||c.ef<2.35});
const pRow=(i,t,d,b,a)=>b==='disabled'&&!a?`<article class="pr kho">${ico(i)}<div><b>${t}</b><p>${d}</p></div></article>`:`<article class="pr">${ico(i)}<div><b>${t}</b><p>${d}</p></div>${a?`<a class="b s" href="${a}">Mở</a>`:`<button class="b s" ${b}>Bắt đầu</button>`}</article>`;
function gym(){const d=due().length,l=learned().length,w=weak().length,no='disabled',tk=log.length||TB.lessons.some(dang)||Object.values(ex).some(s=>Object.keys(s.a||{}).length);
  app.innerHTML=`<section class="band"><div class="in mid"><div class="say top">${TIGER('read')}<div class="bb"><h1>Luyện tập</h1><p>Ôn lại từ đã học. Câu sai sẽ được hỏi lại ở cuối lượt.</p></div></div>
  <div class="prs">${l?'':pRow('book','Học từ mới','Học xong một mục là các bài ôn bên dưới mở ra.','',BO().length?'#giao-trinh':'#topik')}${pRow('gym','Ôn từ đến hạn',d?`${num(d)} từ đang chờ ôn.`:'Hôm nay chưa có từ nào đến hạn.',d?'data-a="prac" data-v="due"':no)}${pRow('x','Từ hay sai',w?`${num(w)} từ bạn trả lời sai hoặc còn khó.`:'Chưa có từ nào bị đánh dấu khó.',w?'data-a="prac" data-v="weak"':no)}${pRow('ear','Luyện nghe',l?'Nghe từ rồi chọn đúng chữ.':'Học một bài trước đã nhé.',l?'data-a="prac" data-v="nghe"':no)}${pRow('tile','Ghép chữ',l?'Ghép các âm tiết thành từ đã học.':'Học một bài trước đã nhé.',l?'data-a="prac" data-v="ghep"':no)}${!BO().length?'':pRow('talk','Luyện câu giáo trình',dueM().length?`${num(dueM().length)} mẫu ngữ pháp đang chờ ôn.`:'Nhìn nghĩa tiếng Việt, tự viết cả câu tiếng Hàn.',dueM().length?'data-a="mau" data-k="due"':hocMn(book().id)?`data-a="mau" data-k="all" data-v="${book().id}"`:'',dueM().length||hocMn(book().id)?'':'#giao-trinh')}${!BO().length||!kemM(book().id).length?'':pRow('x','Mẫu ngữ pháp hay sai',`${num(kemM(book().id).length)} mẫu bạn còn nhầm.`,`data-a="mau" data-k="weak" data-v="${book().id}"`)}${!duoc('np')?'':pRow('but','Điền ngữ pháp TOPIK II',tk?'Chọn mẫu ngữ pháp đúng cho câu, theo ví dụ TOPIK II.':'Câu ở trình độ TOPIK II. Học một mục từ vựng TOPIK II hoặc làm một đề là mở.',tk?'data-a="np" data-v="0"':no)}${!duoc('np')?'':pRow('talk','Dịch câu',tk?'Xếp thẻ từ thành câu tiếng Hàn, theo ví dụ ngữ pháp TOPIK II.':'Câu ở trình độ TOPIK II. Học một mục từ vựng TOPIK II hoặc làm một đề là mở.',tk?'data-a="prac" data-v="cau"':no)}${!duoc('de')?'':pRow('topik','Luyện đề TOPIK II','Đọc hiểu, nghe hiểu, viết.','','#luyen-de')}${!duoc('dang')?'':pRow('dg','Luyện theo dạng','Gộp các câu cùng kiểu của mọi đề, kèm cách giải.','','#theo-dang')}</div></div></section>`}
const ACH=()=>[['book','Từ đã học',learned().length,[50,200,500,1000,2000,5000],'từ'],['gym','Từ đã thuộc',all().filter(x=>known(card(x.l,x.k))).length,[20,100,300,1000,3000],'từ'],['fire','Chuỗi dài nhất',best(),[3,7,14,30,100],'ngày'],['cup','Bước đã học',Object.keys(G.n).length,[5,20,50,100,300],'bước'],['ok','Bài không sai câu nào',sum('p'),[1,10,30,100],'bài'],['topik','Đề đã nộp',log.length,[1,5,20,50,100],'đề']];
function quests(){app.innerHTML=`<section class="band"><div class="in mid"><a class="back dnv" href="#ho-so">‹ Hồ sơ</a><div class="say top">${BIRD('yay')}<div class="bb"><h1>Nhiệm vụ</h1><p>${nvu().every(q=>q[4]>=q[1])?'Bạn đã xong hết nhiệm vụ hôm nay. Giỏi lắm!':moiN()===MOI1?'Còn nhiều từ chưa ôn nên hôm nay từ mới giảm còn 15. Bạn ôn trước nhé.':'Ôn từ cũ trước rồi học từ mới, như vậy nhớ được lâu.'}</p></div></div><section class="cd big1">${qRows()}</section><h2 class="h2">Thành tích</h2><div class="cd big1">${ACH().map(([i,t,v,T,u])=>{const n=T.find(x=>v<x)??T.at(-1),lv=T.filter(x=>v>=x).length;return`<div class="qu">${ico(i)}<div><div class="row sp"><b>${t}</b><small class="mute">Cấp ${lv}/${T.length}</small></div><div class="pb"><u style="width:${Math.min(1,v/n)*100}%"></u><span>${num(v)}/${num(n)} ${u}</span></div></div></div>`}).join('')}</div></div></section>`}
const vach=(k,s,n)=>`<div class="bar hai"><u style="width:${k/n*100}%"></u><i style="width:${(s-k)/n*100}%"></i></div>`;
function me(){const lv=[0,0,0,0];for(const x of all())lv[muc(card(x.l,x.k))]++;const k=lv[3],g=log.filter(x=>!(x.v&&!x.u)).map(pct);
  app.innerHTML=`<section class="band"><div class="in mid"><div class="say top">${TIGER('yay')}<div class="bb"><h1>Hồ sơ học tập</h1><p>${today().x?`Hôm nay bạn đã có ${num(today().x)} điểm.`:'Hôm nay bạn chưa học bài nào.'}</p></div></div>
  <div class="prs dnv">${pRow('chest','Nhiệm vụ hằng ngày',`Hôm nay đã xong ${nvu().filter(q=>q[4]>=q[1]).length}/${nvu().length}.`,'','#nhiem-vu')}</div><div class="gs">${[['fire',streak(),'ngày liên tục'],['gem',num(sum('x')),'điểm'],['book',num(k),'từ đã thuộc'],['cup',num(Object.keys(G.n).length),'bước đã học'],['topik',num(log.length),'đề đã nộp'],['ok',g.length?Math.round(g.reduce((a,b)=>a+b,0)/g.length)+'/100':'–','điểm đề trung bình']].map(([i,v,t])=>`<div>${ico(i)}<span><b>${v}</b><small>${t}</small></span></div>`).join('')}</div>
  <h2 class="h2">Mức độ nhớ từ</h2><div class="ba3">${[1,2,3].map(i=>`<div class="m${i}"><b>${num(lv[i])}</b><span>${MUC[i]}</span><small>${['','chưa ôn lại lần nào, hoặc vừa quên','nhớ được khi ôn lại sau một vài ngày','vẫn nhớ sau ít nhất một tuần'][i]}</small></div>`).join('')}</div>
  <h2 class="h2">Từ đã học theo giáo trình</h2><div class="cd big1">${[...BOOKS,TB,HB].map(b=>{const a=all(b),h=a.filter(x=>card(x.l,x.k));if(!duoc(b.id)&&!h.length)return'';const n=h.filter(x=>known(card(x.l,x.k))).length;return`<div class="qu"><div><div class="row sp"><b>${b===TB?'Từ vựng TOPIK II':b.name}</b><small class="mute">${num(h.length)}/${num(a.length)} từ${n?`, thuộc ${num(n)}`:''}</small></div>${vach(n,h.length,a.length)}</div></div>`}).join('')}</div>
  ${BOOKS.some(b=>hocMn(b.id)||duoc(b.id))?`<h2 class="h2">Mẫu ngữ pháp giáo trình</h2><div class="cd big1">${BOOKS.map(b=>{const n=NPF[b.id][1],h=Object.values(srs['g-'+b.id]||{}),k=h.filter(c=>mucM(c)===3).length;return!duoc(b.id)&&!h.length?'':`<div class="qu"><div><div class="row sp"><b>${b.name}</b><small class="mute">${h.length}/${n} mẫu${k?`, thuộc ${k}`:''}</small></div>${vach(k,h.length,n)}</div></div>`}).join('')}</div>`:''}
  <h2 class="h2">Liên hệ</h2><section class="cd zl big2">${zalo()}</section>
  <h2 class="h2">Cài đặt</h2><div class="cd big1"><label class="tg"><span><b>Tự đọc từ tiếng Hàn khi học</b><small class="mute">Dùng giọng đọc tiếng Hàn có sẵn trên máy của bạn.</small></span><input type="checkbox" id="auto" ${cfg.au===0?'':'checked'}></label><label class="tg"><span><b>Chọn đáp án là chấm luôn</b><small class="mute">Tắt thì chọn xong phải bấm Kiểm tra. Bài kiểm tra cuối bài luôn cần bấm Kiểm tra.</small></span><input type="checkbox" id="nh1" ${cfg.nh===0?'':'checked'}></label><label class="tg"><span><b>Âm báo đúng sai</b></span><input type="checkbox" id="fx1" ${cfg.fx===0?'':'checked'}></label></div>
  ${duoc('de')||log.length?'<p class="row" style="margin-top:18px"><a class="b" href="#lich-su">Lịch sử làm đề</a></p>':''}</div></section>`}
/* chỉ hiện lớp đang học; muốn sang lớp khác thì bấm Đổi lớp */
const tabs=()=>`<div class="lopn"><b>${book().name}</b>${BO().length>1?'<button data-a="doilop">Đổi lớp</button>':''}</div>`;
const doiLop=()=>{const D=$('#dlg');dlgF=[()=>{}];D.innerHTML=`<h2>Bạn học lớp nào?</h2><div class="dlop">${BO().map(b=>`<button class="b ${b===book()?'on':''}" data-a="book" data-v="${b.id}" ${b===book()?'aria-current="true"':''}>${b.name}${b===book()?'<small>đang học</small>':''}</button>`).join('')}</div><div class="row"><button class="b" data-a="dlg" data-v="0">Đóng</button></div>`;D.showModal()};
const book=()=>{const B=BO();return B.find(b=>b.id===cfg.book)||B[0]};
const vHits=(B,b)=>{const{q,loc}=timT(find);if(!q)return b===TB?road(TB.lessons):`<p class="mute">${B.length>1?`Tìm trong cả ${B.length} cuốn của bạn.`:`Tìm trong ${b.name}.`} Gõ không dấu cũng được.</p>`;const r=loc(B.flatMap(x=>all(x)),x=>[x.k,x.v,x.h]);return r.length?`<p class="mute">${num(r.length)} kết quả${B.length>1?` trong cả ${B.length} cuốn`:''}</p>`+(r.length>60?'<p class="mute">Đang hiện 60 từ khớp nhất.</p>':'')+r.slice(0,60).map(x=>wordRow(x,`<a href="#bai-${x.o}">${LES[x.o].no}${LES[x.o].b===TB?'':', '+LES[x.o].b.name}</a>`)).join(''):'<p class="mute">Không tìm thấy từ này. Bạn có thể tự thêm trong trang của từng bài.</p>'};
const hits=()=>{const h=location.hash.slice(1);return h==='topik-ngu-phap'?gHits():h==='ngu-phap'?mHits():h==='topik-han-han'?hHits():h==='luyen-de'?eHits():h.startsWith('topik')?vHits([TB],TB):vHits(BO(),book())};
function vocab(){app.innerHTML=`<section class="band"><div class="in mid"><a class="back" href="#giao-trinh">‹ Giáo trình tổng hợp</a>${gtabs('danh-sach')}<h1 class="h">Tìm từ trong giáo trình</h1><p style="margin:16px 0 0"><input id="find" type="search" placeholder="Tìm tiếng Hàn, Hán Việt hoặc nghĩa" aria-label="Tìm từ" autocomplete="off" value="${esc(find)}"></p><div id="hits">${hits()}</div></div></section>`}
const wordRow=(x,extra='',vd='')=>{const c=card(x.l,x.k);return`<div class="w"><div>${ko(x.k)}${x.h?`<span class="hv">${esc(x.h)}</span>`:''}${c?`<span class="st m${muc(c)}">${MUC[muc(c)]}</span>`:''}</div><div>${esc(x.v)}${extra?`<span class="st">${extra}</span>`:''}</div><div>${spk(x.k)}</div>${vd}</div>`};
const gname=(L,g)=>{if(!g)return'Từ bạn thêm';const h=L.hh&&L.han.find(h=>h.c===g);return h?`<span class="hz" lang="zh-Hant">${h.c}</span> ${esc(h.hv)} <small>${esc(h.m)}</small>`:esc(g)};
function lesson(L){if(BOOKS.includes(L.b))cfg.book=L.b.id;store('cfg',cfg);const s=stat(L),mine=own[L.id]?.w||[];
  const S1=steps(L).filter(s=>!s.lt),nx=S1.find(p=>!stepDone(L,p))||S1[0],mo1=$('#ck1')?.open;
  app.innerHTML=`<section class="band"><div class="in mid"><a class="back" href="#${L.b.back||'giao-trinh'}">‹ ${L.b.name}</a><h1 class="h">${L.b===TB?L.no:L.hh?`Âm ${ko(L.k)}`:`${L.no}. ${ko(L.k)}`}</h1><p class="mute" style="margin:6px 0 14px">${esc(L.v)} · đã học ${s.s}/${s.n} từ${s.k?`, thuộc ${s.k}`:''}${s.d?` · ${s.d} cần ôn`:''}</p>${vach(s.k,s.s,s.n)}${coP(L)?phTab(L,'tu'):''}
  <button class="b p hoc1" data-a="step" data-v="${nx.id}"><b>${S1.every(p=>stepDone(L,p))?'Học lại từ đầu':S1.some(p=>stepDone(L,p))?'Học tiếp':'Học bài'}</b><small>${esc(nx.t)}${nx.end||nx.chu?'':`, ${nx.w.length} từ`}${doT(nx.id)?`, đang ở câu ${doT(nx.id).i+1}`:''}</small></button>
  ${L.id==='s1-0'?'<a class="b npl" href="#bang-chu">Bảng chữ cái: nghe và xem cách viết</a>':''}<details class="ck1" id="ck1" ${mo1?'open':''}><summary>Cách học khác: thẻ, kiểm tra</summary><div class="lb"><button class="b s" data-a="cards" data-v="${L.id}">Học bằng thẻ</button><button class="b" data-a="quiz" data-v="${L.id}" data-m="chon">Kiểm tra chọn nghĩa</button><button class="b" data-a="quiz" data-v="${L.id}" data-m="viet">Kiểm tra viết</button></div><div class="row mute" style="font-size:15px">Mặt trước của thẻ: <div class="tabs" style="margin:0">${[['kv','Tiếng Hàn'],['vk','Tiếng Việt'],['mix','Trộn']].map(([v,t])=>`<button data-a="dir" data-v="${v}" aria-pressed="${cfg.dir===v}">${t}</button>`).join('')}</div></div></details>
  <div style="margin-top:18px">${(L.hh?[...L.base,...(own[L.id]?.w||[])]:words(L)).map((w,i,a)=>(w[3]!==a[i-1]?.[3]?`<div class="grp"><h2>${gname(L,w[3])}</h2><button class="b" data-a="cards" data-v="${L.id}" data-s="${esc(w[3]||'')}">Học nhóm này</button></div>`:'')+wordRow({l:cid(L,w[0]),k:w[0],v:w[1],h:w[2]||''},w[4]?esc(w[4]):mine.some(m=>m[0]===w[0])?`Bạn thêm · <a href="#" data-a="del" data-l="${L.id}" data-v="${esc(w[0])}">Xóa</a>`:'',viduH({k:w[0],o:L.id},1))).join('')}</div>
  <details id="add"${draft?' open':''}><summary>Thêm từ vào ${L.b===TB?'buổi':'bài'} này</summary><label for="draft" class="mute">Mỗi dòng một từ, dạng: 단어 = nghĩa. Có thể dán cả danh sách.</label><textarea id="draft" rows="5" placeholder="동생 = em">${esc(draft)}</textarea><button class="b p" data-a="add" data-v="${L.id}">Thêm từ</button></details></div></section>`}

/* học xong một mục thì về đúng bài đó: bài mở từ trang nào thì về trang ấy */
const from=L=>{const w=P||S,b='bai-'+L.id;return L.b===HB||location.hash==='#'+b||w&&w.l===L.id&&w.back===b?b:L.b===TB?'topik-tu-vung':'giao-trinh'};
const after=(L,id)=>{id=idB(id);const o=steps(L),k=phS(o.find(s=>s.id===id)),a=o.filter(s=>phS(s)===k),i=a.findIndex(s=>s.id===id);return[...a.slice(i+1),...a.slice(0,Math.max(0,i))].find(s=>!stepDone(L,s))};
const lname=L=>L.n?L.no[0].toLowerCase()+L.no.slice(1):'bài nhập môn';
let last='home';
function comeBack(w){const L=LES[w.l];if(!L||w.back.startsWith('bai-'))return;if(coP(L))datP(L,phS(w.id&&stepOf(w.id)[1]));cfg.op=L.id;if(BOOKS.includes(L.b))cfg.book=L.b.id;store('cfg',cfg);const s=w.id&&stepOf(w.id)[1];np=(w.end&&s&&stepDone(L,s)?after(L,w.id)?.id:w.id)||''}
function showBack(w){const x=w.back.startsWith('bai-')?w.g!==undefined&&[...document.querySelectorAll('.grp [data-a=cards]')].find(b=>b.dataset.s===w.g)?.closest('.grp'):np?$(`[data-a=node][data-v="${np}"]`)?.closest('.nd'):null;
  if(!x)return scrollTo(0,0);const r=x.getBoundingClientRect(),m=innerHeight-(innerWidth>700?16:96);scrollTo(0,Math.max(0,scrollY+(np&&r.height<m-90?r.bottom-m:r.top-90)))}
/* cuối màn hình tổng kết: về bài đang học, hoặc đi tiếp */
function choice(w){const L=LES[w.l];let t='',b='';
  if(w.g!==undefined){const g=[...new Set((L.hh?[...L.base,...(own[L.id]?.w||[])]:words(L)).map(x=>x[3]||''))],n=g[g.indexOf(w.g)+1];if(n!==undefined){t=`Nhóm tiếp theo: <b>${gname(L,n)}</b>`;b=`<button class="b p" id="nx" data-a="cards" data-v="${L.id}" data-s="${esc(n)}">Học nhóm tiếp</button>`}}
  else if(!w.id){const n=words(L).filter(x=>{const c=card(cid(L,x[0]),x[0]);return!c||c.due<=Date.now()}).length;if(n){t=`Bài này còn <b>${num(n)} từ</b> chưa học hoặc cần ôn.`;b=`<button class="b p" id="nx" data-a="cards" data-v="${L.id}">Học tiếp</button>`}}
  else if(w.qua===false){t='';b=w.bad.length?'<button class="b p" id="nx" data-a="onsai">Ôn từ sai</button>':`<button class="b p" id="nx" data-a="step" data-v="${w.id}">Làm lại</button>`}
  else if(w.v==='sai')b=`<button class="b p" id="nx" data-a="step" data-v="${w.id}">Kiểm tra lại</button>`;
  else{const s=after(L,w.id);if(s){t=`Mục tiếp theo: <b>${esc(s.t)}</b>${s.end||s.chu?'':`, ${s.w.length} từ`}`;b=`<button class="b p" id="nx" data-a="${w.q&&!s.end&&!s.chu?'flash':'step'}" data-v="${s.id}">Học mục tiếp</button>`}
    else if(coP(L)){[t,b]=keP(L,phS(stepOf(w.id)[1]))}else{const n=L.b.lessons[L.b.lessons.indexOf(L)+1];t=`Bạn đã học xong ${esc(lname(L))}.`;if(n)b=`<button class="b p" id="nx" data-a="onto" data-v="${n.id}">Sang ${esc(lname(n))}</button>`}}
  return[(w.v==='sai'||w.qua===false||CHB[w.id]?'':moiT())+(t?`<p class="nxt">${t}</p>`:''),`<a class="b${b?'':' p'}" ${b?'':'id="nx"'} href="#${w.back}">Về ${esc(lname(L))}</a>${b}`]}

/* thẻ học */
function start(list,back,o){if(!list.length)return toast('Không có từ nào để học.');S={q:list.map(x=>({...x,r:cfg.dir==='vk'||cfg.dir==='mix'&&Math.random()<.5})),open:false,done:0,n:list.length,back,...o};last=back;np='';go('the');scrollTo(0,0)}
function cards(){if(!S)return location.replace('#'+last);const x=S.q[0];
  if(!x){if(!S.end){S.end=1;gain({x:S.n>4?10:5,l:1,r:S.rv})}const[nt,nb]=choice(S);app.innerHTML=`<div class="fx end"><div class="mid1"><div class="hop">${BIRD('yay')}</div><h1>Xong ${S.n} từ</h1><p class="mute">Các từ này sẽ quay lại đúng lúc bạn sắp quên.</p><div class="tri"><div style="--c:var(--or)"><small>Điểm</small><b>${ico('gem')}+${S.n>4?10:5}</b></div><div style="--c:var(--gr)"><small>Số từ</small><b>${ico('book')}${S.n}</b></div><div style="--c:var(--bl)"><small>Chuỗi</small><b>${ico('fire')}${streak()}</b></div></div>${nt}</div><div class="fb"><div class="fi">${nb}</div></div></div>`;return}
  const c=card(x.l,x.k),f=x.r?`<span class="f v">${esc(x.v)}</span>`:`<span class="f" lang="ko">${esc(x.k)}</span>`,b=x.r?`<span class="g" lang="ko">${esc(x.k)}</span>`:`<span class="g">${esc(x.v)}</span>`,hv=x.h?`<span class="mute">Hán Việt: ${esc(x.h)}</span>`:'';
  app.innerHTML=`<div class="fx">${top1(S.done,S.n,`<span class="mute tn">Còn ${S.q.length}</span>`)}<div class="mid1"><h1>${S.open?'Bạn nhớ từ này chứ?':'Nhớ lại rồi lật thẻ'}</h1>
  <button class="card" data-a="flip">${f}${S.open?b+hv:'<span class="mute">Bấm để xem đáp án</span>'}</button>${S.open?viduH(x,1):''}<div class="row" style="justify-content:center">${!x.r||S.open?spk(x.k):''}</div><p class="mute key">Phím cách để lật, phím 1 đến 4 để chấm.</p></div>
  <div class="fb"><div class="fi">${S.open?`<div class="gr">${['Chưa thuộc','Khó','Nhớ','Dễ'].map((t,i)=>`<button class="b g${i+1}" data-a="grade" data-v="${i+1}">${t}<small>${i&&som(c)?'giữ lịch cũ':when(next(c,i+1))}</small></button>`).join('')}</div>`:'<span></span><button class="b p" data-a="flip">Lật thẻ</button>'}</div></div></div>`}
function grade(g){if(!S?.open||!S.q.length)return;const x=S.q.shift(),old=card(x.l,x.k),c=cham(old,g);if(c!==old)setCard(x.l,x.k,c);if(!old)gain({w:1});else if(!som(old))S.rv=(S.rv||0)+1;if(c.iv)S.done++;else S.q.splice(Math.min(S.q.length,g===1?3:8),0,x);S.open=false;cards()}

/* ================= màn hình làm bài ================= */
/* P = {id,kind:'hoc'|'on'|'kt',t,back,qs,i,n,done,st:''|'ok'|'no',a,bad:[],sai,t0,nh} ; mỗi câu q.t: moi chon ko nghe ghep cau viet noi */
let P=null;
const hasKo=()=>!!window.speechSynthesis?.getVoices().some(v=>/^ko/i.test(v.lang));
const auto=t=>{if(cfg.au!==0&&(hasKo()||fileA(t)))say(t)};
let actx;const ding=ok=>{if(cfg.fx===0)return;try{actx??=new(window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;(ok?[660,880]:[300,220]).forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.1);g.gain.exponentialRampToValueAtTime(.16,t+i*.1+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.1+.22);o.connect(g).connect(actx.destination);o.start(t+i*.1);o.stop(t+i*.1+.25)})}catch{}};
const mean=v=>v.toLowerCase().replace(/\(.*?\)/g,'').split(/[,;\/]/).map(s=>s.trim()).filter(Boolean);
/* phương án nhiễu: hai từ cùng bài rồi mới tới từ khác trong cuốn, ưu tiên cùng loại từ (đuôi 다) để không đoán được bằng loại trừ.
   Không lấy từ trùng chữ, trùng nghĩa hay gần nghĩa (quá nửa số tiếng giống nhau) với đáp án */
const tieng=v=>new Set(mean(v).join(' ').split(/\s+/)),gan=(a,b)=>{const A=tieng(a),B=tieng(b);let n=0;for(const t of A)if(B.has(t))n++;return n>Math.min(A.size,B.size)/2};
function others(x,pool,n=3){const m=mean(x.v),o=[],lay=(L,d)=>{for(const y of L){if(o.length>=d)return;if(y.k===x.k||y.v===x.v||mean(y.v).some(t=>m.includes(t))||gan(x.v,y.v)||o.some(z=>z.v===y.v||z.k===y.k||gan(z.v,y.v)))continue;o.push(y)}},da=y=>y.k.endsWith('다')===x.k.endsWith('다'),c=shuf(pool),D=c.filter(da);
  lay(D.filter(y=>y.o===x.o),Math.min(2,n));lay(D,n);lay(c,n);return o}
/* từ gõ được: chỉ có chữ Hàn và không quá 10 chữ (tục ngữ dài thì chỉ chọn, không bắt gõ) */
const nsyl=k=>k.replace(/ /g,'').length,plain=k=>/^[가-힣]+( [가-힣]+)*$/.test(k)&&nsyl(k)<11;
/* các từ viết khác mà đọc giống nhau: không để chung trong một câu nghe */
const AMG='가치 같이|개 게|결재 결제|곧 곳|교재 교제|기재 기제|널다 넓다|닮다 담다|드리다 들이다|막다 맑다|매다 메다|목 몫|무늬 문의|박 밖|배다 베다|분리 불리|붓다 붙다|삶 삼|새 세|새로 세로|시키다 식히다|실재 실제|유가 육아|익다 읽다|입 잎|잇다 있다 잊다|장내 장래|장녀 장려|재고 제고|재정 제정|저녁 전역|젓다 젖다|팬 펜|화재 화제'.split('|').map(g=>g.split(' '));
/* bỏ từ đọc giống đáp án, và mỗi nhóm đọc giống nhau chỉ giữ một từ */
const lechG=(k,L)=>{const co=new Set;AMG.forEach((g,i)=>g.includes(k)&&co.add(i));return L.filter(y=>{const n=AMG.flatMap((g,i)=>g.includes(y.k)?i:[]);if(y.k!==k&&n.some(i=>co.has(i)))return 0;n.forEach(i=>co.add(i));return 1})};
function mk(t,x,pool){
  if(t==='ghep'&&!(plain(x.k)&&nsyl(x.k)>1&&nsyl(x.k)<9))t='ko';if(t==='nghe'&&!hasKo()&&!coAm(x.k))t='ko';if(t==='viet'&&!plain(x.k))t='ko';
  if(t==='ghep'){const s=[...x.k.replace(/ /g,'')],ex=[];for(const y of shuf(pool)){if(ex.length>=(s.length<4?3:2))break;const c=plain(y.k)&&[...y.k.replace(/ /g,'')].find(c=>!s.includes(c)&&!ex.includes(c));if(c)ex.push(c)}return{t,x,b:shuf([...s,...ex])}}
  if(t==='viet')return{t,x};
  const o=shuf([x,...others(x,t==='nghe'?lechG(x.k,shuf(pool)):pool)]);return{t,x,o:o.map(y=>t==='chon'?y.v:y.k),oo:o.map(y=>[y.k,y.v])}}
const tok=k=>k.replace(/[.,?!“”"‘’]/g,'').split(/\s+/).filter(Boolean);
const SENT=GRAMMAR.flatMap(g=>g.e.map(([k,v])=>({k,v,b:g.b,g:g.t}))).filter(s=>{const n=tok(s.k).length;return n>2&&n<9&&!/[:()\/~]/.test(s.k)&&!/[.?!] ./.test(s.k)});
function mkCau(s){const w=tok(s.k),ex=[];for(const y of shuf(SENT)){if(ex.length>=(w.length<6?3:2))break;const c=tok(y.k).find(c=>!w.includes(c)&&!ex.includes(c));if(c)ex.push(c)}return{t:'cau',k:s.k,v:s.v,g:s.g,b:shuf([...w,...ex])}}
const mkNoi=w=>{const u=[];for(const x of shuf(w))if(u.length<5&&!u.some(y=>y.k===x.k||mean(y.v).some(m=>mean(x.v).includes(m))))u.push(x);return u.length>2?{t:'noi',w:u,L:shuf(u.map((_,i)=>i)),R:shuf(u.map((_,i)=>i))}:null};
/* mặt chữ của từng loại câu */
const ASK={moi:'Từ mới',chon:'Từ này nghĩa là gì?',ko:'Chọn từ tiếng Hàn đúng',nghe:'Nghe rồi chọn từ đúng',ghep:'Ghép thành từ tiếng Hàn',cau:'Dịch câu này',viet:'Viết từ này bằng tiếng Hàn',noi:'Ghép cặp từ và nghĩa',np:'Chọn mẫu ngữ pháp đúng',mau:'Mẫu ngữ pháp mới',cd:'Chọn phần đúng để điền vào câu',dien:'Tự viết phần còn thiếu',cm:'Câu này dùng mẫu nào?',ca:'Viết cả câu bằng tiếng Hàn',bm:'Chữ mới',bv:'Tô theo nét mờ',bn:'Nghe rồi chọn chữ đúng',bd:'Chữ này đọc thế nào?',bg:'Ghép thành một chữ',bc:'Tự đọc từ này, rồi chọn cách đọc đúng',bt:'Nghe rồi gõ chữ',hb:'Nghe hội thoại',hc:'Trả lời câu hỏi',hl:'Xem lời',hk:'Chọn từ còn thiếu'};
const xem=q=>q.t==='moi'||q.t==='mau'||q.t==='bm'||q.t==='hb'||q.t==='hl',go1=q=>q.t==='viet'||q.t==='dien'||q.t==='ca'||q.t==='bt';

/* từ phải học trong một bước: bỏ những từ đã học và tự gõ đúng ở bài khác */
const duR=x=>{const c=card(x.l,x.k);return hocR(c)&&(c.g||!plain(x.k))};
const motL=w=>{const c=new Set();return w.filter(x=>!c.has(the(x))&&c.add(the(x)))};    // mỗi từ một lần, 결혼 và 결혼하다 tính là một
/* từ đã học ở bài khác, hoặc đã học ở dạng kia (có 하다, không 하다) thì không dạy lại, đến hạn mới ôn */
const daB=(L,x)=>duR(x)||hocR(card(x.l,x.k))&&(x.l!==L.id||ten(x.l,x.k)!==x.k);
function tuBuoc(L,s){const w=motL(s.w.map(x=>item(L,x))),m=stepDone(L,s)?[]:w.filter(x=>!daB(L,x));return m.length?m:w}
/* tối đa 5 từ cũ đến hạn, cùng phần đang học trước, từ hay sai trước */
function tuCu(L,w){const k=new Set(w.map(the)),gt=BOOKS.includes(L.b),x1=x=>{const c=card(x.l,x.k);return[BOOKS.includes(LES[x.o].b)===gt?0:1,c.iv?1:0,c.ef,c.due]};
  return due().filter(x=>!k.has(the(x))).map(x=>[x1(x),x]).sort(([p],[q])=>{for(let i=0;i<4;i++)if(p[i]!==q[i])return p[i]-q[i];return 0}).slice(0,5).map(p=>p[1])}
const kieu=(x,i)=>!card(x.l,x.k)?.g&&i%2===0?'viet':['ghep','viet','ko','nghe','viet'][i%5];
const cauCu=(w,o={})=>w.map((x,i)=>({...mk(kieu(x,i),x,all(LES[x.o].b)),...o}));
/* một bước: từ cũ, rồi mỗi từ mới ba lượt: nhận nghĩa; ghép, nghe hoặc chọn chữ; tự gõ */
function lessonQs(L,s){const pool=all(L.b),w=tuBuoc(L,s),Q=cauCu(tuCu(L,w),{cu:1}),g=Math.max(1,Math.ceil(w.length/4)),z=w.length/g,N=[...Array(g)].map((_,i)=>w.slice(Math.round(i*z),Math.round((i+1)*z))),T=shuf(['ghep','ko','nghe','ghep']);let t=0;
  const l2=c=>shuf(c).forEach(x=>Q.push(mk(T[t++%4],x,pool)));
  N.forEach((c,i)=>{const f=c.filter(x=>!card(x.l,x.k));if(f.length)Q.push({t:'moi',w:f});Q.push(...shuf(c).map(x=>mk('chon',x,pool)));if(i)l2(N[i-1])});l2(N[g-1]);
  const n=mkNoi(w);if(n)Q.push(n);Q.push(...shuf(w).map(x=>mk('viet',x,pool)));return Q}
/* kiểm tra: 7 phần là từ từng sai rồi đến từ chưa tự gõ được, 3 phần còn lại lấy bất kỳ */
const uuT=x=>{const c=card(x.l,x.k);return!c?1:!c.iv||c.ef<2.5?3:!c.g&&plain(x.k)?2:0};
/* dạng kia của từ, để học sinh biết luôn cả hai: 결혼 → 결혼하다 */
const dangK=k=>{const r=goc(k),o=r===k?k+'하다':r;return CAPD.has(r)&&!/ /.test(k)?`<small>${r===k?'Thêm 하다 thành động từ, tính từ':'Danh từ'}: <b lang="ko">${o}</b></small>`:''};
function chonTu(w,n){const a=shuf(w).map(x=>[uuT(x),x]).sort((p,q)=>q[0]-p[0]).map(p=>p[1]),m=Math.round(n*.7);return a.length<=n?a:[...a.slice(0,m),...shuf(a.slice(m)).slice(0,n-m)]}
function hoiKT(w){let v=0;const T=['chon','ghep','ko','viet','nghe'];return w.map((x,i)=>{const c=card(x.l,x.k);let t=T[i%5];if(c&&!c.g&&plain(x.k))t='viet';if(t==='viet'&&v++>=w.length/2)t='ghep';return mk(t,x,all(LES[x.o].b))})}
/* số câu xếp từ trong bài kiểm tra: tối đa 3, buổi không có câu ngữ pháp thì hỏi đủ 20 từ */
function soCau(L){return L.b===TB?Math.min(3,SENT.filter(s=>s.b===L.n).length):0}
function testQs(L){const n=soCau(L),Q=hoiKT(chonTu(motL(words(L).map(x=>item(L,x))),20-n));if(n)Q.push(...shuf(SENT.filter(s=>s.b===L.n)).slice(0,n).map(mkCau));return shuf(Q)}
function onQs(s){const n=Math.ceil(25/s.r.length),c=new Set();return shuf(hoiKT(s.r.flatMap(L=>{const w=words(L).map(x=>item(L,x)).filter(x=>!c.has(the(x))&&c.add(the(x))),h=w.filter(x=>card(x.l,x.k));return chonTu(h.length<n?w:h,n)}).slice(0,25)))}
/* ngữ pháp: câu ví dụ khuyết mẫu, chọn mẫu đúng theo nghĩa câu; mẫu gần nghĩa (chung chữ trong z) không làm phương án nhiễu */
const loaiNP=(g,e)=>g.p==='l'?'l':(/^N|^-에 |^-처럼/.test(e[3]||g.l)?'n':'v')+(/_[.?!]*$/.test(e[2])?'c':'');
function mkNP(g,e){const d=e[3]||g.l,p=loaiNP(g,e),K=shuf(GRAMMAR.filter(h=>h!==g&&h.p===p&&h.l!==d&&h.e.some(x=>x[2])&&![...h.z].some(z=>g.z.includes(z)))),G1=K.filter(h=>Math.abs(h.b-g.b)<7),o=[...new Set([...G1,...K].map(h=>h.l))].slice(0,3);return{t:'np',c:e[2],k:e[0],v:e[1],d,m:g.m,g:g.t,o:shuf([d,...o])}}
function npQs(b){const U=GRAMMAR.filter(g=>(b?cuaB(g,b):!cfg.nb?.length||cfg.nb.some(b=>cuaB(g,b)))&&g.e.some(e=>e[2])),A=[],B=[],c=new Set();for(const g of shuf(U))shuf(g.e.filter(e=>e[2])).forEach((e,i)=>{if(!c.has(e[2])){c.add(e[2]);(i?B:A).push([g,e])}});
  return[...shuf([...A,...shuf(B)].slice(0,12)).map(x=>mkNP(...x)),...(b?shuf(SENT.filter(s=>s.b===b)).slice(0,3).map(mkCau):[])]}
function open(o){if(!o.qs.length)return toast('Chưa có từ nào để học.');P={i:0,done:0,n:o.qs.length,st:'',a:null,bad:[],sai:0,skip:0,rated:{},t0:Date.now(),...o};last=P.back;np='';const p=P;go('hoc');scrollTo(0,0);p.auto=1}
function step(id){const[L,s]=stepOf(id);if(!s)return;if(s.lt)return ltMo(L,s);const back=from(L),d=doT(id);cfg.hl[L.id]=1;store('cfg',cfg);
  if(d){open({...d,back,st:'',sk:0,a:null,m:null,s:null,x:null,t0:Date.now()-d.el});return toast('Học tiếp từ câu đang dở.')}
  open({id,kind:'hoc',t:s.t,back,l:L.id,...(s.end?{thi:1}:{}),qs:s.chu?qsChu(CHB[s.id]):s.r?onQs(s):s.end?testQs(L):lessonQs(L,s)})}
/* làm bài kiểm tra chưa đạt: ôn các từ vừa sai rồi kiểm tra lại */
function onSai(){const p=P,w=p.bad.map(({y,...x})=>x),Q=[];for(let i=0;i<w.length;i+=4){const c=w.slice(i,i+4);Q.push({t:'moi',w:c,on:1},...shuf(c).map((x,j)=>mk(['ghep','ko'][j%2],x,all(LES[x.o].b))))}
  open({kind:'on',v:'sai',t:'Ôn từ sai',id:p.id,l:p.l,back:p.back,qs:[...Q,...shuf(w).map(x=>mk('viet',x,all(LES[x.o].b)))]})}
function np1(b){const bu=b&&(location.hash==='#topik-tu-vung'||P?.v==='np'&&P.back==='topik-tu-vung');if(bu){const L=LES['b-'+b];cfg.hl[L.id]=1;datP(L,'np')}open({kind:'on',v:'np',b,t:b?`Ngữ pháp buổi ${b}`:'Điền ngữ pháp',id:b?'np-'+b:'',...(bu?{l:'b-'+b}:{}),back:bu?'topik-tu-vung':P?.v==='np'&&P.end?P.back:location.hash==='#luyen-tap'?'luyen-tap':'topik-ngu-phap',qs:npQs(b)})}
function prac(v){let Q=[],t='';const pool=x=>all(LES[x.o].b);
  if(v==='cau'){t='Dịch câu';Q=shuf(SENT).slice(0,8).map(mkCau)}
  else if(v==='due'){t='Ôn từ đến hạn';Q=cauCu(due().slice(0,20))}
  else if(v==='weak'){t='Từ hay sai';const w=shuf(weak()).slice(0,12);Q=w.map((x,i)=>mk(['chon','ghep','ko'][i%3],x,pool(x)));const n=mkNoi(w);if(n)Q.push(n);Q.push(...shuf(w).map(x=>mk('viet',x,pool(x))))}
  else if(v==='nghe'){t='Luyện nghe';if(!hasKo())return toast('Máy chưa có giọng đọc tiếng Hàn. Hãy cài trong phần cài đặt giọng nói của máy.');Q=shuf(learned()).slice(0,12).map(x=>mk('nghe',x,pool(x)))}
  else{t='Ghép chữ';Q=shuf(learned().filter(x=>plain(x.k)&&nsyl(x.k)>1&&nsyl(x.k)<9)).slice(0,12).map(x=>mk('ghep',x,pool(x)))}
  open({kind:'on',t,back:'luyen-tap',id:'',v,qs:Q})}
function quiz(id,m){const L=LES[id],pool=all(L.b);open({kind:'kt',id,m,t:m==='viet'?'Kiểm tra viết':'Kiểm tra chọn nghĩa',back:'bai-'+id,qs:shuf(words(L)).slice(0,20).map(w=>{const x=item(L,w);return m==='viet'?{t:'viet',x}:mk('chon',x,pool)})})}

const norm=s=>s.normalize('NFC').replace(/\(.*?\)/g,'').replace(/[\s.,~!?…-]/g,'').toLowerCase();
// từ có nhiều cách viết (의상 · 복장): viết đúng một cách hoặc đủ cả là được
const same=(t,k)=>[k,...k.split(/ [·\/] /)].some(x=>norm(x)===norm(t))||norm(t.replace(/[·\/]/g,''))===norm(k.replace(/[·\/]/g,''));
const SYN={};for(const L of Object.values(LES))for(const w of L.base)(SYN[w[1]]??=new Set).add(w[0]);for(const v in SYN)SYN[v]=[...SYN[v]];
const ready1=q=>xem(q)||(go1(q)?!!P.a?.trim():q.t==='ghep'||q.t==='cau'||q.t==='bg'||q.t==='bv'?!!P.a?.length:P.a!=null);
/* ---- chấm câu tự viết: ngoài câu mẫu còn nhận những cách viết khác vẫn đúng.
   Đổi được: 은/는, 이/가, 께서(는) sau người; đuôi 요 và 니다; 뭐 và 무엇; 하고, 와/과, (이)랑; 에게, 한테; số viết bằng chữ số; thứ tự trạng ngữ; 안 và -지 않다.
   Chỗ đang luyện (phần trong ngoặc của câu mẫu) thì giữ nguyên mẫu, chỉ đổi được đuôi lịch sự ---- */
const tach=c=>{const n=c.charCodeAt(0)-0xAC00;return n<0||n>11171?null:[n/588|0,(n/28|0)%21,n%28]},ghepA=(c,v,f)=>String.fromCharCode(0xAC00+c*588+v*28+f),pc=w=>tach(w.at(-1))?.[2]||0,
  them=(w,f)=>{const[c,v]=tach(w.at(-1));return w.slice(0,-1)+ghepA(c,v,f)},
  BQT={d:/[듣걷싣닫묻]$/,s:/(낫|붓|짓|잇|긋|젓)$/,b:/(입|잡|좁|뽑|씹|집|접|업|꼽|굽)$/,h:/(그|이|저|어)떻?$|(그렇|이렇|저렇|어떻|빨갛|파랗|노랗|까맣|하얗)$/,u:/(들르|치르|따르)$/},KCH=/(계시|드시|주무시|잡수시|편찮으시)$/;
const bqD=s=>BQT.d.test(s)&&!/(닫|받)$/.test(s)||/깨닫$/.test(s),bqB=s=>pc(s)===17&&!BQT.b.test(s);
function thanA(s){if(s==='아니')return'아니에';if(/하$/.test(s))return s.slice(0,-1)+'해';const[c,v,f]=tach(s.at(-1)),d=s.slice(0,-1),sang=x=>[0,2,8].includes(x);
  if(!f){if([0,1,4,5,6].includes(v))return s;const g={8:9,13:14,20:6,11:10}[v];if(g)return d+ghepA(c,g,0);
    if(v===18){const t=d&&tach(d.at(-1));if(s.at(-1)==='르'&&!BQT.u.test(s)&&t)return them(d,8)+(sang(t[1])?'라':'러');return d+ghepA(c,t&&sang(t[1])?0:4,0)}return s+'어'}
  if(bqB(s))return them(s,0)+(/(돕|곱)$/.test(s)?'와':'워');if(bqD(s))return them(s,8)+(sang(v)?'아':'어');if(BQT.s.test(s))return them(s,0)+(sang(v)?'아':'어');
  if(f===27&&BQT.h.test(s))return d+ghepA(c,v===2?3:1,0);return s+(sang(v)?'아':'어')}
const thanK=s=>{const f=pc(s);return!f?s+'시':f===8?them(s,0)+'시':bqB(s)?them(s,0)+'우시':bqD(s)?them(s,8)+'으시':BQT.s.test(s)?them(s,0)+'으시':s+'으시'};
/* các dạng của một động từ: [thân, kính ngữ, thì] → [đuôi 요, đuôi 니다, đuôi 니까] */
function dangV(s,k){const h=k?thanK(s):s,hk=k||KCH.test(s),A=thanA(h),f=pc(h),n=!f?them(h,17):f===8?them(h,17):h+'습',q=them(A,20);
  return[[hk?h.slice(0,-1)+'세요':A+'요',n+'니다',n+'니까'],[q+'어요',q+'습니다',q+'습니까'],[h+'겠어요',h+'겠습니다',h+'겠습니까']]}
let DV;const dongV=()=>{if(DV)return DV;DV=new Map();const S=new Set('싶 있 없 하 되 주 보 않 같 말 놓 두 버리 가 오 계시 드리 못하 좋 많 싫 알 모르 살 만들'.split(' '));
  for(const L of Object.values(LES))for(const w of L.base){const t=w[0].split(' ').at(-1);if(/^[가-힣]+다$/.test(t)&&t.length>1&&!/(이|아니)다$/.test(t.length<3?t:''))S.add(t.slice(0,-1))}
  for(const s of S)for(const k of KCH.test(s)?[0]:[0,1])dangV(s,k).forEach((F,t)=>{for(const x of F){const a=DV.get(x)||DV.set(x,[]).get(x);a.push({s,k,t})}});return DV};
const timV=t=>{const D=dongV(),a=D.get(t);if(a)return a.map(x=>({...x,p:''}));for(let i=1;i<t.length;i++){const b=D.get(t.slice(i))?.filter(x=>x.s==='하'||x.s==='되');if(b?.length)return b.map(x=>({...x,s:t.slice(0,i)+x.s}))}return[]};
const NGUOI=/(님|씨|어머니|아버지|엄마|아빠|할머니|할아버지|동생|형|누나|오빠|언니|친구|남편|아내|아들|딸|가족|학생|아이|선배|후배)$/,LON=/(님|어머니|아버지|할머니|할아버지)$/,HOI=/^(누|뭐|무엇|무슨|어디|언제|왜|어떻|어느|어떤|몇|얼마)/,
  RUOT='부모님|어머니|아버지|엄마|아빠|할머니|할아버지|동생|형|누나|오빠|언니|남편|아내|아들|딸|가족|친구',LARUOT=new RegExp('^('+RUOT+')'),
  NHOM=['뭐 무엇','뭘 무엇을 뭐를','뭐가 무엇이','걸 것을','건 것은','게 것이','이건 이것은','그건 그것은','저건 저것은','이게 이것이','그게 그것이','저게 저것이','이걸 이것을','그걸 그것을','저를 절','네 예','아니요 아뇨','조금 좀','그런데 근데','아주 매우 무척','정말 진짜','같이 함께','모두 다','거예요 겁니다 것입니다 것이에요','매일 날마다','어디에 어디','하지만 그렇지만','에게 한테'].map(x=>x.split(' ')),
  DAU=[['한국말','한국어'],['베트남말','베트남어'],['어머니','엄마'],['아버지','아빠'],['핸드폰','휴대폰','휴대전화']],
  TGIAN=new Set('어제 오늘 내일 모레 지금 요즘 보통 자주 가끔 항상 매일 이따가 나중에'.split(' ')),SO1={일:1,이:2,삼:3,사:4,오:5,육:6,칠:7,팔:8,구:9,영:0,공:0},SO2={하나:1,한:1,둘:2,두:2,셋:3,세:3,넷:4,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9},SO3={열:10,스물:20,스무:20,서른:30,마흔:40,쉰:50,예순:60,일흔:70,여든:80,아흔:90};
const soH=w=>{if(w in SO2)return SO2[w];for(const c in SO3)if(w.startsWith(c)){const r=w.slice(c.length);if(!r)return SO3[c];if(r in SO2)return SO3[c]+SO2[r]}
  if(!/^[일이삼사오육칠팔구십백천만]+$/.test(w)||w==='이만'||w.length<3&&!/[십백천만]/.test(w))return null;let t=0,m=0,d=0;for(const c of w){if(c==='만'){t=(t+m+(d||(m?0:1)))*1e4;m=d=0}else if('십백천'.includes(c)){m+=(d||1)*({십:10,백:100,천:1000})[c];d=0}else d=SO1[c]}return t+m+d};
let TUV;const laTu=w=>(TUV??=new Set(Object.values(LES).flatMap(L=>L.base.map(x=>x[0])))).has(w);
const noiT=(b,x,y)=>b+(pc(b)?x:y),PT=/^(.+?)(께서는|께서|에게서|한테서|에서는|에서|에게|한테|까지|부터|으로|하고|이랑|에는|은|는|이|가|을|를|에|께|로|와|과|랑|도|만)$/;
/* mỗi từ của câu mẫu → các cách viết được nhận; g: từ đang luyện, đg: được đổi đuôi */
function cachTu(w,i,T,o){const g=o.ds.some(d=>w.includes(d)||d.length>1&&d.includes(w)),A=new Set([w]),cuoi=i===T.length-1;
  if(cuoi&&(!g||o.duoi)){const lon=T.slice(0,-1).some(x=>/^.+(님|어머니|아버지|할머니|할아버지)(은|는|이|가|께서|께서는)$|^(어머니|아버지|할머니|할아버지)(는|가|께서|께서는)$/.test(x));
    const t0=timV(w),tv=t0.some(x=>!x.k)?t0.filter(x=>!x.k):t0,tg=tv.filter(x=>o.g.includes(x.s+'다'));for(const x of tg.length?tg:tv){const F=dangV(x.s,x.k)[x.t];if(!F.includes(w))continue;A.add(F[0]);A.add(F[o.hoi?2:1]);if(lon&&!x.k&&!KCH.test(x.s)&&!g&&!/^(있|없|먹|마시|자|말하)$/.test(x.s))for(const y of[0,o.hoi?2:1])A.add(dangV(x.s,1)[x.t][y]);
      if(o.sai&&F[0]===w&&/세요$/.test(w)){A.delete(F[1]);A.add(w.slice(0,-2)+'십시오')}}
    let m;if(!timV(w).length&&(m=w.match(/^(.+?)(이에요|예요|입니다|입니까|이었어요|였어요|이었습니다|였습니다)$/))&&!/(거|것)$/.test(m[1])){const q=/었|였/.test(m[2]);A.add(q?noiT(m[1],'이었어요','였어요'):noiT(m[1],'이에요','예요'));A.add(q?noiT(m[1],'이었습니다','였습니다'):m[1]+(o.hoi?'입니까':'입니다'))}
    if(/(이세요|이십니다|이십니까)$/.test(w)&&!t0.length){const b=w.replace(/(세요|십니다|십니까)$/,'');A.add(b+'세요').add(b+(o.hoi?'십니까':'십니다'))}
    if(/어요$/.test(w)&&pc(w.slice(0,-2))===20)A.add(w.slice(0,-2)+(o.hoi?'습니까':'습니다'));if(/습니[다까]$/.test(w)&&pc(w.slice(0,-3))===20)A.add(w.slice(0,-3)+'어요');if(/져요$/.test(w))A.add(w.slice(0,-2)+(o.hoi?'집니까':'집니다'));if(/집니[다까]$/.test(w)&&!t0.length)A.add(w.slice(0,-3)+'져요');
    if(/지요$|죠$/.test(w))A.add(w.replace(/지요$/,'죠')).add(w.replace(/죠$/,'지요'))}
  for(const n of NHOM)if(n.includes(w)&&!(i&&w==='하지만'))for(const x of n)A.add(x);if(g)return[...A];
  const m=!laTu(w)&&!cuoi&&w.match(PT);if(m){const[,b,p]=m,ng=NGUOI.test(b),lon=LON.test(b);
    if(/^(은|는|이|가|께서는|께서)$/.test(p)&&ng){const chu=/은|는/.test(p);if(o.don&&!o.la&&(chu||!o.coHoi&&!o.co)){A.add(noiT(b,'은','는'));A.add(noiT(b,'이','가'))}if(lon){if(chu||o.don&&!o.la){A.add(b+'께서는')}if(!o.la)A.add(b+'께서')}
      if(/^께서/.test(p)){if(p==='께서는')A.add(noiT(b,'은','는'));else A.add(noiT(b,'이','가'))}}
    if(/^(에게|한테)$/.test(p)){A.add(b+'에게').add(b+'한테');if(lon)A.add(b+'께')}if(/^(에게서|한테서)$/.test(p))A.add(b+'에게서').add(b+'한테서');
    if(/^(와|과|하고|이랑|랑)$/.test(p)&&(laTu(b)||NGUOI.test(b)))A.add(noiT(b,'과','와')).add(b+'하고').add(noiT(b,'이랑','랑'));
    if(p==='에'&&o.di&&laTu(b)&&!/(일|월|년|시|주말|아침|저녁|낮|밤|방학|때|오전|오후|달|주)$/.test(b))A.add(b+(pc(b)&&pc(b)!==8?'으로':'로'))}
  if(o.don&&!o.la){if(w==='저는')A.add('제가').add('전');if(w==='나는')A.add('내가').add('난');if(!o.coHoi&&w==='제가')A.add('저는');if(!o.coHoi&&w==='내가')A.add('나는')}
  for(const n of DAU)for(const x of n)if(w.startsWith(x)&&x!=='엄마'&&x!=='아빠'||w.startsWith(x))for(const y of n)if(y!==x){const r=w.slice(x.length),q=r.match(/^(은|는|이|가|을|를|과|와|으로|로)(.*)$/);A.add(q?({은:1,는:1}[q[1]]?noiT(y,'은','는'):{이:1,가:1}[q[1]]?noiT(y,'이','가'):{을:1,를:1}[q[1]]?noiT(y,'을','를'):{과:1,와:1}[q[1]]?noiT(y,'과','와'):noiT(y,'으로','로'))+q[2]:y+r)}
  const n=soH(w.replace(/(번|월|일|년|층|원|분)$/,''));if(n!=null&&w!=='한번'&&w!=='일'&&w!=='이'&&w!=='네'&&w!=='세'&&w!=='구'&&w!=='사'&&w!=='오')A.add(n+(w.match(/.(번|월|일|년|층|원|분)$/)?.[1]||''));
  return[...A]}
/* hoán vị các cụm trước động từ khi câu chỉ có một vế và từ nào cũng nhận ra được */
function hoanVi(T,o){const n=T.length-1,C=[];let c=[];if(n<2||!o.don||o.la)return null;
  for(let i=0;i<n;i++){const w=T[i],m=w.match(PT),pt=m&&!laTu(w)&&(laTu(m[1])||NGUOI.test(m[1])||/^(저|나|우리|제|내|이것|그것|저것|뭐|무엇|누구|어디|씨)$/.test(m[1])||c.length&&soH(c.at(-1)[0])!=null);if(/^(안|못|잘|아주|너무|많이|정말|좀|조금|더|다)$/.test(w)){if(i<n-1&&!T.slice(i+1,n).every(x=>/^(안|못|잘|아주|너무|많이|정말|좀|조금|더|다)$/.test(x)))return null;C.duoi=i;break}
    c.push([w,i]);if(pt||TGIAN.has(w)&&c.length===1){C.push(c);c=[]}else if(!laTu(w)&&!/^(이|그|저|제|내|우리|한국|베트남|이번|지난|다음)$/.test(w)&&soH(w)==null&&!/^[A-Za-z0-9]+$/.test(w))return null}
  if(c.length||C.length<2||C.length>5)return null;const K=C.map(c=>c.map(x=>x[1])),R=[...Array(T.length).keys()].slice(C.duoi??n),out=[];const di=(a,b)=>{if(!b.length)return out.push([...a.flat(),...R]);b.forEach((x,i)=>di([...a,x],b.filter((_,j)=>j!==i)))};di([],K);return out}
const mauRe=new Map();
/* một câu mẫu → danh sách biểu thức nhận được. o: ds phần đang luyện, duoi đổi đuôi được, vt cho đổi thứ tự, v bản dịch */
function reCau(k,o){const key=[k,o.ds.join('/'),o.duoi,o.vt,o.g].join('|');if(mauRe.has(key))return mauRe.get(key);
  const S=k.replace(/\b[AB]:/g,'').replace(/\(.*?\)/g,' ').trim().replace(/([.?!])\s+/g,'$1\n').split('\n'),ds=o.ds.flatMap(tok);let R=[''];
  S.forEach((c,ci)=>{const T=tok(c);if(!T.length)return;const cu=T.at(-1),p=timV(cu),x={ds,duoi:o.duoi,hoi:/\?/.test(c),g:(o.g||'').split(/[,;]/).map(x=>x.trim().split(' ').at(-1)),sai:/hãy|xin |mời|chúc|đừng|nhé/i.test(o.v||'')||!T.slice(0,-1).some(w=>LON.test(w.replace(PT,'$1'))||w.startsWith('씨')),la:/(이에요|예요|입니다|입니까|였어요|이었어요|이세요|이십니다|아니에요|아닙니다)$/.test(cu)&&!/거예요$/.test(cu)||p.some(x=>x.s==='되')||T.includes('아니에요'),
      di:p.some(x=>/^(가|오)$/.test(x.s)),coHoi:T.some(w=>HOI.test(w)),co:p.some(x=>/^[있없]$/.test(x.s))};
    x.don=!T.slice(0,-1).some(w=>!laTu(w)&&!NGUOI.test(w)&&/(고|서|면|니까|지만|는데|은데|려고|러|때|후에|전에|도록|거나|자마자|다가|기|게)$/.test(w)&&!/에서$/.test(w)&&!/하고$/.test(w));
    const E=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),U=T.map((w,i)=>{let a=cachTu(w,i,T,x).map(norm),r=`(?:${[...new Set(a)].map(E).join('|')})`;const g=ds.some(d=>w.includes(d));
      if(!g&&LARUOT.test(w)&&!/^(우리|제|내|저희|이|그|저)$/.test(T[i-1]||'')&&!/[은는을운인한]$/.test(T[i-1]||'')&&!laTu(T[i-1]||' '))r='(?:우리|제|내|저희)?'+r;if(!g&&/^(우리|제|내|저희)$/.test(w)&&LARUOT.test(T[i+1]||''))r='(?:우리|제|내|저희)?';if(i===0&&ci===0&&/^(저는|나는)$/.test(w)&&!g)r+='?';
      if(!g&&/^[가-힣]+[을를]$/.test(w)&&i===T.length-2&&p.some(x=>x.s==='하')&&laTu(w.slice(0,-1)))r=`(?:${E(w.slice(0,-1))}[을를]?)`;
      if(!g&&/^씨(는|가|를|와|하고|께서는)?$/.test(w)&&i){const b=T[i-1],q={는:noiT(b,'은','는'),가:noiT(b,'이','가'),를:noiT(b,'을','를'),와:noiT(b,'과','와')}[w.slice(1)];if(q)r=`(?:${r}|${E(q.slice(b.length))}${pc(b)?'|이'+E(w.slice(1)):''})`}return r});
    let P=[U.join('')];
    // 안 읽어요 = 읽지 않아요, 못 가요 = 가지 못해요
    const n=T.length;if(n>1&&/^(안|못)$/.test(T[n-2])&&!ds.some(d=>d===T[n-2]||cu.includes(d))){const N=[];for(const y of p){const F=dangV(T[n-2]==='안'?'않':'못하',y.k)[y.t];N.push(...[F[0],F[x.hoi?2:1]].map(f=>y.s+'지'+f))}if(N.length)P.push(U.slice(0,-2).join('')+`(?:${N.map(E).join('|')})`)}
    if(n>1&&/지$/.test(T[n-2])&&/^(않|못하)$/.test(p[0]?.s||'')&&!ds.some(d=>cu.includes(d)||T[n-2].includes(d))){const y=p[0],s=T[n-2].slice(0,-1),F=s?dangV(s,y.k)[y.t]:[];if(s)P.push(U.slice(0,-2).join('')+(y.s==='않'?'안':'못')+`(?:${E(F[0])}|${E(F[x.hoi?2:1])})`)}
    if(o.vt){const h=hoanVi(T,x);if(h)P.push(...h.map(a=>a.map(i=>U[i]).join('')))}
    R=R.flatMap(r=>P.slice(0,200).map(q=>r+q)).slice(0,600)});
  const L=R.map(r=>new RegExp('^'+r+'$'));mauRe.set(key,L);return L}
const DUOI=/니다|니까|아요|어요|예요|이에요|는다|ㄴ다|반말|-아\/어$|-니\?|냐/;
const nhanC=(k,a,o)=>{const x=norm(a.replace(/\b[AB]:/g,'')),L=reCau(k,o),y=x.replace(/^(저는|나는|전|난|제가|내가)/,'');return L.some(r=>r.test(x))||y!==x&&/^(저는|나는)/.test(x)&&L.some(r=>r.test(y))};
const rutC=s=>norm(s).replace(/^(저는|나는)/,''),dungC=(q,a)=>[...q.p.k,q.K].some(k=>rutC(k)===rutC(a.replace(/\b[AB]:/g,''))||nhanC(k,a,{ds:q.ds,duoi:1,vt:1,v:q.v,g:q.g}));
/* điền chỗ trống: tên mẫu đã hiện sẵn nên mẫu về đuôi câu thì phải đúng đuôi đó */
const chamD=(q,a)=>[...q.ds,q.k].some(k=>norm(k)===norm(a))||!DUOI.test(q.d)&&/_[.?!]?($| B:)/.test(q.c)&&q.ds.some(k=>nhanC(k+(/_\?/.test(q.c)?'?':''),a,{ds:[k],duoi:1,v:q.v,g:q.g}));
/* từ vựng: từ khác cùng nghĩa, hoặc 결혼 thay cho 결혼하다, cũng đúng */
const phanN=v=>v.split(/[,;](?![^(]*\))/).map(s=>s.trim().toLowerCase()).filter(Boolean),bN=s=>s.replace(/\s*\(.*?\)/g,'').trim();let TN;
const dungT=(x,a)=>{if(same(a,x.k)||(SYN[x.v]||[]).some(k=>same(a,k)))return true;TN??=(()=>{const m=new Map();for(const L of Object.values(LES))for(const w of L.base){const k=norm(w[0]);(m.get(k)||m.set(k,[]).get(k)).push(w[1])}return m})();
  const n=norm(a);if(goc(x.k)!==x.k&&norm(goc(x.k))===n&&CAPD.has(goc(x.k))||norm(x.k+'하다')===n&&CAPD.has(x.k))return true;if(/다$/.test(x.k)!==/다$/.test(a.trim()))return false;const Q=phanN(x.v);return(TN.get(n)||[]).some(v=>{const O=phanN(v);return Q.every(q=>O.some(o=>o===q||!/\(/.test(q)&&bN(o)===q))})};
const isOk=q=>q.t==='bv'?chamNet(q.c,P.a):q.t==='bg'?P.a.map(i=>q.b[i]).reduce(themJ,'')===q.k:q.t==='bt'?norm(P.a)===norm(q.k):q.t==='bn'||q.t==='bd'||q.t==='bc'||q.t==='hc'||q.t==='hk'?q.o[P.a]===q.ds:q.t==='ca'?dungC(q,P.a):q.t==='np'||q.t==='cm'?q.o[P.a]===q.d:q.t==='cd'?q.o[P.a]===q.ds[0]:q.t==='dien'?chamD(q,P.a):q.t==='chon'?q.o[P.a]===q.x.v:q.t==='ko'||q.t==='nghe'?q.o[P.a]===q.x.k:q.t==='viet'?dungT(q.x,P.a):q.t==='ghep'?P.a.map(i=>q.b[i]).join('')===q.x.k.replace(/ /g,''):(a=>a===tok(q.k).join(' ')||duTu(q)&&nhanC(q.k,a,{ds:q.ds||[],vt:1}))(P.a.map(i=>q.b[i]).join(' '));
const rate=(x,ok)=>{const key=x.l+' '+ten(x.l,x.k),c=card(x.l,x.k),g=P.go?.[key];let n=c;if(!P.rated[key]){P.rated[key]=ok?1:2;if(!ok)n=next(c,1);else if(!c||c.iv<1||c.due<=Date.now())n=next(c,3);if(c&&!som(c))P.rv=(P.rv||0)+1}
  if(n&&g!==undefined&&(n.g||0)!==g)n={...n,g};if(n&&n!==c)setCard(x.l,x.k,n)};
/* câu chọn một đáp án: bấm là chấm luôn, khỏi bấm Kiểm tra. Bài kiểm tra cuối bài và câu phải nghe từng lựa chọn thì vẫn bấm Kiểm tra */
const luon=q=>cfg.nh!==0&&!!q.o&&q.t!=='bc'&&P.kind!=='kt'&&!P.thi;
function check(sk){const q=P.qs[P.i];if(P.st)return cont();if(xem(q))return cont();if(q.t==='noi')return;if(!sk&&!ready1(q))return;
  if(q.t==='bv'){if(!sk&&!isOk(q)&&(q.lan=(q.lan||0)+1)<3){P.a=null;q.bao='Chưa đủ nét. Bạn tô đè lên hết các nét mờ nhé.';return play()}if(sk){P.done++;return cont()}}
  if(q.t==='dien'&&!sk&&!q.gy&&!isOk(q)&&!q.ds.some(k=>k[0]===P.a.trim()[0]))return moG('Chưa đúng từ. Bạn xem gợi ý rồi viết lại nhé.');
  if(q.t==='ca'&&!sk&&!q.sua&&!isOk(q)){q.sua=conS(q,P.a);q.gy=1;q.bao=q.sua.d?'Gần đúng rồi, bạn sửa chỗ còn trống nhé.':'Chưa đúng, bạn xem gợi ý rồi viết lại nhé.';play();const i=$('#typed');i?.focus({preventScroll:true});i?.setSelectionRange(i.value.length,i.value.length);return}
  const ok=!sk&&(q.t==='bv'||isOk(q)),thi=P.kind==='kt'||P.thi;P.st=ok?'ok':'no';P.sk=sk?1:0;if(q.t==='viet'&&!q.re&&!(ok&&khacM(q)))(P.go??={})[q.x.l+' '+ten(q.x.l,q.x.k)]=ok?1:0;
  if(q.y&&!q.re&&!(P.sk!==1&&!ok&&duTu(q))){const z=(P.dm??={})[q.y.join('|')]??=[0,0];z[0]++;if(!ok)z[1]++;else if(q.gy)z[1]+=.5}
  if(!ok&&q.lo&&!(P.cx??=[]).some(c=>c[0]===q.lo[0]))P.cx.push(q.lo);
  if(!ok){P.sai++;if(!q.re)P.s1=(P.s1||0)+1;if((q.t==='np'||q.y)&&!(P.nm??=[]).some(x=>x[0]===q.d))P.nm.push([q.d,q.m]);if(q.x&&!P.bad.some(b=>b.k===q.x.k))P.bad.push({...q.x,y:sk?'':q.t==='viet'?P.a:q.t==='ghep'?P.a.map(i=>q.b[i]).join(''):q.o[P.a]});if(thi);else if(!q.re)P.qs.push({...q,re:1,gy:0,sua:0,bao:'',...(q.o?{o:q.ox?q.o:shuf(q.o)}:{}),...(q.b?{b:shuf(q.b)}:{})});else if(q.re)P.qs.push({...q,gy:0,sua:0,bao:''})}
  else if(q.gy&&!q.re&&!thi)P.qs.push({...q,re:1,gy:0,sua:0,bao:''});if(ok&&q.y&&q.t==='ca'&&!q.gy)(P.vm??={})[q.y.join('|')]=1;
  if(q.x&&(P.kind!=='hoc'||q.cu))rate(q.x,ok);if(thi||ok)P.done++;ding(ok);if(!P.bx)auto(q.x?q.x.k:q.k);else if(q.t==='hc')bkS();else if(cfg.au!==0)setTimeout(()=>P?.st&&P.qs[P.i]===q&&bkP(P.bx,q.bl,q.bl),q.ng?700:350);play()}
/* chữ nào viết đúng thì giữ, chữ sai để trống đúng số tiếng. d = số chữ đúng */
function conS(q,a){const T=tok(q.k),U=tok(a),L=T.map(()=>U.map(()=>0));let r=[];const f=(i,j)=>L[i]?.[j]||0;for(let i=T.length-1;i>=0;i--)for(let j=U.length-1;j>=0;j--)L[i][j]=T[i]===U[j]?1+f(i+1,j+1):Math.max(f(i+1,j),f(i,j+1));
  for(let i=0,j=0;i<T.length;){if(j<U.length&&T[i]===U[j]){r.push(T[i++]);j++}else if(j<U.length&&f(i,j+1)>=f(i+1,j))j++;else{r.push('○'.repeat(T[i].length));i++}}return{c:r.join(' '),d:r.filter(x=>!x.includes('○')).length}}
/* mở từ gợi ý của câu tự viết: đúng nhờ gợi ý chỉ tính nửa câu khi xét mẫu đã nhớ */
function moG(t){const q=P.qs[P.i];q.gy=1;if(t){P.a='';q.bao=t}else if(q.t==='ca')q.sua={c:'',d:0};play();$('#typed')?.focus({preventScroll:true})}
function cont(){const q=P.qs[P.i];if(P.bx)bkS();if(xem(q)||q.t==='noi')P.done++;P.i++;P.st='';P.sk=0;P.a=null;P.m=null;P.s=null;P.auto=1;if(P.i>=P.qs.length)finishP();else giuDo();play()}
function finishP(){if(P.end)return;const o={},firstToday=!today().x,q=P.qs.filter(q=>!xem(q)&&q.t!=='noi'&&!q.re).length;P.acc=q?Math.round((1-(P.s1||0)/q)*100):100;
  if(P.kind==='hoc'){if(P.thi)P.qua=(q-(P.s1||0))/q>=.8;const bad=new Set(P.bad.map(b=>b.l+' '+b.k)),W=new Map();for(const q of P.qs)if(q.x&&!q.cu)W.set(q.x.l+' '+q.x.k,q.x);
    let nw=0;W.forEach((x,k)=>{if(!card(x.l,x.k))nw++;rate(x,!bad.has(k))});o.w=nw;if(P.qua!==false)G.n[P.id]=Math.max(G.n[P.id]||0,P.sai?1:2);o.x=P.thi&&P.qua?20:10;delete dodang[P.id];store('dodang',dodang)}
  else{o.x=10;if(P.v==='mau')ghiM(P);if(P.v==='bk')G.n[P.id]=Math.max(G.n[P.id]||0,P.sai?1:2);if(P.v==='np'&&P.b){G.n[P.id]=Math.max(G.n[P.id]||0,P.sai?1:2);cfg.nb=[...new Set([...(cfg.nb||[]),P.b])];store('cfg',cfg)}}
  if(P.kind!=='kt')o.r=P.rv||0;if(!P.sai){o.p=1;o.x+=5}if(P.qua!==false)o.l=1;P.xp=o.x;P.end=Date.now();P.first=firstToday;gain(o)}
/* nối cặp */
function pair(side,i){const q=P.qs[P.i];P.m??=[];if(P.m.includes(i)&&P.s?.[0]!==side)return;if(side==='L')auto(q.w[i].k);
  if(!P.s||P.s[0]===side){P.s=[side,i];P.x=null;return play()}
  if(P.s[1]===i){P.m.push(i);P.s=null;P.x=null;ding(1);if(P.m.length===q.w.length)P.st='ok'}else{P.x=[P.s,[side,i]];P.s=null;ding(0);const p=P;setTimeout(()=>{if(P===p&&P.x){P.x=null;play()}},600)}play()}

const top1=(v,n,r='')=>`<div class="ft1"><button class="xq" data-a="quit" aria-label="Thoát bài học">${XIC}</button><div class="pgr" role="progressbar" aria-label="Tiến độ bài học" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${v}"><u style="width:${n?v/n*100:0}%"></u></div>${r}</div>`;
const bub=(m,c)=>`<div class="say">${m}<div class="bb">${c}</div></div>`;
const face=()=>{const f=P.i%3===2?BIRD:TIGER;return f(P.st==='ok'?'yay':P.st==='no'?f===TIGER?'sad':'hi':'hi')};
const tile=(q,i,k,on)=>`<button class="tl" data-a="tl" data-i="${i}" data-k="${k}" ${q.t?`lang="ko"`:''} ${P.st?'disabled':''} ${on?`aria-label="${esc(q.b[i])}, bỏ ra"`:''}>${esc(q.b[i])}</button>`;
function body(q){const x=q.x,d=P.st;if(q.t[0]==='b'&&q.t.length===2)return bodyC(q,d);if(q.t[0]==='h')return bodyB(q,d);
  if(q.t==='moi')return`<div class="nw">${q.w.map(w=>`<div><span class="nk" lang="ko">${esc(w.k)}</span>${spk(w.k)}<span class="nv">${esc(w.v)}${w.h?`<small>Hán Việt: ${esc(w.h)}</small>`:''}${dangK(w.k)}</span>${viduH(w)}</div>`).join('')}</div>`;
  if(q.t==='noi'){P.m??=[];const c=(s,i)=>P.m.includes(i)?'dx':P.x?.some(y=>y[0]===s&&y[1]===i)?'no':P.s?.[0]===s&&P.s[1]===i?'on':'';return`<div class="mt">${q.L.map((l,r)=>[['L',l],['R',q.R[r]]].map(([s,i])=>`<button class="op1 ${c(s,i)}" data-a="mt" data-s="${s}" data-i="${i}" ${s==='L'?'lang="ko"':''} ${P.m.includes(i)?'disabled':''}>${esc(s==='L'?q.w[i].k:q.w[i].v)}</button>`).join('')).join('')}</div>`}
  if(q.t==='mau')return`<div class="mm"><p class="mt1"><b lang="ko">${esc(q.d)}</b><span>${esc(q.m)}</span></p>${mauH(mauO(q.y))}</div>`;
  const opts=()=>`<div class="ops ${q.t==='chon'?'':q.t==='np'||q.t==='cd'||q.t==='cm'?'k2 np4':'k2'}" role="group">${q.o.map((o,i)=>{const good=o===(q.t==='cd'?q.ds[0]:q.t==='np'||q.t==='cm'?q.d:q.t==='chon'?x.v:x.k);return`<button class="op1 ${d?good?'ok':P.a===i?'no':'':P.a===i?'on':''}" data-a="pk" data-i="${i}" aria-pressed="${P.a===i}" ${d?'disabled':''} ${q.t==='chon'?'':'lang="ko"'}><i>${i+1}</i><span>${esc(o)}</span></button>`}).join('')}</div>`;
  if(q.t==='chon')return bub(face(),`${spk(x.k)}<b lang="ko">${esc(x.k)}</b>${x.h&&d?`<small>${esc(x.h)}</small>`:''}`)+opts();
  const cauM=()=>bub(face(),`<b lang="ko" class="npc">${ab(esc(q.c)).replace(/([^\s>]*)_(\S*)/,'<span class="lien">$1<u class="khuyet"></u>$2</span>')}</b><small>${esc(q.v).replace(/ B: /,'<br>B: ')}</small>`)+(q.t==='dien'?`<p class="goi"><span>Mẫu: <b>${ko(q.d)}</b></span>${d?'':q.gy?`<span>Từ gợi ý: <b>${ko(q.g)}</b></span>`:'<button data-a="goi">Xem gợi ý</button>'}</p>`:'')+tuM(q);
  if(q.t==='cd'||q.t==='cm')return cauM()+opts();
  if(q.t==='np')return bub(face(),`<b lang="ko" class="npc">${esc(q.c).replace(/ 나: /,'<br>나: ').replace(/([^\s>]*)_(\S*)/,'<span class="lien">$1<u class="khuyet"></u>$2</span>')}</b><small>${esc(q.v).replace(/ – B: /,'<br>B: ')}</small>`)+opts();
  if(q.t==='ko')return bub(face(),`<b>${esc(x.v)}</b>`)+opts();
  if(q.t==='nghe')return`<div class="say">${face()}<button class="big3" data-a="say" data-v="${esc(x.k)}" aria-label="Nghe lại">${SPK}</button></div>`+opts();
  const nguC=()=>q.p?.t||q.p?.s?`<small class="nguc" lang="ko">${ab(esc([q.p.t,'◇',q.p.s].join(' ').trim())).replace('◇','<u class="khuyet"></u>')}</small>`:'',vi=()=>esc(q.v).replace(/ B: /,'<br>B: ');
  if(q.t==='ca')return trB(q)+bub(face(),`<b>${q.a?`<em lang="ko">${esc(q.a)}</em>`:''}${vi()}</b>${nguC()}`)+(d?'':q.sua?`<p class="goi">${q.sua.d?`<span class="sua" lang="ko">${esc(q.sua.c)}</span>`:''}${q.d?`<span>Mẫu: <b>${ko(q.d)}</b></span>`:''}${q.sua.d*2>=tok(q.k).length?'':`<span>Các từ: <b lang="ko">${esc(q.b.join(' · '))}</b></span>`}</p>`:'<p class="goi"><button data-a="goi">Xem gợi ý</button></p>')+tuM(q)+`<form id="tf"><textarea id="typed" rows="2" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Viết cả câu" aria-label="Viết cả câu tiếng Hàn" ${d?'readonly':''} class="${d}" ${cfg.bp===0?'':'inputmode="none"'}>${esc(P.a||'')}</textarea></form>`+(d?'':phim());
  if(go1(q))return(q.y?cauM():bub(face(),`<b>${esc(x.v)}</b><small>${x.h?`Hán Việt: ${esc(x.h)} · `:''}${nsyl(x.k)} chữ</small>`))+`<form id="tf"><input id="typed" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Viết bằng tiếng Hàn" aria-label="Câu trả lời tiếng Hàn" value="${esc(P.a||'')}" ${d?'readonly':''} class="${d}" ${cfg.bp===0?'':'inputmode="none"'}></form>`+(d?'':phim());
  const a=P.a||[];return trB(q)+bub(face(),q.t==='cau'?q.ng&&!d?`<button class="big3" data-a="say" data-v="${esc(q.k)}" aria-label="Nghe lại">${SPK}</button>`:`<b>${q.a?`<em lang="ko">${esc(q.a)}</em>`:''}${q.y?vi():esc(q.v)}</b>${nguC()}`:`<b>${esc(x.v)}</b>${x.h?`<small>Hán Việt: ${esc(x.h)}</small>`:''}`)+(q.y&&!q.ng?tuM(q):'')+`<div class="ans ${q.t}">${a.map(i=>tile(q,i,'a',1)).join('')}</div><div class="bank ${q.t}">${q.b.map((_,i)=>a.includes(i)?`<span class="tl gho" aria-hidden="true">${esc(q.b[i])}</span>`:tile(q,i,'b')).join('')}</div>`}
/* ---- bài học bảng chữ cái (dữ liệu: bang-chu.js) ---- */
const DOI2={ㄲ:'ㄱ',ㄸ:'ㄷ',ㅃ:'ㅂ',ㅆ:'ㅅ',ㅉ:'ㅈ'},netC=c=>CH.net[c]||[0,1].flatMap(i=>CH.net[DOI2[c]].map(n=>n.map(([x,y])=>[x*.5+i*47+1,y*.9+5])));
const netD=n=>n[0]==='o'?`M${n[1]} ${n[2]-n[3]}a${n[3]} ${n[3]} 0 1 0 0 ${2*n[3]}a${n[3]} ${n[3]} 0 1 0 0 ${-2*n[3]}`:'M'+n.map(p=>p.join(' ')).join('L');
/* các điểm cách đều trên một nét */
const netM=n=>{if(n[0]==='o')return[...Array(24)].map((_,i)=>[n[1]-n[3]*Math.sin(i*Math.PI/12),n[2]-n[3]*Math.cos(i*Math.PI/12)]);const o=[];for(let i=1;i<n.length;i++){const[a,b]=n[i-1],[c,d]=n[i],k=Math.max(1,Math.round(Math.hypot(c-a,d-b)/6));for(let j=i>1?1:0;j<=k;j++)o.push([a+(c-a)*j/k,b+(d-b)*j/k])}return o};
/* tô đạt khi phủ gần hết mọi nét và không vẽ lung tung ra ngoài */
const chamNet=(c,V)=>{const N=netC(c).map(netM),A=V.flatMap(v=>v.length>1?netM(v):v),gan=(p,L,r)=>L.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<r),T=N.flat(),dai=L=>L.reduce((s,n)=>s+n.reduce((t,p,i)=>i?t+Math.hypot(p[0]-n[i-1][0],p[1]-n[i-1][1]):0,0),0),r=DOI2[c]?8:12;return dai(V)<dai(N)*2.5&&N.every(n=>n.filter(p=>gan(p,A,r)).length>=n.length*(DOI2[c]?.85:.75))&&A.filter(p=>gan(p,T,17)).length>=A.length*.7};
/* chữ vẽ từng nét theo thứ tự, có số ở đầu nét */
const netH=(c,m='')=>{const N=netC(c),S=[];for(const n of N){const M=netM(n);S.push(M.find(p=>S.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>15))||M[0])}return`<svg class="net ${m}" viewBox="-4 -4 108 108" aria-hidden="true">${N.map((n,i)=>`<path d="${netD(n)}" class="nm0"/>`).join('')}${m==='mo'?'':N.map((n,i)=>`<path d="${netD(n)}" class="nc" pathLength="1" style="animation-delay:${i*.65+.15}s"/>`).join('')}${N.length>1?S.map(([x,y],i)=>`<g class="so"><circle cx="${x}" cy="${y}" r="6.500"/><text x="${x}" y="${y+3.6}">${i+1}</text></g>`).join(''):''}</svg>`};
const dongC=['ㅐㅔ','ㅒㅖ','ㅙㅚㅞ'],trungC=(a,b)=>a===b||CH.doc[a]===CH.doc[b]||dongC.some(g=>g.includes(a)&&g.includes(b)),tachC=k=>{const[c,v,t]=ta(k);return[jC[c],jV[v],...(t?[jT[t]]:[])]};
function qsChu(b){const Q=[],i=CH.buoc.indexOf(b),mo=CH.buoc.slice(0,i+1).flatMap(x=>[...(x.chu||'').replace(/ /g,'')]),C=[...(b.chu||'').replace(/ /g,'')],doc=x=>`${nguyen(x)?'':x+' '}đọc là ${CH.doc[x]}`,lay=(L,n)=>shuf(L).slice(0,n);
  const khac=(x,n)=>{const r=[];for(const y of[...shuf(C),...shuf(mo)])if(r.length<n&&nguyen(y)===nguyen(x)&&!trungC(x,y)&&!r.some(z=>trungC(z,y)))r.push(y);return r},
   nghe=(k,O,lo,v)=>({t:'bn',k,o:shuf([...new Set([k,...O])]),ds:k,v,lo}),
   nC=x=>nghe(amC(x),khac(x,3).map(amC),[amC(x),doc(x)],doc(x)),
   dC=x=>({t:'bd',k:amC(x),K:x,hoi:x,v:doc(x),o:shuf([x,...khac(x,3)]).map(y=>CH.doc[y]),ds:CH.doc[x],lo:[amC(x),doc(x)]}),
   docA=k=>tachC(k).map((x,i)=>i||x!=='ㅇ'?i>1&&x==='ㅇ'?'ng':CH.doc[x].split(' ')[0]:'').filter(Boolean).join(' + '),
   gC=k=>{const T=tachC(k),z=[...(T.length>2?'ㄴㅁㅇㄱㅏㅗ':'ㅏㅓㅗㅜㅣ'+C.join('').replace(/[ㅏ-ㅣ]/g,''))].filter(x=>!T.includes(x)&&mo.includes(x));return{t:'bg',k,b:shuf([...T,...lay(z,2)]),v:'gồm '+T.join(' + '),lo:[k,T.join(' + ')]}},
   tu=n=>{const W=(b.tu||'').split(' ');return lay(W,n).map(w=>{const x=LES['s1-0'].base.find(y=>y[0]===w),K=shuf(W.filter(y=>y!==w)).sort((p,q)=>Math.abs(p.length-w.length)-Math.abs(q.length-w.length));return{t:'bc',k:w,o:shuf([w,...K.slice(0,2)]),ds:w,v:x?x[1]:'',lo:[w,x?x[1]:'']}})},
   lu=l=>l[2].filter(w=>w.length>2).map(([w,d,...s])=>({t:'bd',h:'Từ này đọc thế nào?',k:w,K:w,hoi:w,kl:1,v:`[${d}]`,o:shuf([d,...s]),ds:d,lo:[w,`[${d}]`]}));
  if(b.chu){b.chu.split(' ').forEach((g,j)=>{const G1=[...g];Q.push({t:'bm',c:G1,g:j?'':b.g},...G1.map(c=>({t:'bv',c,k:amC(c),K:c,v:doc(c)})),...shuf(G1.flatMap(x=>[nC(x),dC(x)])))});
    if(b.so)for(const g of b.so.split(' ')){const n=[...g],x=n[Math.random()*n.length|0];Q.push({...nghe(amC(x),n.map(amC),[amC(x),doc(x)],doc(x)),h:'Nghe kỹ luồng hơi rồi chọn'})}
    if(nguyen(C[0])){if(i<2)Q.push(...shuf(C).map(x=>({t:'bt',k:amC(x),v:doc(x),goi:CH.doc[x],lo:[amC(x),doc(x)]})));
      else Q.push(...lay(C.filter(x=>CH.meo[x].includes('+')),4).map(x=>{const m=CH.meo[x].match(/^. \+ ./)[0],z=C.filter(y=>y!==x);return{t:'bd',h:'Hai chữ này ghép thành chữ nào?',k:amC(x),K:x,hoi:m,kl:1,v:`${m} = ${x}, ${doc(x)}`,o:shuf([x,...lay(z,3)]),ds:x,lo:[amC(x),doc(x)]}}))}
    else{const N='ㅏㅓㅗㅜㅡㅣ',k=x=>amT(jC.indexOf(x),jV.indexOf(N[Math.random()*6|0])),W=lay([...C,...C],7).map(k);Q.push(...[...new Set(W)].map((k,j)=>{if(j%2===0)return gC(k);const[c,v]=tachC(k),z=[...lay([...N].filter(y=>y!==v),2).map(y=>amT(jC.indexOf(c),jV.indexOf(y))),amT(jC.indexOf(khac(c,1)[0]),jV.indexOf(v))];return nghe(k,z,[k,docA(k)],docA(k))}))}}
  if(b.luat){const L=b.luat,n=b.bo?[L.slice(0,4),L.slice(4)]:L.map(l=>[l]);n.forEach((l,j)=>Q.push({t:'bm',l,g:j?'':b.g,h:b.bo?'Phụ âm cuối':'Quy tắc đọc'},...shuf(l.flatMap(lu))));
    if(b.bo){const R=b.bo.split(' ').map(r=>[...r]);Q.push(...shuf([...R,...lay(R,2)]).map(r=>{const o=lay(r,4);return{...nghe(o[0],o,[o[0],'gồm '+tachC(o[0]).join(' + ')],'gồm '+tachC(o[0]).join(' + ')),h:'Nghe kỹ âm cuối rồi chọn'}}),...lay('밥 산 달 집 눈 물 곰 방 강 손'.split(' '),4).map(gC))}
    else{const W=L.flatMap(l=>l[2]);Q.push(...lay(W,5).map(w=>nghe(w[0],lay(W.filter(y=>y!==w),3).map(y=>y[0]),[w[0],`[${w[1]}]`],`[${w[1]}]`)))}}
  if(b.tu)Q.push(...tu(4));return Q}
const luatH=l=>`<div class="lua"><b lang="ko">${esc(l[0])}</b><p>${esc(l[1])}</p>${l[2].slice(0,4).map(([w,d])=>`<div><span lang="ko">${w}</span><small lang="ko">[${d}]</small>${spk(w)}</div>`).join('')}</div>`;
function bodyC(q,d){
  if(q.t==='bm')return(q.g?`<p class="cg">${esc(q.g)}</p>`:'')+(q.l?q.l.map(luatH).join(''):`<div class="cm1">${q.c.map(c=>`<div><button class="netb" data-a="net" data-v="${c}" aria-label="Xem cách viết ${c}">${netH(c)}</button><div><p><b lang="ko">${amC(c)}</b>${spk(amC(c))}</p><p>đọc là <strong>${esc(CH.doc[c])}</strong></p><small>${esc(CH.meo[c])}</small></div></div>`).join('')}</div>`);
  if(q.t==='bv')return`<div class="vt" data-c="${q.c}">${netH(q.c,'mo')}<svg class="vt1" viewBox="-4 -4 108 108">${(P.a||[]).map(v=>`<path d="${netD(v.length>1?v:[v[0],v[0]])}"/>`).join('')}</svg></div><p class="vtn"><span>${ko(q.c)} đọc là <b>${esc(CH.doc[q.c])}</b></span>${spk(q.k)}${d?'':'<button class="b" data-a="xoaN">Xóa</button>'}</p>`;
  const op=()=>`<div class="ops ${q.o.length<4?'':'k2'} ${q.t==='bn'?'to':''}" role="group">${q.o.map((o,i)=>`<button class="op1 ${d?o===q.ds?'ok':P.a===i?'no':'':P.a===i?'on':''}" data-a="pk" data-i="${i}" aria-pressed="${P.a===i}" ${d?'disabled':''} ${q.t==='bd'&&!q.kl?'':'lang="ko"'} ${q.t==='bc'&&!d?`aria-label="Cách đọc ${i+1}"`:''}><i>${i+1}</i><span>${q.t==='bc'?`<em>${SPK}</em>${d?esc(o):`Cách đọc ${i+1}`}`:q.t==='bd'&&q.kl&&q.h[0]==='T'?`[${esc(o)}]`:esc(o)}</span></button>`).join('')}</div>`,
   loa=`<button class="big3" data-a="say" data-v="${esc(q.k)}" aria-label="Nghe lại">${SPK}</button>`;
  if(q.t==='bn')return`<div class="say">${face()}${loa}</div>`+op();
  if(q.t==='bd'||q.t==='bc')return bub(face(),`<b lang="ko" class="cto">${esc(q.hoi||q.k)}</b>${q.t==='bd'&&q.hoi.length===1&&!nguyen(q.hoi)?'<small>phụ âm</small>':''}`)+op();
  if(q.t==='bt')return bub(face(),`${loa}<small>đọc là <b>${esc(q.goi)}</b></small>`)+`<form id="tf"><input id="typed" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ chữ bạn nghe" aria-label="Chữ bạn nghe" value="${esc(P.a||'')}" ${d?'readonly':''} class="${d}" ${cfg.bp===0?'':'inputmode="none"'}></form>`+(d?'':`<p class="mute cgo">Gõ ㅇ trước, rồi gõ nguyên âm.</p>`+phim());
  const a=P.a||[],g=a.map(i=>q.b[i]).reduce(themJ,'');return bub(face(),`${loa}<b lang="ko" class="cto khoi">${esc(g)||'<u class="khuyet"></u>'}</b>`)+`<div class="ans ghep">${a.map(i=>tile(q,i,'a',1)).join('')}</div><div class="bank ghep">${q.b.map((_,i)=>a.includes(i)?`<span class="tl gho" aria-hidden="true">${esc(q.b[i])}</span>`:tile(q,i,'b')).join('')}</div>`}
/* tô chữ bằng ngón tay, bút hoặc chuột */
{let v=null,el=null;const at=e=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width*108-4,(e.clientY-r.top)/r.height*108-4].map(x=>Math.round(x*10)/10)};
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.vt');if(!b||P?.st||P?.qs[P.i]?.t!=='bv'||v)return;e.preventDefault();el=b.querySelector('.vt1');v=[at(e)];(P.a??=[]).push(v);el.insertAdjacentHTML('beforeend',`<path d="${netD([v[0],v[0]])}"/>`)});
document.addEventListener('pointermove',e=>{if(!v)return;const p=at(e),q=v.at(-1);if(Math.hypot(p[0]-q[0],p[1]-q[1])<1.5)return;v.push(p);el.lastElementChild?.setAttribute('d',netD(v))});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{if(!v)return;v=null;const c=$('#ck');if(c)c.disabled=false;snap()})}
/* trang tra bảng chữ cái */
let ccX='ㅏ',ccP='ㄱ';
function bangChu(){const o=(c,x)=>`<button data-a="cc" data-v="${c}" aria-pressed="${c===ccX}"><b lang="ko">${c}</b><small>${esc(CH.doc[c])}</small></button>`,nh=(t,g)=>`<h2 class="h2">${t}</h2><div class="cc">${[...g].map(o).join('')}</div>`,ten=CH.ten[ccX],k9=CH.buoc.find(b=>b.bo);
  app.innerHTML=`<section class="band"><div class="in mid"><a class="back" href="#giao-trinh">‹ Giáo trình tổng hợp</a><h1 class="h">Bảng chữ cái</h1><p class="mute">Bấm vào chữ để nghe và xem cách viết từng nét.</p>
  <div><div class="cct"><button class="netb" data-a="net" data-v="${ccX}" aria-label="Xem lại cách viết">${netH(ccX)}</button><div><p><b lang="ko">${amC(ccX)}</b>${spk(amC(ccX))}</p><p>đọc là <strong>${esc(CH.doc[ccX])}</strong></p><small>${esc(CH.meo[ccX])}</small>${ten?`<small>Tên chữ: ${ko(ten)} ${spk(ten)}</small>`:''}</div></div>
  ${nh('10 nguyên âm cơ bản','ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ')}${nh('14 phụ âm cơ bản','ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ')}${nh('5 phụ âm căng','ㄲㄸㅃㅆㅉ')}${nh('11 nguyên âm ghép','ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ')}</div>
  <h2 class="h2">Ghép phụ âm với nguyên âm</h2><p class="mute">Chọn phụ âm, rồi bấm từng chữ để nghe.</p><div class="cc nho">${[...jC].map(c=>`<button data-a="ccp" data-v="${c}" aria-pressed="${c===ccP}"><b lang="ko">${c}</b></button>`).join('')}</div><div class="cc gh">${[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅔㅘㅝㅟㅚ'].map(v=>{const k=amT(jC.indexOf(ccP),jV.indexOf(v));return`<button data-a="say" data-v="${k}"><b lang="ko">${k}</b></button>`}).join('')}</div>
  <h2 class="h2">Phụ âm cuối 받침: 7 âm</h2>${k9.luat.map(luatH).join('')}
  <h2 class="h2">Biến âm hay gặp</h2>${CH.bien.map(([t,g,w])=>luatH([t,g,w.split('|').map(x=>x.split(' '))]).replace(' lang="ko">','>')).join('')}</div></section>`}
/* ---- bàn phím tiếng Hàn trên web (kiểu hai bộ, giống bàn phím ở Hàn Quốc), cho máy chưa cài ---- */
const jC='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',jV='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',jT=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
const DOI={ㅗㅏ:'ㅘ',ㅗㅐ:'ㅙ',ㅗㅣ:'ㅚ',ㅜㅓ:'ㅝ',ㅜㅔ:'ㅞ',ㅜㅣ:'ㅟ',ㅡㅣ:'ㅢ',ㄱㅅ:'ㄳ',ㄴㅈ:'ㄵ',ㄴㅎ:'ㄶ',ㄹㄱ:'ㄺ',ㄹㅁ:'ㄻ',ㄹㅂ:'ㄼ',ㄹㅅ:'ㄽ',ㄹㅌ:'ㄾ',ㄹㅍ:'ㄿ',ㄹㅎ:'ㅀ',ㅂㅅ:'ㅄ'},RA=Object.fromEntries(Object.entries(DOI).map(([a,b])=>[b,a]));
const amT=(a,b,t=0)=>String.fromCharCode(0xAC00+a*588+b*28+t),ta=c=>{const n=c?c.charCodeAt(0)-0xAC00:-1;return n>=0&&n<11172?[n/588|0,(n/28|0)%21,n%28]:null};
function themJ(s,j){const c=s.slice(-1),d=s.slice(0,-1),z=ta(c),v=jV.indexOf(j);
  if(z){const[a,b,t]=z;if(v>=0){if(!t){const w=DOI[jV[b]+j];return w?d+amT(a,jV.indexOf(w)):s+j}const T=RA[jT[t]]||' '+jT[t];return d+amT(a,b,T[0]===' '?0:jT.indexOf(T[0]))+amT(jC.indexOf(T[1]),v)}
    const u=t?DOI[jT[t]+j]:j,i=u?jT.indexOf(u):-1;return i>0?d+amT(a,b,i):s+j}
  if(v>=0&&c){if(jC.includes(c))return d+amT(jC.indexOf(c),v);if(DOI[c+j])return d+DOI[c+j]}return s+j}
function xoaJ(s){const c=s.slice(-1),d=s.slice(0,-1),z=ta(c);if(z){const[a,b,t]=z;if(t){const T=RA[jT[t]];return d+amT(a,b,T?jT.indexOf(T[0]):0)}const V=RA[jV[b]];return V?d+amT(a,jV.indexOf(V[0])):d+jC[a]}return RA[c]?d+RA[c][0]:d}
const PH=['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ'],PL=['qwertyuiop','asdfghjkl','zxcvbnm'],PS={ㅂ:'ㅃ',ㅈ:'ㅉ',ㄷ:'ㄸ',ㄱ:'ㄲ',ㅅ:'ㅆ',ㅐ:'ㅒ',ㅔ:'ㅖ'};
const phim=()=>{if(cfg.bp===0)return'<button class="b bpt" data-a="bp">Hiện bàn phím tiếng Hàn</button>';const h=P.hoa,k=c=>{const j=h&&PS[c]||c;return`<button type="button" data-a="kb" data-v="${j}" lang="ko"><i>${j}</i></button>`};
  return`<div class="kb" role="group" aria-label="Bàn phím tiếng Hàn">${PH.map((r,i)=>`<div>${i===2?`<button type="button" class="rong ${h?'on':''}" data-a="hoa" aria-pressed="${!!h}" aria-label="Phụ âm đôi"><i lang="ko">ㄲㅆ</i></button>`:''}${[...r].map(k).join('')}${i===2?`<button type="button" class="rong" data-a="kbx" aria-label="Xóa"><i>${svg('<path d="M21 5H9l-6 7 6 7h12zM12 9l6 6M18 9l-6 6"/>')}</i></button>`:''}</div>`).join('')}<div><button type="button" class="may" data-a="bp"><i>Dùng bàn phím máy</i></button><button type="button" class="cach" data-a="kb" data-v=" " aria-label="Dấu cách"><i></i></button></div></div>`};
/* sửa ô nhập tại chỗ con trỏ: f nhận phần chữ trước con trỏ, trả về phần mới */
function goO(f){const t=$('#typed');if(!t||P.st)return;const v=t.value,a=t.selectionStart??v.length,b=t.selectionEnd??a,n=f(v.slice(0,a),b>a);t.value=n+v.slice(b);t.focus({preventScroll:true});t.setSelectionRange(n.length,n.length);P.a=t.value;const c=$('#ck');if(c)c.disabled=!P.a.trim();snap()}
const goJ=j=>goO(s=>j===' '?s+' ':themJ(s,j)),goX=()=>goO((s,c)=>c?s:xoaJ(s));
const duTu=q=>q.t==='cau'&&!!P.a&&P.a.map(i=>q.b[i]).sort().join()===tok(q.k).sort().join();
const GOOD=['Chính xác!','Tuyệt vời!','Giỏi lắm!','Đúng rồi!'];
/* đúng nhưng viết khác câu mẫu */
const khacM=q=>q.t==='viet'?!same(P.a,q.x.k)&&norm(goc(q.x.k))!==norm(P.a)&&norm(q.x.k+'하다')!==norm(P.a):q.t==='ca'?![...q.p.k,q.K].some(k=>rutC(k)===rutC(P.a.replace(/\b[AB]:/g,''))):q.t==='dien'?![...q.ds,q.k].some(k=>norm(k)===norm(P.a)):q.t==='cau'&&P.a.map(i=>q.b[i]).join(' ')!==tok(q.k).join(' ');
/* chọn sai thì cho biết phương án vừa chọn nghĩa là gì, để thấy vì sao sai */
function vsai(q){if(P.sk||P.a==null)return'';const c=q.o?q.o[P.a]:P.a,h=(k,v,vd)=>`<div class="vs"><b>Bạn ${q.o?'chọn':'viết'} ${ko(k)}</b><span>${v}</span>${vd?`<span class="vsd">Ví dụ: ${ko(vd[0])} <i>${esc(vd[1])}</i></span>`:''}</div>`,ngan=L=>[...L].filter(x=>x&&x[0].length<34).sort((a,b)=>a[0].length-b[0].length)[0],hoa=s=>s[0].toUpperCase()+s.slice(1);
  if(q.oo){const[k,v]=q.oo[P.a];return h(k,esc(v))}
  if(q.t==='np'){const g=GRAMMAR.find(g=>g.l===c);return g?h(c,esc(g.m),ngan(g.e)):''}
  if(q.t==='cm'){const m=NPB[q.y[0]]?.find(m=>m.t===c);return m?h(c,esc(m.m),ngan(m.N.map(s=>[s.k,s.v]))):''}
  if(q.t==='cd'||q.t==='dien'){const s=mauO(q.y)?.s.find(s=>s.c===q.c),w=q.o?c:s?.x.find(x=>norm(x)===norm(c));if(!w||!window.giaiSai)return'';const[v,co]=giaiSai(q.y[0],q.y[1],q.g,w,q.ds);return h(w,co?esc(hoa(v)):`<u>Viết sai</u> ${esc(hoa(v))}`)}
  if(q.t==='hc')return q.oz?.[c]?h(c,esc(q.oz[c])):'';
  if(q.t==='hk'){const W=k=>k.split(/\s+/).some(w=>w.replace(/^[^가-힣]+|[^가-힣]+$/g,'')===c),l=P.bx.L.find(l=>W(l[1]));if(!l)return'';const C=x=>x.replace(/([.?!…]) /g,'$1\n').split('\n'),K=C(l[1]),V=C(l[2]),i=K.findIndex(W);return h(c,`Từ này nằm ở câu: ${ko(K[i])} <i>${esc(K.length===V.length?V[i]:l[2])}</i>`)}
  if(q.t==='viet'){const y=all(LES[q.x.o||q.x.l].b).find(y=>norm(y.k)===norm(c));return y&&y.k!==q.x.k?h(y.k,esc(y.v)):''}
  if(q.t==='bd'){const y=!q.kl?Object.keys(CH.doc).find(x=>CH.doc[x]===c):0;return y?h(y,`Chữ này mới đọc là ${esc(c)}`):q.h?.startsWith('Hai')&&/ \+ /.test(CH.meo[c])?h(c,esc(CH.meo[c])):''}
  return''}
function foot(q){const d=P.st;
  if(d&&q.t==='hc')return footB(q,d==='ok');
  if(d&&q.t!=='noi'){const ok=d==='ok',ko1=q.x?q.x.k:ok&&q.t==='dien'?q.c.replace('_',q.ds.find(k=>norm(k)===norm(P.a))||q.ds[0]):q.K||q.k,vi=q.x?q.x.v:q.v,near=!ok&&!P.sk&&duTu(q);
    return`<div class="fb ${d}"><div class="fi"><div class="fm">${ico(ok?'ok':'x')}<div><b>${ok?khacM(q)?q.x?'Từ bạn viết cũng đúng nghĩa. Từ của bài:':'Cách viết của bạn cũng đúng. Câu mẫu:':GOOD[P.i%4]:P.sk?'Đáp án là':near?'Đủ từ rồi, nhưng khác thứ tự câu mẫu':'Chưa đúng. Đáp án là'}</b><p>${ab(ko(ko1))}<span ${q.t==='np'||q.y?'class="npm"':''}>${q.y?`${esc(vi).replace(/ B: /,'<br>B: ')}${ok?'':`<button class="xm" data-a="xemm" data-v="${q.y.join('|')}">Xem lại mẫu ${ko(q.d)}</button>`}${ok&&q.p?`<em class="dm">Mẫu: ${ko(q.d)}</em>`:''}`:q.t==='np'?`${ko(q.d)}: ${esc(q.m)}`:esc(vi)+(!ok&&!P.sk&&(q.t==='bn'||q.t==='bc')?`<button class="xm" data-a="say" data-v="${esc(q.o[P.a])}">Nghe lại chữ bạn chọn: ${ko(q.o[P.a])}</button>`:'')}</span></p>${ok?'':vsai(q)}</div>${P.bx?bkb(P.bx,q.bl):spk(ko1)}</div><button class="b ${ok?'p':'red'}" id="nx" data-a="cont">Tiếp tục</button></div></div>`}
  if(xem(q)||q.t==='noi')return`<div class="fb ${d}"><div class="fi"><span></span><button class="b p" id="nx" data-a="cont" ${q.t==='noi'&&d!=='ok'?'disabled':''}>Tiếp tục</button></div></div>`;
  return`<div class="fb"><div class="fi"><button class="b sk" data-a="skip">Bỏ qua</button>${luon(q)?'<p class="lch">Chọn là chấm luôn</p></div></div>':`<button class="b p" id="ck" data-a="chk" ${ready1(q)?'':'disabled'}>Kiểm tra</button></div></div>`}`}
function play(){if(!P)return location.replace('#'+last);
  if(P.end){const m=Math.max(1,Math.round((P.end-P.t0)/1000)),mm=(m/60|0)+':'+String(m%60).padStart(2,'0'),kt=P.kind==='kt',np2=P.v==='np',hut=P.qua===false,con=P.v==='due'?due().length:0,[nt,nb]=P.l?choice(P):P.v==='mau'?choiceM(P):P.v==='bk'?choiceB(P):[P.v==='due'?`<p class="nxt">${con?`Còn <b>${num(con)} từ</b> đến hạn.`:'Bạn đã ôn hết từ đến hạn. Giỏi lắm!'}</p>`:'',''],nq=P.qs.length;
    app.innerHTML=`<div class="fx end"><div class="mid1"><div class="hop ${hut?'yen':''}">${hut?TIGER('sad'):P.i%2?BIRD('yay'):TIGER('yay')}</div><h1>${kt||P.thi?`Đúng ${nq-P.sai}/${nq} câu${hut?', chưa qua':P.thi?', qua rồi!':''}`:P.sai?'Hoàn thành bài học!':'Không sai câu nào!'}</h1><p class="mute">${hut?`Cần đúng ít nhất ${Math.ceil(nq*.8-1e-9)} câu. Ôn lại các từ sai rồi kiểm tra lại nhé.`:P.first?`Chuỗi học của bạn là ${streak()} ngày.`:esc(P.t)}</p><div class="tri"><div style="--c:var(--or)"><small>Điểm</small><b>${ico('gem')}+${P.xp}</b></div><div style="--c:var(--gr)"><small>Chính xác</small><b>${ico('ok')}${P.acc}%</b></div><div style="--c:var(--bl)"><small>Thời gian</small><b>${CLK}${mm}</b></div></div>${nt}
    ${P.cx?.length?`<h2 class="h2">Chữ cần xem lại</h2>${P.cx.map(([k,v])=>`<div class="w"><div>${ko(k)}</div><div>${esc(v)}</div><div>${spk(k)}</div></div>`).join('')}`:''}${P.nm?.length?`<h2 class="h2">Mẫu cần xem lại</h2>${P.nm.map(([d,m])=>`<div class="w nm"><div>${ko(d)}</div><div>${esc(m)}</div></div>`).join('')}`:''}${P.bad.length?`<h2 class="h2">Từ cần xem lại</h2>${P.bad.map(b=>`<div class="w"><div>${ko(b.k)}</div><div>${esc(b.v)}${b.y?`<span class="st">Bạn trả lời: ${esc(b.y)}</span>`:''}</div><div>${spk(b.k)}</div></div>`).join('')}`:''}</div><div class="fb"><div class="fi">${nb||(kt?`<button class="b" data-a="quiz" data-v="${P.id}" data-m="${P.m}">Làm lại</button>`:np2?`<button class="b" data-a="np" data-v="${P.b}">Luyện lượt nữa</button>`:P.v==='due'?con?`<button class="b p" id="nx" data-a="prac" data-v="due">Ôn tiếp</button>`:'':`<button class="b" data-a="prac" data-v="${P.v}">Ôn tiếp</button>`)+`<a class="b ${con?'':'p'}" ${con?'':'id="nx"'} href="#${P.back}">Về ${kt?esc(lname(LES[P.id])):P.back==='luyen-tap'?'Luyện tập':'Ngữ pháp'}</a>`}</div></div></div>`;$('#nx').focus({preventScroll:true});snap();return}
  const q=P.qs[P.i];
  app.innerHTML=`<div class="fx l-${q.t}">${top1(P.done,P.kind==='kt'||P.thi?P.n:Math.max(P.n,P.done+1),P.kind==='kt'||P.thi?`<span class="mute tn">${P.i+1}/${P.n}</span>`:'')}<div class="mid1"><h1>${q.h?q.h:P.bx&&q.bl!=null?q.t==='hk'?q.ng?'Nghe rồi chọn từ còn thiếu':'Chọn từ còn thiếu':q.t==='cau'?q.tr?'Đáp lại thế nào? Ghép câu':'Ghép thành câu tiếng Hàn':q.tr?'Tự viết câu đáp':'Tự viết cả câu':q.on?'Xem lại các từ sai':q.ng?'Nghe rồi ghép lại câu':q.y&&q.t==='cau'?'Ghép thành câu tiếng Hàn':ASK[q.t]}</h1>${P.st?'':q.bao?`<p class="re1" role="status">${q.bao}</p>`:q.re?'<p class="re1">Làm lại câu lúc nãy</p>':q.cu?`<p class="re1 xua">Nhắc lại ${q.y?'mẫu':'từ'} đã học</p>`:''}${body(q)}</div>${foot(q)}</div>`;
  if(P.auto){P.auto=0;if(P.bx){if(q.ng)bkP(P.bx,q.bl,q.bl)}else if(q.t==='chon'||q.t==='nghe')auto(q.x.k);else if(q.ng||/^b[ngtv]$/.test(q.t))say(q.k)}
  (P.st?$('#nx'):go1(q)?$('#typed'):0)?.focus?.({preventScroll:true});snap()}
/* thẻ trượt từ chỗ cũ sang chỗ mới */
function move(i,k){const q=P.qs[P.i],el=$(`.tl[data-i="${i}"][data-k="${k}"]`),r=el.getBoundingClientRect();P.a??=[];k==='b'?P.a.push(i):P.a=P.a.filter(x=>x!==i);play();
  const n=$(`.tl[data-i="${i}"][data-k="${k==='b'?'a':'b'}"]`);if(!n)return;n.focus({preventScroll:true});if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const s=n.getBoundingClientRect();n.animate?.([{transform:`translate(${r.left-s.left}px,${r.top-s.top}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})}

/* ================= TOPIK II ================= */
const TT=[['topik-tu-vung','Theo buổi'],['topik-ngu-phap','Ngữ pháp'],['topik-han-han','<span><span class="lg">Từ vựng </span>Hán\u00a0Hàn</span>'],['luyen-de','Luyện đề'],['theo-dang','Theo dạng']];
const ttabs=c=>`<nav class="tt" style="--n:${TM().length}" aria-label="Các mục TOPIK II">${TM().map(([k,t])=>`<a href="#${k}" ${k===c||c==='topik-ngu-phap'&&k==='topik-tu-vung'&&npB()?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const tpage=(c,title,sub,body)=>{app.innerHTML=`<section class="band tb"><div class="in mid">${ttabs(c)}<h1 class="h">${title}</h1>${sub?`<p class="mute">${sub}</p>`:''}${body}</div></section>`};
const finder=ph=>`<p style="margin:16px 0"><input id="find" type="search" placeholder="${ph}" aria-label="${ph}" autocomplete="off" value="${esc(find)}"></p><div id="hits">${hits()}</div>`;

/* ngữ pháp */
const gkey=s=>s.toLowerCase().replace(/[-~()\s·/]/g,'');
const gUL=(t,L)=>L.length?`<h4>${t}</h4><ul>${L.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:'';
const gItem=g=>`<details class="gp"><summary><span><strong lang="ko">${esc(g.t)}</strong><span>${esc(g.m)}</span></span></summary><div>${g.ng===g.m?'':`<p class="gng">${esc(g.ng)}</p>`}<h4>Cách dùng</h4><div class="gcd"><b>${esc(g.cd[0])}</b>${g.cd.slice(1).map(x=>`<p>${esc(x)}</p>`).join('')}</div>${g.e.length?`<h4>Ví dụ</h4>${g.e.map(([k,v])=>`<div class="gex"><p>${ab(ko(k))}<span class="mute">${esc(v)}</span></p>${spk(k)}</div>`).join('')}`:''}${gUL('Ghi nhớ',g.n)}${gUL('Lỗi hay gặp',g.x)}</div></details>`;
/* buổi 47 đến 100 không còn mẫu mới: mỗi buổi ôn 5 mẫu, lấy rải đều từ đầu đến cuối 46 buổi trước. Buổi 47 đến 82 đi hết một vòng mọi mẫu, từ 83 bắt đầu vòng hai */
{const U=GRAMMAR.filter(g=>g.e.filter(e=>e[2]).length>1),m=Math.ceil(U.length/5);for(let n=47;n<=100;n++){const j=n-47,v=j/m|0;NPON[n]=[...new Set([0,1,2,3,4].map(k=>U[(j%m+k*(m+v*3))%U.length].t))]}}
const cuaB=(g,b)=>g.b===b||!!window.NPON?.[b]?.includes(g.t),GB=[...new Set([...GRAMMAR.map(g=>g.b),...Object.keys(window.NPON||{}).map(Number)])].sort((a,b)=>a-b);
const gHits=()=>{const q=gkey(find.trim()),b=cfg.gb||0;const r=GRAMMAR.filter(g=>q?gkey(g.t).includes(q)||gkey(g.t.replace(/\(으\)|\(이\)/g,'')).includes(q)||timT(find).lt(g.m):!b||cuaB(g,b)),on=!q&&b&&window.NPON?.[b],dau=b=>`<div class="grp" id="np-${b}"><h2>Buổi ${b} <small>${esc(LES['b-'+b]?.v||'')}</small></h2>${q?'':`<button class="b ${G.n['np-'+b]?'':'s'}" data-a="np" data-v="${b}">${G.n['np-'+b]?'Luyện lại':'Luyện tập'}</button>`}</div>`;
  return`<p class="mute">${on?`Buổi này không có mẫu mới, ôn lại ${r.length} mẫu đã học`:`${r.length} mẫu${q?' tìm thấy':''}`}</p>`+(on?dau(b):'')+(r.length?r.map((g,i)=>(!on&&g.b!==r[i-1]?.b?dau(g.b):'')+gItem(g)).join(''):'<p>Không có mẫu nào khớp. Thử gõ phần chính của mẫu, ví dụ 자마자.</p>')};
const gram=()=>tpage('topik-ngu-phap',npB()?'Tra ngữ pháp TOPIK II':'Ngữ pháp TOPIK II',`${GRAMMAR.length} mẫu theo buổi học. Bấm vào mẫu để xem ví dụ và ghi nhớ, bấm Luyện tập để làm bài điền mẫu vào câu.`,`${npB()?'<a class="back" href="#topik-tu-vung">‹ Về buổi học</a>':''}<p style="margin:16px 0 0"><label class="mute" for="gb">Buổi học</label><select id="gb"><option value="0">Tất cả các buổi</option>${GB.filter(b=>b<47).map(b=>`<option value="${b}" ${cfg.gb===b?'selected':''}>Buổi ${b}: ${esc(LES['b-'+b]?.v||'')}</option>`).join('')}</select></p>${finder('Tìm mẫu ngữ pháp hoặc nghĩa')}`);

/* ================= ngữ pháp giáo trình: học từng mẫu và luyện câu =================
 Nội dung nằm trong np-*.js (cách ghi xem đầu np-s1.js), chỉ tải khi mở. [file, số mẫu].
 Mỗi mẫu có một thẻ ôn như từ vựng: srs['g-s1']['3-2'] là cuốn s1, bài 3, mẫu thứ 2 */
const NPF={s1:['np-s1.js',62,'3 5 5 4 7 3 4 4 4 4 5 4 4 3 3'],s2:['np-s2.js',49,'3 4 3 4 3 3 3 3 3 3 4 3 3 3 4'],t1:['np-t1.js',54,'6 4 3 3 4 3 3 4 4 3 4 3 4 3 3'],t2:['np-t2.js',48,'3 4 4 4 3 3 3 3 3 3 3 3 3 3 3']},NPB={},taiM={},soM=(b,n)=>+NPF[b][2].split(' ')[n-1];let moM='',moM2=''; // mục cần cuộn tới khi mở trang
/* câu mẫu có thể là lời thoại: chỉ hỏi câu chứa đáp án, phần còn lại [trước, sau] để làm ngữ cảnh */
const doan=s=>{const X=s.c.replace(/ (?=B: )/g,'\n').replace(/([.?!]) /g,'$1\n').split('\n'),i=X.findIndex(x=>x.includes('_')),h=X[i].match(/^(?:[AB]: |\([^)]*\) )*/)[0],c=X[i].slice(h.length);return{t:[...X.slice(0,i),h.trim()].join(' ').trim(),c,s:X.slice(i+1).join(' '),k:s.ds.map(d=>c.replace('_',d))}};
const docM=b=>{const A=[],D={};let m;for(const d of window.NPT[b].trim().split('\n')){const c=d.slice(2).split(' | ');
  if(d.startsWith('= ')){const n=+c[0];D[n]=(D[n]||0)+1;m={b,n,id:n+'-'+D[n],t:c[1],m:c[2],h:[],bg:[],c:[],s:[]};A.push(m)}
  else if(d.startsWith(': '))m.h.push(d.slice(2));else if(d.startsWith('+ '))m.bg.push(c);else if(d.startsWith('! '))m.c.push(d.slice(2));
  else{const[k,v,g,x,w]=d.split(' | '),ds=k.match(/\[(.*?)\]/)[1].split('/');m.s.push({k:k.replace(/\[.*?\]/,ds[0]),c:k.replace(/\[.*?\]/,'_'),v,g,ds,x:x.split(' / '),w:w?w.split('; ').map(a=>a.split(': ')):0})}}
  for(const m of A){for(const s of m.s)s.p=doan(s);chiaC(m)}NPB[b]=A};
/* chia câu của mẫu: m.L để dành cho tab Luyện câu (2 hoặc 3 câu, viết được cả câu), m.N cho tab Ngữ pháp. Hai tab không dùng chung câu nào.
   Lấy từ cuối lên, ưu tiên câu có đuôi mà tab Ngữ pháp vẫn còn câu khác cùng đuôi, để ở đó học đủ các dạng */
function chiaC(m){const d=s=>s.ds[0].slice(-2),N=[...m.s],L=[];for(let k=m.s.length>5?3:2;k;k--){const G=N.filter(gheM).reverse(),x=G.find(s=>N.filter(z=>d(z)===d(s)).length>1)||G[0];if(!x)break;L.unshift(x);N.splice(N.indexOf(x),1)}m.L=L;m.N=N}
const napM=B=>Promise.all(B.map(b=>NPB[b]?0:taiM[b]??=Promise.all([nap(NPF[b][0]),window.giaiSai||nap('np-sai.js').catch(()=>{})]).then(()=>docM(b)).catch(x=>{delete taiM[b];throw x})));
const mauO=([b,id])=>NPB[b].find(m=>m.id===id),theM=m=>srs['g-'+m.b]?.[m.id],hocMn=b=>Object.keys(srs['g-'+b]||{}).length;
const dueM=()=>{const b=book()?.id;return Object.entries(srs['g-'+b]||{}).filter(([,c])=>c.due<=Date.now()).map(([id,c])=>[b,id,c.due]).sort((a,b)=>a[2]-b[2])}; // chỉ lớp đang học
const mucM=c=>{const m=muc(c);return m===3&&!c.g?2:m};
const kemM=b=>Object.entries(srs['g-'+b]||{}).filter(([,c])=>!c.iv||c.ef<2.35).map(([id])=>[b,id]);
const ab=s=>s.replace(/ (B|나): /,'<br>$1: ');
/* cách dùng, bảng ghép đuôi, chú ý */
const mauH=(m,v)=>`${m.h.map(x=>`<p>${esc(x)}</p>`).join('')}${m.bg.length?`<table class="mbg"><thead><tr><th>Trường hợp</th><th>Gắn</th><th>Ví dụ</th></tr></thead><tbody>${m.bg.map(([a,b,c])=>`<tr><td>${esc(a)}</td><td lang="ko">${esc(b)}</td><td lang="ko">${esc(c)}</td></tr>`).join('')}</tbody></table>`:''}${m.c.map(x=>`<p class="cy">${esc(x)}</p>`).join('')}${v?`<h4>Câu mẫu</h4>${m.N.slice(0,4).map(s=>`<div class="gex"><p>${ab(ko(s.k))}<span class="mute">${esc(s.v).replace(/ B: /,'<br>B: ')}</span></p>${spk(s.k)}</div>`).join('')}`:''}`;
/* ---- câu hỏi. Tab Ngữ pháp: cd chọn dạng đúng, cm chọn mẫu hợp nghĩa, dien tự viết phần còn thiếu.
   Tab Luyện câu: cau ghép cả câu (ng: nghe rồi ghép), ca tự viết cả câu; không báo trước dùng mẫu nào ---- */
const gheM=s=>{const n=tok(s.p.k[0]).length;return n>1&&n<9&&!/[:()\/~]/.test(s.p.k[0])};
/* hai mẫu gần nghĩa (chung ý trong lời giải nghĩa) thì không để chung một câu chọn mẫu */
const YM=[['vì','tại','do','nhờ','nên'],['cứ','nếu','hễ','thì'],['chắc','lẽ','vẻ','hình','sợ','tưởng'],['sẽ','định','quyết','tính','hẹn'],['quá','nhỉ','lắm','đấy','biết bao'],['hãy','nhé','xin','mời','bảo','đừng','cùng'],['từng','trước','đây','dở'],['khi','lúc'],['rồi','xong','sau'],['mong','ước','chúc'],['phép','được','thể','biết'],['trở','dần'],['là','tên','gọi'],['không','đừng','kém'],['phía','hướng','đến'],['cũng'],['nói','hỏi','rủ','kể']],
  yM=m=>{const w=m.m.toLowerCase().match(/[\p{L}]+/gu)||[],o=new Set(w.filter(x=>!['n','v','a','b','gì','ai','của','tôi','bạn','việc','một','làm','cái','các','đi','ngữ','trong'].includes(x)));YM.forEach((g,i)=>{if(g.some(x=>w.includes(x)))o.add('#'+i)});return o},
  loaiM=m=>/^(N[^a-zà-ỹ]|V|A|-|\()/.test(m.t)&&!/đuôi|kính ngữ|trả lời|câu hỏi|trợ từ chủ|trước danh từ|đối chiếu|bối cảnh|thân mật|ghi chú/.test(m.t+m.m)?(/^N(?!.*V[-/])/.test(m.t)?'n':'v'):'';
function mauGan(m){const y=yM(m),l=loaiM(m);if(!l)return[];return shuf(NPB[m.b].filter(x=>x!==m&&x.n<=m.n&&loaiM(x)===l&&![...yM(x)].some(w=>y.has(w)))).sort((a,b)=>!!theM(b)-!!theM(a)).slice(0,3).map(x=>x.t)}
function mkM(t,m,s,o={}){const D=t==='cm'?mauGan(m):0;if(D&&D.length<2)t='cd';if((t==='cau'||t==='ca')&&!gheM(s))t='dien';
  const q={t,y:[m.b,m.id],d:m.t,m:m.m,k:s.k,v:s.v,g:s.g,c:s.c,ds:s.ds,w:s.w,...o};if(t!=='cau')delete q.ng;
  if(t==='cd')q.o=shuf([s.ds[0],...s.x]);if(t==='cm')q.o=shuf([m.t,...D]);
  if(t==='cau'||t==='ca'){const w=tok(s.p.k[0]);q.p=s.p;q.K=s.k;q.k=s.p.k[0];q.b=shuf(w);
    if(t==='cau'){const E=s.ds.flatMap(tok),x=[...new Set(s.x.flatMap(tok))].filter(c=>!w.includes(c)&&!E.includes(c));q.b=shuf([...w,...shuf(x).slice(0,2)])}}
  return q}
/* câu vừa hỏi thì lượt sau hỏi câu khác trước */
const vuaH=[],xaoM=(m,t)=>{const a=shuf(/^ca/.test(t)&&m.L.length?m.L:m.N);return[...a.filter(s=>!vuaH.includes(s.k)),...a.filter(s=>vuaH.includes(s.k))]},nhoH=Q=>{for(const q of Q)if(q.y)vuaH.push(q.K||q.k);vuaH.splice(0,vuaH.length-60)};
/* từ của bài sau lỡ có trong câu: ghi nghĩa ngay dưới câu; từ của bài này và bài trước coi như đã biết. Từ nằm trong chỗ phải tự viết thì để khi xem gợi ý */
const daT=k=>Object.keys(srs).some(l=>!l.startsWith('g-')&&srs[l][k]),tenR=k=>[...new Set(k.match(/김민준|박준영|흐엉|히엔|소피|지훈|티엡|민수|민재|정우|유진|영민|영수|서영|지수|영미|상철|현우|뚜안|수진|민준|지은|호치민|붕따우|하노이|제주도|한마음|(?:지원|마이|란|화)(?= 씨)|남(?=입니다)|경주(?=[는에])/g)||[])],
  tuM=q=>{if(q.t==='ca'&&!P.st){const t=tenR(q.k).join(' · ');if(!q.sua)return t?`<p class="goi tuM"><span>Tên riêng: ${ko(t)}</span></p>`:''}const W=(q.w||[]).filter(([k])=>!daT(k)&&(!go1(q)||q.gy||P.st||![q.g,...q.ds].some(s=>k.split(' ').some(w=>s.includes(w.length>1?w.replace(/다$/,''):w)))));return W.length?`<p class="goi tuM"><span>Từ chưa học:</span>${W.map(([k,v])=>`<span>${ko(k)} ${esc(v)}</span>`).join('')}</p>`:''};
const gthM=m=>({t:'mau',y:[m.b,m.id],d:m.t,m:m.m});
/* tab Ngữ pháp, một mẫu: xem cách dùng, chọn dạng 3 câu, chọn mẫu 2 câu, tự viết phần còn thiếu 3–4 câu, xen 2 mẫu cũ. Câu nào hỏi lâu nhất thì điền trước */
function qsMau(m){const S=xaoM(m),f=i=>S[i%S.length],V=mauGan(m).length>1?2:0,cu=shuf(NPB[m.b].filter(x=>x!==m&&theM(x))).sort((a,b)=>(theM(a).due>Date.now())-(theM(b).due>Date.now())).slice(0,2).map(x=>mkM(muc(theM(x))>1?'dien':'cm',x,xaoM(x)[0],{cu:1})),hoi=new Map(S.map((s,i)=>[s,-9+i/9]));
  for(let i=0;i<3+V;i++)hoi.set(f(i),i);
  return[gthM(m),...[0,1,2].map(i=>mkM('cd',m,f(i))),...cu.slice(0,1),...[3,4].slice(0,V).map(i=>mkM('cm',m,f(i))),...cu.slice(1),...[...S].sort((a,b)=>hoi.get(a)-hoi.get(b)).slice(0,4).map(s=>mkM('dien',m,s))]}
/* tab Luyện câu, một bài, toàn câu chưa gặp ở tab Ngữ pháp và không giảng lại: mỗi mẫu một câu ghép rồi viết lại (3 câu một nhóm); mỗi mẫu một câu mới viết thẳng từ nghĩa tiếng Việt; nghe rồi ghép câu còn lại; cuối cùng viết câu của bài trước */
function qsCau(b,n){const M=shuf(NPB[b].filter(m=>m.n===n)),C=new Map(M.map(m=>[m,xaoM(m,'ca')])),A=M.map(m=>[m,C.get(m)[0]]),Q=[];
  for(let i=0;i<A.length;i+=3){let g=A.slice(i,i+3);if(A.length-i===4)g=A.slice(i,i+4);Q.push(...g.map(([m,s])=>mkM('cau',m,s)),...xaoL(g).map(([m,s])=>mkM('ca',m,s)));if(g.length>3)i++}
  Q.push(...shuf(M).filter(m=>C.get(m)[1]).slice(0,5).map(m=>mkM('ca',m,C.get(m)[1])));
  if(hasKo())Q.push(...shuf(M).sort((x,y)=>!C.get(x)[2]-!C.get(y)[2]).slice(0,2).map(m=>mkM('cau',m,C.get(m)[2]||C.get(m)[0],{ng:1})));
  const cu=shuf(NPB[b].filter(m=>m.n<n&&theM(m))).sort((a,b)=>theM(a).due-theM(b).due).slice(0,2);Q.push(...cu.map(m=>mkM(theM(m).g?'ca':'cau',m,xaoM(m,'ca')[0],{cu:1})));return Q}
const xaoL=g=>g.length<2?g:[...g.slice(1),g[0]]; // câu vừa ghép xong không hỏi lại ngay
/* luyện nhiều mẫu xen kẽ: mỗi vòng hỏi mỗi mẫu một câu khác nhau, mẫu chưa học thì xem cách dùng trước */
function qsNhieu(M,V){const S=new Map(M.map(m=>[m,[xaoM(m),xaoM(m,'ca')]])),Q=[];V.forEach((t,i)=>{for(const m of i?shuf(M):M){if(!i&&!theM(m))Q.push(gthM(m));const s=S.get(m)[/^ca/.test(t)?1:0];Q.push(mkM(t,m,s[i%s.length]))}});return Q}
/* k: mau (v = cuốn|mẫu), bai (cuốn|bài), due, weak (cuốn), all (cuốn) */
async function luyenM(k,v='',ep=0){const[b,x]=v.split('|'),B=k==='due'?[...new Set(dueM().map(d=>d[0]))]:[b];
  try{await napM(B)}catch{return toast('Chưa tải được bài. Bạn xem lại mạng rồi thử lại nhé.')}
  if(k==='bai'){const C=NPB[b].filter(m=>m.n===+x&&!theM(m));if(C.length&&!ep)return ask(`Bài ${x} còn ${C.length} mẫu chưa học`,'Luyện câu không giảng lại ngữ pháp: bạn nhìn nghĩa, tự chọn mẫu rồi viết cả câu. Học ngữ pháp trước thì viết mới dễ.',[['Vẫn luyện',()=>luyenM(k,v,1)],['Học ngữ pháp',()=>luyenM('mau',b+'|'+C[0].id),1]])}
  const o={kind:'on',v:'mau',k,b,mv:v,id:'',back:/^#(ngu-phap|luyen-tap)$/.test(location.hash)?location.hash.slice(1):P?.v==='mau'?P.back:location.hash===''||location.hash==='#home'?'home':'giao-trinh'};
  if(o.back==='giao-trinh'&&/^(mau|bai)$/.test(k))datP(LES[b+'-'+parseInt(x)],k==='mau'?'np':'cau');
  if(k==='mau'){const m=mauO([b,x]);Object.assign(o,{t:m.t,id:`g-${b}/${x}`,neo:'m-'+x,qs:qsMau(m)})}
  else if(k==='bai')Object.assign(o,{t:`Luyện câu bài ${x}`,id:`g-${b}/b${x}`,neo:'u-'+b+'-'+x,qs:qsCau(b,+x)});
  else if(k==='due')Object.assign(o,{t:'Ôn mẫu đến hạn',qs:qsNhieu(dueM().slice(0,7).map(mauO).filter(Boolean),['dien','ca'])});
  else if(k==='weak')Object.assign(o,{t:'Mẫu hay sai',qs:qsNhieu(shuf(kemM(b)).slice(0,5).map(mauO).filter(Boolean),['cd','dien','ca'])});
  else{const M=shuf(NPB[b].filter(theM)).slice(0,15);Object.assign(o,{t:'Ôn cả cuốn',qs:M.length>7?M.map((m,i)=>mkM(['ca','cau','cm'][i%3],m,xaoM(m,['ca','cau','cm'][i%3])[0])):qsNhieu(M,['cau','ca'])})}
  nhoH(o.qs);open(o);if(P?.v==='mau')P.n=o.qs.length}
/* chấm từng mẫu sau lượt luyện: sai quá một phần tư số câu là phải học lại */
function ghiM(p){for(const y in p.dm||{}){const[b,id]=y.split('|'),[n,x]=p.dm[y],ok=x/n<=.25,c=srs['g-'+b]?.[id],m=!ok?next(c,1):!c||c.iv<1||c.due<=Date.now()?next(c,3):0,g=p.vm?.[y]&&!c?.g;if(m||g)setCard('g-'+b,id,{...(m||c),...(g?{g:1}:{})})}
  if(p.id)G.n[p.id]=Math.max(G.n[p.id]||0,p.sai?1:2)}
function choiceM(p){const BL=p.mv?.includes('|')&&LES[p.b+'-'+parseInt(p.mv.split('|')[1])],ve={'ngu-phap':'Tra ngữ pháp','luyen-tap':'Luyện tập',home:'Trang chủ'}[p.back]||(BL?lname(BL):'Giáo trình'),A=NPB[p.b]||[];let t='',b='';const nut=(k,v,x)=>`<button class="b p" id="nx" data-a="mau" data-k="${k}" data-v="${v}">${x}</button>`;
  if(p.k==='mau'){const i=A.findIndex(m=>m.id===p.mv.split('|')[1]),N=A[i]?.n;if(A.every(m=>m.n!==N||theM(m))&&A.some(m=>m.n===N&&!theM(m).g))return[`<p class="nxt">Bạn đã học đủ mẫu của bài ${N}. Giờ dùng chúng để tự viết cả câu nhé.</p>`,`<a class="b" href="#${p.back}">Về ${ve}</a>${nut('bai',p.b+'|'+N,`Luyện câu bài ${N}`)}`];const n=A.find(m=>m.n===N&&!theM(m));if(n){t=`Mẫu tiếp theo: <b>${ko(n.t)}</b>`;b=nut('mau',p.b+'|'+n.id,'Học mẫu tiếp')}else[t,b]=keP(BL,'np')}
  else if(p.k==='bai'){const n=+p.mv.split('|')[1],M=A.filter(m=>m.n===n),g=M.filter(m=>theM(m)?.g).length;t=g===M.length?`Bạn đã tự viết được câu với cả ${g} mẫu của bài ${n}.`:`Bạn đã tự viết được câu với ${g}/${M.length} mẫu. Luyện thêm lượt nữa để đủ cả bài nhé.`;if(p.acc<80||g<M.length)b=nut('bai',p.mv,'Luyện lại bài này');else{const[u,v]=keP(BL,'cau');t+='<br>'+u;b=v}}
  else if(p.k==='due'?dueM().length:p.k==='weak'?kemM(p.b).length:1)b=nut(p.k,p.b||'','Luyện lượt nữa');
  return[t?`<p class="nxt">${t}</p>`:'',`<a class="b${b?'':' p'}" ${b?'':'id="nx"'} href="#${p.back}">Về ${ve}</a>${b}`]}
/* ---- hai trang ---- */
const gtabs=c=>`<nav class="tt tr2" style="--n:2" aria-label="Tra cứu">${[['danh-sach','Tìm từ'],['ngu-phap','Tra ngữ pháp']].map(([k,t])=>`<a href="#${k}" ${k===c?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const mauI=m=>{const c=theM(m),v=m.b+'|'+m.id;return`<details class="gp" id="m-${m.id}"><summary><span><strong lang="ko">${esc(m.t)}</strong><span>${esc(m.m)}</span>${c?`<em class="st m${mucM(c)}">${MUC[mucM(c)]}${c.g?', đã viết được cả câu':''}</em>`:''}</span></summary><div class="mm">${mauH(m,1)}<button class="b ${c?'':'p'}" data-a="mau" data-k="mau" data-v="${v}">${c?'Luyện lại mẫu này':'Học mẫu này'}</button></div></details>`};
const baiT=(b,n)=>LES[b+'-'+n]?.k||'';
const mHits=()=>{const b=book().id,A=NPB[b];if(!A)return'';const q=gkey(find.trim()),r=q?A.filter(m=>gkey(m.t).includes(q)||gkey(m.t.replace(/\(으\)|\(이\)|\(스\)/g,'')).includes(q)||timT(find).lt(m.m)):A;
  return(q?`<p class="mute">${r.length} mẫu tìm thấy</p>`:'')+(r.length?r.map((m,i)=>(m.n!==r[i-1]?.n?`<div class="grp" id="mb-${m.n}"><h2>Bài ${m.n} <small lang="ko">${esc(baiT(b,m.n))}</small></h2></div>`:'')+mauI(m)).join(''):'<p>Không có mẫu nào khớp. Thử gõ phần chính của mẫu, ví dụ 고 싶다.</p>')};
function trangM(){const b=book().id;app.innerHTML=`<section class="band tb"><div class="in mid"><a class="back" href="#giao-trinh">‹ Giáo trình tổng hợp</a>${gtabs('ngu-phap')}<h1 class="h">Tra ngữ pháp</h1>${tabs()}${NPB[b]?`<p class="mute">${NPF[b][1]} mẫu của cả cuốn, đã học ${hocMn(b)}.</p>${finder('Tìm mẫu ngữ pháp hoặc nghĩa')}`:taiP(()=>napM([b]))}</div></section>`}

/* ================= hội thoại và bài đọc giáo trình: nghe, hiểu, điền từ, đáp lời, tự viết =================
 Nội dung nằm trong bk-*.js (dựng bằng kiem-tra/bk/dung-bk.py), tải khi mở. window.BK[cuốn] = [bài], mỗi bài:
 {i:'3a' (bài 3; a, b hội thoại, c bài đọc), t, L:[[người, câu, dịch, 1 nếu xuống đoạn]], c:[bắt đầu, kết thúc của từng câu trong file âm], q:[[câu hỏi, dịch, [đúng, sai, sai], [câu chứng minh]]], w:[[từ mới, nghĩa]], h: mã bản âm}
 Bài đã học xong ghi ở G.n['bk-s1/3a'] */
const taiB={},laDoc=x=>x.i.endsWith('c'),tenB=x=>laDoc(x)?'Bài đọc':'Hội thoại '+(x.i.endsWith('a')?1:2),bkO=v=>{const[b,i]=v.split('/');return window.BK?.[b]?.find(x=>x.i===i)},bkX=x=>`bk-${x.b}/${x.i}`;
const napB=b=>window.BK?.[b]?Promise.resolve():taiB[b]??=nap(`bk-${b}.js`).then(()=>{for(const x of BK[b]){x.b=b;x.n=parseInt(x.i)}}).catch(x=>{delete taiB[b];throw x});
/* phát một đoạn trong file âm của bài; tải hẳn file về trước để tua được ở mọi máy */
let bo=null,bA;
function bkTai(x){if(bo?.x===x)return bo.p;bkS();bA??=Object.assign(new Audio,{preload:'auto',ontimeupdate:()=>bkUI(),onpause:()=>bkUI(),onplay:()=>bkUI(),onended:()=>bkUI()});if(bo?.u)URL.revokeObjectURL(bo.u);const o=bo={x,i:0,j:-1};bA.removeAttribute('src');
  return o.p=fetch(`bk/${x.b}-${x.i}.mp3?${x.h}`).then(r=>{if(!r.ok)throw Error('mang');return r.blob()}).then(b=>{if(bo===o){o.u=URL.createObjectURL(b);bA.src=o.u}return o}).catch(e=>{if(bo===o)bo=null;throw e})}
const bkS=()=>{if(bA&&!bA.paused)bA.pause()};
async function bkP(x,i,j){amO?.pause();window.speechSynthesis?.cancel();const p=P;try{const o=await bkTai(x);if(bo!==o||P!==p)return;Object.assign(o,{i,j});if(bA.readyState<1)await new Promise(k=>{bA.onloadedmetadata=k;bA.load()});bA.currentTime=Math.max(0,x.c[2*i]-.06);bA.playbackRate=cfg.bt||1;await bA.play();(function dem(){if(bA.paused||bo!==o)return;if(bA.currentTime>=x.c[2*o.j+1]+.12)return bA.pause();requestAnimationFrame(dem)})()}
  catch(e){if(e.message==='mang'||e.name==='TypeError')toast('Chưa tải được file nghe. Bạn xem lại mạng nhé.')}}
const bkCa=x=>bo?.x===x&&bo.i===0&&bo.j===x.L.length-1;
/* nút nghe cả bài: đang chạy thì dừng, dừng giữa chừng thì chạy tiếp */
function bkN(x){const n=x.L.length-1;if(bkCa(x)&&!bA.paused)return bA.pause();if(bkCa(x)&&bA.currentTime<x.c[2*n+1]-.3){const t=bA.currentTime;return bkP(x,0,n).then(()=>bA.currentTime=t)}bkP(x,0,n)}
function bkUI(){const o=bo,ch=o&&bA&&!bA.paused;if(ch&&document.hidden&&bA.currentTime>=o.x.c[2*o.j+1]+.12)return bA.pause();
  for(const e of document.querySelectorAll('.bkp')){const ca=o&&bkCa(o.x);e.querySelector('u').style.width=ca?Math.min(100,bA.currentTime/o.x.c.at(-1)*100)+'%':0;const b=e.querySelector('[data-a=bkn]'),k=ca&&ch?1:0;if(b&&+b.dataset.k!==k){b.dataset.k=k;b.innerHTML=k?PAUSE:PLAY;b.setAttribute('aria-label',k?'Dừng':'Nghe cả bài')}}
  const i=ch?o.x.L.findIndex((_,i)=>bA.currentTime<o.x.c[2*i+1]+.1):-1;for(const e of document.querySelectorAll('.bkl'))e.classList.toggle('on',+e.dataset.i===i)}
const tdo=x=>String(x).replace('.',',')+'×';
const bkbar=x=>`<div class="bkp"><button class="bkn" data-a="bkn" data-v="${x.b}/${x.i}" data-k="0" aria-label="Nghe cả bài">${PLAY}</button><div class="bkt" aria-hidden="true"><u></u></div><button class="b bkr" data-a="bkr" aria-label="Đổi tốc độ nghe, đang là ${tdo(cfg.bt||1)}"><small>Tốc độ</small><b>${tdo(cfg.bt||1)}</b></button></div>`;
const bkb=(x,i)=>`<button class="ic" data-a="bkc" data-v="${x.b}/${x.i}" data-i="${i}" aria-label="Nghe câu này">${SPK}</button>`;
const tuB=x=>(w=>w.length?`<p class="goi tuM"><span>Từ chưa học:</span>${w.map(([k,v])=>`<span>${ko(k)} ${esc(v)}</span>`).join('')}</p>`:'')((x.w||[]).filter(([k])=>!daT(k)));
/* lời của bài: bấm vào câu để hiện dịch của câu đó */
const loiB=x=>`<div class="bkh"><p class="mute">Bấm loa để nghe từng câu, bấm vào câu để xem dịch.</p><button class="b" data-a="bkd" aria-pressed="false">Hiện hết bản dịch</button></div><div class="bkL">${x.L.map(([a,k,v,d],i)=>`<div class="bkl${d?' doan':''}" data-i="${i}">${bkb(x,i)}<button class="bkc" data-a="bkv" aria-expanded="false">${a?`<b lang="ko">${esc(a)}</b>`:''}<span lang="ko">${esc(k)}</span><small>${esc(v)}</small></button></div>`).join('')}</div>`;
/* ---- câu hỏi ----
 hb nghe hoặc đọc cả bài; hc hỏi nội dung; hl xem lời và dịch; hk điền từ (ng: nghe để điền); cau ghép câu đáp; ca tự viết. bl = câu thứ mấy của bài */
const cauB=x=>x.L.flatMap(([a,k,v],i)=>{const t=s=>s.replace(/([.?!])\s+(?!$)/g,'$1\n').split('\n'),K=t(k),V=t(v);if(K.length!==V.length)return[];return K.map((s,j)=>({i,k:s,v:V[j],n:tok(s).length,a,tr:j?[a,K.slice(0,j).join(' ')]:i&&!laDoc(x)?x.L[i-1]:0}))}).filter(s=>s.n>1&&s.n<13&&!/[\d"'…:]/.test(s.k));
function qsBai(x){const doc=laDoc(x),Q=[{t:'hb',h:doc?'Đọc bài':'Nghe hội thoại'}],W=words(LES[x.b+'-'+x.n]).map(w=>w[0].replace(/다$/,'')).filter(w=>w.length>1);
  for(const[k,v,o,l,z]of x.q)Q.push({t:'hc',k,v,o:o.length>2?shuf(o):['Đúng','Sai'],ds:o[0],ox:o.length<3?1:0,bs:l,oz:z?{[o[1]]:z[0],[o[2]]:z[1]}:0});
  Q.push({t:'hl',h:doc?'Đọc lại, xem dịch':'Nghe từng câu rồi đọc theo'});
  const TN=[...new Set(x.L.map(l=>l[0]).filter(Boolean))],T=x.L.map(l=>l[1].split(/\s+/).map(w=>w.replace(/^[^가-힣]+|[^가-힣]+$/g,''))),het=[...new Set(T.flat())].filter(w=>w.length>1&&!/\d|^씨/.test(w)&&!TN.some(n=>w.startsWith(n))),
    hay=shuf(x.L.map((l,i)=>{const w=T[i].filter((w,j)=>w.length>1&&!TN.some(n=>w.startsWith(n))&&!/^씨/.test(T[i][j+1]||'')&&!/[^가-힣]/.test(w)&&T[i].filter(y=>y===w).length===1),b=w.filter(w=>W.some(k=>w.startsWith(k)));return[i,shuf(b.length?b:w.filter(y=>y.length>2))[0],b.length]}).filter(y=>y[1]&&T[y[0]].length>2)).sort((a,b)=>!!b[2]-!!a[2]).slice(0,3).sort((a,b)=>a[0]-b[0]);
  for(const[i,w]of hay){const l=x.L[i],D=shuf(het.filter(y=>y!==w&&!T[i].includes(y))).sort((a,b)=>(b.slice(-1)===w.slice(-1))-(a.slice(-1)===w.slice(-1))||Math.abs(a.length-w.length)-Math.abs(b.length-w.length)).slice(0,3);
    if(D.length>1)Q.push({t:'hk',bl:i,ng:doc?0:1,a:l[0],c:l[1].replace(new RegExp(`(^|[^가-힣])${w}(?![가-힣])`),'$1_'),k:l[1],v:l[2],o:shuf([w,...D]),ds:w})}
  const C0=cauB(x),C=C0.filter(s=>s.n<8),dung=new Set,chon=(L,n)=>shuf(L).filter(s=>!dung.has(s.i)&&dung.add(s.i)).slice(0,n),dap=C.filter(s=>s.n>2),G1=chon(!doc?[...dap.filter(s=>s.tr)]:dap,3);if(G1.length<3)G1.push(...chon(C,3-G1.length));for(const s of C0.sort((a,b)=>a.n-b.n))if(G1.length<3&&!dung.has(s.i)&&dung.add(s.i))G1.push(s);
  const mk1=(t,s)=>({t,bl:s.i,k:s.k,K:s.k,v:s.v,a:s.a,tr:s.tr,b:shuf(tok(s.k)),ds:[],...(t==='ca'?{p:{k:[s.k]}}:{})});
  Q.push(...G1.sort((a,b)=>a.i-b.i).map(s=>mk1('cau',s)),...[...G1].sort((a,b)=>a.n-b.n).slice(0,2).reverse().map(s=>mk1('ca',s)));return Q}
async function luyenB(v){const[b]=v.split('/');try{await napB(b)}catch{return toast('Chưa tải được bài. Bạn xem lại mạng rồi thử lại nhé.')}const x=bkO(v);bkTai(x).catch(()=>{});open({kind:'on',v:'bk',bx:x,t:x.t,id:bkX(x),back:'giao-trinh',neo:'u-'+x.b+'-'+x.n,qs:qsBai(x)});datP(LES[x.b+'-'+x.n],'nd')}
const trB=q=>q.tr?`<p class="trc"><b lang="ko">${esc(q.tr[0]||'')}</b><span lang="ko">${esc(q.tr[1])}</span></p>`:'';
function bodyB(q,d){const x=P.bx,doc=laDoc(x),bai=()=>`<div class="bkd" lang="ko" tabindex="0" aria-label="Bài đọc">${x.L.map(([,k,,p])=>`${p?'<br>':''}<span>${esc(k)}</span> `).join('')}</div>`;
  if(q.t==='hb')return`<p class="bkt1"><b>${esc(x.t)}</b>${doc?'':`<span class="mute">${[...new Set(x.L.map(l=>l[0]))].map(a=>ko(a)).join(' · ')}</span>`}</p>${doc?bai():''}${bkbar(x)}<p class="mute">${doc?'Đọc một lượt để nắm ý chính, chưa cần dịch từng chữ. Muốn nghe giọng đọc thì bấm nút trên.':'Nghe một, hai lần để nắm ý chính. Chưa hiểu hết cũng không sao, lát nữa bạn sẽ xem lời.'}</p>${tuB(x)}`;
  if(q.t==='hl')return bkbar(x)+loiB(x);
  const ops=`<div class="ops ${q.t==='hk'||q.ox?'k2':''}" role="group">${q.o.map((o,i)=>`<button class="op1 ${d?o===q.ds?'ok':P.a===i?'no':'':P.a===i?'on':''}" data-a="pk" data-i="${i}" aria-pressed="${P.a===i}" ${d?'disabled':''} ${q.ox?'':'lang="ko"'}><i>${i+1}</i><span>${esc(o)}</span></button>`).join('')}</div>`;
  if(q.t==='hc')return`${doc?bai():bkbar(x)}<div class="bkq"><b lang="ko">${esc(q.k)}</b>${d||x.b[0]==='s'?`<small>${esc(q.v)}</small>`:''}</div>${ops}`;
  return bub(q.ng&&!d?`<button class="big3 bkbig" data-a="bkc" data-v="${x.b}/${x.i}" data-i="${q.bl}" aria-label="Nghe lại">${SPK}</button>`:face(),`<b lang="ko" class="npc">${q.a?`<em>${esc(q.a)}</em>`:''}${esc(q.c).replace(/([^\s>]*)_(\S*)/,'<span class="lien">$1<u class="khuyet"></u>$2</span>')}</b>${q.ng&&!d?'':`<small>${esc(q.v)}</small>`}`)+ops}
/* phần chân sau khi chấm câu hỏi nội dung: câu trong bài chứng minh đáp án */
const footB=(q,ok)=>`<div class="fb ${P.st}"><div class="fi"><div class="fm bkf">${ico(ok?'ok':'x')}<div><b>${ok?GOOD[P.i%4]:`${P.sk?'Đáp án là':'Chưa đúng. Đáp án là'}: <span ${q.ox?'':'lang="ko"'}>${esc(q.ds)}</span>`}</b>${q.bs.map(i=>P.bx.L[i-1]&&`<p>${ko((P.bx.L[i-1][0]?P.bx.L[i-1][0]+': ':'')+P.bx.L[i-1][1])}<span class="npm">${esc(P.bx.L[i-1][2])}</span></p>`).join('')}${ok?'':vsai(q)}</div>${bkb(P.bx,q.bs[0]-1)}</div><button class="b ${ok?'p':'red'}" id="nx" data-a="cont">Tiếp tục</button></div></div>`;
function choiceB(p){const x=p.bx,L=LES[x.b+'-'+x.n],n=BK[x.b].find(y=>y.n===x.n&&!G.n[bkX(y)]),[t,b]=n?[`Tiếp theo: <b>${esc(n.t)}</b>, ${tenB(n).toLowerCase()}`,`<button class="b p" id="nx" data-a="bkh" data-v="${n.b}/${n.i}">Học tiếp</button>`]:keP(L,'nd');return[`<p class="nxt">${t}</p>`,`<a class="b${b?'':' p'}" ${b?'':'id="nx"'} href="#giao-trinh">Về ${lname(L)}</a>${b}`]}
/* ---- trang của một bài nghe đọc: nghe lại, xem lời ---- */
function trangB1(h){const[,b,i]=h.split('-');if(!window.BK?.[b])return void(app.innerHTML=`<section class="band"><div class="in mid">${taiP(()=>napB(b))}</div></section>`);const x=bkO(b+'/'+i);if(!x)return go('giao-trinh');datP(LES[b+'-'+x.n],'nd');const A=BK[b],j=A.indexOf(x),xg=G.n[bkX(x)],mo=$('.bkm')?.open;bkTai(x).catch(()=>{});
  app.innerHTML=`<section class="band"><div class="in mid bk1"><a class="back" href="#giao-trinh" data-a="phan" data-v="${b}-${x.n}|nd">‹ Bài ${x.n}</a><h1 class="h">${esc(x.t)}</h1><p class="mute">${tenB(x)} bài ${x.n}, <span lang="ko">${esc(baiT(b,x.n))}</span>${xg?' · đã học xong':''}</p>${bkbar(x)}${tuB(x)}
  <button class="b p hoc1" data-a="bkh" data-v="${b}/${i}"><b>${xg?'Luyện lại':'Bắt đầu học'}</b><small>${laDoc(x)?'Đọc hiểu, điền từ, tự viết câu':'Nghe hiểu, điền từ, đáp lời, tự viết câu'}</small></button>
  <details class="ck1 bkm" ${mo??xg?'open':''}><summary>Xem lời và bản dịch</summary>${loiB(x)}</details>
  <nav class="bkk" aria-label="Bài khác">${[[A[j-1],'‹ '],[A[j+1],'']].map(([y,c],k)=>y?`<a class="b" href="#nd-${b}-${y.i}">${k?'':c}${tenB(y)} bài ${y.n}${k?' ›':''}</a>`:'<span></span>').join('')}</nav></div></section>`;bkUI()}

/* Hán Hàn */
const hTile=L=>{const s=stat(L);return`<a href="#bai-${L.id}"><b lang="ko">${L.k}</b><span>${esc(L.v)}</span><small>${s.s?`đã học ${s.s}/`:''}${s.n} từ</small></a>`};
const hHits=()=>{const{q,lt,loc}=timT(find);if(!q)return`<div class="ht">${HB.lessons.map(hTile).join('')}</div>`;
  const a=HB.lessons.filter(L=>L.k===q||L.han.some(h=>h.c===q||h.hv.toLowerCase()===q||kd(h.hv)===q)),r=loc([...HK.values()],x=>[x.k,x.v,x.h]);
  return(a.length?`<div class="ht">${a.map(hTile).join('')}</div>`:'')+`<p class="mute" style="margin-top:16px">${num(r.length)} từ tìm thấy${r.length>80?', hiện 80 từ đầu':''}</p>`+r.slice(0,80).map(x=>wordRow({...x,l:cid(LES[x.l],x.k)},`<a href="#bai-${x.l}">Âm ${LES[x.l].k}</a>`)).join('')};

/* ---- luyện đề ---- */
const SK={doc:['Đọc hiểu','읽기','<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1M12 6v14"/>'],nghe:['Nghe hiểu','듣기','<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>'],viet:['Viết','쓰기','<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>']};
const CLK=svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'),DOC=svg('<path d="M6 3h9l4 4v14H6zM9 12h6M9 16h6"/>'),PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',PAUSE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
// thứ tự: đề thi mới nhất trước (109 → 35), rồi Đề luyện 1, 2, 3…
const thuE=e=>e.ky>200?e.ky:-e.ky,EXAMS=[...window.EXAMS].sort((a,b)=>thuE(a)-thuE(b)),EX={};EXAMS.forEach(e=>{e.name??='Đề số '+e.ky;EX[e.id]=e});
/* topik.js chỉ có mục lục; nội dung đề nằm trong file e.f, tải khi mở đề */
const taiF={},gop=()=>{for(const d of window.EXAMS){const e=EX[d.id];if(!e||e.qs||!d.groups)continue;Object.assign(e,d);for(const g of e.groups)if(/저작권.*공개하지 않습니다/s.test(g.p||'')&&!g.kb){g.kb=1;g.p+='\n(Đề không in bài đọc vì bản quyền. Câu này không tính điểm, bấm một đáp án để xem nghĩa.)';for(const q of g.qs)q.defect=q.kb=1}
  e.qs=e.groups.flatMap((g,i)=>g.qs.map(q=>Object.assign(q,{g:Object.assign(g,{e:d.id}),gi:i})));e.Q=Object.fromEntries(e.qs.map(q=>[q.n,q]));buKQ(e)}window.EXAMS=EXAMS};
const tai=e=>e.dang?Promise.all([...new Set((stOf(e.id,'luyen')?.L||[]).map(x=>nguon(x)[0]))].map(i=>EX[i]&&tai(EX[i]))):e.qs?Promise.resolve():taiF[e.f]??=nap(e.f).then(()=>{TK.suaDe(window.EXAMS);gop();if(!e.qs)throw Error('thieu');return window.DSAI||nap('de-sai.js').catch(()=>{})}).catch(x=>{delete taiF[e.f];throw x});
/* câu của lượt làm: cả đề, hoặc chỉ các câu sai được làm lại */
const QS=(e,st)=>st?.only?e.qs.filter(q=>st.only.includes(q.n)):e.qs,tong=(e,st)=>(st?.only||st?.L)?.length||e.N,ten1=st=>st.only||st.sai?'Làm lại câu sai':st.L?'Luyện câu':MODE[st.m],lui=e=>e.dang?.bu?'buoi-'+e.dang.bu+'-de':e.dang?e.id:'de-'+e.id;
const mark=s=>esc(s).replace(/\( ([㉠-㉣]) \)/g,'<span class="bk">( $1 )</span>').replace(/__(.+?)__/g,'<u>$1</u>').replace(/\(\s{2,}\)/g,'<span class="bl">(<i></i>)</span>');
const C4='①②③④',saveEx=st=>{store('exam',ex);if(!st)return;st.u=Date.now();dirty.add(laV(Object.keys(ex).find(k=>ex[k]===st)||'')?'exv':'ex');hen(!st.done)};
/* bài viết cô đã chấm: {mã bài làm:{t0,log,t,q:{câu:[điểm,nhận xét]},nx}}, nằm trong hồ sơ học sinh, chỉ cô ghi được */
const chamC=()=>window.TK?.cham?.()||{},tongC=c=>Object.values(c.q).reduce((s,[d])=>s+(+d||0),0);
const chamO=st=>chamC()[Object.keys(ex).find(k=>ex[k]===st)];
function apCham(){const C=chamC();let v=0;for(const k in C){const c=C[k],st=ex[k];if(st&&st.t0===c.t0&&st.cg!==c.t){st.cg=c.t;st.s={...st.s};for(const n in c.q)if(c.q[n][0]!=='')st.s[n]=+c.q[n][0];saveEx(st);if(cur?.st===st)v=1}
    const l=c.log&&log.find(l=>l.t===c.log);if(l&&(l.cg||0)<c.t){l.cg=c.t;l.u=Math.max(l.u||0,c.t);l.ok=tongC(c);save('log')}}
  if(v&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))redraw()}
const left=st=>Math.max(0,st.end-Date.now()),hms=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),p=n=>String(n).padStart(2,'0');return p(s/3600|0)+':'+p((s/60|0)%60)+':'+p(s%60)};
const stOf=(id,m)=>ex[id+'.'+m],isV=e=>e.skill==='viet';
const did=(e,st,q)=>isV(e)?(q.blanks?q.blanks.some((_,i)=>st.a[q.n+'.'+i]?.trim()):!!st.a[q.n]?.trim()):!!st.a[q.n];
const nDone=(e,st)=>new Set(Object.keys(st.a).filter(k=>String(st.a[k]??'').trim()).map(k=>k.split('.')[0])).size;
const shown=(e,st,q)=>!!st.done||(st.m==='luyen'&&(isV(e)?!!st.r?.[q.n]:!!st.a[q.n]));
const valid=(e,st)=>QS(e,st).filter(q=>!q.defect),right=(e,st)=>valid(e,st).filter(q=>st.a[q.n]===q.a).length;
const pts=(e,st)=>isV(e)?{ok:e.qs.reduce((s,q)=>s+(st.s?.[q.n]||0),0),n:e.qs.reduce((s,q)=>s+(q.pt||0),0)}:{ok:right(e,st),n:valid(e,st).length};
const pct=x=>Math.round(x.ok/x.n*100),MODE={thi:'Thi thử',luyen:'Luyện đề'};
/* ---- luyện theo dạng: cách giải ở dang.js, câu nào thuộc dạng nào ở dang-ml.js ----
 kq = {mã đề:[lúc ghi, chuỗi mỗi câu một số: 0 chưa làm, 1 sai, 2 đúng]}.
 Mỗi lượt luyện dùng lại trang làm đề với một đề ảo dang-<mã dạng>; các câu của lượt nằm ở st.L ('doc-64.13'), q.goc là câu gốc */
const DG={},cauDau=e=>isV(e)?51:1,nguon=x=>{const i=x.lastIndexOf('.');return[x.slice(0,i),+x.slice(i+1)]};
const dgOf=(id,n)=>{const e=EX[id],c=DML.d[id]?.[n-cauDau(e)];return c&&c!=='-'?DG[e.skill+'-'+DML.m[e.skill][c.toLowerCase().charCodeAt(0)-97]]:undefined};
for(const d of DANG){d.L=[];DG[d.k]=d;EX['dang-'+d.k]={id:'dang-'+d.k,dang:d,skill:d.s,name:d.t,N:d.n}}
for(const id in DML.d)if(EX[id])[...DML.d[id]].forEach((c,i)=>{const n=i+cauDau(EX[id]);if(c>='a')dgOf(id,n)?.L.push([id,n])});
/* câu trong đề của từng buổi: đề ảo dang-b<buổi>-<kỹ năng>, chạy như một lượt luyện theo dạng */
for(const b in LTR.b)for(const i in SKT){const p=LTR.b[b][i],s=SKT[i];if(!p)continue;const co=typeof p[1]==='number'&&p.length===3,V=s==='viet',u=V?[...new Set(p)].join(' '):co?`${p[1]}-${p[2]}`:p[0],dk=new Set(),k=`b${b}-${s}`,mau=EXAMS.find(e=>e.skill===s&&e.ky===(V?109:s==='nghe'?91:108));
  for(const x of u.split(' ')){const[a,z=a]=x.split('-').map(Number);for(let n=a;n<=z;n++){const d=dgOf(mau.id,n);d&&dk.add(d.k)}}
  EX['dang-'+k]={id:'dang-'+k,skill:s,name:`Luyện buổi ${b}`,N:0,dang:{k,s,bu:+b,sid:`b-${b}/${i}`,t:`${SKN[s]} trong đề: câu ${soC(u)}`,dk:[...dk],p}}}
function chonB({s,p,bu}){if(typeof p[1]==='number'&&p.length===3){const R=[];for(let n=p[1];n<=p[2];n++)R.push(p[0]+'.'+n);return R}
  const V=s==='viet',U=V?p:p[0].split(' '),N=V?p.length:p[1],bo=new Set(LTR.giu.concat(Object.values(LTR.b).flatMap(b=>['n','d'].map(i=>b[i]?.length===3&&SKT[i]===s?+b[i][0].split('-')[1]:0)))),D=EXAMS.filter(e=>e.skill===s&&!bo.has(e.ky)).sort((a,b)=>a.ky-b.ky),co=new Set(),R=[];
  for(let i=0;i<N;i++){const[a,z=a]=U[i%U.length].split('-').map(Number),Q=[...Array(z-a+1)].map((_,j)=>a+j);
    const c=D.filter(e=>!co.has(e.id+'.'+a)&&Q.every(n=>dgOf(e.id,n))).map((e,j)=>[Math.min(...Q.map(n=>kqO(e.id,n))),(j+D.length-i%U.length)%D.length,e.id]).sort((x,y)=>x[0]-y[0]||x[1]-y[1])[0];if(c){co.add(c[2]+'.'+a);R.push([a,c[2],Q])}}
  return R.sort((x,y)=>x[0]-y[0]).flatMap(([,e,Q])=>Q.map(n=>e+'.'+n))}
const kqO=(id,n)=>+(kq[id]?.[1][n-cauDau(EX[id])]||0);
const ghiKQ=(e,q,v)=>{const[id,n]=q.goc||[e.id,q.n],i=n-cauDau(EX[id]),s=(kq[id]?.[1]||'').padEnd(i+1,'0');if(q.defect||+s[i]===v)return;kq[id]=[Date.now(),s.slice(0,i)+v+s.slice(i+1)];save('kq')};
const chamV=(st,q)=>st.s?.[q.n]!=null&&st.s[q.n]<q.pt*.6?1:2;
const ghiCau=(e,st,q)=>{if(did(e,st,q)&&shown(e,st,q))ghiKQ(e,q,isV(e)?chamV(st,q):st.a[q.n]===q.a?2:1)};
/* đề đã làm từ trước khi có mục này: tải xong đề thì chép kết quả sang */
const buKQ=e=>{if(!kq[e.id])for(const m of['thi','luyen']){const st=stOf(e.id,m);if(st)for(const q of e.qs)if(!kqO(e.id,q.n))ghiCau(e,st,q)}};
const buHet=()=>{const L=[...new Set(Object.keys(ex).filter(k=>ex[k].m==='luyen'||ex[k].done).map(k=>k.replace(/\.\w+$/,'')))].filter(id=>EX[id]&&!EX[id].dang&&!EX[id].qs&&!kq[id]);return L.length?Promise.all(L.map(id=>tai(EX[id]))).then(()=>1,()=>0):Promise.resolve(0)};
const tienD=d=>{let a=0,b=0;for(const[id,n]of d.L){const v=kqO(id,n);if(v)a++;if(v===2)b++}return{n:d.L.length,a,b}};
/* chọn câu cho một lượt: chưa làm trước, rồi câu sai, rồi câu đã đúng; chia đều các số câu; đề cũ trước để đề mới còn dành cho thi thử */
function chonD(d){const G={};for(const[id,n]of d.L){const v=kqO(id,n);((G[v]??={})[n]??=[]).push([id,n,v?Math.random():EX[id].ky])}const R=[];
  for(const v of[0,1,2]){const Q=shuf(Object.values(G[v]||{}).map(L=>L.sort((a,b)=>a[2]-b[2])));while(R.length<d.n&&Q.some(L=>L.length))for(const L of Q)if(L.length&&R.length<d.n)R.push(L.shift())}
  return R.sort((a,b)=>a[1]-b[1]||EX[a[0]].ky-EX[b[0]].ky).map(x=>x[0]+'.'+x[1])}
function dungD(e,st){e.groups=[];e.qs=[];let cu;st.L.forEach((x,i)=>{const[id,n]=nguon(x),o=EX[id]?.Q[n];if(!o)return;/* hai câu chung một bài thì để chung */const chung=e.dang?.bu&&cu?.g===o.g&&!(cu.p||cu.script||o.p||o.script),g=chung?e.groups.at(-1):{...o.g,au:EX[id].audio,qs:[]},q={...o,n:i+1,g,gi:e.groups.length-(chung?1:0),goc:[id,n],au:EX[id].audio};g.qs.push(q);if(!chung)e.groups.push(g);cu=o;e.qs.push(q)});e.Q=Object.fromEntries(e.qs.map(q=>[q.n,q]));e.N=e.qs.length}
function luyenD(k,L,sai){const id='dang-'+k;ex[id+'.luyen']={m:'luyen',a:{},t0:Date.now(),end:0,done:0,el:0,L,...(sai?{sai:1}:{})};saveEx(ex[id+'.luyen']);const h='luyen-'+id;if(location.hash==='#'+h){draw();scrollTo(0,0)}else go(h)}
/* chữ Hàn trong lời tiếng Việt: bọc riêng; chèn \u2060 để không ngắt dòng giữa -(으)ㄴ/는, [N]을/를, 14배 */
const kv=s=>esc(s).replace(/[-…](?=[가-힣ㄱ-ㅣ(])|[)\]\/\d](?=[가-힣ㄱ-ㅣ])|[가-힣ㄱ-ㅣ\]](?=\()/g,'$&\u2060').replace(/[-(\[\u2060]*(?:\d[\d.,]*\u2060)?[가-힣ㄱ-ㅣ](?:[가-힣ㄱ-ㅣ ‘’…\/·()\[\]\d\u2060-]*[가-힣ㄱ-ㅣ)\]])?/g,m=>`<span lang="ko">${m}</span>`);
const cachG=d=>`<p class="cgm">${kv(d.m)}</p><ol>${d.b.map(x=>`<li>${kv(x)}</li>`).join('')}</ol>`,bangG=(d,mo)=>d.g.map(([t,a,b,L,w],i)=>`<details class="cgd" ${mo&&!i?'open':''}><summary>${kv(t)}</summary><table class="cgt"><tr><th${w?` style="width:${w}%"`:''}>${esc(a)}</th><th>${esc(b)}</th></tr>${L.map(([x,y])=>`<tr><td>${kv(x)}</td><td>${kv(y)}</td></tr>`).join('')}</table></details>`).join('');
/* câu mẫu của dạng: một câu thật lấy từ đề, vẽ bằng đề ảo vd.e (e.vd=1); bấm đáp án hoặc Xem lời giải thì hiện từng bước */
let vd=null;const buocV=d=>`<ol class="vdb">${d.v[1].map(x=>`<li>${kv(x)}</li>`).join('')}</ol>`;
/* chọn sai thì nói luôn đáp án vừa chọn nghĩa là gì: bản dịch sẵn → câu xếp thứ tự, câu chèn → phần nói về số đó trong lời giải → de-sai.js */
const LG=(w,v,o)=>{for(let c=C4[v-1],i=w.indexOf(c);i>=0;i=w.indexOf(c,i+1)){if(/→\s*$/.test(w.slice(0,i)))continue;const t=w.slice(i+1).replace(/^(?:\s*(?:,|và|~|·)?\s*[①-④])+/,'').split(/[,;]?\s*(?=[①-④])/)[0].replace(/^(?:\s+|[:=]|là\s|đều\s)+/,'').replace(/[\s(→,;]+$/,'').replace(/ đều (sai|không hợp|không khớp)\.?$/,'').replace(/:? đều (?!đặn)/,': ');if(t.length>1)return t}const j=w.indexOf(o+' là ');if(j>=0)return w.slice(j+o.length+4).split(/[,.;]/)[0];const k=w.indexOf(o+' (');return k<0?'':w.slice(k+o.length+2).split(')')[0]},
saiD=(q,v)=>{if(q.dd)return esc(q.dd[v-1]);const o=q.o[v-1],tr=q.tr||q.g.tr||'',p=q.p||q.g.p||'',cau=x=>x.trim().replace(/^.*[.?!…”"]\s+(?=\S)/s,'');
  if(/^\(?[가-라]\)?\s*[-－–]/.test(o)){const A=o.match(/[가-라]/g),B=q.o[q.a-1].match(/[가-라]/g),i=A.findIndex((x,j)=>x!==B[j]),D=x=>`${ko(`(${x})`)} “${esc((tr.split(`(${x})`)[1]||'').split(/\([가-라]\)/)[0].trim())}”`;return i?`Sau ${ko(`(${B[i-1]})`)} bạn xếp ${D(A[i])}, đúng phải là ${D(B[i])}`:`Bạn mở đầu bằng ${D(A[0])}, đúng phải là ${D(B[0])}`}
  if(/^[㉠-㉣]$/.test(o)){const R=RegExp(`\\(\\s*${o}\\s*\\)`),T=R.test(tr)?tr:R.test(p)?p:'',c=T?cau(T.split(R)[0].replace(/\(\s*[㉠-㉣]\s*\)/g,'')):'';return T&&!c?'Bạn đặt câu lên đầu đoạn, trước đó chưa có ý nào để nối':c?`Bạn đặt câu vào ngay sau “${T===p?ko(c):esc(c)}”`:''}
  return esc(window.DSAI?.[q.goc?.[0]||q.g.e]?.[q.goc?.[1]||q.n]?.[v]||LG(q.why||'',v,o))},
banC=(q,v)=>{const t=v&&v!==q.a&&!q.defect?saiD(q,v):'';return t?`<p class="banc"><b>Bạn chọn ${C4[v-1]}</b> ${t}</p>`:''};
function vdRes(e,st,q){const v=st.a[q.n],S=q.script||q.g.script,T=S?'':q.g.tr;return`<div class="res"><p class="vd">${v?`<b class="${v===q.a?'okk':'bad'}">${v===q.a?'Đúng rồi.':'Chưa đúng.'}</b> `:''}Đáp án ${C4[q.a-1]}</p>${banC(q,v)}${buocV(e.dang)}<details><summary>${S?'Lời thoại, dịch':'Dịch'} và từ mới</summary>${S?scr(S):''}${T?`<p>${gc(T)}</p>`:''}${q.dq?`<p>${esc(q.dq)}</p>`:''}${q.dd?`<div class="dda">${q.dd.map((x,j)=>`<p class="${j+1===q.a?'ok':''}"><span>${C4[j]}</span><span>${esc(x)}</span></p>`).join('')}</div>`:''}${q.tr?`<p>${gc(q.tr)}</p>`:''}${q.vocab?.length||q.gram?.length?`<div class="two">${tbl('Từ vựng',q.vocab)}${tbl('Ngữ pháp',q.gram)}</div>`:''}</details></div>`}
const vdH=()=>{const{e,st}=vd,q=e.qs[0],d=e.dang;if(!isV(e))return gHTML(e,st,0).replaceAll('data-a="ans"','data-a="vans"')+(shown(e,st,q)?'':'<button class="b" data-a="vxem">Xem lời giải</button>');
  return`<section class="blk"><p class="dgq"><span>${esc(EX[q.goc[0]].name)}, câu ${q.goc[1]}</span></p>${dauQ(e,st,q)}<div class="res">${buocV(d)}<details><summary>Bài mẫu đầy đủ</summary>${q.doan?r54(q):q.blanks?q.blanks.map(([k,a,b])=>`<p><b lang="ko">${k} ${esc(a)}</b>${b?`<br><span class="mute">Cũng được: </span>${ko(b)}`:''}</p>`).join('')+`${q.tr?`<h4>Dịch</h4><p>${esc(q.tr)}</p>`:''}`:`<p lang="ko" class="smp">${esc(q.sample)}</p>${frT(q)}`}</details></div></section>`};
function vdMo(k){const d=DG[k],[id]=nguon(d.v[0]),h='#dang-'+k,box=()=>location.hash===h&&$('#vdm');if(vd?.k!==k){auStop();vd={k,e:{id:'vd',vd:1,dang:d,skill:d.s,L:[d.v[0]]},st:{m:'luyen',a:{},done:0,L:[d.v[0]]}}}
  const ve=()=>{if(!vd||vd.k!==k||!box())return;dungD(vd.e,vd.st);box().innerHTML=vdH();auUI()};if(EX[id].qs)return ve();box().innerHTML='<p class="mute cho"><i class="quay" aria-hidden="true"></i> Đang mở câu mẫu</p>';
  tai(EX[id]).then(ve,()=>{if(box())box().innerHTML='<p class="mute">Chưa mở được câu mẫu. Kiểm tra mạng rồi thử lại.</p><button class="b" data-a="vtai">Thử lại</button>'})}
const yeuD=s=>new Set(DANG.filter(d=>d.s===s&&s!=='viet').map(d=>[d,tienD(d)]).filter(([,t])=>t.a>=5&&t.b/t.a<.7).sort(([,p],[,q])=>p.b/p.a-q.b/q.a).slice(0,2).map(x=>x[0]));
const daD=(d,t)=>!t.a?'':d.s==='viet'?`Đã viết ${t.a} bài`:`Đã làm ${t.a} câu, đúng ${Math.round(t.b/t.a*100)}%`;
function dsDang(){const k=cfg.sk||'doc',Y=yeuD(k);buHet().then(x=>x&&location.hash==='#theo-dang'&&redraw());
  tpage('theo-dang','Luyện theo dạng','Câu cùng kiểu của mọi đề gom về một chỗ, có cách làm và câu mẫu. Luyện lần lượt từ trên xuống.',`<div class="seg">${Object.entries(SK).map(([i,s])=>`<button data-a="skill" data-v="${i}" aria-pressed="${i===k}">${svg(s[2])}${s[0]}</button>`).join('')}</div>${DNH[k].map(([nh,ten,gt])=>`<h2 class="h2 dnh">${ten}</h2><p class="mute dng">${gt}</p><div class="dgl">${DANG.filter(d=>d.s===k&&d.nh===nh).map(d=>{const t=tienD(d);return`<a href="#dang-${d.k}"><span class="dg1"><b>${d.t}</b>${Y.has(d)?'<em>Nên luyện</em>':''}<small>Câu ${d.c} · có ${t.n} ${k==='viet'?'đề':'câu'}</small>${t.a?`<small class="dg2">${daD(d,t)}</small>`:''}</span>${NEXT}${t.a?vach(t.b,t.a,t.n):''}</a>`}).join('')}</div>`).join('')}`)}
function dang1(k){const d=DG[k];if(!d)return go('theo-dang');const e=EX['dang-'+k],st=stOf(e.id,'luyen'),run=st&&!st.done&&nDone(e,st)>0,t=tienD(d),v=d.s==='viet',sai=v?0:Math.min(10,t.a-t.b),n=Math.min(d.n,t.n);buHet().then(x=>x&&location.hash==='#dang-'+k&&redraw());
  app.innerHTML=`<section class="band tb"><div class="in mid cgi">${ltC(k)?ltVe(cfg.lt):'<a class="back" href="#theo-dang">‹ Các dạng câu</a>'}<h1 class="h">${d.t}</h1><p class="pills"><span>${SK[d.s][0]}</span><span>Câu ${d.c}</span><span>${t.n} ${v?'đề':'câu'}</span>${d.tg?`<span class="ptg">${CLK}Làm trong ${d.tg}</span>`:''}</p>
  ${t.a?`<p class="mute">${daD(d,t)}${v?'':`, còn ${t.n-t.a} câu chưa làm`}.</p>${vach(t.b,t.a,t.n)}`:''}
  <div class="row dgn">${run?`<a class="b p" href="#luyen-${e.id}">Làm tiếp (${nDone(e,st)}/${tong(e,st)})</a>`:''}<button class="b ${run?'':'p'}" data-a="dluyen" data-v="${k}">${run?'Lượt mới':v?`Viết ${n} câu`:`Luyện ${n} câu`}</button>${sai?`<button class="b" data-a="dsai" data-v="${k}">Làm lại ${sai} câu sai</button>`:''}</div>
  <h2 class="h2">Cách giải</h2><div class="cd cgb">${cachG(d)}</div>
  <h2 class="h2">Câu mẫu</h2><div class="cd vdm" id="vdm"></div><div id="ltc">${ltCx(k)}</div>
  <h2 class="h2">Lưu ý</h2><ul class="cgl">${d.l.map(x=>`<li>${kv(x)}</li>`).join('')}</ul>
  <h2 class="h2">${d.mo?'Cần thuộc':'Bảng tra'}</h2>${bangG(d,d.mo)}${k==='viet-54'?`<details class="k54 cgd"><summary>Khung đầy đủ của từng đoạn</summary><div>${khF(Object.keys(KH))}</div></details>`:''}
  <p class="row dgc2"><button class="b p" data-a="dluyen" data-v="${k}">${v?`Viết ${n} câu`:`Luyện ${n} câu`}</button></p></div></section>`;vdMo(k)}
/* ---- lộ trình từng buổi ---- */
const ltO=b=>!!b&&cfg.lt===b&&duoc('b'),ltVe=n=>`<a class="back" href="#buoi-${n}-de">‹ Về buổi ${n}</a>`,ltC=k=>ltO(cfg.lt)&&LTR.b[cfg.lt]?.c?.includes(k);
const ltDe=(e,b)=>{const n=cfg.lt;if(!ltO(n))return'';const m=LTR.moc[n]===e.ky,x=m?`#moc-${n}`:LTR.de[n]===e.id?`#buoi-${n}-de`:'',t=m?'Về bài thi thử':'Về buổi '+n;return x&&(b?`<a class="back" href="${x}">‹ ${t}</a>`:`<a class="b" href="${x}">${t}</a>`)};
const ltT=(L,s)=>{if(s.lt==='g'){const g=GRAMMAR.filter(g=>cuaB(g,L.n));return`${window.NPON?.[L.n]?'Ôn lại':'Đọc'} ${g.length} mẫu rồi luyện điền vào câu`}if(s.lt==='c')return'Đọc cách giải rồi làm thử một câu mẫu';if(s.lt==='m')return`Đề số ${LTR.moc[L.n]}, đủ Nghe, Viết, Đọc như thi thật`;const e=EX[s.k];
  if(s.lt==='e')return`${e.N} câu, ${e.min} phút. Làm đề trước, học từ sau`;const p=e.dang.p;return isV(e)?`Viết ${p.length===1?'1 bài':p.length+' bài'}, viết xong xem đáp án mẫu`:`${chonB(e.dang).length} câu lấy từ các đề, chọn xong là có giải thích`};
function ltMo(L,s){const n=L.n;cfg.lt=n;cfg.hl[L.id]=1;cfg.op=L.id;store('cfg',cfg);
  if(s.lt==='g')return A.phan({v:L.id+'|np'});if(s.lt==='e')return go('de-'+s.k);if(s.lt==='m')return go('moc-'+n);if(s.lt==='c')return go('dang-'+s.k);
  const e=EX[s.k],st=stOf(s.k,'luyen');st&&!st.done?go('luyen-'+s.k):luyenD(e.dang.k,chonB(e.dang))}
const tiepB=(n,id,p=1)=>{const L=LES['b-'+n],s=after(L,id),k=s?`<button class="b p" data-a="step" data-v="${s.id}">Tiếp: ${esc(s.t)}</button>`:keP(L,'de')[1].replace(' id="nx"','').replace(/>(Học|Luyện)/,(a,b)=>'>Tiếp: '+b[0].toLowerCase()+b.slice(1)).replace('>Sang',`>Xong buổi ${n}, sang`);return`${p?k:k.replace('b p','b')}<a class="b" href="#buoi-${n}-de">Về buổi ${n}</a>`};
/* học cách làm: làm câu mẫu (câu viết thì đọc bài mẫu) là xong bước */
const ltCx=k=>!ltC(k)?'':G.n[`b-${cfg.lt}/c-${k}`]?`<p class="row ltn">${tiepB(cfg.lt,`b-${cfg.lt}/c-${k}`)}</p>`:DG[k].s==='viet'?'<p class="row ltn"><button class="b p" data-a="ltdoc">Đã hiểu cách làm</button></p>':'<p class="mute ltn">Làm thử câu mẫu ở trên rồi học mục tiếp.</p>';
const ltCg=k=>{const i=`b-${cfg.lt}/c-${k}`;if(ltC(k)&&!G.n[i]){G.n[i]=1;save('game')}if($('#ltc'))$('#ltc').innerHTML=ltCx(k)};
/* thi thử sau buổi 20, 40, 60: tính theo lần thi thử đầu tiên của đề, vì làm lại thì điểm không còn đúng sức */
const CAP=[[230,6],[190,5],[150,4],[120,3]],capT=t=>CAP.find(c=>t>=c[0])?.[1];
const mocO=(n,LG=log)=>{const k=LTR.moc[n],p={};for(const s of['nghe','viet','doc']){const X=LG.filter(x=>x.e===s+'-'+k&&x.m==='thi'&&(x.c||x.ok||x.v&&x.c==null)),x=X.findLast(x=>!x.v||x.u)||X.at(-1);p[s]=x&&{x,d:x.v&&!x.u?null:Math.round(x.ok/x.n*100)}}const A=Object.values(p),du=A.every(Boolean),cham=du&&A.every(a=>a.d!=null);return{n,k,p,du,cham,co:A.some(Boolean),t:A.reduce((s,a)=>s+(a?.d||0),0),nd:p.nghe&&p.doc?p.nghe.d+p.doc.d:null}};
const mocK=o=>o.cham?`${o.t}/300`:o.nd!=null?`Nghe và Đọc ${o.nd}/200`:o.co?'Đang làm':'Chưa thi';
const mocL=()=>Object.keys(LTR.moc).map(n=>{const o=mocO(+n);return`<a href="#moc-${n}"><span><b>Thi thử sau buổi ${n}</b><br><span class="mute">Đề số ${o.k}</span></span><b class="sc">${mocK(o)}</b></a>`}).join('');
function moc(n){if(!LTR.moc[n])return go('luyen-de');if(cfg.lt!==n){cfg.lt=n;store('cfg',cfg)}const o=mocO(n),P1=['nghe','viet','doc'],nx=P1.find(s=>!o.p[s]),c=o.cham&&capT(o.t),cu=Object.keys(LTR.moc).map(Number).filter(m=>m<n).map(m=>mocO(m)).filter(x=>x.cham).at(-1);
  app.innerHTML=`<section class="band tb"><div class="in mid">${duoc('b')?ltVe(n):'<a class="back" href="#lich-su">‹ Lịch sử làm bài</a>'}<h1 class="h">Thi thử sau buổi ${n}</h1><p class="mute">Đề số ${o.k}. Làm như thi thật: Nghe, Viết, rồi Đọc, có đồng hồ. Làm liền một lúc hoặc mỗi phần một ngày.</p>
  ${o.du?`<div class="cd mocd">${o.cham?`<p class="mocs"><b>${o.t}</b>/300 điểm</p><p>${c?`Với điểm này, bạn đạt <b>cấp ${c}</b>.`:'Cần từ 120 điểm để đạt cấp 3.'}${c<6||!c?` Còn ${CAP.filter(x=>x[0]>o.t).at(-1)[0]-o.t} điểm nữa là lên cấp ${CAP.filter(x=>x[0]>o.t).at(-1)[1]}.`:''}</p>${cu?`<p class="mute">Lần thi sau buổi ${cu.n}: ${cu.t} điểm, lần này ${o.t>=cu.t?`tăng ${o.t-cu.t}`:`giảm ${cu.t-o.t}`} điểm.</p>`:''}`:`<p class="mocs"><b>${o.nd}</b>/200 điểm Nghe và Đọc</p><p>Phần Viết chưa có điểm. ${window.TK?'Cô chấm xong':'Bạn tự chấm xong'} thì điểm cộng vào đây.</p>`}</div>`:''}
  <div class="elist mocp">${P1.map((s,i)=>{const e=EX[s+'-'+o.k],a=o.p[s],st=stOf(e.id,'thi'),run=st&&!st.done;return`<article class="erow"><span class="eico">${svg(SK[s][2])}</span><span class="emain"><b>${i+1}. ${SK[s][0]}</b><span class="meta"><span>${e.N} câu</span><span>${e.min} phút</span></span>${a?`<span class="est">${a.d==null?'Đã nộp, chờ chấm':`${a.d}/100 điểm`}</span>`:run?`<span class="est">Đang thi, còn ${conT(st)}</span>`:''}</span>${a?st?.done?`<a class="b" href="#thi-${e.id}">Xem bài</a>`:'':run?`<a class="b p" href="#thi-${e.id}">Thi tiếp</a>`:`<button class="b ${s===nx?'p':''}" data-a="exam" data-v="${e.id}" data-m="thi">Thi</button>`}</article>`}).join('')}</div>
  <p class="mute">Điểm tính theo lần thi thử đầu tiên của đề này. Làm lại để luyện thì điểm ở đây không đổi.</p>${o.du&&duoc('b')?`<p class="row">${tiepB(n,`b-${n}/m`)}</p>`:''}<h2 class="h2">Các chặng</h2><div class="hist">${mocL()}</div></div></section>`}
const scoreT=x=>x.v&&!x.u?'Chưa chấm':pct(x)+'/100';

/* danh sách đề */
const DLI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let DL;const useDL=window.claude?.use?window.claude.use('downloads').then(x=>DL=x,()=>DL=null):null,nap=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u+(window.TK_V||'');s.onload=ok;s.onerror=()=>{s.remove();no(Error('mang'))};document.head.append(s)});
const hoi=(t,p,b='')=>{const d=$('#dlg');dlgF=[()=>{}];d.innerHTML=`<h2>${t}</h2><p>${p}</p><div class="row">${b}<button class="b p" data-a="dlg" data-v="0" autofocus>Đã hiểu</button></div>`;d.showModal()};
/* tạo PDF rồi đưa cho người xem lưu: trên claude.ai qua cửa sổ xác nhận, ở nơi khác tải thẳng */
let dangTai=0;async function taiPDF(id,btn){if(dangTai)return;dangTai=1;const e=EX[id],full=EX['doc-'+e.ky],h=btn.innerHTML;btn.disabled=true;btn.setAttribute('aria-busy','true');btn.innerHTML='<i class="quay" aria-hidden="true"></i><span>Đang tạo</span>';
  try{const LU=e.ky>200,ten=`${LU?e.name:'Đề '+e.ky} TOPIK II ${SK[e.skill][0]}`,tep=`TOPIK-II-de-${LU?'luyen-'+(e.ky-200):e.ky}-${{doc:'doc',nghe:'nghe',viet:'viet'}[e.skill]}.pdf`;
    if(useDL&&DL===undefined)await Promise.race([useDL,new Promise(r=>setTimeout(r,12000))]);
    if(useDL&&!DL)return hoi('Chưa tải được ở đây','Trang này đang mở ở chế độ không cho lưu tệp về máy. Bạn nhắn cô Huyền Trang qua Zalo để nhận file PDF của đề.','<a class="b" href="https://zaloapp.com/qr/p/1hnxwb83sk99q" target="_blank" rel="noopener">Mở Zalo</a>');
    if(!window.taoPDF)await nap('tai-pdf.js');const b=await taoPDF(full||LU?e.ky:e.ky<88?'viet-a':'viet-b',id,ten);
    if(DL){await DL.save({filename:tep,data:b});toast('Đã lưu '+tep)}else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=tep;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);toast('Đang tải '+tep)}
  }catch(x){const c=x?.code;if(c==='declined')toast('Bạn chưa lưu file. Bấm lại nút PDF khi cần.');else if(c==='rate_limited')toast('Đang có một file chờ lưu. Đợi vài giây rồi bấm lại.');else if(c==='host_unavailable')hoi('Ứng dụng này chưa lưu được file','Bạn mở trang bằng trình duyệt hoặc máy tính rồi bấm lại nút PDF.');else if(c)hoi('Chưa tải được ở đây','Nơi bạn đang mở trang không cho lưu file PDF. Bạn thử mở trang bằng trình duyệt trên máy tính.');else toast('Chưa tạo được PDF. Kiểm tra mạng rồi bấm lại.')}
  finally{dangTai=0;btn.disabled=false;btn.removeAttribute('aria-busy');btn.innerHTML=h}}
const pdfB=(e,t)=>`<button class="b pdf" data-a="pdf" data-v="${e.id}" aria-label="Tải ${esc(e.name)} ${SK[e.skill][0]} dạng PDF">${DLI}<span>${t}</span></button>`;
const eRow=(e,i)=>{const run=['thi','luyen'].map(m=>stOf(e.id,m)).find(s=>s&&!s.done),L=log.filter(x=>x.e===e.id&&!(x.v&&!x.u)),best=L.reduce((m,x)=>Math.max(m,pct(x)),-1);
  return`<article class="erow ${i?'':'feat'}"><a class="eico" href="#de-${e.id}" tabindex="-1" aria-hidden="true">${DOC}</a><a class="emain" href="#de-${e.id}"><b>${esc(e.name)}</b><span class="meta"><span>${e.N} câu</span><span>${e.min} phút</span></span>${run?`<span class="est">Đang làm ${nDone(e,run)}/${tong(e,run)}</span>`:best>=0?`<span class="est">Điểm cao nhất ${best}/100</span>`:''}</a>${pdfB(e,'PDF')}<a class="b ${i?'':'p'}" href="#de-${e.id}">${run?'Làm tiếp':'Làm bài'}</a></article>`};
const eHits=()=>{const k=cfg.sk||'doc',{lt}=timT(find),A=EXAMS.filter(e=>e.skill===k),r=A.filter(e=>lt(e.name));
  const B=[['Đề thi các kỳ',r.filter(e=>!(e.ky>200))],['Đề luyện',r.filter(e=>e.ky>200)]].filter(x=>x[1].length);
  return B.length?B.map(([t,L],j)=>`${A.some(e=>e.ky>200)?`<div class="grp"><h2>${t}</h2><span class="mute">${L.length} đề</span></div>`:''}<div class="elist">${L.map((e,i)=>eRow(e,i+j)).join('')}</div>`).join(''):'<p>Không có đề nào khớp.</p>'};
const hRow=x=>`<a href="#${EX[x.e]?'de-'+x.e:'lich-su'}"><span><b>${esc(EX[x.e]?`${EX[x.e].name} · ${SK[EX[x.e].skill][0]}`:'Đề cũ')}</b><br><span class="mute">${MODE[x.m]} · ${new Date(x.t).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'})}</span></span><b class="sc">${scoreT(x)}</b></a>`;
const luyen=()=>tpage('luyen-de','Danh sách đề TOPIK II','Mỗi đề làm được hai cách: Luyện đề hoặc Thi thử.',`<div class="seg">${Object.entries(SK).map(([k,s])=>`<button data-a="skill" data-v="${k}" aria-pressed="${k===(cfg.sk||'doc')}">${svg(s[2])}${s[0]}</button>`).join('')}</div>${finder('Tìm đề (ví dụ: Đề số 88)')}${log.length?`<div class="grp"><h2>Lịch sử gần đây</h2><a href="#lich-su" class="back">Xem tất cả</a></div><div class="hist">${log.slice(0,5).map(hRow).join('')}</div>`:''}`);
const lich=()=>{const g=log.filter(x=>!(x.v&&!x.u)).map(pct);tpage('luyen-de','Lịch sử làm bài',log.length?'Các bài đã nộp, mới nhất ở trên.':'Bạn chưa nộp bài nào.',`${log.length?`<div class="stats"><div><b>${log.length}</b><span>Số lần làm</span></div><div><b>${g.length?Math.max(...g):'–'}</b><span>Điểm cao nhất</span></div><div><b>${g.length?Math.round(g.reduce((a,b)=>a+b,0)/g.length):'–'}</b><span>Điểm trung bình</span></div></div><div class="hist">${log.map(hRow).join('')}</div>`:''}<h2 class="h2">Thi thử theo chặng</h2><div class="hist">${mocL()}</div><p><a class="back" href="#luyen-de">‹ Danh sách đề</a></p>`)};

/* chọn cách làm */
const conT=st=>`${Math.max(1,Math.ceil(left(st)/6e4))} phút`;
function intro(id){const e=EX[id];if(!e)return go('luyen-de');tai(e).catch(()=>{});const v=isV(e),n=e.skill==='nghe';
  const card=(m,ic,ls)=>{const st=stOf(id,m),run=st&&!st.done;return`<article class="mcard"><span class="mi">${ic}</span><h2>${MODE[m]}</h2><ul>${ls.map(x=>`<li>${x}</li>`).join('')}</ul>${run?`<a class="b p" href="#${m}-${id}">Làm tiếp (${nDone(e,st)}/${tong(e,st)})</a>${m==='thi'?`<p class="mute con">Còn ${conT(st)}</p>`:''}<button class="b" data-a="exam" data-v="${id}" data-m="${m}">Làm lại từ đầu</button>`:`<button class="b p" data-a="exam" data-v="${id}" data-m="${m}">${m==='thi'?'Bắt đầu thi':'Bắt đầu luyện'}</button>${st?`<a class="b" href="#${m}-${id}">Xem bài đã làm</a>`:''}`}</article>`};
  app.innerHTML=`<section class="band tb"><div class="in mid">${ltDe(e,1)||'<a class="back" href="#luyen-de">‹ Danh sách đề</a>'}<h1 class="h">${esc(e.name)}</h1><p class="pills"><span>TOPIK II ${ko(SK[e.skill][1])}</span><span>${e.N} câu</span><span>${e.min} phút</span></p><p class="ptai">${pdfB(e,'Tải đề PDF')}</p>${e.note?`<p class="mute">${esc(e.note)}</p>`:''}<div class="modes">
  ${card('luyen',SPKQ,v?['Không giới hạn thời gian','Viết xong từng câu thì mở đáp án mẫu và cách viết',window.TK?'Nộp bài xong cô đọc, chấm điểm và nhận xét':'Tự chấm điểm theo đáp án mẫu']:['Không giới hạn thời gian','Chọn xong một câu là biết đúng sai và có giải thích ngay',n?'Có lời thoại, bản dịch, cách chọn đáp án; nghe lại được nhiều lần':'Có dịch, từ vựng và ngữ pháp của câu'])}
  ${card('thi',CLK,v?[`Đếm ngược ${e.min} phút như thi thật`,'Hết giờ bài tự nộp',window.TK?'Nộp xong mới xem đáp án mẫu; cô đọc và chấm bài':'Nộp xong mới xem đáp án mẫu và tự chấm']:[`Đếm ngược ${e.min} phút như thi thật`,'Hết giờ bài tự nộp','Nộp bài mới xem điểm và giải thích từng câu'])}</div></div></section>`}
const SPKQ=svg('<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>');

/* âm thanh: file nghe của đề; câu chưa có file thì máy đọc lời thoại */
const au=new Audio();au.preload='metadata';let clip=null,tts=0;
const auStop=()=>{au.pause();clip=null;tts++;window.speechSynthesis?.cancel();auUI()};
function auUI(){const on=!au.paused;const b=$('#aup');if(b){b.innerHTML=on?PAUSE:PLAY;b.setAttribute('aria-label',on?'Tạm dừng':'Phát file nghe')}const d=au.duration||0,r=$('#aur');if(r&&document.activeElement!==r){r.max=d||1;r.value=au.currentTime}const t=$('#aut');if(t)t.textContent=hms(Math.floor(au.currentTime)*1000).slice(3)+' / '+hms(d*1000).slice(3);document.querySelectorAll('[data-a=clip]').forEach(x=>x.classList.toggle('on',clip===x.dataset.k))}
['play','pause','loadedmetadata','ended'].forEach(k=>au.addEventListener(k,auUI));au.addEventListener('timeupdate',()=>{if(au.stopAt&&au.currentTime>=au.stopAt){au.pause();au.stopAt=0;clip=null}auUI()});au.addEventListener('error',()=>{if(au.getAttribute('src'))toast('Không mở được file nghe của đề này.')});
const auSrc=s=>{if(au.getAttribute('src')!==s)au.src=s};
function playClip(e,x,k){if(clip===k)return auStop();auStop();const src=x.mp3||x.au||e.audio;
  if(src&&(x.mp3||x.at)){auSrc(src);const go=()=>{au.currentTime=x.mp3?0:x.at[0];au.stopAt=x.mp3?0:x.at[1];clip=k;au.play().catch(()=>{clip=null;auUI()})};au.readyState?go():au.addEventListener('loadedmetadata',go,{once:true});if(!au.readyState)au.load();return}
  const s=window.speechSynthesis;if(!s||!x.script)return toast('Câu này chưa có file nghe.');const my=++tts;clip=k;auUI();const vs=s.getVoices().filter(v=>/^ko/i.test(v.lang));if(s.getVoices().length&&!vs.length)toast('Máy chưa có giọng đọc tiếng Hàn.');
  const say=x.script.filter(t=>!t[3]);say.forEach(([w,t],i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=cfg.rate||.95;u.pitch=/남/.test(w)?.7:1.15;if(vs.length)u.voice=vs[/남/.test(w)?vs.length-1:0];if(i===say.length-1)u.onend=()=>{if(my===tts){clip=null;auUI()}};s.speak(u)})}
/* thi thử: khi mọi câu đều có file riêng thì phát lần lượt cả đề như thi thật, nhớ đang ở câu nào */
const plist=e=>e.pl??=(()=>{const L=[];if(e.skill==='nghe'&&!e.audio)e.groups.forEach(g=>g.mp3?L.push([g.mp3,g.qs[0].n,g.qs.at(-1).n]):g.qs.forEach(q=>q.mp3&&L.push([q.mp3,q.n,q.n])));return L.reduce((s,x)=>s+x[2]-x[1]+1,0)===e.qs.length&&L.length?L:0})();
const isPl=(e,st)=>st.m==='thi'&&!st.done&&!!plist(e);
const plT=(e,st)=>{const x=plist(e)[st.tr||0];return x?`Đang ở câu ${x[1]}${x[2]>x[1]?'–'+x[2]:''}`:'Đã phát hết bài nghe'};
function plUI(){if(!cur||!$('#pls'))return;const on=clip==='pl'&&!au.paused;$('#plb').innerHTML=on?PAUSE:PLAY;$('#plb').setAttribute('aria-label',on?'Tạm dừng':'Phát bài nghe');$('#pls').textContent=plT(cur.e,cur.st)}
function plPlay(){const{e,st}=cur;if(clip==='pl'&&!au.paused)return au.pause();const x=plist(e)[st.tr||0];if(!x)return toast('Đã phát hết bài nghe.');if(clip!=='pl')auStop();auSrc(x[0]);au.stopAt=0;au.playbackRate=1;clip='pl';au.play().catch(()=>{clip=null;plUI()})}
au.addEventListener('ended',()=>{if(clip!=='pl'||!cur||!isPl(cur.e,cur.st))return;cur.st.tr=(cur.st.tr||0)+1;saveEx();const x=plist(cur.e)[cur.st.tr];if(x){auSrc(x[0]);au.play().catch(()=>{clip=null;plUI()})}else clip=null;plUI()});['play','pause'].forEach(k=>au.addEventListener(k,plUI));
const clipBtn=(e,st,x,k)=>e.skill!=='nghe'||!(x.mp3||x.at&&e.audio||x.script)||(st.m==='thi'&&!st.done&&e.audio&&!x.mp3)||isPl(e,st)?'':`<button class="b clip" data-a="clip" data-k="${k}">${SPK}<span>Nghe</span></button>`;

/* từng câu */
const scr=s=>`<div class="scr">${s.map(([w,k,v,h])=>`<p ${h?'class="pickd"':''}><b lang="ko">${esc(w)}</b><span>${ko(k)}<em>${esc(v)}</em></span></p>`).join('')}</div>`;
const tbl=(h,t,k)=>t?.length?`<table class="${k?'dgc':''}"><tr><th colspan="2">${h}</th></tr>${t.map(([a,b])=>`<tr><td lang="ko">${esc(a)}</td><td ${k?'lang="ko"':''}>${esc(b)}</td></tr>`).join('')}</table>`:'';
const gc=s=>esc(s).replace(/__([\s\S]+?)__/g,'<u>$1</u>');
function resHTML(e,st,q){if(e.vd)return vdRes(e,st,q);const v=st.a[q.n],Q=st.only?q.g.qs.filter(x=>st.only.includes(x.n)):q.g.qs,all=Q.every(x=>shown(e,st,x)),S=q.script||q.g.script,T=q.g.tr;
  return`<div class="res"><p class="vd">${q.kb?'Đề không in bài đọc nên câu này không tính điểm.':q.defect?'Câu này đề bị lỗi nên không tính điểm.':`<b class="${v===q.a?'okk':'bad'}">${v===q.a?'Đúng rồi.':v?'Chưa đúng.':'Bỏ trống.'}</b> Đáp án ${C4[q.a-1]}`}</p>${banC(q,v)}
  ${S?q.script?`<h4>Lời thoại và dịch</h4>${scr(S)}`:`<details ${all?'open':''}><summary>Lời thoại và dịch</summary>${scr(S)}</details>`:''}
  ${T&&!S?`<details ${all&&q===Q[0]?'open':''}><summary>Dịch bài đọc</summary><p>${gc(T)}</p></details>`:''}
  ${q.dq?`<h4>${q.dd?'Dịch câu hỏi và đáp án':'Dịch câu hỏi'}</h4><p>${esc(q.dq)}</p>${q.dd?`<div class="dda">${q.dd.map((x,j)=>`<p class="${j+1===q.a?'ok':''}"><span>${C4[j]}</span><span>${esc(x)}</span></p>`).join('')}</div>`:''}${tbl('Chữ trong biểu đồ',q.bd)}`:''}${q.tr?`<h4>${S?'Dịch các đáp án':'Dịch'}</h4><p>${gc(q.tr)}</p>`:''}${q.why?`<h4>Cách chọn đáp án</h4><p>${esc(q.why)}</p>`:''}${q.vocab?.length||q.gram?.length?`<div class="two">${tbl('Từ vựng',q.vocab)}${tbl('Ngữ pháp',q.gram)}</div>`:''}</div>`}
/* 8 tranh của câu 1–2 xếp dọc trong một tệp: anh/NN.webp#0…7 */
const pic=(o,k)=>{const[f,i]=o.split('#');return i?`<i class="pic" role="img" aria-label="Tranh ${k}" style="background-image:url('${esc(f)}');background-position:0 ${i/7*100}%"></i>`:`<img src="${esc(f)}" alt="Tranh ${k}" loading="lazy">`};
const isPic=o=>typeof o!=='string'||/\.(png|jpe?g|webp|svg)(#\d)?$/i.test(o);
const cols=q=>{if(isPic(q.o[0]))return 2;const m=Math.max(...q.o.map(o=>o.replace(/__/g,'').length));return q.cols||(m<=9?4:m<=20?2:1)};
const cnt=(t,l)=>`${num(t.length)} / ${l[0]}–${l[1]} chữ`;
const fm=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/⟦(.+?)⟧/g,'<em>$1</em>'),mu=s=>esc(s).replace(/\[(.+?)\]/g,'<em>[$1]</em>');
const frT=q=>`${q.fr?`<h4>Mẫu câu và câu trong bài</h4><div class="frs">${q.fr.map(([m,k,v,p])=>`<div><i lang="ko">${esc(m)}</i><p>${p?`<span lang="ko" class="mau">${mu(p)}</span>`:''}<span lang="ko">${fm(k)}</span><small>${esc(v)}</small></p></div>`).join('')}</div><p class="mute frn">Dòng nền xám là mẫu câu. Trong câu, chữ đậm là khung cần thuộc, chữ xanh dương là phần lấy từ đề để điền vào [ ]. [N]: tên trên biểu đồ, [A]년, [B]년, [C]년: năm, [X], [Y], [Z]: số liệu, [○배], [○%]: mức tăng giảm, [V]: động từ.</p>`:''}${q.doi?`<div class="two">${tbl('Đổi ghi chú trong đề thành câu',q.doi,1)}</div>`:''}${q.nang?`<h4>Nâng điểm</h4>${q.nang.map(([m,a,b])=>`<p class="ngd" lang="ko"><i>${esc(m)}</i> ${esc(a)} → <b>${esc(b)}</b></p>`).join('')}`:''}`;
/* câu 54: khung từng đoạn theo giáo án của cô */
const KH={'Mở bài':['Hai câu đầu của đoạn 1',[['최근 …는 사람들이 늘고 있다.','Đề về hiện tượng mới. Đề về đời sống, tâm lý thì dùng 사람은 누구나 … 살아간다.'],['그래서 [chủ đề]에 대해 깊이 생각해 볼 필요가 있다.','Chép chủ đề trong dấu ‘ ’, rút gọn cho ngắn.']],'Chép nguyên đoạn dẫn của đề.'],
'Tốt':['Đề hỏi 왜 중요한가, 왜 필요한가, 장점, 좋은 점, 긍정적인 영향',[['[N]이/가 중요한 이유는 …기 때문이다. / [N]의 가장 큰 장점은 …(으)ㄹ 수 있다는 점이다.','Trả lời câu hỏi'],['…(으)ㄹ 뿐만 아니라 … .','Thêm lợi ích thứ hai'],['예를 들어 …는 사람은 …(으)ㄹ 수 있다.','Ví dụ một người cụ thể'],['이처럼 [N]은/는 …는 데 큰 도움이 된다.','Chốt đoạn']],'이유는 mà thiếu 때문이다, 장점은 mà thiếu 다는 점이다.'],
'Vấn đề':['Đề hỏi 문제점, 부정적인 영향, 부작용, 어떤 문제가 생기는가',[['그러나 …(으)면 …(으)ㄹ 수 있다.','Trả lời câu hỏi. Đoạn trước cũng nói điều xấu thì thay 그러나 bằng 이러한 [N].'],['또한 …(으)ㄹ수록 … .','Vấn đề nặng dần'],['예를 들어 …는 경우가 있다.','Ví dụ'],['그 결과 … .','Hậu quả của ví dụ'],['이러한 문제가 계속되면 …(으)ㄹ 수밖에 없다.','Chốt đoạn']],'Kể nhiều vấn đề nhưng không có ví dụ.'],
'Lý do':['Đề hỏi 이유는 무엇인가, 원인은 무엇인가, 배경',[['그러나 …는 이유는 …기 때문이다.','Trả lời câu hỏi. Đoạn trước không trái ý thì bỏ 그러나.'],['또한 …(으)ㄹ수록 … .','Lý do nặng dần'],['예를 들어 …는 경우가 많다.','Ví dụ'],['그 결과 … .','Hậu quả của ví dụ'],['이러한 …이/가 계속되면 …(으)ㄹ 수밖에 없다.','Chốt đoạn']],'Trả lời hậu quả trong khi đề hỏi nguyên nhân.'],
'Cách làm':['Đề hỏi 어떤 노력이 필요한가, 방법, 해결 방안, 어떻게 해야 하는가',[['따라서 …기 위해서는 …아/어야 한다.','Việc cá nhân phải làm'],['예를 들어 …는 방법이 있다.','Cách làm cụ thể'],['또한 [학교·회사·정부]은/는 …(으)ㄹ 수 있도록 …아/어야 한다.','Việc nhà trường, công ty, chính phủ phải làm'],['이러한 노력이 이루어질 때 비로소 …(으)ㄹ 수 있을 것이다.','Câu kết của cả bài']],'Chỉ viết 노력해야 한다 mà không nói làm gì.'],
'Kể':['Đề hỏi 어떤 것이 있는가, 무엇인가, 언제, 누구',[['[N]에는 A, B, C 등이 있다. / [N](이)란 …는 것을 말한다. / [N]의 특징은 …다는 점이다.','Trả lời câu hỏi'],['그중에서도 특히 …은/는 … . / 단순히 …는 것이 아니라 … .','Nói rõ một loại, hoặc phân biệt với cái dễ nhầm'],['예를 들어 … .','Ví dụ'],['이처럼 … .','Chốt đoạn']],'Kể xong là dừng, đoạn quá ngắn.'],
'Ý kiến':['Đề hỏi 찬성하는가, 반대하는가, 자신의 생각은 어떠한가',[['나는 [N]에 찬성한다 / 반대한다.','Chọn một phía, chọn bên dễ viết hơn'],['왜냐하면 …기 때문이다.','Lý do mới, không nhắc lại đoạn 1 và 2'],['물론 …지만 … .','Nhìn sang phía kia'],['따라서 …아/어야 할 것이다.','Kết bài']],'Nhắc lại ưu điểm, vấn đề đã viết.']};
const vk=s=>esc(s).replace(/[가-힣‘’][가-힣 ‘’…/·()-]*/g,m=>`<span lang="ko">${m}</span>`);
const khF=K=>K.map(k=>{const[a,L,l]=KH[k];return`<h4>${k==='Mở bài'?k:'Khung '+k}</h4><p class="mute">${vk(a)}</p><div class="frs">${L.map(([m,v],i)=>`<div><i>${i+1}</i><p><span lang="ko" class="mau">${mu(m)}</span><small>${vk(v)}</small></p></div>`).join('')}</div><p class="mute frn">Hay sai: ${vk(l)}</p>`}).join('');
const r54=q=>`<h4>Câu hỏi của đề</h4><ol class="h54">${q.hoi.map(([a,b])=>`<li><span lang="ko">${esc(a)}</span><small>${esc(b)}</small></li>`).join('')}</ol>${q.luu?`<p class="mute frn">Lưu ý: ${vk(q.luu)}</p>`:''}<h4>Đáp án mẫu (${q.so} chữ)</h4>${q.doan.map(([a,b],i)=>`<div class="d54"><b>Đoạn ${i+1} · ${i?'':'Mở bài và '}${i?'Khung':'khung'} ${esc(q.kh[i].replace(' (đoạn sau)',''))}</b><p lang="ko" class="smp">${fm(a)}</p><p class="mute">${esc(b)}</p></div>`).join('')}<p class="mute frn">Chữ đậm là khung cố định cần thuộc. Phần còn lại thay theo đề.</p><details class="k54"><summary>Khung của từng đoạn</summary><div>${khF(['Mở bài',...new Set(q.kh.map(k=>k.replace(' (đoạn sau)','')))])}</div></details><div class="two">${tbl('Từ vựng',q.tu)}</div><h4>Biểu hiện hay dùng</h4><div class="b54">${q.bh.map(([a,m,L])=>`<table><tr><th>${esc(a)}</th></tr><tr><td class="bm" lang="ko">${esc(m)}</td></tr>${L.map(([x,y])=>`<tr><td><span lang="ko">${esc(x)}</span><small>${esc(y)}</small></td></tr>`).join('')}</table>`).join('')}</div><p class="mute frn">Thang điểm 50: nội dung 12, bố cục 12, ngôn ngữ 26.</p>`;
const dauQ=(e,st,q)=>`<div class="qh"><b class="qn">${q.n}.</b><div>${q.q?`<p lang="ko">${mark(q.q)}</p>`:''}${q.img?`<img src="${esc(q.img)}" alt="Hình của câu ${q.n}">`:''}${q.fig?FIGQ(q.fig):''}${clipBtn(e,st,q,'q'+q.n)}${q.hl?`<div class="hl" lang="ko">${mark(q.hl)}</div>`:''}${q.p?`<div class="psg" lang="ko">${mark(q.p)}</div>`:''}${q.bogi?`<div class="bogi" lang="ko">${q.q&&!/보기/.test(q.q)?'':'<b>&lt;보기&gt;</b>'}${mark(q.bogi)}</div>`:''}</div></div>`;
const coH=(c,pt,cu)=>!c||c[0]===''&&!c[1]?'':`<div class="coc"><b>${cu?'Lần trước cô chấm':'Cô chấm'}${c[0]===''?'':`: ${c[0]}/${pt} điểm`}</b>${c[1]?`<p>${esc(c[1])}</p>`:''}</div>`;
function qHTML(e,st,q){const v=st.a[q.n],sh=shown(e,st,q),wrong=sh&&!isV(e)&&!q.defect&&v&&v!==q.a;
  const head=dauQ(e,st,q);
  if(!isV(e))return`<article class="q ${sh&&!wrong?'okq':''}" id="q${q.n}">${head}<div class="opts c${cols(q)}">${q.o.map((o,j)=>{const k=j+1;return`<button lang="ko" data-a="ans" data-q="${q.n}" data-v="${k}" ${sh?'disabled':''} aria-pressed="${v===k}" class="${sh?k===q.a?'ok':v===k?'wrong':'':v===k?'picked':''}"><span>${C4[j]}</span><span>${typeof o!=='string'?NHO(o)||FIG(o):isPic(o)?pic(o,k):mark(o)}</span></button>`}).join('')}</div>${sh?resHTML(e,st,q):''}${sua1(e,q)}</article>`;
  const ro=st.done||sh?'readonly':'',co=chamO(st);
  return`<article class="q" id="q${q.n}">${head}<div class="wr">${co&&co.t0!==st.t0&&!e.dang&&co.q[q.n]?.[1]?coH(co.q[q.n],q.pt,1):''}${q.blanks?q.blanks.map(([k],i)=>`<label><b lang="ko">${k}</b><input lang="ko" data-w="${q.n}.${i}" ${ro} autocomplete="off" spellcheck="false" aria-label="Câu ${q.n}, chỗ trống ${k}" value="${esc(st.a[q.n+'.'+i]||'')}"></label>`).join(''):`<textarea lang="ko" data-w="${q.n}" ${ro} rows="${q.len[1]>400?16:9}" spellcheck="false" aria-label="Bài viết câu ${q.n}">${esc(st.a[q.n]||'')}</textarea><p class="cnt" id="c${q.n}">${cnt(st.a[q.n]||'',q.len)}</p>`}
  ${sh?`${co&&co.t0===st.t0?coH(co.q[q.n],q.pt):''}<div class="res">${q.doan?r54(q):`<h4>Đáp án mẫu</h4>${q.blanks?q.blanks.map(([k,a,b],i)=>`<p><b lang="ko">${k} ${esc(a)}</b>${b?`<br><span class="mute">Cũng được: </span>${ko(b)}`:''}</p>${q.blanks[i][3]?`<div class="gv"><p><b>Dạng: ${esc(q.blanks[i][3])}</b></p>${q.blanks[i].slice(4).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}`).join(''):`<p lang="ko" class="smp">${esc(q.sample)}</p>${frT(q)}`}${q.tr?`<h4>${q.blanks?'Dịch':'Bố cục'}</h4><p>${esc(q.tr)}</p>`:''}${q.why?`<h4>Cách viết</h4><p>${esc(q.why)}</p>`:''}${q.vocab?.length?`<div class="two">${tbl('Từ mới',q.vocab)}</div>`:''}`}${co&&co.t0===st.t0?'':`<label class="self">Tự chấm câu này <input type="number" inputmode="numeric" min="0" max="${q.pt}" data-s="${q.n}" value="${st.s?.[q.n]??''}"> / ${q.pt} điểm</label>`}</div>`:st.m==='luyen'?`<button class="b" data-a="reveal" data-v="${q.n}">Xem đáp án mẫu</button>`:''}${sua1(e,q)}</div></article>`}
const sua1=(e,q)=>TK.co?`<button class="b scau" data-tk="suacau" data-e="${q.goc?.[0]||e.id}" data-n="${q.goc?.[1]||q.n}">Sửa câu ${q.goc?.[1]||q.n}</button>`:'';
const gHTML=(e,st,i)=>{const g=e.groups[i],Q=st.only?g.qs.filter(q=>st.only.includes(q.n)):g.qs;if(!Q.length)return'';const ok=Q.every(q=>q.defect||st.a[q.n]===q.a||!isV(e)&&!st.a[q.n]);return`<section class="blk ${ok?'allok':''}" id="g${i}">${e.dang?`<p class="dgq"><span>${esc(EX[Q[0].goc[0]].name)}, câu ${Q[0].goc[1]}${Q.length>1?' đến '+Q.at(-1).goc[1]:''}</span></p>${Q[0].q&&Q.length<2?'':`<h3 lang="ko">※ ${mark(g.head.replace(/^\s*\[?\s*\d+\s*([~～∼]\s*\d+)?\s*\]?\.?\s*/,'').replace(/\s*\(각 \d+점\)\s*$/,''))}</h3>`}`:`<h3 lang="ko">※ ${mark(g.head)}</h3>`}${clipBtn(e,st,g,'g'+i)}${g.img?`<img src="${esc(g.img)}" alt="Hình của nhóm câu ${g.qs[0].n}">`:''}${g.p?`<div class="psg" lang="ko">${mark(g.p)}</div>`:''}${Q.map(q=>qHTML(e,st,q)).join('')}</section>`};

/* thanh công cụ và phiếu trả lời */
const clockT=st=>st.m==='thi'?hms(left(st)):hms((st.el||0)*1000);
const endT=(st,e)=>st.m==='thi'||e&&isV(e)?'Nộp bài':'Kết thúc';
const grid=(e,st,L)=>`<div class="agrid ${L?'to':''}">${(L||QS(e,st)).map(q=>{const sh=shown(e,st,q),d=did(e,st,q);return`<a href="#" data-a="jump" data-v="${q.n}" class="${q.defect&&sh?'gd':sh&&!isV(e)?st.a[q.n]===q.a?'gk':d?'gx':'gb':d?'ga':''}" aria-label="Câu ${q.n}">${q.n}</a>`}).join('')}</div>`;
const saiL=(e,st)=>QS(e,st).filter(q=>!q.defect&&st.a[q.n]&&st.a[q.n]!==q.a);
function panel(e,st){const n=nDone(e,st),N=tong(e,st);
  if(!st.done){const c=QS(e,st).filter(q=>st.a[q.n]===q.a).length;return`<div class="pc"><div class="row sp"><b>Phiếu trả lời</b><small class="mute">đã làm ${n}/${N}</small></div>${grid(e,st)}<p class="mute" style="font-size:13.5px">${st.m==='thi'?'Hết giờ bài tự nộp. Bấm lại vào đáp án đã chọn để bỏ chọn.':isV(e)?'Viết xong rồi hãy mở đáp án mẫu.':`Đúng ${c}/${n} câu đã làm.`}</p></div>`}
  const p=pts(e,st),w=isV(e)?0:saiL(e,st).length,T={};
  if(!isV(e))valid(e,st).forEach(q=>{const t=dgOf(...(q.goc||[e.id,q.n]))?.k||'';(T[t]??=[0,0])[1]++;if(st.a[q.n]===q.a)T[t][0]++});
  const le=(st.only||st.L)&&!isV(e),min=st.m==='thi'?(st.done-st.t0)/6e4:(st.el||0)/60;
  return`<div class="pc"><p class="mute">${ten1(st)} · kết quả</p><div class="big">${isV(e)&&!Object.keys(st.s||{}).length?'–':le?p.ok:pct(p)}<small>/${le?p.n+' câu':100}</small></div>${isV(e)?(c=>c&&c.t0===st.t0?`<p><b>Cô chấm ${p.ok}/${p.n} điểm.</b></p>${c.nx?`<div class="coc"><b>Cô nhận xét</b><p>${esc(c.nx)}</p></div>`:''}`:`<p>${Object.keys(st.s||{}).length?`Bạn tự chấm ${p.ok}/${p.n} điểm.`:'So với đáp án mẫu rồi tự chấm điểm ở từng câu.'}${window.TK?' Cô sẽ đọc và chấm bài này.':''}</p>`)(chamO(st)):`<p class="okx"><span class="gk">Đúng ${p.ok}</span><span class="gx">Sai ${w}</span><span>Trống ${N-n}</span></p>`}<p class="mute">Thời gian làm: ${Math.max(1,Math.round(min))} phút</p>${grid(e,st)}
  ${isV(e)||e.dang?'':`<details ${st.only?'':'open'}><summary>Kết quả theo dạng câu</summary>${Object.entries(T).sort(([,p],[,q])=>p[0]/p[1]-q[0]/q[1]).map(([t,[a,b]])=>{const w=DG[t]&&duoc('dang')?['a',` href="#dang-${t}"`]:['div',''];return`<${w[0]} class="trow"${w[1]}><span>${DG[t]?.t||'Khác'}</span><b>${a}/${b}</b><div class="bar"><u style="width:${a/b*100}%"></u></div></${w[0]}>`}).join('')}${duoc('dang')?'<p class="mute">Dạng yếu nhất ở trên cùng. Bấm vào để luyện riêng dạng đó.</p>':''}</details>`}
  <div class="col">${w?`<button class="b p" data-a="laisai">Làm lại ${w} câu sai</button><button class="b" data-a="onlyw" aria-pressed="${!!st.w}">${st.w?'Xem tất cả câu':'Chỉ xem câu sai'}</button>`:''}${e.dang?`${e.dang.bu?tiepB(e.dang.bu,e.dang.sid,!w)+`<button class="b" data-a="dluyen" data-v="${e.dang.k}">${e.dang.p.length===3&&!isV(e)?'Làm lại cả lượt':'Luyện lượt nữa'}</button>`:`<button class="b ${w?'':'p'}" data-a="dluyen" data-v="${e.dang.k}">Luyện lượt nữa</button><a class="b" href="#${e.id}">Về cách giải</a>`}`:`<button class="b" data-a="exam" data-v="${e.id}" data-m="${st.m}">Làm lại cả đề</button><a class="b" href="#de-${e.id}">Đổi cách làm</a>${ltDe(e)}`}</div></div>`}
const player=(e,st)=>isPl(e,st)?`<div class="aud"><button id="plb" class="b p" data-a="plp" aria-label="Phát bài nghe">${PLAY}</button><span class="mute">Phát lần lượt cả đề</span><b id="pls" class="tn">${plT(e,st)}</b></div>`:e.skill==='nghe'&&e.audio?`<div class="aud"><button id="aup" class="b p" data-a="aup" aria-label="Phát file nghe">${PLAY}</button>${st.m==='luyen'||st.done?`<button class="b" data-a="aub">−5 giây</button><input id="aur" type="range" min="0" max="1" step="0.1" value="0" aria-label="Vị trí trong file nghe"><button class="b" data-a="rate">Tốc độ ${String(cfg.arate||1).replace('.',',')}×</button>`:'<span class="mute">File nghe của đề</span>'}<span id="aut" class="tn">00:00</span></div>`:'';
const LUOI=svg('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>');
const mbar=(e,st)=>st.done?'':`<span class="tm">${CLK}<b data-clock>${clockT(st)}</b></span><button class="b mph" data-a="phieu" aria-label="Mở phiếu trả lời, đã làm ${nDone(e,st)} trên ${tong(e,st)} câu">${LUOI}<span>Phiếu <b>${nDone(e,st)}/${tong(e,st)}</b></span></button>${nDone(e,st)<tong(e,st)?`<button class="b p" data-a="ctiep">Câu tiếp</button>`:`<button class="b p" data-a="submit">${endT(st,e)}</button>`}`;
/* đã làm hết thì nút nộp nằm ở thanh dưới, chưa hết thì ở thanh trên */
const du=(e,st)=>document.body.classList.toggle('du',!st.done&&nDone(e,st)>=tong(e,st));
let cur=null; // đề đang mở: {e,st}
/* làm tiếp thì đến đúng câu đang dở */
function toQ(){if(!cur||cur.st.done||!nDone(cur.e,cur.st))return;const{e,st}=cur,L=QS(e,st),lam=q=>did(e,st,q)||shown(e,st,q),i=L.findLastIndex(q=>st.q?q.n===st.q:lam(q));
  const q=isV(e)&&L[i]&&!shown(e,st,L[i])?L[i]:[...L.slice(i+1),...L.slice(0,i+1)].find(q=>!lam(q));if(!q||q===L[0])return;
  $(q===q.g.qs[0]?'#g'+q.gi:'#q'+q.n).scrollIntoView();toast(`Làm tiếp từ câu ${q.n}`)}
function doiDe(m,id){const e=EX[id],h=location.hash;app.innerHTML=`<section class="band"><div class="in mid cho"><i class="quay" aria-hidden="true"></i><p class="mute">Đang mở ${esc(e.name)}</p></div></section>`;
  tai(e).then(()=>{if(location.hash===h){draw();scrollTo(0,0);toQ()}},()=>{if(location.hash===h)app.innerHTML=`<section class="band"><div class="in mid cho"><h1 class="h">Chưa mở được đề</h1><p class="mute">Kiểm tra mạng rồi thử lại. Bài đang làm vẫn được giữ.</p><p class="row"><button class="b p" data-a="thulai">Thử lại</button><a class="b" href="#${lui(e)}">Quay lại</a></p></div></section>`})}
function exam(m,id){const e=EX[id],st=stOf(id,m);if(!e)return go('luyen-de');if(!st)return go(lui(e));if(e.dang?!st.L.every(x=>EX[nguon(x)[0]]?.qs):!e.qs)return doiDe(m,id);if(e.dang)dungD(e,st);
  if(!st.done&&st.end&&!left(st))finish(e,st,1);
  cur={e,st};document.body.classList.add('inexam');du(e,st);{const k=id+'.'+m,c=chamC()[k];if(c&&cfg.cx?.[k]!==c.t){(cfg.cx??={})[k]=c.t;store('cfg',cfg)}}
  const a=e.qs[0].n,z=e.qs.at(-1).n,thi=m==='thi'&&!st.done;
  app.innerHTML=`<div class="xbar"><div class="xw"><a class="back" href="#${lui(e)}" ${thi?'data-a="thoat"':''} aria-label="Thoát">${XIC}</a><h1>${esc(e.name)}</h1><p class="pills"><span>${SK[e.skill][0]}</span>${e.dang&&!st.sai?'':`<span>${ten1(st)}</span>`}</p>${st.done?'':`<span class="tpill">${CLK}<span class="lg2">${m==='thi'?'Còn lại':'Đã làm'}</span><b data-clock>${clockT(st)}</b></span><button class="b p" data-a="submit">${endT(st,e)}</button>`}</div>${player(e,st)}</div>
  <div class="xgrid xw"><aside class="xside" aria-label="${e.dang?'Các dạng câu':'Danh sách đề'}">${e.dang?DANG.filter(d=>d.s===e.skill).map(d=>`<a href="#dang-${d.k}" class="${d===e.dang?'on':''}">${d.t}</a>`).join(''):EXAMS.filter(x=>x.skill===e.skill).map(x=>`<a href="#de-${x.id}" class="${x===e?'on':''}">${DOC}${esc(x.name)}</a>`).join('')}</aside>
  <div class="paper ${st.w&&st.done?'onlywrong':''}" id="paper">${e.dang?`<details class="cgi cgd"><summary>Xem lại cách giải</summary><div>${e.dang.bu?e.dang.dk.map(k=>`<details class="cgd"><summary>${DG[k].t}</summary><div>${cachG(DG[k])}</div></details>`).join(''):cachG(e.dang)+bangG(e.dang)}</div></details>`:`<div class="pt" lang="ko"><b>${e.ky>200?`제${e.ky-200}회 TOPIK Ⅱ 모의고사`:`${e.ky?`제${e.ky}회 `:''}한국어능력시험 (TOPIK Ⅱ)`}</b><span>${SK[e.skill][1]} (${a}번 ~ ${z}번)</span></div>`}${e.groups.map((g,i)=>gHTML(e,st,i)).join('')}</div>
  <aside class="xpanel ${st.done?'res0':''}" id="panel">${panel(e,st)}</aside></div><div class="mbar" id="mbar" ${st.done?'hidden':''}>${mbar(e,st)}</div>`;
  if(e.audio){auSrc(e.audio);au.playbackRate=m==='luyen'?cfg.arate||1:1}auUI()}
const side=()=>{const{e,st}=cur;$('#panel').innerHTML=panel(e,st);$('#mbar').innerHTML=mbar(e,st);du(e,st)};
const regroup=q=>{const{e,st}=cur;$('#g'+q.gi).outerHTML=gHTML(e,st,q.gi);auUI()};
function begin(id,m,only){const e=EX[id];ex[id+'.'+m]={m,a:{},t0:Date.now(),end:m==='thi'?Date.now()+e.min*6e4:0,done:0,el:0,...(only?{only}:{})};saveEx(ex[id+'.'+m]);const h=m+'-'+id;if(location.hash==='#'+h){draw();scrollTo(0,0)}else go(h)}
function finish(e,st,late){if(st.done)return;if(!e.qs)return void(Date.now()-(e.hen||0)>1e4&&(e.hen=Date.now(),tai(e).then(()=>finish(e,st,late),()=>{})));st.done=st.end?Math.min(st.end,Date.now()):Date.now();const p=pts(e,st);QS(e,st).forEach(q=>ghiCau(e,st,q));if(!st.only&&!st.L){st.log=late?st.done:Date.now();if(!log.some(x=>x.t===st.log&&x.e===e.id))log.unshift({t:st.log,e:e.id,m:st.m,...p,c:nDone(e,st),...(isV(e)?{v:1,...(Object.keys(st.s||{}).length?{u:1}:{})}:{})});log=log.slice(0,200);save('log')}saveEx(st);if(e.dang?.bu&&nDone(e,st)>=tong(e,st)*.7){const i=e.dang.sid;G.n[i]=Math.max(G.n[i]||0,!isV(e)&&right(e,st)===e.qs.length?2:1);save('game')}if(nDone(e,st)>0)gain({x:isV(e)?20:Math.max(5,Math.min(50,right(e,st))),l:1});
  if(cur?.st===st){auStop();exam(st.m,e.id);scrollTo(0,0)}if(late)ask(`Hết giờ làm ${e.name}`,`Bài đã được nộp tự động với ${nDone(e,st)}/${tong(e,st)} câu đã làm.`,[['Xem kết quả',()=>go(st.m+'-'+e.id),1]])}
let dlgF=[];function ask(t,p,bs,x=''){const d=$('#dlg');dlgF=bs.map(b=>b[1]);d.innerHTML=`<h2>${esc(t)}</h2><p>${esc(p)}</p>${x}<div class="row">${bs.map((b,i)=>`<button class="b ${b[2]?'p':''}" data-a="dlg" data-v="${i}">${b[0]}</button>`).join('')}</div>`;if(!d.open)d.showModal()}
setInterval(()=>{for(const k in ex){const st=ex[k],e=EX[k.replace(/\.\w+$/,'')];if(e&&!st.done&&st.end&&!left(st))finish(e,st,1)}
  if(cur&&!cur.st.done&&!document.hidden){if(cur.st.m==='luyen'){cur.st.el=(cur.st.el||0)+1;if(cur.st.el%10===0)saveEx()}document.querySelectorAll('[data-clock]').forEach(x=>x.textContent=clockT(cur.st))}},1000);

/* điều hướng */
function go(h){location.hash==='#'+h?draw():location.hash=h}
// trang này cần phần nào thì phần đó phải được mở
const khoaP=(h,L,onEx)=>L?!duoc(L.b.id):/^luyen-dang-b\d/.test(h)?!duoc('dang')&&!duoc('de'):h.startsWith('moc-')?!duoc('de'):h.startsWith('nd-')?!duoc(h.split('-')[1]):/^(luyen-)?dang-/.test(h)?!duoc('dang'):/^(giao-trinh|danh-sach|ngu-phap|on-cau|bang-chu|nghe-doc)$/.test(h)?!BO().length:h==='topik'?!duoc('b'):h==='lich-su'?!duoc('de')&&!log.length:onEx||h.startsWith('de-')?!duoc('de'):TQ[h]?!duoc(TQ[h]):false;
const chuaMo=()=>app.innerHTML=`<section class="band"><div class="in mid cho"><h1 class="h">Phần này chưa mở cho bạn</h1><p class="mute">Cô Huyền Trang chọn lớp cho từng học sinh. Bạn muốn học phần này thì nhắn cô nhé.</p><p class="row"><a class="b p" href="#home">Về Trang chủ</a><button class="b" data-a="qr">Nhắn cô trên Zalo</button></p></div></section>`;
/* nút lên đầu trang: chỉ hiện ở trang dài, khi đã cuộn quá một màn rưỡi; lúc học, làm đề thì không */
const lenT=()=>$('#len').hidden=scrollY<innerHeight*1.5||/inexam|inlesson/.test(document.body.className)||!!$('.fx');
addEventListener('scroll',lenT,{passive:true});$('#len').onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});app.focus({preventScroll:true})};
function draw(){let h=location.hash.slice(1)||'home';if(bo&&h!=='hoc'&&h!==`nd-${bo.x.b}-${bo.x.i}`)bkS();if(vd&&h!=='dang-'+vd.k){auStop();vd=null}if(h==='kiem-tra')h='hoc';if(h==='topik')h=ttGo();if(h!=='gio-hoc'){if(dh){dhDung('thoat');toast('Bạn thoát ra nên đồng hồ giờ học về 0.')}else dhX=null}
  {const m=h.match(/^buoi-(\d+)-(tu|np|de)$/),L=m&&LES['b-'+m[1]];if(L){datP(L,m[2]);history.replaceState(null,'','#topik-tu-vung');h='topik-tu-vung'}}
  if(/^(on-cau|nghe-doc)$/.test(h)&&BO().length){const B=book().lessons,L=B.find(L=>L.id===cfg.op&&L.n)||nextOf(B)?.[0];datP(L?.n?L:B.find(L=>L.n),h==='on-cau'?'cau':'nd');history.replaceState(null,'','#giao-trinh');h='giao-trinh'}const L=LES[h.slice(4)];
  if(h!=='the')S=null;if(h!=='hoc')P=null;
  const E=h.match(/^(thi|luyen)-(.+)$/),onEx=E&&h!=='luyen-de'&&h!=='luyen-tap',fx=h==='the'&&S||h==='hoc'&&P||dh;
  if(cur&&!onEx||E&&cur&&(cur.e.id!==E[2]||cur.st.m!==E[1])){auStop();cur=null}document.body.classList.toggle('inexam',!!(onEx&&EX[E[2]]?.qs&&stOf(E[2],E[1])));document.body.classList.toggle('focus',!!fx);
  const sec=L?BOOKS.includes(L.b)?'giao-trinh':'topik':/^(topik|luyen-de|lich-su|moc-|de-|theo-dang|dang-)/.test(h)?'topik':/^(danh-sach|ngu-phap|on-cau|bang-chu|nghe-doc)$/.test(h)||h.startsWith('nd-')?'giao-trinh':h,ar=sec==='giao-trinh'?'gt':sec==='topik'||onEx?'tp':cfg.ar,tt=L?L.b===TB?'topik-tu-vung':L.b===HB?'topik-han-han':cfg.tt:h==='topik-ngu-phap'&&npB()?'topik-tu-vung':TT.some(x=>x[0]===h)?h:/^(luyen-)?dang-/.test(h)?'theo-dang':onEx||/^(de-|moc-|lich-su)/.test(h)?'luyen-de':cfg.tt;if(ar!==cfg.ar||tt!==cfg.tt){cfg.ar=ar;cfg.tt=tt;store('cfg',cfg)}
  $('#nav').innerHTML=NAV.filter(([k])=>k==='giao-trinh'?BO().length:k==='topik'?TM().length:1).map(([k,i,t])=>`<a href="#${k==='topik'?ttGo():k}" ${k==='quan-ly'?'class="ql"':''} ${k===sec||k==='quan-ly'&&/^(hs|cham)-/.test(h)?'aria-current="page"':''}>${ico(i)}<span>${t}</span></a>`).join('');
  $('#right').innerHTML=fx||onEx?'':rightHTML(h);$('#lien-he').innerHTML=h==='ho-so'?'':zalo();$('#lien-he').hidden=h==='ho-so';
  if(khoaP(h,L,onEx))chuaMo();else if(h==='danh-sach')vocab();else if(h==='bang-chu')bangChu();else if(h==='giao-trinh')course();else if(h==='ngu-phap')trangM();else if(h.startsWith('nd-'))trangB1(h);else if(h.startsWith('bai-')&&L)lesson(L);else if(h==='the')cards();else if(h==='hoc')play();
  else if(h==='topik'||h==='topik-tu-vung')tpage('topik-tu-vung','TOPIK II theo buổi','',finder('Tìm tiếng Hàn, Hán Việt hoặc nghĩa'));
  else if(h==='topik-ngu-phap')gram();else if(h==='topik-han-han')tpage(h,'Từ vựng Hán Hàn',`${HB.lessons.length} âm, ${num(HB.lessons.reduce((s,L)=>s+L.han.length,0))} chữ Hán. Biết một chữ là đoán được cả nhóm từ.`,finder('Tìm âm, chữ Hán, Hán Việt hoặc nghĩa'));
  else if(h==='luyen-de')luyen();else if(h==='lich-su')lich();else if(h.startsWith('moc-'))moc(+h.slice(4));else if(h.startsWith('de-'))intro(h.slice(3));else if(h==='theo-dang')dsDang();else if(h.startsWith('dang-'))dang1(h.slice(5));else if(onEx)exam(E[1],E[2]);
  else if(h==='luyen-tap')gym();else if(h==='nhiem-vu')quests();else if(h==='gio-hoc')gio();else if(h==='ho-so')me();else if(h==='quan-ly'||/^(hs|cham)-/.test(h))TK.trang(h);else home();TK.ve(h)}
const choVD=()=>{const h=location.hash.slice(1),L=LES[h.slice(4)];if(VD.size||!duoc('b')||!(L?.b===TB||/^(topik|the$|hoc$|kiem-tra$)/.test(h)))return;napVD().then(()=>{if(!VD.size||location.hash.slice(1)!==h)return;if(L)redraw();else if(h==='the'&&S)cards();else if(h==='hoc'&&P&&P.qs[P.i]?.t==='moi')play()})};
addEventListener('hashchange',()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();const w=P||S,r=w&&w.l&&location.hash.slice(1)===w.back?w:null;draft='';find='';daiB=null;np=vao;vao='';if(r)comeBack(r);const nb=P?.v==='np'&&P.b&&location.hash.slice(1)===P.back?P.b:0,gm=moM||(/^(mau|bk)$/.test(P?.v)&&location.hash.slice(1)===P.back?P.neo:'');moM='';draw();if(r)return showBack(r);if(gm){if(cuonM(gm))return;moM2=gm}if(nb)return $('#np-'+nb)?.scrollIntoView();scrollTo(0,0);toQ();if(/^(giao-trinh|topik|topik-tu-vung)$/.test(location.hash.slice(1)))toCur()});
addEventListener('hashchange',choVD);
const redraw=()=>{const y=scrollY;draw();scrollTo(0,y)};
const A={dhbat:dhChay,dhket:()=>ask('Kết thúc buổi học?','Buổi này được ghi lại. Lần sau đồng hồ đếm từ 0.',[['Kết thúc',()=>{dhDung();draw();scrollTo(0,0)}],['Học tiếp',()=>{},1]]),hen:d=>henMo(+d.v),henten:d=>{$('#hten').value=d.v;$('#hngay').focus()},
 henluu:d=>{const t=$('#hten').value.trim(),n=$('#hngay').value,i=+d.v,L=[...HEN()],l=!t?['Bạn ghi tên ngày cần đếm nhé.','#hten']:!/^\d{4}-\d\d-\d\d$/.test(n)?['Bạn chọn ngày nhé.','#hngay']:conN(n)<0?['Ngày này đã qua rồi, bạn chọn ngày khác nhé.','#hngay']:0;if(l){$('#hloi').textContent=l[0];return $(l[1]).focus()}if(i<0)L.push([t,n]);else L[i]=[t,n];henGhi(L);$('#dlg').close();redraw()},
 say:d=>say(d.v),net:d=>{say(d.v);const b=document.querySelector(`.netb[data-v="${d.v}"]`);if(b)b.innerHTML=netH(d.v)},xoaN:()=>{P.a=null;play()},cc:d=>{ccX=d.v;say(d.v);redraw();$(`[data-a=cc][data-v="${d.v}"]`)?.focus({preventScroll:true})},ccp:d=>{ccP=d.v;say(d.v);redraw();$(`[data-a=ccp][data-v="${d.v}"]`)?.focus({preventScroll:true})},doilop:doiLop,book:d=>{if($('#dlg').open)$('#dlg').close();cfg.book=d.v;delete cfg.op;delete cfg.ph;np='';store('cfg',cfg);find='';redraw()},dir:d=>{cfg.dir=d.v;store('cfg',cfg);const y=scrollY;draw();scrollTo(0,y)},
 review:()=>prac('due'),tiep:d=>{const[L,s]=stepOf(d.v);if(coP(L))datP(L,phS(s));cfg.op=L.id;store('cfg',cfg);const b=L.b===TB?'topik-tu-vung':'giao-trinh';vao=d.v;go(b)},cuon:d=>{if(cfg.book!==d.v){cfg.book=d.v;delete cfg.op;delete cfg.ph}store('cfg',cfg);go('giao-trinh')},de:d=>{cfg.sk=d.v;store('cfg',cfg);go('luyen-de')},
 qr:()=>{const d=$('#dlg');dlgF=[()=>{}];d.innerHTML=`<h2>Zalo cô Huyền Trang</h2><img class="qrb" src="zalo-qr.png" alt="Mã QR Zalo cô Huyền Trang"><p>Mở Zalo, bấm quét mã QR để kết bạn với cô.</p><div class="row"><button class="b" data-a="dlg" data-v="0">Đóng</button><a class="b s" href="${ZURL}" target="_blank" rel="noopener">Mở Zalo</a></div>`;d.showModal()},
 unit:d=>{cfg.op=d.v;daiB=null;if(cfg.ph?.[0]!==d.v)delete cfg.ph;np='';store('cfg',cfg);redraw();$('.cbn [aria-current]')?.focus({preventScroll:true})},dai:d=>{daiB=+d.v;redraw();$('#den').focus({preventScroll:true})},
 node:d=>{np=np===d.v?'':d.v;redraw();const p=$('.pop');if(p){const r=p.getBoundingClientRect(),m=innerHeight-(innerWidth>700?16:96);if(r.bottom>m)scrollBy({top:r.bottom-m,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}},
 mau:d=>luyenM(d.k,d.v),phan:d=>{const[l,k]=d.v.split('|'),L=LES[l];datP(L,k);if(!k){delete cfg.ph;store('cfg',cfg)}np='';const tr=L.b===TB?'topik-tu-vung':'giao-trinh';if(location.hash==='#'+tr){const m=$('.phan [aria-current]')?.dataset.v.startsWith(l+'|');redraw();if(m)$('.phan [aria-current]').focus({preventScroll:true});else cuonM('u-'+l)}else{moM='u-'+l;go(tr)}},hocp:async d=>{const[l,k]=d.v.split('|'),L=LES[l],b=L.b.id;datP(L,k);if(L.b===TB&&k==='np')return A.phan(d);if(L.b===TB||k==='tu')return A.step({v:steps(L).find(s=>phS(s)===k&&!stepDone(L,s)).id});if(k==='cau')return luyenM('bai',b+'|'+L.n);try{await(k==='np'?napM([b]):napB(b))}catch{return toast('Chưa tải được bài. Bạn xem lại mạng rồi thử lại nhé.')}if(k==='np'){const m=NPB[b].find(m=>m.n===L.n&&!theM(m));return luyenM('mau',b+'|'+m.id)}const x=BK[b].find(x=>x.n===L.n&&!G.n[bkX(x)]);luyenB(b+'/'+x.i)},bkn:d=>bkN(bkO(d.v)),bkc:d=>bkP(bkO(d.v),+d.i,+d.i),bkh:d=>luyenB(d.v),bkr:()=>{cfg.bt={1:.8,.8:.6,.6:1.2}[cfg.bt||1]||1;store('cfg',cfg);if(bA)bA.playbackRate=cfg.bt;for(const e of document.querySelectorAll('.bkr')){e.lastChild.textContent=tdo(cfg.bt);e.setAttribute('aria-label','Đổi tốc độ nghe, đang là '+tdo(cfg.bt))}},bkv:(d,b)=>b.setAttribute('aria-expanded',b.closest('.bkl').classList.toggle('vi')),bkd:(d,b)=>{const m=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',m);b.textContent=m?'Ẩn bản dịch':'Hiện hết bản dịch';for(const e of document.querySelectorAll('.bkl')){e.classList.toggle('vi',m);e.querySelector('.bkc').setAttribute('aria-expanded',m)}},xemm:d=>{const m=mauO(d.v.split('|'));dlgF=[()=>{}];const D=$('#dlg');D.innerHTML=`<h2 lang="ko">${esc(m.t)}</h2><p>${esc(m.m)}</p><div class="mm">${mauH(m)}</div><div class="row"><button class="b p" data-a="dlg" data-v="0">Đóng</button></div>`;D.showModal()},
 step:d=>{const[,s]=stepOf(d.v);s&&!s.end&&!doT(d.v)?nhacOn(()=>step(d.v)):step(d.v)},onsai:()=>onSai(),np:d=>np1(+d.v),prac:d=>prac(d.v),kb:d=>{goJ(d.v);if(P.hoa){P.hoa=0;$('.kb').outerHTML=phim()}},kbx:()=>goX(),hoa:()=>{P.hoa=P.hoa?0:1;$('.kb').outerHTML=phim();$('#typed').focus({preventScroll:true})},bp:()=>{cfg.bp=cfg.bp===0?1:0;store('cfg',cfg);play()},flash:d=>{const[L,s]=stepOf(d.v);cfg.hl[L.id]=1;store('cfg',cfg);start(s.w.map(w=>item(L,w)),from(L),{l:L.id,id:s.id})},
 pk:d=>{if(P.st)return;const q=P.qs[P.i];P.a=+d.i;if(luon(q)){check();$('#nx')?.focus({preventScroll:true});return}if(q.t==='bc')say(q.o[P.a]);else if(!/^(chon|np|cm|bn|bd|hc|hk)$/.test(q.t))auto(q.o[P.a]);play();$(`.op1[data-i="${d.i}"]`)?.focus({preventScroll:true})},tl:d=>{if(!P.st)move(+d.i,d.k)},mt:d=>pair(d.s,+d.i),chk:()=>check(),goi:()=>moG(),skip:()=>check(1),cont:()=>cont(),
 quit:()=>{const b=(P||S)?.back||'home',n=P?P.i:0;n&&!P.end?ask('Dừng bài học?',P.kind==='hoc'?`Phần đang làm được giữ lại. Lần sau mở lại là học tiếp từ câu ${n+1}.`:P.kind==='on'&&P.v!=='np'&&P.v!=='cau'&&P.v!=='mau'&&P.v!=='bk'?'Các từ bạn đã trả lời vẫn được ghi lại.':'Bài này chưa xong nên phần đang làm sẽ không được lưu.',[['Dừng',()=>go(b)],['Học tiếp',()=>{},1]]):go(b)},
 cards:d=>{const L=LES[d.v];cfg.hl[L.id]=1;store('cfg',cfg);const w=(L.hh&&d.s?L.base:words(L)).filter(x=>d.s===undefined||(x[3]||'')===d.s).map(w=>item(L,w)),r=motL(w).filter(x=>{const c=card(x.l,x.k);return!c||c.due<=Date.now()});if(!r.length)toast('Phần này đã học đủ hôm nay, đang ôn lại toàn bộ.');start((r.length?r:shuf(w)).slice(0,20),'bai-'+L.id,{l:L.id,g:d.s})},
 onto:d=>{const w=P||S,L=LES[d.v];w.back=w.back.startsWith('bai-')?'bai-'+L.id:w.back;w.l=L.id;w.g=undefined;w.end=0;w.id=(steps(L).find(s=>!stepDone(L,s))||steps(L)[0]).id;go(w.back)},
 flip:()=>{if(!S.open){S.open=true;cards()}},grade:d=>grade(+d.v),
 quiz:d=>quiz(d.v,d.m),
 exam:d=>{const st=stOf(d.v,d.m);if(st&&!st.done&&nDone(EX[d.v],st))ask('Làm lại từ đầu?','Câu trả lời đang làm dở sẽ bị xóa.',[['Làm lại',()=>begin(d.v,d.m)],['Giữ bài cũ',()=>{},1]]);else begin(d.v,d.m)},
 pdf:d=>taiPDF(d.v,document.querySelector(`[data-a=pdf][data-v="${d.v}"]`)),skill:d=>{cfg.sk=d.v;store('cfg',cfg);find='';draw()},jump:d=>{if($('#dlg').open)$('#dlg').close();if(cur?.st.w&&cur.st.done&&$('#q'+d.v)?.closest('.okq,.allok'))A.onlyw();$('#q'+d.v)?.scrollIntoView()},dlg:d=>{const f=dlgF[d.v];$('#dlg').close();f()},
 ans:d=>{const{e,st}=cur,q=e.Q[d.q];if(shown(e,st,q))return;const v=+d.v;if(st.a[q.n]===v){delete st.a[q.n];(st.x??={})[q.n]=1}else st.a[q.n]=v;st.q=q.n;saveEx(st);ghiCau(e,st,q);regroup(q);side();$(st.m==='luyen'?`#q${q.n} .res`:`#q${q.n} [data-v="${v}"]`)?.focus?.({preventScroll:true})},
 vans:d=>{const{e,st}=vd;if(shown(e,st,e.qs[0]))return;st.a[1]=+d.v;$('#vdm').innerHTML=vdH();ltCg(vd.k);auUI();$('#vdm .res').scrollIntoView({block:'nearest'})},vxem:()=>{vd.st.done=1;$('#vdm').innerHTML=vdH();ltCg(vd.k);auUI()},vtai:()=>vdMo(location.hash.slice(6)),
 reveal:d=>{const{e,st}=cur,q=e.Q[d.v];(st.r??={})[q.n]=1;st.q=q.n;saveEx(st);ghiCau(e,st,q);regroup(q);side()},
 submit:()=>{const{e,st}=cur,m=QS(e,st).filter(q=>!did(e,st,q));ask(endT(st,e)==='Nộp bài'?'Nộp bài?':'Kết thúc bài luyện?',m.length?`Còn ${m.length} câu chưa làm. Bấm vào số để tới câu đó.`:'Bạn đã làm hết các câu.',[['Làm tiếp',()=>{}],[endT(st,e),()=>finish(e,st),1]],m.length?grid(e,st,m):'')},
 ctiep:()=>{const{e,st}=cur,L=QS(e,st).filter(q=>!did(e,st,q)&&!shown(e,st,q)),el=q=>$(q===q.g.qs[0]?'#g'+q.gi:'#q'+q.n),y=q=>$('#q'+q.n)?.getBoundingClientRect().top??0,q=L.find(q=>y(q)>130&&!(q===cur.den&&y(q)<innerHeight/2))||L[0];cur.den=q;if(q)el(q).scrollIntoView({block:'start'});else A.submit()},
 phieu:()=>{const{e,st}=cur;ask('Phiếu trả lời',`Đã làm ${nDone(e,st)}/${tong(e,st)} câu. Bấm vào số để tới câu đó.`,[['Đóng',()=>{}]],grid(e,st,QS(e,st)))},
 thoat:()=>{const{e,st}=cur;ask('Thoát bài thi?',`Đồng hồ vẫn chạy, còn ${conT(st)}. Hết giờ bài tự nộp. Các câu đã làm được giữ lại.`,[['Thoát',()=>go(lui(e))],['Làm tiếp',()=>{},1]])},
 laisai:()=>{const{e,st}=cur;if(e.dang)return luyenD(e.dang.k,saiL(e,st).map(q=>q.goc.join('.')),1);const L=saiL(e,st).map(q=>q.n),x=stOf(e.id,'luyen'),lam=()=>begin(e.id,'luyen',L);x&&x!==st&&!x.done&&nDone(e,x)?ask('Bỏ bài luyện đang làm dở?',`Đề này còn một bài luyện đang làm dở (${nDone(e,x)}/${tong(e,x)} câu). Làm lại câu sai thì bài đó bị xóa.`,[['Làm lại câu sai',lam],['Giữ bài cũ',()=>{},1]]):lam()},
 dluyen:d=>{const e=EX['dang-'+d.v],st=stOf(e.id,'luyen'),lam=()=>luyenD(d.v,e.dang.bu?chonB(e.dang):chonD(e.dang));isV(e)&&st&&!st.done&&nDone(e,st)?ask('Bỏ bài đang viết dở?','Phần bạn đã viết trong lượt này sẽ bị xóa.',[['Viết lượt mới',lam],['Giữ bài cũ',()=>{},1]]):lam()},
 ltdoc:()=>ltCg(location.hash.slice(6)),dsai:d=>luyenD(d.v,shuf(DG[d.v].L.filter(([i,n])=>kqO(i,n)===1)).slice(0,10).sort((a,b)=>a[1]-b[1]).map(x=>x.join('.')),1),
 thulai:()=>draw(),
 onlyw:()=>{cur.st.w=!cur.st.w;$('#paper').classList.toggle('onlywrong',cur.st.w);side()},
 clip:d=>{const{e}=cur||vd,k=d.k;playClip(e,k[0]==='g'?e.groups[k.slice(1)]:e.Q[k.slice(1)],k)},
 plp:()=>plPlay(),aup:()=>{if(!au.paused)return au.pause();if(au.stopAt){au.stopAt=0;clip=null}au.play().catch(()=>toast('Không mở được file nghe của đề này.'))},aub:()=>{au.currentTime=Math.max(0,au.currentTime-5)},
 rate:()=>{cfg.arate={1:.8,.8:.9,.9:1.2}[cfg.arate||1]||1;store('cfg',cfg);au.playbackRate=cfg.arate;document.querySelector('[data-a=rate]').textContent=`Tốc độ ${String(cfg.arate).replace('.',',')}×`},
 add:d=>{const L=LES[d.v],have=new Set(words(L).map(w=>w[0])),nw=[],skip=[];for(const l of draft.split('\n')){if(!l.trim())continue;const m=l.match(/^\s*(.+?)\s*(?:=|\t|:| [-–] )\s*(.+?)\s*$/);if(!m||have.has(m[1])){skip.push(l);continue}have.add(m[1]);nw.push([m[1].slice(0,80),m[2].slice(0,200)])}
  if(nw.length){own[L.id]={t:Date.now(),w:[...(own[L.id]?.w||[]),...nw]};save('own-'+L.id);AL.clear()}draft=skip.join('\n');draw();toast(`Đã thêm ${nw.length} từ.${skip.length?` ${skip.length} dòng bị trùng hoặc sai dạng, còn giữ trong ô nhập.`:''}`)},
 del:d=>{own[d.l]={t:Date.now(),w:own[d.l].w.filter(w=>w[0]!==d.v)};save('own-'+d.l);AL.clear();draw()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;e.preventDefault();A[b.dataset.a](b.dataset,b)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='find'){find=t.value;$('#hits').innerHTML=hits()}else if(t.id==='gb'){cfg.gb=+t.value;store('cfg',cfg);find=$('#find').value='';$('#hits').innerHTML=hits()}else if(t.id==='den'){daiB=+t.value;redraw();$('#den').focus({preventScroll:true})}else if(t.id==='aur'){au.currentTime=+t.value;au.stopAt=0}
  else if(t.dataset.w&&cur&&!t.readOnly){const{e,st}=cur;st.a[t.dataset.w]=t.value;st.q=parseInt(t.dataset.w);saveEx(st);const n=t.dataset.w.split('.')[0],q=e.Q[n];if(q.len)$('#c'+n).textContent=cnt(t.value,q.len);side()}
  else if(t.dataset.s&&cur){const{e,st}=cur,q=e.Q[t.dataset.s];st.s??={};if(t.value==='')delete st.s[q.n];else st.s[q.n]=Math.max(0,Math.min(q.pt,Math.round(+t.value)||0));saveEx(st);ghiCau(e,st,q);const x=log.find(x=>x.t===st.log);if(x){Object.assign(x,pts(e,st),{u:Date.now()});save('log')}side()}
  else if(t.id==='draft')draft=t.value;else if(t.id==='auto'||t.id==='fx1'||t.id==='nh1'){cfg[{auto:'au',fx1:'fx',nh1:'nh'}[t.id]]=t.checked?1:0;store('cfg',cfg)}else if(t.id==='typed'&&P){P.a=t.value;const c=$('#ck');if(c)c.disabled=!t.value.trim();if(/[\u00c0-\u1ef9]/.test(t.value.normalize('NFC')))toast(cfg.bp===0?'Ô này cần chữ Hàn. Máy chưa có bàn phím Hàn thì bấm Hiện bàn phím tiếng Hàn.':'Máy đang bật bộ gõ tiếng Việt. Hãy tắt đi rồi gõ lại, hoặc bấm phím trên màn hình.')}snap()});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='tf'&&P){if(P.st)cont();else{P.a=$('#typed').value;check()}}});
document.addEventListener('keydown',e=>{if(e.key==='Backspace'&&e.target.id==='typed'&&cfg.bp!==0&&P&&!P.st&&!e.isComposing&&e.keyCode!==229&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();return goX()}
  if(P&&!P.end&&location.hash==='#hoc'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$('#dlg').open){const q=P.qs[P.i];
    if(go1(q)&&cfg.bp!==0&&!P.st&&!e.isComposing&&e.keyCode!==229&&e.target.id==='typed'){const i=PL.findIndex(r=>e.key.length===1&&r.includes(e.key.toLowerCase()));if(i>=0){const j=PH[i][PL[i].indexOf(e.key.toLowerCase())];e.preventDefault();return goJ(e.shiftKey&&PS[j]||j)}}
    if(e.key==='Enter'&&e.target.tagName==='TEXTAREA'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(!P.st)P.a=e.target.value;check()}else if(e.key==='Enter'&&!go1(q)&&!e.target.closest?.('.ic,.big3,.xq,.sk,.bkn,.bkr,.bkc,.bkh')){e.preventDefault();if(q.t==='noi'){if(P.st)cont()}else check()}else if(q.o&&!P.st&&+e.key>0&&+e.key<=q.o.length){e.preventDefault();A.pk({i:+e.key-1})}return}
  if(location.hash!=='#the'||!S||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key===' '){e.preventDefault();A.flip()}else if(/^[1-4]$/.test(e.key))grade(+e.key)});
TK.day=()=>{clearTimeout(save.t);push()};
/* bài viết đã nộp: {mã bài làm: giờ nộp}. Máy khác có thể đã báo bài mới hơn mà máy này chưa nhận, nên gộp chứ không ghi đè */
const nopB=()=>Object.fromEntries(Object.entries(ex).filter(([k,s])=>s.done&&laV(k)&&Object.values(s.a).some(v=>String(v).trim())).map(([k,s])=>[k,s.done])),gopBV=(B={})=>{const c=nopB();for(const k in B)if(!(ex[k]?.t0>B[k])&&!(c[k]>=B[k]))c[k]=B[k];return c};
TK.noi({EX,toast,redraw,lau,buoiO,gioP,goiT,cham:apCham,moc:L=>Object.keys(LTR.moc).map(n=>[mocO(+n,L),mocK(mocO(+n,L)),capT]),
 bai:async(k,st)=>{const e=EX[k.replace(/\.\w+$/,'')],L=st.L?st.L.map((x,i)=>[...nguon(x),i+1]):0;await Promise.all(L?[...new Set(L.map(x=>x[0]))].map(i=>tai(EX[i])):[tai(e)]);return(L?L.map(([i,n,m])=>[EX[i],EX[i].Q[n],m]):e.qs.map(q=>[e,q,q.n])).map(([o,q,m])=>({n:m,ten:L?`${o.name}, câu ${q.n}`:`Câu ${q.n}`,pt:q.pt,de:`<p lang="ko">${mark(q.g.head)}</p>${q.g.p?`<div class="psg" lang="ko">${mark(q.g.p)}</div>`:''}${dauQ(o,{m:'luyen',a:{}},q)}`,
  bai:q.blanks?q.blanks.map(([b],i)=>[b,st.a[m+'.'+i]||'']):[['',st.a[m]||'']],dai:q.len,mau:q.blanks?q.blanks.map(([b,a,c])=>`<p lang="ko"><b>${b}</b> ${esc(a)}${c?` / ${esc(c)}`:''}</p>`).join(''):q.doan?q.doan.map(([a])=>`<p lang="ko">${fm(a)}</p>`).join(''):`<p lang="ko">${esc(q.sample)}</p>`}))},mauCuon:BOOKS.map(b=>b.id),mau:async S=>{const B=BOOKS.filter(b=>Object.keys(S[b.id]||{}).length);await napM(B.map(b=>b.id)).catch(()=>{});return B.map(b=>{const E=Object.entries(S[b.id]),kem=E.filter(([,c])=>!c.iv||c.ef<2.35).map(([i])=>NPB[b.id]?.find(m=>m.id===i)?.t).filter(Boolean);return[b.name,E.length,NPF[b.id][1],E.filter(([,c])=>known(c)).length,kem]})},theoDang:K=>DANG.filter(d=>d.s!=='viet').map(d=>{let a=0,b=0;for(const[id,n]of d.L){const v=+(K[id]?.[1]?.[n-1]||0);if(v)a++;if(v===2)b++}return[d.t,SK[d.s][0],a,b]}).filter(x=>x[2]).sort((x,y)=>x[3]/x[2]-y[3]/y[2]),tu:(l,k,h)=>{const w=l==='h'?HB.lessons.flatMap(L=>L.base).find(w=>w[0]===k&&(w[2]||'')===h):words(LES[l]).find(w=>w[0]===k);return w&&{k:w[0],v:w[1],h:w[2]||''}},
 thieuBV:(B={})=>{const c=nopB();return Object.keys(c).some(k=>c[k]>(B[k]||0))},
 tom:B=>{const a=all(),h=a.map(x=>card(x.l,x.k)).filter(Boolean),g=log.filter(x=>!(x.v&&!x.u)).map(pct);return{hoc:h.length,thuoc:h.filter(known).length,buoc:Object.keys(G.n).filter(k=>!k.startsWith('bk-')).length,nd:Object.keys(G.n).filter(k=>k.startsWith('bk-')).length,chuoi:streak(),gio:Object.fromEntries([...Array(7)].map((_,i)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);return dk(d)}).map(k=>[k,tongD(k)]).filter(x=>x[1])),diem:sum('x'),de:log.length,bv:gopBV(B),tb:g.length?Math.round(g.reduce((a,b)=>a+b,0)/g.length):null}}});
apCham();
const hot=window.claude?.hot,snap=()=>hot?.snapshot?.(()=>({S,P,find,draft}));
function boot(d){if(d){S=d.S||null;P=d.P||null;find=d.find||'';draft=d.draft||''}draw();snap();toQ();choVD();if(/^(giao-trinh|topik|topik-tu-vung)$/.test(location.hash.slice(1)))toCur()}
hot?.ready?hot.ready(boot):boot(hot?.data);
}
