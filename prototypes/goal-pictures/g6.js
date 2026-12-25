// The five "Your goal" pictures of the learning path: no title in the picture, subject in the middle (cropped to a near square on phones).
import{N,K,D,W,H,RD,CO,GO,SA,SL,TE,TD,TL,PL,SK,SB,FR,R,P,L,C,E,T,G,hs,sky,rays,sun,arch,hills,peak,town,cloud,tree,cypress,fir,lamp,wins,bub,lines,flag,sh,man,sit,desk,sheet,cap,eiffel,waves}from'./lib.js';
import{leaf}from'./g2.js';
const CR='#fffaf0';
const house=(x,y,w,h,c,r,{shop,name}={})=>R(x,y-h,w,h,c)+P(`M${x-5} ${y-h+3}L${x+12} ${y-h-38}H${x+w-12}L${x+w+5} ${y-h+3}Z`,r)+R(x+w*.68,y-h-58,14,28,c)+wins(x+w*.16,y-h+18,2,Math.floor((h-(shop?92:30))/46),w*.22,30,w*.44,46,N,{sill:CR})+(shop?R(x+6,y-66,w-12,66,D,2)+R(x+14,y-52,w*.42,38,'#ffd98a',2)+R(x+w*.62,y-56,w*.24,56,shop,2)+[...Array(6)].map((_,i)=>P(`M${x+i*w/6} ${y-82}h${w/6}v18a${w/12} ${w/12} 0 0 1 ${-w/6} 0Z`,i%2?CR:shop)).join(''):'');
export const S={
 'goal-complete':()=>({t:'',g:sky('#f6c56a','#fdebc0')+rays(600,420,'#ffffff30',20,0,2*Math.PI)+sun(600,250,196,'#f9dc9c','#fff3d2')+cloud(250,150,1.2,'#fff',.85)+cloud(985,196,1.35,'#fff',.85)
  +hills(470,46,'#8fbf8f',5,4)+hills(540,46,TL,3,3)+cypress(262,520,38,150)+cypress(312,530,32,112)+cypress(930,524,38,158)+cypress(884,532,30,108)
  +eiffel(600,384,350,N)+R(554,302,92,9,SL)+R(573,230,54,8,SL)+R(589,83,22,5,SL)+L('M570 296L616 242M630 296L584 242M585 226L609 168M615 226L591 168M593 160L604 112M607 160L596 112','#4a6aa8',4)
  // six steps, A1 to C2, narrowing towards the tower
  +[['A1',CO,640],['A2',GO,560],['B1',TE,484],['B2','#2f6fb0',412],['C1',PL,344],['C2',RD,280]].map(([t,c,w],i)=>{const y=675-i*49;return R(600-w/2,y-49,w,49,c)+R(600-w/2,y-49,w,9,CR)+T(600,y-9,29,t,CR)}).join('')
  +man(388,576,122,RD,D,1,{skin:'#7a4a30',pack:GO})+man(778,478,112,CR,N,-1,{skin:'#d29a72',hair:'#7a3a1c',skirt:1,bag:RD})}),
 'goal-tcf':()=>({t:'',g:sky('#173a7c','#2f66b5')+rays(600,360,'#ffffff14',22,0,2*Math.PI)+C(600,330,276,'#3f7cc8')+C(600,330,236,'#5a94d8')
  +R(0,590,1200,85,D)+R(0,590,1200,9,'#27468a')
  +G('translate(-36 0)',sheet(398,150,300,410,-9,8,'#f3e2bb','#dcc48f')
  +G('rotate(4 620 350)',R(440,96,360,490,CR,8)+R(440,96,360,86,RD,8)+R(440,150,360,32,RD)+leaf(496,140,.5,CR)+R(546,120,212,15,CR,7)+R(546,146,140,10,CR,5,'opacity=".75"')
   +[0,1,2,3,4].map(r=>{const y=214+r*70,k=[1,0,2,1,3][r];return T(481,y+25,29,r+1,N)+[0,1,2,3].map(i=>C(536+i*58,y+15,17,i===k?TL:'#ead9b0')+(i===k?L(`M${528+i*58} ${y+15}l6 7l11 -13`,CR,5):'')).join('')+R(742,y+9,34,11,H,5)}).join(''))
  +G('translate(806 440)',R(-15,-158,30,34,GO,4)+R(-29,-172,58,20,D,6)+G('rotate(42)',R(-12,-146,24,24,GO,4))+C(0,0,126,GO)+C(0,0,104,CR)+P('M0 0V-88A88 88 0 0 1 76 44Z','#f6b7a4')+[...Array(12)].map((_,i)=>G(`rotate(${i*30})`,R(-3.5,-94,7,i%3?12:20,N,3))).join('')+L('M0 0V-70',N,9)+L('M0 0L50 29',RD,7)+C(0,0,12,N))
  +G('translate(384 596) rotate(-7)',R(-84,-24,170,24,GO,3)+P('M86 -24V0L126 -12Z','#f3dfb6')+P('M112 -16V-8L126 -12Z',K)+R(-100,-24,24,24,CO,4)))}),
 'goal-tef':()=>({t:'',g:sky('#ef8a5e','#fbd9a4')+sun(600,290,190,'#f9c67c','#fde2ac')+cloud(210,150,1.2,'#fff',.6)+cloud(1010,130,1.2,'#fff',.6)
  +peak(290,500,470,220,'#a0668a',CR,'#8a5478')+peak(920,500,500,240,'#8a5b8c',CR,'#74497a')+peak(600,505,520,236,'#5a4f8f',CR,'#473e79')
  +P('M0 494H1200V675H0Z',TL)+P('M0 548Q300 528 620 546T1200 538V675H0Z',TE)+[[80,540,150],[146,546,190],[222,544,130],[984,540,140],[1052,546,196],[1126,544,150]].map(([x,y,h])=>fir(x,y,h,false,TD,'#1d5f55')).join('')
  +E(600,640,330,22,TD)
  +sit(432,642,322,RD,D,1,{skin:'#7a4a30',chair:'#3b2a2a',arm:[30,55]})+sit(768,642,322,CR,N,-1,{skin:'#d29a72',hair:'#7a3a1c',chair:'#3b2a2a',arm:[30,55],long:1})
  +R(500,482,200,18,'#7a4b2e',4)+R(589,498,22,136,'#5d3a22')+R(545,630,110,13,'#5d3a22',5)+R(560,469,82,13,CR,2)
  +bub(362,70,226,170,N,1)+bub(612,70,226,170,CR,-1)+leaf(475,156,1.14,CO)+lines(648,108,154,4,27,RD,12)}),
 'goal-diploma':()=>({t:'',g:sky('#5a2547','#a8485c')+rays(600,330,'#ffffff12',22,0,2*Math.PI)+C(600,316,256,GO)+C(600,316,220,SL)
  +town(610,'#451c3a',70,'#f0a92e',3)+R(0,596,1200,79,D)+R(0,596,1200,9,'#2a2f63')
  // the two books
  +R(376,502,448,94,N,9)+R(376,584,448,12,K,6)+R(404,502,12,94,GO)+R(784,502,12,94,GO)+T(560,568,54,'DALF',CR,'middle',800,'letter-spacing="5"')+R(404,410,392,92,RD,9)+R(404,490,392,12,'#a82c21',6)+R(430,410,12,92,GO)+R(758,410,12,92,GO)+T(560,475,52,'DELF',CR,'middle',800,'letter-spacing="5"')
  +G('translate(590 226) scale(1.02)',cap(0,0,430))
  // medal with a three-colour ribbon
  +G('translate(806 470)',P('M-46 40L-66 158L-34 138L-12 166L0 60Z','#2450a8')+P('M46 40L66 158L34 138L12 166L0 60Z',RD)+P('M-16 40L-12 160L0 142L12 160L16 40Z',CR)+[...Array(16)].map((_,i)=>G(`rotate(${i*22.5})`,C(0,-66,17,'#d18c1c'))).join('')+C(0,0,72,GO)+C(0,0,54,CR)+L('M-24 2L-7 20L27 -19',TE,13))}),
 'goal-fluency':()=>({t:'',g:sky('#0f4c57','#e79a72')+[...Array(40)].map((_,i)=>C(hs(i)*1200,hs(i+80)*230,1.6+hs(i+9)*1.8,'#fff',`opacity="${(.3+hs(i+4)*.5).toFixed(2)}"`)).join('')+C(600,300,262,'#f6c58a')+C(600,300,222,'#fbdcae')
  // sound on both sides
  +[60,118,176,104,64,30].map((h,i)=>R(232-i*36,330-h/2,17,h,CR,8.5,`opacity="${(.95-i*.13).toFixed(2)}"`)+R(951+i*36,330-h/2,17,h,CR,8.5,`opacity="${(.95-i*.13).toFixed(2)}"`)).join('')
  // the street
  +house(392,528,96,206,'#f3dfb6',N)+house(488,528,112,250,W,CO,{shop:RD})+house(600,528,108,214,'#e7b58c',N,{shop:TL})+house(708,528,100,238,W,TE)
  +lamp(478,540,120)+lamp(724,540,120)
  // the open book it stands on
  +R(0,622,1200,53,'#12263f')+P('M600 566Q470 508 312 546V632Q470 600 600 646Q730 600 888 632V546Q730 508 600 566Z',N)+P('M600 556Q474 500 326 532V612Q474 584 600 632Q726 584 874 612V532Q726 500 600 556Z',CR)+P('M600 556Q474 500 326 532V612Q474 584 600 632Z','#f3e6c6')+L('M600 556V630',H,4)
  +[0,1,2].map(i=>L(`M356 ${556+i*18}Q470 ${536+i*20} 566 ${566+i*20}`,'#d8c08c',5)+L(`M844 ${556+i*18}Q730 ${536+i*20} 634 ${566+i*20}`,'#d8c08c',5)).join('')
  +man(566,560,132,GO,D,1,{skin:'#7a4a30',arm:[20,60],stand:1})+man(642,560,128,N,D,-1,{skin:'#d29a72',hair:'#7a3a1c',skirt:1,arm:[20,60]})
  // headphones over everything
  +L('M330 356V300A270 252 0 0 1 870 300V356',D,40)+L('M330 330V300A270 252 0 0 1 870 300V330',RD,14)
  +R(276,298,84,166,D,38)+R(340,290,40,182,RD,20)+R(840,298,84,166,D,38)+R(820,290,40,182,RD,20)})
};
