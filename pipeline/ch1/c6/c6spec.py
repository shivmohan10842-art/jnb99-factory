SER=['Flux','Lenz','Motional','Mutual','Self','AC']
SHORT={"The Experiments of Faraday and Henry":"Faraday-Henry Experiments","Lenz's Law and Conservation of Energy":"Lenz's Law and Energy","Motional Electromotive Force":"Motional emf"}
FUN={(1,15):('ε = −N dΦ_B/dt',"I am Faraday's law ❤"),(2,10):('ε = −N dΦ_B/dt','I am the minus sign ❤'),(3,10):('ε = B l v','I am the motional emf ❤'),(4,10):('ε₁ = −M dI₂/dt','I am the mutual emf ❤'),(5,10):('U = ½ L I²','I am the inductor energy ❤'),(6,9):('ε = NBAω sin ωt','I am the ac generator ❤')}
FUNH={(1,15):('ε = −N dΦ_B/dt','मैं हूँ Faraday का law ❤'),(2,10):('ε = −N dΦ_B/dt','मैं हूँ minus sign ❤'),(3,10):('ε = B l v','मैं हूँ motional emf ❤'),(4,10):('ε₁ = −M dI₂/dt','मैं हूँ mutual emf ❤'),(5,10):('U = ½ L I²','मैं हूँ inductor की energy ❤'),(6,9):('ε = NBAω sin ωt','मैं हूँ ac generator ❤')}
SPEC={
 (1,3):{'fn':[('c6mag',{'o':[0,1,2],'dy':-70})]},
 (1,4):{'fn':[('c6twocoil',{'o':[0,1,2],'dy':-40})]},
 (1,5):{'fn':[('c6key',{'o':[0,1,2],'dy':-40})]},
 (1,8):{'fn':[('c6plane',{'o':[0,1,2]})]},
 (1,9):{'fn':[('c6patch',{'o':[0,1,2]})]},
 (2,2):{'fn':[('c6lenzA',{'o':[0,1,2],'dy':-45})]},
 (2,3):{'fn':[('c6lenzB',{'o':[0,1,2],'dy':-45})]},
 (3,1):{'fn':[('c6rail',{'o':[0,1,2]})]},
 (3,7):{'fn':[('c6rot',{'o':[0,1,2]})]},
 (3,8):{'fn':[('c6sector',{'o':[0,1,2]})]},
 (4,2):{'tbly':905,'rh':48},
 (4,3):{'fn':[('c6coax',{'o':[0,1,2]})]},
 (5,12):{'tbly':700,'rh':54},
 (6,2):{'fn':[('c6gen',{'o':[0,1,2]})]},
 (6,5):{'fn':[('c6sine',{'o':[0,1,2]})]},
}
