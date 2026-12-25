import{R,P,C,arch,man}from'./lib.js';
const mk=f=>()=>{const[g,t,c,top,fs]=f();return{g,t,c,top,fs}};let s=77;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
export const S={
'campus-france-interview':mk(()=>{let g='';g+=R(0,0,1200,675,'#e8674f');g+=C(790,322,205,'#f8c98a')+C(790,322,160,'#fbdcaa');
  const N='#1b2f63',M='#3a3f80',L='#8a4a72',W='#fbeed6';
  const roofs=(y,c,s,win)=>{let x=-20,k='';while(x<1220){const w=70+rnd()*70,h=40+rnd()*s;k+=P(`M${x} 675V${y-h+26}L${x+12} ${y-h}H${x+w-12}L${x+w} ${y-h+26}V675Z`,c);k+=R(x+w*.3,y-h-24,18,26,c)+R(x+w*.3+2,y-h-31,4,9,c)+R(x+w*.3+11,y-h-31,4,9,c);if(win)for(let i=0;i<Math.floor(w/26)-0;i++)if(rnd()>.45)k+=R(x+12+i*24,y-h+38+Math.floor(rnd()*2)*30,9,15,win,1.5);x+=w}return k};
  g+=roofs(452,L,54);
  // university dome
  const cx=880;g+=R(cx-118,398,236,190,M)+P(`M${cx-134} 402L${cx} 340L${cx+134} 402Z`,M);g+=R(cx-70,268,140,84,M)+R(cx-80,262,160,10,'#50569c');for(let i=0;i<6;i++)g+=arch(cx-62+i*21.4,284,12,50,'#f8c98a');
  g+=P(`M${cx-74} 262C${cx-74} 188 ${cx-34} 150 ${cx} 144C${cx+34} 150 ${cx+74} 188 ${cx+74} 262Z`,'#4a5aa8')+P(`M${cx} 144C${cx+34} 150 ${cx+74} 188 ${cx+74} 262H${cx+36}C${cx+38} 200 ${cx+20} 160 ${cx} 144Z`,M);g+=R(cx-15,112,30,34,'#50569c')+arch(cx-6,120,12,26,'#f8c98a')+P(`M${cx-18} 113Q${cx} 78 ${cx+18} 113Z`,'#4a5aa8')+R(cx-1.8,66,3.6,26,'#f8c98a');
  for(let i=0;i<6;i++)g+=R(cx-98+i*36,414,16,120,'#50569c');g+=C(cx,377,13,'#f8c98a');
  g+=roofs(560,N,46,'#f8c56a');
  // quay
  g+=R(0,582,1200,93,'#101d42')+R(0,578,1200,8,'#2b417f');
  for(const x of[560,1090]){g+=R(x-2.5,470,5,112,'#101d42')+R(x-8,572,16,10,'#101d42')+P(`M${x-9} 446H${x+9}L${x+6} 470H${x-6}Z`,'#fbdc8f')+P(`M${x-12} 447Q${x} 432 ${x+12} 447Z`,'#101d42')+C(x,458,26,'#fbdc8f','opacity=".18"')}
  // student with suitcase
  g+=`<path d="M628 566L604 618" stroke="${W}" stroke-width="4"/>`+R(572,614,46,40,'#f0a92e',6)+R(584,614,3,40,'#c47f12')+R(603,614,3,40,'#c47f12')+C(580,656,4.5,W)+C(610,656,4.5,W);
  g+=man(650,656,150,W,'#5673c4',1,{skin:'#6b412c',bag:0,scarf:'#d23f31'})+R(618,536,26,44,'#1c8a7c',9);
  return[g,'L’entretien\nCampus France','#fff6e4',172,69]}),
'nurse-foreign-diploma':mk(()=>{let g='';g+='<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2b46"/><stop offset=".85" stop-color="#22607f"/></linearGradient>'+R(0,0,1200,675,'url(#sk)');g+=C(1050,120,54,'#fbe9c4')+C(1072,106,48,'#113250');
  const W='#f4efe2',B='#c94d3a',D='#a83b2c',Y='#ffd27a',N='#0c2339';
  g+=P('M0 540L90 430L170 500L280 380L400 520L520 440L640 560H0Z','#184a68');
  // brick hospital
  g+=R(620,250,400,310,B)+R(960,250,60,310,D)+R(608,240,424,16,W)+R(760,176,120,66,B)+R(752,168,136,12,W);
  g+=R(806,188,28,42,'#1d9a84',3)+R(799,195,42,28,'#1d9a84',3)+R(815,192,10,34,'#fff')+R(803,204,34,10,'#fff');
  for(let r=0;r<4;r++)for(let i=0;i<8;i++){if(r===3&&(i>2&&i<5))continue;const x=642+i*46,y=276+r*68,on=rnd()>.34;g+=R(x,y,28,42,on?Y:N,2)+R(x+12.7,y,2.6,42,on?'#e0a94c':'#1b3b57')+R(x-3,y+42,34,5,W)}
  g+=R(776,478,92,82,N)+R(782,486,38,74,Y)+R(824,486,38,74,Y)+R(762,466,120,13,W,2);
  // snow roofs and ground
  g+=P('M604 240Q700 226 752 236V240Z','#fff')+P('M888 240Q980 224 1036 240Z','#fff')+P('M750 168Q820 154 890 168Z','#fff');
  const fir=(x,y,h)=>{let k=R(x-5,y-16,10,18,'#3b2a2a');for(let i=0;i<4;i++){const w=h*(.42-.075*i),yy=y-14-i*h*.21;k+=P(`M${x-w} ${yy}L${x} ${yy-h*.36}L${x+w} ${yy}Q${x} ${yy-9} ${x-w} ${yy}Z`,i%2?'#1c6d62':'#175a55');k+=P(`M${x-w*.52} ${yy-h*.172}L${x} ${yy-h*.36}L${x+w*.4} ${yy-h*.215}Q${x+w*.1} ${yy-h*.2} ${x} ${yy-h*.17}Q${x-w*.2} ${yy-h*.22} ${x-w*.52} ${yy-h*.172}Z`,'#fff')}return k};
  g+=fir(560,566,170)+fir(1082,570,200)+fir(1160,580,150);
  g+=P('M0 566Q300 536 620 556T1200 552V675H0Z','#eef3f4')+P('M0 620Q360 590 700 626T1200 612V675H0Z','#d5e2e8');
  // two nurses walking in
  const sh=(x,y)=>P(`M${x-10} ${y}h22l-50 18h-30Z`,'#9db8c6','opacity=".7"');g+=sh(700,626)+sh(752,632);
  g+=man(700,626,128,'#1d9a84','#1d9a84',1,{skin:'#7a4a30',hair:'#1b1b2c',scarf:'#f0a92e'})+man(752,632,132,'#fff','#27588f',1,{skin:'#d29a72',hair:'#7a3a1c',skirt:1,bag:B});
  // ambulance
  const ax=905,ay=632;g+=P(`M${ax} ${ay-22}V${ay-92}Q${ax} ${ay-100} ${ax+8} ${ay-100}H${ax+126}V${ay-22}Z`,'#fff')+P(`M${ax+126} ${ay-22}V${ay-82}H${ax+152}L${ax+176} ${ay-52}L${ax+192} ${ay-46}V${ay-22}Z`,'#fff')+P(`M${ax+132} ${ay-76}H${ax+149}L${ax+167} ${ay-52}H${ax+132}Z`,'#1d5877')+R(ax,ay-48,192,11,'#27588f')+R(ax+96,ay-110,26,10,'#e8584a',3)+C(ax+40,ay-20,16,N)+C(ax+40,ay-20,7,W)+C(ax+152,ay-20,16,N)+C(ax+152,ay-20,7,W)+R(ax+44,ay-88,10,30,'#1d9a84')+R(ax+34,ay-78,30,10,'#1d9a84');
  const hs=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};for(let i=0;i<150;i++){const x=hs(i)*1200,y=hs(i+500)*640;if(x>45&&x<500&&y>205&&y<415)continue;g+=C(x,y,1.4+hs(i+900)*2.8,'#fff',`opacity="${(.45+hs(i+1300)*.5).toFixed(2)}"`)}
  return[g,'Infirmier,\ninfirmière','#fdf3df',222,88]}),
};
