import pprint,sys
sys.path.insert(0,'.')
from ch2a import N
SERL=['Potential Energy']
INTRO={'type':'sting','title':'sting','silent':2.2,'lock':2.2,'tail':-.6,'say':['Jay En Bee, ninety-nine point nine.']}
SER={'type':'series','chap':'Chapter 2 · Electrostatic Potential and Capacitance','title':'series','silent':3.1,'say':[]}
OUT={'type':'end','title':'end','silent':1.1,'say':[]}
S=[INTRO,SER,
N('1.0','POTENTIAL ENERGY','Electric Potential Energy','Definition',
["Electric potential energy.","Similar to gravitational potential energy, here we will see electrostatic potential energy.","The electrostatic potential energy of a system is defined as the amount of work done by an external agent,","in bringing the constituent charges from infinity to their respective positions.","Let us understand it for a two-charge system."],
[[1,'fig','defn'],[1,'bul','Electrostatic potential energy of a system'],[2,'bul','= work done by an external agent'],[3,'bul','in bringing the constituent charges from ∞ to their positions'],[4,'note','First: a two-charge system']]),
N('1.1','POTENTIAL ENERGY','Two-charge system','Bringing q₂ in',
["Two-charge system.","Take a charge q one, fixed at the origin.","We bring a second charge, q two, from infinity to a point P at distance r.","Both are positive, so q one repels q two, and our external force has to push against that repulsion.","We move q two very slowly, so it gains no kinetic energy.","At every point, our force just balances the electric force."],
[[1,'fig','qIn',{'mode':'in'}],[1,'bul','q₁ fixed at origin'],[2,'bul','q₂ brought from ∞ to P (distance r)'],[3,'bul','q₁, q₂ > 0: repulsion'],[4,'bul','Moved slowly: no kinetic energy gained'],[5,'eq','\\vec F_{ext}=-\\vec F_E']]),
N('1.2','POTENTIAL ENERGY','Work done by agent','Where does it go?',
["Work done by the external agent.","Because F ext is minus F electric, the work by our force is minus the work by the field.","For a small step dr, the work by us is minus F electric dot dr.","Adding up from infinity to P gives W equals minus the integral from infinity to P of F electric dot dr.","This work is not lost. It is stored in the system as potential energy, so U equals W.","The same idea works between any two points.","The potential energy difference, delta U, is U P minus U R, equal to W R P, the work by the external agent in moving the charge from R to P."],
[[1,'fig','qIn',{'mode':'work'}],[2,'eq','dW_{ext}=-\\vec F_E\\cdot d\\vec r'],[3,'eq','W=-\\int_{\\infty}^{P}\\vec F_E\\cdot d\\vec r'],[4,'box','U=W'],[5,'note','Same idea between any two points'],[6,'box','\\Delta U=U_P-U_R=W_{RP}']]),
N('1.3','POTENTIAL ENERGY','Reference point','Zero at infinity',
["Reference point.","Only the difference in potential energy has physical meaning.","Adding the same constant to every value changes nothing.","So we choose the zero of potential energy at infinity.","With this choice, the potential energy of the system is exactly the work done in bringing the charge from infinity."],
[[1,'fig','qIn',{'mode':'ref'}],[1,'bul','Only ΔU is physical'],[2,'eq','(U_P+\\alpha)-(U_R+\\alpha)=U_P-U_R'],[3,'box','U_\\infty=0'],[4,'eq','U_P=W_{\\infty\\to P}']]),
N('1.4','POTENTIAL ENERGY','PE of two charges','The result',
["Potential energy of two point charges.","The electric force between q one and q two is q one q two over four pi epsilon naught, r squared.","So the work from infinity to r is minus the integral from infinity to r of q one q two over four pi epsilon naught, dr over r squared.","The integral of dr over r squared gives minus one over r.","So the work, and hence U, is q one q two over four pi epsilon naught r.","If the separation changes from r one to r two, the change in potential energy is q one q two over four pi epsilon naught, into one over r two minus one over r one."],
[[1,'fig','qIn',{'mode':'res'}],[1,'eq','F_E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}'],[2,'eq','U=-\\int_{\\infty}^{r}\\dfrac{q_1q_2}{4\\pi\\varepsilon_0}\\dfrac{dr}{r^2}'],[3,'eq','\\int\\dfrac{dr}{r^2}=-\\dfrac1r'],[4,'box','U=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r}'],[5,'box','U_2-U_1=\\dfrac{q_1q_2}{4\\pi\\varepsilon_0}\\left(\\dfrac1{r_2}-\\dfrac1{r_1}\\right)']]),
N('1.5','POTENTIAL ENERGY','Sign of potential energy','Like and unlike charges',
["Sign of potential energy.","Look at the sign of q one q two.","For like charges, the product is positive, so U is positive. We did positive work against the repulsion, and that energy is stored.","For unlike charges, the product is negative, so U is negative. The attraction itself did the work, so the stored energy is below the zero at infinity.","As r increases, U goes to zero in both cases."],
[[1,'fig','uGraph'],[2,'bul','Like: q₁q₂ > 0  ⇒  U > 0'],[3,'bul','Unlike: q₁q₂ < 0  ⇒  U < 0'],[4,'bul','r → ∞ : U → 0']]),
N('1.6','POTENTIAL ENERGY','PE of many charges','One at a time',
["Potential energy of many charges.","For more charges, bring them in one at a time.","The first charge needs no work, because nothing else is there.","The second works against the first alone, and costs U one two.","The third works against both, and costs U one three plus U two three.","The total is U one two plus U one three plus U two three.","In general, add the interaction energy of every pair, each pair once."],
[[1,'fig','threeIn'],[2,'eq','W_1=0'],[3,'eq','W_2=U_{12}'],[4,'eq','W_3=U_{13}+U_{23}'],[5,'box','U=U_{12}+U_{13}+U_{23}'],[6,'note','Sum over all pairs, each pair once']]),
N('R','RECAP','Recap','Section 1',
["Recap.","Potential energy of a system is the work done by an external agent in bringing the charges from infinity to their positions.","Zero is at infinity.","For two charges, U equals one over four pi epsilon naught, q one q two over r, with signs.","For many charges, add over all pairs."],
[[1,'rec','U = work by external agent, from ∞'],[2,'rec','U at ∞ = 0'],[3,'rec','U = q₁q₂ / 4πε₀r  (with signs)'],[4,'rec','Many charges: sum over all pairs']]),
OUT]
open('parts/Q7.py','w').write("PART={'id':'Q7','n':1,'pn':1,'ch':2,'name':'Electric Potential Energy','ser':%r}\nSCENES="%SERL+pprint.pformat(S,width=200)+"\n")
