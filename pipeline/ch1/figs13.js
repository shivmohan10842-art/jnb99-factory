// Ch13 (Nuclei) figures. Loaded after figs12.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S13=S3;
F.c13bea=(s,p,k)=>{const X=(a)=>150+a*3.2,Y=(e)=>960-e*40; // A 0..240 -> x; E 0..9 -> y
 const pts=[];for(const [a,e] of [[2,1.1],[4,7.1],[8,7.06],[12,7.68],[16,7.98],[20,8.03],[30,8.5],[56,8.75],[90,8.7],[120,8.5],[170,7.9],[238,7.6]])pts.push([X(a),Y(e)]);
 return S13(s,k,p,[ln(150,960,150,530,INK,4)+ln(150,960,930,960,INK,4)+lb(165,545,'E per nucleon (MeV)',INK,24,'start')+lb(540,1000,'mass number A',INK,24)+lb(140,Y(8)+8,'8',INK,24,'end')+lb(150,985,'0',INK,22)+lb(X(240),985,'240',INK,22),
  pl9(pts,BLU,6)+cc(X(56),Y(8.75),9,RED),
  lb(X(56),Y(8.75)-24,'A = 56, 8.75 MeV',RED,26)+lb(X(238)-20,Y(7.6)+40,'A = 238, 7.6 MeV',MUT,22,'end')+lb(X(100),Y(8.0)+70,'flat: 30 < A < 170, about 8 MeV',GRN2,24)])};
F.c13pot=(s,p,k)=>{const pts=[];for(let r=0.45;r<=5.0;r+=0.05){const y=r<0.8?960-3600*(0.8-r)*(0.8-r):740+220*Math.exp(-Math.pow((r-0.8)/1.4,1.5));pts.push([180+r*150,y]);}
 return S13(s,k,p,[ln(150,500,150,990,INK,4)+ln(150,740,930,740,INK,4)+lb(150,490,'U',INK,26)+lb(930,775,'r (fm)',INK,24,'end'),
  pl9(pts,BLU,6)+ln(300,740,300,980,MUT,3,'8 6')+lb(300,1005,'r₀ ≈ 0.8 fm',MUT,24),
  lb(330,560,'repulsive',RED,26,'start')+lb(560,900,'attractive',GRN2,26,'start')])};
