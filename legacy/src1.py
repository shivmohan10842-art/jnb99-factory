import pprint,sys
sys.path.insert(0,'.')
from ch2a import N,JN,title,cta
SERL=['Potential Energy']
INTRO={'type':'sting','title':'sting','silent':2.2,'lock':2.2,'tail':-.6,'say':['Jay En Bee, ninety-nine point nine.']}
SER={'type':'series','chap':'Chapter 2 · Electrostatic Potential and Capacitance','title':'series','silent':3.1,'say':[]}
OUT={'type':'end','title':'end','silent':1.1,'say':[]}
S=[INTRO,SER,
N('1.1','POTENTIAL ENERGY','Potential energy: conditions','Setup and conditions',
["Potential Energy. Expression for potential energy. Conditions.",
 "Charge capital Q is fixed at the origin. Test charge q is moved from R to P. Q and q are positive.",
 "q is small, so it does not disturb Q. The external force balances the electric force, F external equals minus F electric, and q moves infinitely slowly."],
[[0,'fig','peWork'],[1,'bul','Q fixed at origin; q moved R → P'],[1,'bul','Q, q > 0'],[2,'bul','q small: Q undisturbed'],[2,'eq','\\vec F_{ext}=-\\vec F_E;\\ \\text{moved slowly}']]),
N('1.2','POTENTIAL ENERGY','Potential energy difference','Definition and result',
["Potential energy difference. Definition.",
 "Electric potential energy difference between two points is the work done by an external force in moving charge q from one point to the other, without acceleration, in the field of any charge configuration.",
 "Key step: work by the external force is minus the integral of F electric dot d r, from R to P.",
 "Delta U equals U P minus U R, equal to W R P."],
[[1,'fig','peWork'],[1,'bul','ΔU = work by external force'],[1,'bul','moving q, without acceleration'],[1,'bul','field of any charge configuration'],[2,'eq','W_{RP}=-\\int_R^P\\vec F_E\\cdot d\\vec r'],[3,'box','\\Delta U=U_P-U_R=W_{RP}']]),
N('1.3','POTENTIAL ENERGY','Reference and PE of a charge','Zero at infinity',
["Reference for potential energy. Only differences are significant. Convention: zero at infinity.",
 "Potential energy of a charge at a point is the work done by the external force in bringing it slowly from infinity to that point.",
 "So U infinity is zero, and W infinity P equals U P."],
[[0,'bul','Only differences are significant'],[0,'bul','Convention: U at infinity = 0'],[1,'box','U_P=W_{\\text{ext}}(\\infty\\to P)\\ \\text{(slowly)}'],[1,'bul','PE of a charge at a point = work by external force from infinity'],[2,'box','U_\\infty=0,\\quad W_{\\infty P}=U_P']]),
N('1.4','POTENTIAL ENERGY','Sign of the work','Attractive and repulsive',
["Sign of the work. Attractive case: electron brought from infinity to a fixed proton. Work by the field is positive, so delta U is negative, and PE decreases.",
 "Repulsive case: proton brought from infinity to a fixed proton. Work by the field is negative, so delta U is positive, and PE increases."],
[[0,'bul','Attractive: W by field > 0  ⇒  ΔU < 0'],[1,'bul','Repulsive: W by field < 0  ⇒  ΔU > 0']]),
N('1.5','POTENTIAL ENERGY','PE of two point charges','Result',
["Potential energy of two point charges. Result.",
 "Key step: the work by the field for a small displacement d r is q one q two over four pi epsilon naught, d r over r squared. Integrating from r one to r two gives W E.",
 "For charges q one and q two, changing separation from r one to r two, U two minus U one equals q one q two over four pi epsilon naught, into one over r two minus one over r one.",
 "With reference at infinity, U equals one over four pi epsilon naught, q one q two over r."],
[[0,'fig','twoQ'],[1,'eq','dW_E=\\dfrac{q_1q_2}{4\\pi\\varepsilon_0}\\dfrac{dr}{r^2}\\ \\Rightarrow\\ W_E=\\int_{r_1}^{r_2}dW_E'],[2,'box','U_2-U_1=\\dfrac{q_1q_2}{4\\pi\\varepsilon_0}\\left(\\dfrac1{r_2}-\\dfrac1{r_1}\\right)'],[3,'box','U=\\dfrac1{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r}']]),
N('1.6','POTENTIAL ENERGY','PE of many charges','Sum over pairs',
["Potential energy of many charges. Add the interaction energies of all possible pairs, two at a time. For three charges, U equals U one two plus U one three plus U two three."],
[[0,'bul','Add all pairs, two at a time'],[0,'box','U=U_{12}+U_{13}+U_{23}']]),
OUT]
open('parts/Q6.py','w').write("PART={'id':'Q6','n':1,'pn':1,'ch':2,'name':'Source sample','ser':%r}\nSCENES="%SERL+pprint.pformat(S,width=200)+"\n")
