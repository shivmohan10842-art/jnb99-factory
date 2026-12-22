import pprint,sys
sys.path.insert(0,'.')
from ch2a import N
SERL=['Electric Potential']
INTRO={'type':'sting','title':'sting','silent':2.2,'lock':2.2,'tail':-.6,'say':['Jay En Bee, ninety-nine point nine.']}
SER={'type':'series','chap':'Chapter 2 · Electrostatic Potential and Capacitance','title':'series','silent':3.1,'say':[]}
OUT={'type':'end','title':'end','silent':1.1,'say':[]}
S=[INTRO,SER,
N('2.0','ELECTRIC POTENTIAL','Electric Potential','Why do we need it?',
["Electric potential.","Potential energy depends on the charge we move.","Bring in twice the charge, and the energy doubles.","So can we find a quantity that depends only on the point in the field, and not on the charge we use to test it?"],
[[1,'fig','qScale',{'max':2,'ratio':0}],[1,'bul','PE depends on the test charge'],[2,'bul','Twice the charge: twice the energy'],[3,'note','A quantity of the point alone?']]),
N('2.1','ELECTRIC POTENTIAL','Definition of V','Energy per unit charge',
["Definition of electric potential.","Pushing a small positive charge towards a positive source needs work against the field, so its potential energy rises.","On release, it becomes kinetic energy.","The potential energy at a point is proportional to the charge.","So the potential energy per unit charge is the same for every charge.","This is the electric potential: V equals U over q.","The electrostatic potential at a point is the work done by an external force in bringing a unit positive charge slowly, with no acceleration, from infinity to that point."],
[[1,'fig','qScale',{'max':3,'ratio':1}],[1,'bul','Push +q towards +source: work against field, PE rises'],[2,'bul','On release: PE → KE'],[3,'eq','U\\propto q'],[5,'box','V=\\dfrac{U}{q}'],[6,'bul','Work by external force: unit +ve charge, slowly, ∞ → point']]),
N('2.2','ELECTRIC POTENTIAL','Unit and potential difference','Volt and ΔV',
["Unit of potential, and potential difference.","The unit of potential is the volt.","One volt is one joule per coulomb.","Potential is often called voltage.","The potential difference V P minus V R is the work done by an external force in bringing a unit positive charge slowly from R to P.","It equals U P minus U R, over q.","Only the difference is physical.","We take V equal to zero at infinity."],
[[1,'fig','potDiff'],[1,'bul','Unit: volt (V)'],[2,'box','1\\ \\mathrm{V}=1\\ \\mathrm{J/C}'],[3,'note','Potential is often called voltage'],[4,'bul','V_P − V_R = work by external force, unit +ve charge, R → P'],[5,'box','V_P-V_R=\\dfrac{U_P-U_R}{q}'],[6,'note','Only the difference is physical'],[7,'eq','V_\\infty=0']]),
N('2.3','ELECTRIC POTENTIAL','Potential of a point charge','Result',
["Potential due to a point charge.","Take a point charge q, and a point P at distance r from it.","With V equal to zero at infinity, the potential at P is q over four pi epsilon naught r.","This is K q over r, with K equal to one over four pi epsilon naught."],
[[1,'fig','qIn',{'mode':'res','l1':'q (at O)','l2':'P'}],[2,'box','V=\\dfrac{q}{4\\pi\\varepsilon_0 r}=\\dfrac{Kq}{r}'],[3,'eq','K=\\dfrac{1}{4\\pi\\varepsilon_0}']]),
N('2.4','ELECTRIC POTENTIAL','Concept notes on V','Three points to remember',
["Three points to remember about potential.","V varies as one over r, while E varies as one over r squared.","On a graph, V falls slowly, and E falls faster.","The potential of a charge at its own location is not defined, because it is infinite.","Potential can be positive or negative, so the sign of the charge must be included.","For the field, we usually ignore the sign and find the magnitude."],
[[1,'fig','vE'],[1,'eq','V\\propto\\dfrac1r,\\qquad E\\propto\\dfrac1{r^2}'],[3,'bul','At the charge itself: V not defined (infinite)'],[4,'bul','Include the sign of q in V'],[5,'note','For E: magnitude only']]),
N('2.5','ELECTRIC POTENTIAL','PE in an external field','Two charges',
["Potential energy in an external field.","Put two charges, q one at A and q two at B, in an external field whose potential is V of r.","Bring q one from infinity to A. The work is q one V at one.","Bring q two from infinity to B, against the external field. The work is q two V at two.","We must also work against the field of q one. That work is q one q two over four pi epsilon naught r one two.","By superposition, the total work in assembling is the sum of the three."],
[[1,'fig','extField'],[2,'eq','W_1=q_1V(1)'],[3,'eq','W_2=q_2V(2)'],[4,'eq','W_{12}=\\dfrac{q_1q_2}{4\\pi\\varepsilon_0 r_{12}}'],[5,'box','U=W_1+W_2+W_{12}']]),
N('R','RECAP','Recap','Electric potential',
["Recap.","Potential is potential energy per unit charge, V equals U over q.","It is the work to bring a unit positive charge from infinity.","Its unit is the volt, joule per coulomb.","The potential difference is the work per unit charge between two points.","For a point charge, V is K q over r, with sign.","In an external field, U is q one V one, plus q two V two, plus q one q two over four pi epsilon naught r one two."],
[[1,'rec','V = U / q  (per unit +ve charge)'],[3,'rec','Unit: volt = J / C'],[4,'rec','ΔV = work per unit charge'],[5,'rec','Point charge: V = Kq / r, with sign'],[6,'rec','External field: U = q₁V₁ + q₂V₂ + q₁q₂ / 4πε₀r₁₂']]),
OUT]
open('parts/Q9.py','w').write("PART={'id':'Q9','n':0,'pn':2,'ch':2,'name':'Electric Potential','ser':%r}\nSCENES="%SERL+pprint.pformat(S,width=200)+"\n")
