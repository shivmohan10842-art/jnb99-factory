import pprint,sys
sys.path.insert(0,'.')
from ch2a import N
exec(open('src3.py').read().split("S=[INTRO")[0].split("from ch2a import N")[1])
D='DIPOLE POTENTIAL';SS='SYSTEM OF CHARGES'
S=[INTRO,SER,
N('3.0',D,'Potential of a dipole','Result for r ≫ a',
["Potential of a dipole.","A dipole is a plus q and a minus q, a small distance two a apart.","Take a point P at distance r from the centre O, with theta the angle between O P and the axis.","The dipole moment is p equals two a q.","Potential is a scalar, so the potentials of the two charges simply add.","For r much greater than a, the potential at P is p cos theta over four pi epsilon naught, into r squared minus a squared cos squared theta."],
[[1,'fig','dipDeriv',{'lv':0,'no':1}],[1,'bul','Dipole: +q and −q, distance 2a'],[3,'eq','p=2aq'],[4,'note','Scalar: potentials add'],[5,'box','V=\\dfrac{p\\cos\\theta}{4\\pi\\varepsilon_0\\,(r^2-a^2\\cos^2\\theta)}'],[5,'note','Valid for r ≫ a']]),
N('3.1',D,'Special cases','Axis and equator',
["Special cases.","For a short dipole, a is much smaller than r, so V is p cos theta over four pi epsilon naught r squared. In vector form, p dot r over four pi epsilon naught r cubed.","On the axis, on the plus q side, theta is zero, and V is positive.","On the minus q side, theta is one eighty degrees, and V is negative.","On the equatorial line, theta is ninety degrees, cos theta is zero, so V is zero."],
[[1,'eq','V=\\dfrac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2}=\\dfrac{\\vec p\\cdot\\vec r}{4\\pi\\varepsilon_0 r^3}'],[2,'fig','dipCases'],[2,'eq','\\theta=0^\\circ:\\ V=\\dfrac{p}{4\\pi\\varepsilon_0(r^2-a^2)}'],[3,'eq','\\theta=180^\\circ:\\ V=-\\dfrac{p}{4\\pi\\varepsilon_0(r^2-a^2)}'],[4,'eq','\\theta=90^\\circ:\\ V=0']]),
N('3.2',D,'Concept notes','Dipole potential',
["Two concept notes.","V depends on theta, not only on r. Rotating O P about the axis, at fixed theta, traces a cone of equal potential.","At large distance, the dipole potential falls as one over r squared, faster than a single charge, which falls as one over r."],
[[1,'fig','dipCone'],[1,'bul','V depends on θ, not only on r'],[1,'note','Fixed θ: cone of equal potential'],[2,'bul','Far away: V ∝ 1/r²  (single charge: 1/r)']]),
N('R1','RECAP','Recap','Potential of a dipole',
["Recap.","The potential of a dipole at P is p cos theta over four pi epsilon naught, into r squared minus a squared cos squared theta.","It is zero on the equatorial line, positive on the plus q side of the axis, and negative on the other.","It depends on theta, and falls as one over r squared."],
[[1,'rec','V = p cosθ / 4πε₀(r² − a²cos²θ),  p = 2aq'],[2,'rec','Equator: V = 0;  +q side: V > 0;  −q side: V < 0'],[3,'rec','Depends on θ;  V ∝ 1/r² far away']]),
N('3.5',SS,'Superposition','Potential of many charges',
["Potential of a system of charges.","Take charges q one, q two, up to q n, at different positions.","Each charge produces its own potential at P. The distance of P from q one is r one P, and so on.","Potential is a scalar, so the total is just the algebraic sum.","Add them with their signs: positive charges give positive potential, negative charges give negative."],
[[1,'fig','superP'],[2,'eq','V_1=\\dfrac{q_1}{4\\pi\\varepsilon_0 r_{1P}}'],[3,'eq','V=V_1+V_2+\\dots+V_n'],[3,'box','V=\\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1}{r_{1P}}+\\dots+\\dfrac{q_n}{r_{nP}}\\right)'],[4,'note','Add with signs']]),
N('3.6',SS,'Concept notes','Continuous charge and a shell',
["Two concept notes.","For a continuous distribution of density rho, divide it into small elements, find the potential of each, and integrate.","Now take a uniformly charged shell, of charge q and radius R.","Outside, the field is as if all the charge were at the centre, so V is q over four pi epsilon naught r, for r greater than or equal to R.","Inside, the field is zero, so no work is needed to move a charge. V stays constant, equal to its surface value, q over four pi epsilon naught R."],
[[1,'bul','Continuous charge: split into elements, add up (integrate)'],[2,'fig','shellV'],[3,'eq','V=\\dfrac{q}{4\\pi\\varepsilon_0 r}\\quad(r\\ge R)'],[4,'eq','V=\\dfrac{q}{4\\pi\\varepsilon_0 R}\\quad(r\\le R)']]),
N('R2','RECAP','Recap','System of charges',
["Recap.","Potentials of charges simply add, with their signs: V is one over four pi epsilon naught, the sum of q i over r i P.","A continuous distribution is split into elements and integrated.","For a uniformly charged shell, V outside is q over four pi epsilon naught r, and inside it is constant, equal to the surface value."],
[[1,'rec','V = (1/4πε₀) Σ qᵢ / rᵢP  (with signs)'],[2,'rec','Continuous charge: split into dq, integrate'],[3,'rec','Shell: outside q/4πε₀r;  inside constant = q/4πε₀R']]),
OUT]
open('parts/Q10.py','w').write("PART={'id':'Q10','n':0,'pn':3,'ch':2,'name':'Electric Potential','ser':['Electric Potential']}\nSCENES="+pprint.pformat(S,width=200)+"\n")
