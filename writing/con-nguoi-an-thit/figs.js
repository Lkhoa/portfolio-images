/* Minh họa cho bài "con-nguoi-an-thit" — nét mảnh, chạy khi cuộn tới */
(function(){
const NS='http://www.w3.org/2000/svg';
const seg=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),o3=t=>1-Math.pow(1-t,3),io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const lerp=(a,b,p)=>a+(b-a)*p;
const op=(e,v)=>e.setAttribute('opacity',v);
let CAPEL=null;
function captions(el,svg,CAPS){const host=CAPEL;const g=CAPS.map(([a,b,ls])=>{const d=document.createElement('div');d.innerHTML=ls.filter(Boolean).map(l=>'<span>'+l+'</span>').join('');host.appendChild(d);return {a,b,d}});
 return t=>g.forEach(c=>{c.d.style.opacity=Math.min(seg(t,c.a,c.a+0.35),1-seg(t,c.b-0.3,c.b))})}
const SC={};
/* 1 ─ pH dạ dày */
SC['ph']=({title:'Hệ tiêu hóa · độ chua dạ dày',H:400,L:15,build(el,svg){
 const cap=captions(el,svg,[
  [0,4.6,['pH: thang đo độ chua. pH càng thấp càng chua.','Giảm 1 đơn vị pH = nồng độ axit gấp 10 lần.']],
  [4.6,10.2,['Dạ dày người: pH 1,5–2. Vượn, khỉ họ hàng gần: pH ≥ 3.','→ Axit dạ dày người mạnh hơn khoảng 10–30 lần.']],
  [10.2,15,['Kền kền lưng trắng, loài ăn xác: pH ≈ 1,2.','Axit mạnh để diệt vi khuẩn trong thịt, nhất là thịt để lâu.']]]);
 const X=p=>80+(p-1)*120; // pH 1..6 → x
 const axis=el('path',{class:'s',d:`M${X(1)} 250H${X(6)}`,pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1});
 const ticks=el('g',{opacity:0});for(let p=1;p<=6;p++){el('path',{class:'s',d:`M${X(p)} 245V255`},ticks);el('text',{class:'lb',x:X(p),y:274,'text-anchor':'middle'},ticks,'pH '+p)}
 el('text',{class:'lb',x:X(1),y:296},ticks,'← chua hơn');el('text',{class:'lb',x:X(6),y:296,'text-anchor':'end'},ticks,'ít chua hơn →');
 // ×10 arcs between integers
 const arcs=[1,2].map(i=>{const g=el('g',{opacity:0});el('path',{class:'s d',d:`M${X(i+1)} 240Q${X(i+0.5)} 205 ${X(i)} 240`},g);el('text',{class:'gd',x:X(i+0.5),y:214,'text-anchor':'middle'},g,'×10 axit');return g});
 const mark=(pA,pB,name,sub,y,cls)=>{const g=el('g',{opacity:0});
  if(pB>pA){el('rect',{x:X(pA),y:y-5,width:X(pB)-X(pA),height:10,class:cls||'fillw'},g)}else el('circle',{cx:X(pA),cy:y,r:5,class:cls||'fillw'},g);
  el('path',{class:'s d',d:`M${X((pA+pB)/2)} ${y+30}V244`,opacity:.5},g);
  el('text',{class:'nm',x:X((pA+pB)/2),y:y-14,'text-anchor':'middle'},g,name);el('text',{class:'lb',x:X((pA+pB)/2),y:y-28+0,'text-anchor':'middle'},g,'');
  el('text',{class:'gd',x:X((pA+pB)/2),y:y+22,'text-anchor':'middle'},g,sub);return g};
 const lemon=mark(2,2,'nước chanh','pH ≈ 2',330,'filld');
 lemon.querySelector('path').setAttribute('d',`M${X(2)} 324V256`);
 const human=mark(1.5,2,'người','pH 1,5–2',150);
 const ape=mark(3,4,'vượn, khỉ','pH ≥ 3',150);
 const vul=mark(1.2,1.2,'kền kền lưng trắng','pH ≈ 1,2',110,'fillg');
 const gap=el('g',{opacity:0});el('path',{class:'s',d:`M${X(2)} 178H${X(3)}M${X(2)} 172V184M${X(3)} 172V184`},gap);el('text',{class:'gdb',x:X(2.5),y:196,'text-anchor':'middle'},gap,'10–30×');
 return t=>{cap(t);axis.setAttribute('stroke-dashoffset',1-o3(seg(t,0.2,1.2)));op(ticks,seg(t,0.8,1.2));
  op(arcs[0],seg(t,2.0,2.4));op(arcs[1],seg(t,2.6,3.0));op(lemon,seg(t,3.4,3.8));
  op(human,seg(t,5.0,5.4));op(ape,seg(t,6.0,6.4));op(gap,seg(t,7.2,7.6));op(vul,seg(t,10.6,11.0));
  arcs.forEach(a=>op(a,a.getAttribute('opacity')*(1-seg(t,4.6,5.0))))}}});

/* 2 ─ ruột */
SC['gut']=({title:'Hệ tiêu hóa · đoạn nào tiêu hóa gì',H:460,L:15,build(el,svg){
 const cap=captions(el,svg,[
  [0,5.2,['Mỗi đoạn của hệ tiêu hóa xử lý một loại thức ăn khác nhau.','']],
  [5.2,10.4,['Tỷ lệ trong toàn bộ hệ tiêu hóa:','vượn: ruột già > 45%. Người: ruột non ≈ 60%, ruột già 17–25%.']],
  [10.4,15,['Bộ não người dùng ≈ 1/5 năng lượng cơ thể.','Giả thuyết mô tốn kém: ruột ngắn lại, nhường năng lượng cho não.']]]);
 // legend with functions
 const F=[['filld','dạ dày','axit + enzyme pepsin phân giải đạm; axit diệt khuẩn'],['fillw','ruột non','tiêu hóa, hấp thu đạm, mỡ, tinh bột'],['fillg','ruột già','vi khuẩn lên men chất xơ (lá, cỏ); hấp thu nước']];
 const leg=F.map(([c,n,d],i)=>{const g=el('g',{opacity:0});el('rect',{x:36,y:82+i*26,width:14,height:14,class:c},g);el('text',{class:'nm',x:58,y:94+i*26},g,n);el('text',{class:'lb',x:130,y:94+i*26},g,d);return g});
 const BX=170,BW=480,rows=[{y:210,n:'vượn'},{y:320,n:'người'}];
 rows.forEach(r=>{el('text',{class:'nm',x:BX-16,y:r.y+22,'text-anchor':'end'},null,r.n);el('rect',{class:'s',x:BX,y:r.y,width:BW,height:34,opacity:.35})});
 const bar=(y,x0,cls)=>el('rect',{x:BX+x0*BW,y,width:0,height:34,class:cls});
 const apeR=bar(210,0,'filld'),ape=bar(210,0.55,'fillg');
 const hR=bar(320,0,'filld'),hSI=bar(320,0.19,'fillw'),hLI=bar(320,0.79,'fillg');
 const lab=(x,y,txt,cls)=>el('text',{class:cls||'lb',x,y,'text-anchor':'middle',opacity:0},null,txt);
 const l1=lab(BX+0.775*BW,200,'ruột già > 45%','gd'),l1b=lab(BX+0.275*BW,200,'dạ dày, ruột non, phần khác');
 const l4=lab(BX+0.095*BW,372,'dạ dày, phần khác'),l2=lab(BX+0.49*BW,372,'ruột non ≈ 60%','nm'),l3=lab(BX+0.895*BW,372,'ruột già 17–25%','gd');
 const grow=(e,w,p)=>e.setAttribute('width',w*BW*o3(p));
 return t=>{cap(t);leg.forEach((g,i)=>op(g,seg(t,0.8+i*1.2,1.2+i*1.2)));
  grow(apeR,0.55,seg(t,5.6,6.2));grow(ape,0.45,seg(t,6.2,7.0));op(l1,seg(t,6.8,7.1));op(l1b,seg(t,6.0,6.3));
  grow(hR,0.19,seg(t,7.6,8.0));grow(hSI,0.6,seg(t,8.0,8.8));grow(hLI,0.21,seg(t,8.8,9.4));op(l4,seg(t,7.9,8.2));op(l2,seg(t,8.6,8.9));op(l3,seg(t,9.3,9.6))}}});

/* 3 ─ cú ném */
SC['throw']=({title:'Thợ săn · vai tích năng lượng như máy bắn đá',H:420,L:13,build(el,svg){
 const cap=captions(el,svg,[
  [0,4.4,['Vung tay ra sau: gân, dây chằng quanh vai bị kéo căng,','tích năng lượng đàn hồi.']],
  [4.4,8.6,['Nhả ra khi ném: ≈ 1/2 lực cú ném đến từ năng lượng đàn hồi.','Ném là động tác nhanh nhất cơ thể người làm được.']],
  [8.6,13,['Eo, vai, cánh tay đổi để ném xuất hiện cùng lúc, ≈ 2 triệu năm trước ở Homo erectus.','Chỉ con người có cấu trúc vai này. Tinh tinh ném được nhưng chậm, yếu, kém chính xác.']]]);
 const g=el('g',{transform:'translate(150,0)'});
 const head=el('circle',{class:'s',cx:0,cy:150,r:16},g);
 const body=el('path',{class:'s',d:'M0 166V270M0 270L-22 340M0 270L24 340'},g);
 const armF=el('path',{class:'s'},g),armT=el('path',{class:'s'},g),spring=el('path',{class:'s',stroke:'#c9a46a'},g);
 const sLab=el('g',{opacity:0},g);el('text',{class:'gd',x:-130,y:290},sLab,'gân, dây chằng vai');el('text',{class:'gd',x:-130,y:304},sLab,'kéo căng');el('path',{class:'s d',d:'M-60 280L-20 186',opacity:.5},sLab);
 const rock=el('circle',{r:5,class:'fillw'});const path=el('path',{class:'s d',opacity:0,d:'M196 150Q420 40 650 260'});
 const target=el('g',{opacity:0});el('circle',{class:'s',cx:650,cy:272,r:12},target);el('text',{class:'lb',x:650,y:300,'text-anchor':'middle'},target,'con mồi');
 const half=el('g',{opacity:0});el('text',{class:'gdb',x:420,y:190},half,'≈ 50% lực');el('text',{class:'lb',x:420,y:206},half,'từ năng lượng đàn hồi');
 const era=el('g',{opacity:0},g);[['eo','M-14 262H14'],['vai','M-26 180H26'],['cánh tay','M30 200H60']].forEach(([n,d],i)=>{el('path',{class:'s',d,stroke:'#c9a46a'},era)});
 el('text',{class:'gd',x:20,y:266},era,'eo');el('text',{class:'gd',x:30,y:176},era,'vai');el('text',{class:'gd',x:66,y:204},era,'cánh tay');el('text',{class:'nm',x:-120,y:380},era,'Homo erectus · ≈ 2 triệu năm trước');
 const SH=[0,180];
 return t=>{cap(t);
  // arm angle: cock back 0.6→3.0, release 4.6→4.9, follow 4.9→5.6
  const back=io(seg(t,0.8,3.0)),rel=seg(t,4.6,4.85),fol=o3(seg(t,4.85,5.6));
  let a=lerp(-0.4,-2.6,back);if(rel>0)a=lerp(-2.6,-0.2,rel*rel);if(fol>0)a=lerp(-0.2,0.6,fol);if(t>7)a=lerp(0.6,-0.4,seg(t,7,8));
  const ex=SH[0]+Math.cos(a)*44,ey=SH[1]+Math.sin(a)*44,hx=ex+Math.cos(a-0.5)*40,hy=ey+Math.sin(a-0.5)*40;
  armT.setAttribute('d',`M0 ${SH[1]}L${ex} ${ey}L${hx} ${hy}`);armF.setAttribute('d','M0 180L-30 220L-20 255');
  // spring at shoulder: coil stretched with back
  const st=back*(1-rel);let d='M-4 178';for(let k=1;k<=6;k++){d+=`L${-4-k*(4+st*4)} ${178+(k%2?-6:6)}`}spring.setAttribute('d',d);spring.setAttribute('opacity',0.3+0.7*st);
  op(sLab,seg(t,2.0,2.4)*(1-seg(t,4.6,4.9)));
  // rock in hand then flies
  const fl=seg(t,4.8,5.9);if(fl<=0){rock.setAttribute('cx',150+hx);rock.setAttribute('cy',hy)}
  else{const u=fl,x=lerp(196,650,u),y=(1-u)*(1-u)*150+2*(1-u)*u*40+u*u*260;rock.setAttribute('cx',x);rock.setAttribute('cy',y)}
  op(rock,fl>=1?0:1);op(path,seg(t,4.8,5.2)*(1-seg(t,8.4,8.8)));op(target,seg(t,4.4,4.8));op(half,seg(t,5.6,6.0)*(1-seg(t,8.4,8.8)));op(era,seg(t,9.0,9.5))}}});

/* 4 ─ chạy bền */
SC['run']=({title:'Thợ săn · chạy bền, giải nhiệt bằng mồ hôi',H:420,L:16,build(el,svg){
 const cap=captions(el,svg,[
  [0,5.4,['Linh dương: chạy nước rút nhanh, tản nhiệt bằng thở hổn hển,','phải dừng lại khi thân nhiệt quá cao.']],
  [5.4,10.8,['Người: 2–4 triệu tuyến mồ hôi, da gần như không lông. Tiết tối đa 2–4 lít/giờ;','mỗi 1 kg mồ hôi bay hơi lấy đi ≈ 580 kcal nhiệt, tản nhiệt ngay khi đang chạy.']],
  [10.8,16,['Gân Achilles đàn hồi, dây chằng gáy giữ đầu ổn định.','Lặp nhiều lần, con mồi kiệt sức vì quá nhiệt.']]]);
 const X0=60,X1=680;el('path',{class:'s dim',d:`M${X0} 190H${X1}M${X0} 290H${X1}`});
 el('text',{class:'nm',x:X0,y:180},null,'linh dương');el('text',{class:'nm',x:X0,y:280},null,'người');
 const an=el('circle',{r:6,class:'fillg'}),hu=el('circle',{r:6,class:'fillw'});
 // heat bars
 const bar=(y,n)=>{el('text',{class:'lb',x:X0,y:y+12},null,n);el('rect',{class:'s',x:X0+90,y,width:160,height:12,opacity:.4});return el('rect',{x:X0+90,y,width:0,height:12})};
 const ha=bar(206,'thân nhiệt'),hh=bar(306,'thân nhiệt');ha.setAttribute('class','fillg');hh.setAttribute('class','fillw');
 const lim=el('g');el('path',{class:'s d',d:`M${X0+226} 200V224M${X0+226} 300V324`,stroke:'#c9a46a'},lim);el('text',{class:'gd',x:X0+258,y:216},lim,'ngưỡng quá nhiệt');
 const stop=el('text',{class:'gd',x:0,y:174,'text-anchor':'middle',opacity:0},null,'dừng thở hổn hển');
 const drops=[...Array(3)].map(()=>el('path',{class:'s',d:'M0 0l-3 6a3 3 0 0 0 6 0z',opacity:0}));
 const down=el('text',{class:'gdb',x:0,y:170,'text-anchor':'middle',opacity:0},null,'kiệt sức');
 // antelope: sprint/rest cycles; human steady
 const cyc=[[0.6,1.8],[3.6,4.8],[7.2,8.4]];
 function antX(t){let x=X0+120,heat=0.1,resting=false;
  for(const [a,b] of cyc){if(t>=a){const p=seg(t,a,b);x+=200*o3(p)*(1-0)}}
  const run=cyc.filter(([a,b])=>t>a&&t<b).length;
  let h=0.15;cyc.forEach(([a,b],i)=>{const up=seg(t,a,b),dn=seg(t,b+0.2,b+1.6);h+=0.72*up-0.6*dn;});
  if(t>11)h=Math.max(h,0.86);return {x:Math.min(x,X1-20),h:Math.max(0.1,Math.min(0.9,h)),run}}
 return t=>{cap(t);const A=antX(t);let hx=X0+20+((X1-80)-(X0+20))*seg(t,0.6,11.0);
  if(t>11.0)hx=X1-80;an.setAttribute('cx',A.x);an.setAttribute('cy',190);hu.setAttribute('cx',hx);hu.setAttribute('cy',290+Math.abs(Math.sin(t*10))*-3);
  ha.setAttribute('width',160*A.h);hh.setAttribute('width',160*(0.15+0.25*seg(t,0.6,3)));
  const resting=!A.run&&t>1.8&&t<11;stop.setAttribute('x',A.x);op(stop,resting&&t<10.6?1:0);
  drops.forEach((d,i)=>{const p=((t*1.4+i*0.33)%1);d.setAttribute('transform',`translate(${hx-10+i*8},${270+p*14})`);op(d,t>1&&t<11?1-p:0)});
  const fall=seg(t,11.4,12.0);if(fall>0){an.setAttribute('cy',190+6*fall);an.setAttribute('r',6-1*fall)}else an.setAttribute('r',6);
  down.setAttribute('x',A.x);op(down,seg(t,12.0,12.4));
  if(t>11.4)hu.setAttribute('cx',lerp(X1-80,A.x-20,o3(seg(t,11.4,13.0))))}}});

/* 6 ─ sán dây */
SC['taenia']=({title:'Thợ săn · đường lây của sán dây Taenia',H:420,L:14,build(el,svg){
 const cap=captions(el,svg,[
  [0,4.8,['Sán bò, sán heo, sán châu Á (chi Taenia): chỉ trưởng thành','trong ruột người. Lây qua thịt sống hoặc chưa chín.']],
  [4.8,9.6,['Cây phả hệ: sán nhảy từ linh cẩu, sư tử sang tổ tiên loài người','ở châu Phi, trước khi Homo sapiens xuất hiện (cùng ăn một con mồi).']],
  [9.6,14,['Sau đó con người lây ngược sán sang bò, heo,','khi chăn nuôi bắt đầu ≈ 10.000 năm trước.']]]);
 const N=[{x:130,y:250,n:'linh cẩu, sư tử',s:'vật chủ cuối ban đầu'},{x:360,y:160,n:'tổ tiên loài người',s:'châu Phi, trước H. sapiens'},{x:590,y:250,n:'bò, heo',s:'≈ 10.000 năm trước'}];
 const prey=el('g',{opacity:0});el('circle',{class:'s',cx:245,cy:330,r:7},prey);el('text',{class:'lb',x:245,y:356,'text-anchor':'middle'},prey,'con mồi chung');
 el('path',{class:'s d',d:'M150 268L238 326M340 178L250 322',opacity:.5},prey);
 const nodes=N.map((n,i)=>{const g=el('g',{opacity:0});el('circle',{class:'s',cx:n.x,cy:n.y,r:22},g);const yy=i===1?n.y-50:n.y+44;el('text',{class:'nm',x:n.x,y:yy,'text-anchor':'middle'},g,n.n);el('text',{class:'lb',x:n.x,y:yy+16,'text-anchor':'middle'},g,n.s);return g});
 const a1=el('path',{class:'s',d:'M152 236Q240 150 338 160',stroke:'#c9a46a',pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1});
 const a2=el('path',{class:'s',d:'M382 160Q480 150 568 236',stroke:'#c9a46a',pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1});
 const worm=el('path',{class:'s',stroke:'#c9a46a','stroke-width':2.2});
 const gut=el('g',{opacity:0});
 return t=>{cap(t);op(nodes[1],seg(t,0.4,0.8));op(gut,seg(t,1.2,1.6));
  op(nodes[0],seg(t,5.0,5.4));op(prey,seg(t,5.6,6.0));a1.setAttribute('stroke-dashoffset',1-o3(seg(t,6.4,7.6)));
  op(nodes[2],seg(t,9.8,10.2));a2.setAttribute('stroke-dashoffset',1-o3(seg(t,10.4,11.6)));
  // wiggling worm in the human node
  let d='';for(let k=0;k<=10;k++){const x=348+k*2.4,y=160+Math.sin(t*6+k*0.9)*3;d+=(k?'L':'M')+x+' '+y}worm.setAttribute('d',d);op(worm,seg(t,0.6,1.0))}}});

/* 7 ─ hấp thu */
SC['absorb']=({title:'Dưỡng chất · tỷ lệ hấp thu',H:440,L:14,build(el,svg){
 const cap=captions(el,svg,[[0,14,['Tỷ lệ cơ thể hấp thu được (%), cùng một dưỡng chất,','nguồn động vật so với nguồn thực vật.']]]);
 const X0=250,SC=4.0; // 1% = 4px
 el('path',{class:'s dim',d:`M${X0} 96V400`});[0,25,50,75,100].forEach(v=>{el('path',{class:'s dim',d:`M${X0+v*SC} 400V406`});el('text',{class:'lb',x:X0+v*SC,y:422,'text-anchor':'middle'},null,v+'%')});
 const R=[
  {g:'Sắt (cả khẩu phần)',a:[14,18,'có đồ động vật'],p:[5,12,'thuần thực vật']},
  {g:'Canxi',a:[27.6,27.6,'sữa'],p:[5.1,5.1,'rau bina']},
  {g:'Vitamin A',a:[75,100,'retinol: sữa, trứng, gan'],p:[10,30,'beta-carotene: rau củ']}];
 const rows=R.map((r,i)=>{const y=110+i*100,g={};el('text',{class:'nm',x:36,y:y+12},null,r.g);
  const mkb=(yy,v,cls,lab)=>{const lo=el('rect',{x:X0,y:yy,height:14,width:0,class:cls}),hi=el('rect',{x:X0,y:yy,height:14,width:0,class:cls,opacity:.4});
   const tx=el('text',{class:'lb',x:36,y:yy+11,opacity:0},null,lab);const val=el('text',{class:cls==='fillg'?'gd':'w',x:0,y:yy+11,'font-size':12,opacity:0},null,v[0]===v[1]?(v[0]+'%').replace('.',','):v[0]+'–'+v[1]+'%');return {lo,hi,tx,val,v}};
  g.a=mkb(y+22,r.a,'fillg',r.a[2]);g.p=mkb(y+44,r.p,'fillw',r.p[2]);return g});
 const lg=el('g');el('rect',{x:470,y:78,width:12,height:12,class:'fillg'},lg);el('text',{class:'lb',x:488,y:88},lg,'nguồn động vật');el('rect',{x:590,y:78,width:12,height:12,class:'fillw'},lg);el('text',{class:'lb',x:608,y:88},lg,'thực vật');
 return t=>{cap(t);rows.forEach((g,i)=>{[g.a,g.p].forEach((b,k)=>{const p=o3(seg(t,1+i*3.2+k*0.8,1.9+i*3.2+k*0.8));
  b.lo.setAttribute('width',b.v[0]*SC*p);b.hi.setAttribute('width',b.v[1]*SC*p);op(b.tx,seg(t,0.8+i*3.2+k*0.8,1.1+i*3.2+k*0.8));
  b.val.setAttribute('x',X0+b.v[1]*SC*p+8);op(b.val,seg(t,1.8+i*3.2+k*0.8,2.1+i*3.2+k*0.8))})})}}});

SC['n15']=({title:'Xương · đồng vị nitơ trong collagen',H:470,L:19,build(el,svg){
 const L=19,hop=(p,x0,y0,x1,y1,h)=>[x0+(x1-x0)*p,y0+(y1-y0)*p-h*Math.sin(Math.PI*p)];
 const LG=el('g'),AX=el('g'),STP=el('g'),LBS=el('g'),DOTS=el('g'),FXG=el('g');
 const cap=captions(el,svg,[
 [0.0,4.0,['δ¹⁵N: tỷ lệ ¹⁵N/¹⁴N trong collagen xương, tính bằng ‰ (phần nghìn).','Tăng 3‰ nghĩa là tỷ lệ ¹⁵N/¹⁴N cao hơn 0,3%.']],
 [4.0,8.6,['Mỗi bậc trong chuỗi thức ăn, δ¹⁵N cộng thêm 3–4‰ so với thức ăn:','cơ thể thải ¹⁴N (nhẹ) qua nước tiểu nhiều hơn ¹⁵N (nặng).']],
 [8.6,12.4,['Gấu hang có răng nanh lớn,','nhưng δ¹⁵N chỉ ngang thú ăn cỏ: chủ yếu ăn thực vật.']],
 [12.4,16.2,['Neanderthal (120.000–37.000 năm trước):','δ¹⁵N ngang hoặc cao hơn thú ăn thịt lớn cùng vùng.']],
 [16.2,L,['Kết luận: đạm trong khẩu phần Neanderthal','chủ yếu đến từ động vật.']]]);
// ---- legend
el('circle',{cx:478,cy:94,r:3.5,class:'s'},LG);el('text',{class:'lb',x:488,y:98},LG,'¹⁴N nhẹ: bị thải ra nhiều hơn');
el('circle',{cx:478,cy:112,r:3.5,fill:'#fff'},LG);el('text',{class:'lb',x:488,y:116},LG,'¹⁵N nặng: tích lại trong mô');
// ---- axis
const axis=el('path',{class:'s',d:'M110 430V138M105 146L110 136L115 146',pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1},AX);
el('text',{class:'lb',x:120,y:142},AX,'δ¹⁵N, so với thực vật');
// ---- steps
const ST=[{x:130,w:170,y:390},{x:300,w:170,y:315},{x:470,w:210,y:240}];
let d=`M110 ${ST[0].y}`;ST.forEach(s=>{d+=`H${s.x}V${s.y}H${s.x+s.w}`});
const stepPath=el('path',{class:'s',d:d+'V430',pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1},STP);
const SL=[['Bậc 1 · thực vật','cỏ, lá, hạt'],['Bậc 2 · thú ăn cỏ','linh dương, ngựa'],['Bậc 3 · thú ăn thịt','sư tử, linh cẩu']];
const lbG=ST.map((s,i)=>{const g=el('g',{opacity:0},LBS);el('text',{class:'lb',x:s.x+14,y:s.y+20},g,'<tspan fill="#fff">'+SL[i][0]+'</tspan>');el('text',{class:'lb',x:s.x+14,y:s.y+36},g,SL[i][1]);return g});
const TK=['0 (mốc)','+3–4‰','+6–8‰'];
const ticks=ST.map((st,i)=>{const g=el('g',{opacity:0},LBS);el('path',{class:'s d',d:`M110 ${st.y}H${st.x}`,opacity:.6},g);el('text',{class:i?'gd':'lb',x:100,y:st.y+4,'text-anchor':'end'},g,TK[i]);return g});
const plus=[1,2].map(i=>{const g=el('g',{opacity:0},LBS);el('text',{class:'gd',x:ST[i].x-6,y:(ST[i-1].y+ST[i].y)/2+4,'text-anchor':'end'},g,'+3–4‰');return g});
// ---- actors
const P0=[ST[0].x+120,ST[0].y-6],P1=[ST[1].x+70,ST[1].y-6],P2=[ST[2].x+110,ST[2].y-6];
const plant=el('circle',{r:5,fill:'#fff',opacity:0},DOTS),herb=el('circle',{r:5,fill:'#fff',opacity:0},DOTS),carn=el('circle',{r:5,fill:'#fff',opacity:0},DOTS);
const out=[...Array(8)].map(()=>el('circle',{r:3,class:'s',opacity:0},FXG));
const bear=el('g',{opacity:0},DOTS);el('circle',{r:7,fill:'#fff'},bear);el('path',{d:'M-4 5l1.6 6l1.6-6M0.8 5l1.6 6l1.6-6',fill:'#fff'},bear);
const bearLb=el('g',{opacity:0},LBS);el('text',{class:'nm',x:0,y:0},bearLb,'gấu hang');el('text',{class:'lb',x:0,y:14},bearLb,'răng nanh lớn');el('text',{class:'gd',x:0,y:28},bearLb,'δ¹⁵N ≈ +3–4‰');
const nea=el('circle',{r:6,fill:'#fff',opacity:0},DOTS);
const badge=(txt)=>{const g=el('g',{opacity:0},LBS);el('text',{class:'gd','text-anchor':'end'},g,txt);return g};
const bH=badge('≈ +3–4‰'),bC=badge('≈ +6–8‰'),bB=badge('≈ +3–4‰'),bN=badge('≥ +6–8‰');
const pos=(g,x,y,o)=>{g.setAttribute('transform',`translate(${x},${y})`);g.setAttribute('opacity',o)};
const neaLb=el('g',{opacity:0},LBS);el('text',{class:'nm',x:0,y:0,'text-anchor':'middle'},neaLb,'Neanderthal');
const range=el('g',{opacity:0},FXG);el('path',{class:'s',d:`M${P2[0]+40} ${ST[2].y-2}V${ST[2].y-46}M${P2[0]+35} ${ST[2].y-46}H${P2[0]+45}M${P2[0]+35} ${ST[2].y-2}H${P2[0]+45}`},range);
el('text',{class:'lb',x:P2[0]+50,y:ST[2].y-30},range,'đo được');el('text',{class:'gd',x:P2[0]+50,y:ST[2].y-14},range,'≥ +6–8‰');
const ring=el('circle',{class:'s',r:10,opacity:0},FXG),orbit=el('circle',{r:2.2,fill:'#fff',opacity:0},FXG);
// excretion puff: hollow 14N dots leave downward-left after a hop lands
function excrete(t,a,x,y,k0){for(let k=0;k<4;k++){const c=out[k0+k],p=seg(t,a+k*0.08,a+0.9+k*0.08);if(p<=0||p>=1)continue;
 const ang=-Math.PI*0.62-k*0.16;c.setAttribute('cx',x+Math.cos(ang)*(8+30*o3(p)));c.setAttribute('cy',y+Math.sin(ang)*(8+30*o3(p))-10*p*p);c.setAttribute('opacity',1-p)}}
return function(t){
 cap(t);
 LG.setAttribute('opacity',seg(t,4.2,4.6)*(1-seg(t,L-0.6,L)));
 axis.setAttribute('stroke-dashoffset',1-o3(seg(t,0.2,1.2)));stepPath.setAttribute('stroke-dashoffset',1-o3(seg(t,0.5,1.8)));
 AX.querySelectorAll('text').forEach(e=>e.setAttribute('opacity',seg(t,1.0,1.4)));
 lbG.forEach((g,i)=>g.setAttribute('opacity',seg(t,1.6+i*0.3,2.0+i*0.3)));ticks[0].setAttribute('opacity',seg(t,2.2,2.5));ticks[1].setAttribute('opacity',seg(t,5.3,5.6));ticks[2].setAttribute('opacity',seg(t,7.1,7.4));
 out.forEach(c=>c.setAttribute('opacity',0));
 // plant -> herbivore -> carnivore
 plant.setAttribute('cx',P0[0]);plant.setAttribute('cy',P0[1]);plant.setAttribute('opacity',seg(t,2.2,2.5));
 let p=io(seg(t,4.6,5.3)),[x,y]=hop(p,P0[0],P0[1],P1[0],P1[1],46);herb.setAttribute('cx',x);herb.setAttribute('cy',y);herb.setAttribute('opacity',seg(t,4.4,4.6));
 excrete(t,5.3,P1[0],P1[1],0);pos(bH,P1[0]-12,P1[1]-6,seg(t,5.4,5.7));
 p=io(seg(t,6.4,7.1));[x,y]=hop(p,P1[0],P1[1],P2[0],P2[1],46);carn.setAttribute('cx',x);carn.setAttribute('cy',y);carn.setAttribute('opacity',seg(t,6.2,6.4));
 excrete(t,7.1,P2[0],P2[1],4);pos(bC,P2[0]-12,P2[1]-6,seg(t,7.2,7.5));
 // cave bear: falls toward bậc 3, then drops to bậc 2
 const bx0=P2[0]+60,by0=150,bf=seg(t,8.9,9.4),bs=io(seg(t,10.2,11.0));
 let bx=bx0,by=by0+(ST[2].y-13-by0)*bf*bf;
 if(t>9.4){bx=bx0+(P1[0]+62-bx0)*bs;by=ST[2].y-13+(ST[1].y-13-(ST[2].y-13))*bs-26*Math.sin(Math.PI*bs)}
 if(t>9.4&&t<10.2)bx+=Math.sin(t*70)*1.2;
 bear.setAttribute('transform',`translate(${bx},${by})`);bear.setAttribute('opacity',seg(t,8.8,8.9));
 bearLb.setAttribute('transform',`translate(${bx-6},${by+33})`);bearLb.setAttribute('opacity',seg(t,9.4,9.7));
 // Neanderthal climbs from bậc 1 to bậc 3, then up into the measured range
 const Q=[[ST[0].x+40,ST[0].y-7],[ST[1].x+40,ST[1].y-7],[ST[2].x+40,ST[2].y-7]];let nx=Q[0][0],ny=Q[0][1];
 [[12.9,13.5],[13.5,14.1]].forEach(([a,b],k)=>{const q=io(seg(t,a,b));if(q>0)[nx,ny]=hop(q,Q[k][0],Q[k][1],Q[k+1][0],Q[k+1][1],40)});
 const up=o3(seg(t,14.4,15.0));if(up>0){nx=Q[2][0]+(P2[0]+40-Q[2][0])*up;ny=Q[2][1]-30*up}
 nea.setAttribute('cx',nx);nea.setAttribute('cy',ny);nea.setAttribute('opacity',seg(t,12.6,12.9));
 neaLb.setAttribute('transform',`translate(${nx},${ny-14})`);neaLb.setAttribute('opacity',seg(t,12.7,13.0));
 range.setAttribute('opacity',seg(t,14.6,15.0));
 const r=seg(t,15.0,16.0);ring.setAttribute('cx',nx);ring.setAttribute('cy',ny);ring.setAttribute('r',8+26*o3(r));ring.setAttribute('opacity',r>0&&r<1?1-r:0);
 const oa=(t-15)*5;orbit.setAttribute('cx',nx+Math.cos(oa)*15);orbit.setAttribute('cy',ny+Math.sin(oa)*15);orbit.setAttribute('opacity',seg(t,15,15.2)*(1-seg(t,L-0.8,L-0.4)));
}
}});

const live=[];
function mfFig(b){
 const sc=SC[b.fig];const fig=document.createElement('figure');fig.className='mf';
 const cap=document.createElement('div');cap.className='mf-cap';fig.appendChild(cap);
 const sw=document.createElement('div');sw.className='mf-sw';fig.appendChild(sw);
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 68 720 '+(sc.H-68));svg.setAttribute('role','img');svg.setAttribute('aria-label',sc.title);sw.appendChild(svg);
 const fc=document.createElement('figcaption');fc.className='mf-t';fc.textContent='Hình '+b.n+'. '+sc.title;fig.appendChild(fc);
 CAPEL=cap;const el=(t,a,p,txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);if(txt!=null)e.innerHTML=txt;return e};
 const f=sc.build(el,svg);f(0);const o={fig,f,L:sc.L,on:false,t0:0};live.push(o);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!o.on){o.on=true;o.t0=performance.now()}else if(!e.isIntersecting)o.on=false}),{threshold:.3}).observe(fig);
 else o.on=true;
 return fig}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function loop(){for(let i=live.length-1;i>=0;i--){const o=live[i];if(!o.fig.isConnected){live.splice(i,1);continue}
 if(o.on){let t=((performance.now()-o.t0)/1000)%o.L;if(still)t=o.L-1;o.f(t);o.fig.querySelector('.mf-sw').style.opacity=1-seg(t,o.L-0.4,o.L)}}requestAnimationFrame(loop)})();
window.mfFig=mfFig;window._mfLive=live;
})();
