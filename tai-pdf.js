/* Tạo tờ đề PDF ngay trên máy người xem. in/<kỳ>.json giữ các lệnh vẽ từng trang (đơn vị pt, gốc ở góc dưới bên trái):
 ["T",phông,cỡ,màu,x,y,"chữ",x2,"chữ2",…]  hoặc ["T",phông,cỡ,màu,x,y,"chữ",độ xoay,kiểu,nét]
 ["P","đường nét PDF","f|s|fs|f*",màu tô,màu nét,độ dày,"nét đứt",đầu nét,góc nét,[vùng cắt]]
 ["I","anh/35.webp",số ô tranh,x,y,rộng,cao]     Phông trong in/: 0 Sans, 1 Sans đậm, 2 Serif, 3 Serif đậm */
(function(){
const FN=['sans.ttf','sans-dam.ttf','serif.ttf','serif-dam.ttf'],W=594.96,H=841.92,mem={},L1=s=>Uint8Array.from(s,c=>c.charCodeAt(0)&255);
const get=(u,k)=>mem[u]??=(TK.lay||fetch)(u).then(r=>{if(!r.ok)throw Error('mang');return r[k]()}).catch(e=>{delete mem[u];throw e});
const zip=async b=>{if(!window.CompressionStream)return[b,''];return[new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()),'/Filter/FlateDecode']};
const col=h=>[0,2,4].map(i=>+(parseInt(h.slice(i,i+2),16)/255).toFixed(3)).join(' '),h4=n=>n.toString(16).padStart(4,'0'),n2=x=>+x.toFixed(2);
// đọc phông: chữ → số thứ tự hình, độ rộng; chỉ giữ hình của chữ có dùng
function font(buf){const d=new DataView(buf),T={};for(let i=0;i<d.getUint16(4);i++){const o=12+i*16;T[String.fromCharCode(...new Uint8Array(buf,o,4))]=[d.getUint32(o+8),d.getUint32(o+12)]}
 const n=d.getUint16(T.maxp[0]+4),lg=d.getInt16(T.head[0]+50),nh=d.getUint16(T.hhea[0]+34),em=d.getUint16(T.head[0]+18),map=new Map(),c=T.cmap[0];
 for(let i=0;i<d.getUint16(c+2);i++){const s=c+d.getUint32(c+8+i*8);if(d.getUint16(s)!==4)continue;const x=d.getUint16(s+6)/2,E=s+14,S=E+x*2+2,D=S+x*2,R=D+x*2;for(let k=0;k<x;k++){const e=d.getUint16(E+k*2),b=d.getUint16(S+k*2),dl=d.getUint16(D+k*2),ro=d.getUint16(R+k*2);for(let u=b;u<=e&&u<65535;u++){const g=ro?d.getUint16(R+k*2+ro+(u-b)*2):u;if(g)map.set(u,ro?(g+dl)&65535:(g+dl)&65535)}}}
 const used=new Map([[0,0]]),loc=i=>lg?d.getUint32(T.loca[0]+i*4):d.getUint16(T.loca[0]+i*2)*2;
 return{used,em,gid(u){const g=map.get(u)||0;used.set(g,u);return g},w:g=>Math.round(d.getUint16(T.hmtx[0]+Math.min(g,nh-1)*4)/em*1000),asc:Math.round(d.getInt16(T.hhea[0]+4)/em*1000),desc:Math.round(d.getInt16(T.hhea[0]+6)/em*1000),
  bb:[36,38,40,42].map(o=>Math.round(d.getInt16(T.head[0]+o)/em*1000)),
  file(){const P=[],lo=new DataView(new ArrayBuffer((n+1)*4));let at=0;for(let g=0;g<n;g++){lo.setUint32(g*4,at);if(used.has(g)){const a=loc(g),l=loc(g+1)-a;if(l){P.push([new Uint8Array(buf,T.glyf[0]+a,l),at]);at+=(l+3)&~3}}}lo.setUint32(n*4,at);const gl=new Uint8Array(at||4);P.forEach(([b,o])=>gl.set(b,o));
   const raw=k=>new Uint8Array(buf.slice(T[k][0],T[k][0]+T[k][1])),hd=raw('head');new DataView(hd.buffer).setInt16(50,1);new DataView(hd.buffer).setUint32(8,0);
   const K=[['glyf',gl],['head',hd],['hhea',raw('hhea')],['hmtx',raw('hmtx')],['loca',new Uint8Array(lo.buffer)],['maxp',raw('maxp')]];let o=12+K.length*16,sz=o;K.forEach(k=>sz+=(k[1].length+3)&~3);const out=new Uint8Array(sz),v=new DataView(out.buffer);v.setUint32(0,65536);v.setUint16(4,K.length);v.setUint16(6,64);v.setUint16(8,2);v.setUint16(10,K.length*16-64);
   K.forEach(([k,b],i)=>{out.set(L1(k),12+i*16);out.set(b,o);let s=0;const p=(b.length+3)&~3;for(let j=0;j<p;j+=4)s=(s+v.getUint32(o+j))>>>0;v.setUint32(16+i*16,s);v.setUint32(20+i*16,o);v.setUint32(24+i*16,b.length);o+=p});return out}}}
// tranh câu nghe: cắt một ô trong ảnh ghép
const tranh=(u,k)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{const c=document.createElement('canvas'),h=m.naturalHeight/8;c.width=m.naturalWidth;c.height=Math.round(h);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,k*h,m.naturalWidth,h,0,0,c.width,c.height);c.toBlob(b=>b?b.arrayBuffer().then(a=>ok({b:new Uint8Array(a),w:c.width,h:c.height}),no):no(Error('anh')),'image/jpeg',.82)};m.onerror=()=>no(Error('mang'));TK.lay?TK.lay(u).then(r=>r.blob()).then(b=>{m.src=URL.createObjectURL(b)}).catch(()=>no(Error('mang'))):m.src=u});
window.taoPDF=async function(ky,id,ten,buoc=()=>{}){
 const D=(await get('in/'+ky+'.json','json'))[id];if(!D)throw Error('thieu');buoc(1);
 const need=[...new Set(D.flat().filter(a=>a[0]==='T').map(a=>a[1]).concat(1))],F={};await Promise.all(need.map(async i=>F[i]=font(await get('in/'+FN[i],'arrayBuffer'))));buoc(2);
 const O=[null,null,null],add=(h,b)=>{O.push([h,b]);return O.length-1},IM={};
 for(const a of D.flat())if(a[0]==='I'&&!IM[a[1]+a[2]]){const t=await tranh(a[1],a[2]);IM[a[1]+a[2]]=add(`/Type/XObject/Subtype/Image/Width ${t.w}/Height ${t.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode`,t.b)}buoc(3);
 const FR={};need.forEach(i=>FR[i]=O.push(0)-1);const res=()=>`/Resources<</Font<<${need.map(i=>`/F${i} ${FR[i]} 0 R`).join('')}>>${Object.keys(IM).length?`/XObject<<${Object.values(IM).map(n=>`/I${n} ${n} 0 R`).join('')}>>`:''}>>`;
 const hex=(f,s)=>'<'+[...s].map(c=>h4(F[f].gid(c.codePointAt(0)))).join('')+'>',pg=[];
 for(const[n,L]of D.entries()){const S=[];let f0='',c0='',in0=0;const bt=()=>{if(!in0){S.push('BT');in0=1;f0=c0=''}},et=()=>{if(in0){S.push('ET');in0=0}};
  for(const a of L){if(a[0]==='T'){bt();const k='/F'+a[1]+' '+a[2]+' Tf';if(k!==f0)S.push(f0=k);if(a[3]!==c0)S.push(col(c0=a[3])+' rg');
     if(typeof a[8]==='number'){const r=a[7]*Math.PI/180,c=Math.cos(r).toFixed(5),s=Math.sin(r).toFixed(5);if(a[8]===1)S.push(col(a[3])+' RG '+a[9]+' w 1 j 1 Tr');S.push(`${c} ${s} ${-s} ${c} ${a[4]} ${a[5]} Tm ${hex(a[1],a[6])} Tj`);if(a[8]===1)S.push('0 Tr')}
     else for(let i=4;i<a.length;i+=i===4?3:2){const x=a[i],y=a[5],t=i===4?a[6]:a[i+1];S.push(`1 0 0 1 ${x} ${y} Tm ${hex(a[1],t)} Tj`)}}
   else{et();if(a[0]==='I')S.push(`q ${a[5]} 0 0 ${a[6]} ${a[3]} ${a[4]} cm /I${IM[a[1]+a[2]]} Do Q`);
    else{S.push('q');(a[9]||[]).forEach(x=>S.push(x+' W n'));if(a[3])S.push(col(a[3])+' rg');if(a[4])S.push(`${col(a[4])} RG ${a[5]} w [${a[6]||''}] 0 d ${a[7]||0} J ${a[8]||0} j`);S.push(a[1],{f:'f','f*':'f*',s:'S',fs:'B','fs*':'B*'}[a[2]],'Q')}}}
  et();if(n){const t=String(n+1),w=[...t].reduce((s,c)=>s+F[1].w(F[1].gid(c.charCodeAt(0))),0)*.0095;S.push(`BT /F1 9.5 Tf 0 g 1 0 0 1 ${n2((W-w)/2)} 27 Tm ${hex(1,t)} Tj ET`)}
  const[b,fl]=await zip(L1(S.join('\n')));pg.push(add(`/Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]${res()}/Contents ${add(fl,b)} 0 R`))}buoc(4);
 for(const i of need){const f=F[i],nm='HTHAAA+'+['NotoSansKR','NotoSansKR-Bold','NotoSerifKR','NotoSerifKR-Bold'][i],raw=f.file(),[b,fl]=await zip(raw),G=[...f.used].filter(g=>g[0]).sort((a,b)=>a[0]-b[0]);
  const cm=[];for(let k=0;k<G.length;k+=100){const p=G.slice(k,k+100);cm.push(p.length+' beginbfchar\n'+p.map(([g,u])=>`<${h4(g)}> <${h4(u)}>`).join('\n')+'\nendbfchar')}
  const[u,uf]=await zip(L1('/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /U def /CMapType 2 def 1 begincodespacerange <0000> <ffff> endcodespacerange\n'+cm.join('\n')+'\nendcmap end end'));
  const ff=add(fl+'/Length1 '+raw.length,b),ds=add(`/Type/FontDescriptor/FontName/${nm}/Flags 4/FontBBox[${f.bb.join(' ')}]/ItalicAngle 0/Ascent ${f.asc}/Descent ${f.desc}/CapHeight 730/StemV ${i%2?140:80}/FontFile2 ${ff} 0 R`),
   cf=add(`/Type/Font/Subtype/CIDFontType2/BaseFont/${nm}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor ${ds} 0 R/DW 1000/CIDToGIDMap/Identity/W[${G.map(([g])=>`${g}[${f.w(g)}]`).join('')}]`);
  O[FR[i]]=[`/Type/Font/Subtype/Type0/BaseFont/${nm}/Encoding/Identity-H/DescendantFonts[${cf} 0 R]/ToUnicode ${add(uf,u)} 0 R`]}
 O[1]=['/Type/Catalog/Pages 2 0 R/Lang(ko)/ViewerPreferences<</DisplayDocTitle true>>'];O[2]=[`/Type/Pages/Count ${pg.length}/Kids[${pg.map(n=>n+' 0 R').join(' ')}]`];
 const inf=add('/Title<feff'+[...ten].map(c=>h4(c.charCodeAt(0))).join('')+'>'),out=[],at=[];let p=0;const put=b=>{if(typeof b==='string')b=L1(b);out.push(b);p+=b.length};put('%PDF-1.5\n%\xe2\xe3\xcf\xd3\n');
 for(let i=1;i<O.length;i++){at[i]=p;const[h,b]=O[i];put(`${i} 0 obj\n<<${h}${b?`/Length ${b.length}`:''}>>`);if(b){put('\nstream\n');put(b);put('\nendstream')}put('\nendobj\n')}
 const x=p;put(`xref\n0 ${O.length}\n0000000000 65535 f \n`+at.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${O.length}/Root 1 0 R/Info ${inf} 0 R>>\nstartxref\n${x}\n%%EOF`);
 return new Blob(out,{type:'application/pdf'})};
})();
