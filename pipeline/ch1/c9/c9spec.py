SER=['Mirrors','Mirror Equation','Refraction','TIR','Spherical Surface','Lenses','Prism','Microscope','Telescope']
SHORT={"Reflection of Light by Spherical Mirrors":"Spherical Mirrors","Refraction at Spherical Surfaces":"Spherical Surfaces","Refraction at a Spherical Surface":"Spherical Surface","Refraction by a Lens":"Refraction by a Lens","Refraction Through a Prism":"Prism","Total Internal Reflection":"Total Internal Reflection","TIR in Nature and Technology":"TIR in Use","Chapter 9 Summary":"Chapter Summary","Example 9.5":"Example 9.5"}
def _f(n,i,formula,eng,hin):return {(n,i):(formula,eng)},{(n,i):(formula,hin)}
_F=[(1,10,'f = R/2','focal length','फोकल लंबाई'),(2,12,'1/v + 1/u = 1/f','mirror equation','mirror equation'),(3,9,'sin i / sin r = n21',"Snell's law",'Snell का law'),(4,11,'sin i_c = n21','critical angle','critical angle'),(5,10,'1/v − 1/u = 1/f','lens formula','lens formula'),(6,12,'P = P1 + P2 + P3 + …','power of a combination','combination की power'),(7,8,'n = sin[(A + D_m)/2] / sin(A/2)','prism formula','prism formula'),(8,9,'m = 1 + D/f','simple microscope formula','simple microscope का formula'),(9,7,'m = f_o / f_e','telescope magnification','telescope की magnification')]
FUN={(n,i):(fm,'I am the '+e+' ❤') for n,i,fm,e,h in _F}
FUNH={(n,i):(fm,'मैं हूँ '+h+' ❤') for n,i,fm,e,h in _F}
def fg(name,k):return {'fn':[(name,{'o':list(range(k))})]}
SPEC={(1,4):fg('c9refl',3),(1,5):fg('c9terms',3),(1,6):fg('c9sign',3),(1,7):fg('c9focus',3),(1,8):fg('c9fr',3),
 (2,3):fg('c9ray',4),(2,8):fg('c9virt',2),(3,2):fg('c9snell',4),(3,6):fg('c9slab',5),(3,7):fg('c9appd',4),
 (4,1):fg('c9tir',4),(4,7):fg('c9prismtir',2),(4,8):fg('c9fibre',3),(5,2):fg('c9sph',3),(5,7):fg('c9lens2',3),
 (6,1):{'tblfs':28},(6,2):fg('c9lensray',2),(6,5):fg('c9power',3),(6,8):fg('c9comb',3),(7,1):fg('c9prism',3),(7,3):fg('c9dev',3),
 (8,2):fg('c9simple',3),(8,5):{**fg('c9comp',3),'tbly':640,'rh':90,'tblfs':26},(9,4):{'tbly':600,'rh':62},(9,1):fg('c9tele',3),(9,5):fg('c9cass',3)}
