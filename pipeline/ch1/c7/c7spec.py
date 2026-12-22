SER=['Resistor','Inductor','Capacitor','LCR','Resonance','Power','Transformer']
SHORT={"AC Voltage Applied to a Resistor":"AC Voltage on a Resistor","AC Voltage Applied to an Inductor":"AC Voltage on an Inductor","AC Voltage Applied to a Capacitor":"AC Voltage on a Capacitor","AC Voltage Applied to a Series LCR Circuit":"Series LCR Circuit","Power in AC Circuit: The Power Factor":"Power and Power Factor","Phasor-Diagram Solution":"Phasor Solution"}
FUN={(1,10):('I = i_m/√2','I am the rms current ❤'),(2,9):('X_L = ωL','I am the inductive reactance ❤'),(3,6):('X_C = 1/ωC','I am the capacitive reactance ❤'),(4,8):('Z = √(R² + (X_C − X_L)²)','I am the impedance ❤'),(5,5):('ω₀ = 1/√(LC)','I am the resonant frequency ❤'),(6,7):('P = V I cos φ','I am the average power ❤'),(7,7):('V_s/V_p = N_s/N_p','I am the turns ratio ❤')}
FUNH={(1,10):('I = i_m/√2','मैं हूँ rms current ❤'),(2,9):('X_L = ωL','मैं हूँ inductive reactance ❤'),(3,6):('X_C = 1/ωC','मैं हूँ capacitive reactance ❤'),(4,8):('Z = √(R² + (X_C − X_L)²)','मैं हूँ impedance ❤'),(5,5):('ω₀ = 1/√(LC)','मैं हूँ resonant frequency ❤'),(6,7):('P = V I cos φ','मैं हूँ average power ❤'),(7,7):('V_s/V_p = N_s/N_p','मैं हूँ turns ratio ❤')}
SPEC={
 (1,3):{'fn':[('c7ckt',{'o':[0,1,2],'k':['R']})]},
 (1,4):{'fn':[('c7wave',{'o':[0,1,2,3]})]},
 (1,8):{'fn':[('c7rms',{'o':[0,1,2]})]},
 (2,2):{'fn':[('c7pg',{'o':[0,1],'ph':0,'cap':'V and I in the same direction'})]},
 (2,4):{'fn':[('c7ckt',{'o':[0,1,2],'k':['L']})]},
 (2,8):{'fn':[('c7pg',{'o':[0,1,2],'ph':-1.5708,'cap':'inductor: I lags V by π/2'})]},
 (3,1):{'fn':[('c7ckt',{'o':[0,1,2],'k':['C']})]},
 (3,4):{'fn':[('c7pg',{'o':[0,1,2],'ph':1.5708,'cap':'capacitor: I leads V by π/2'})]},
 (4,1):{'fn':[('c7ckt',{'o':[0,1,2],'k':['L','R','C']})]},
 (4,2):{'fn':[('c7ph11',{'o':[0,1,2]})]},
 (4,4):{'fn':[('c7tri',{'o':[0,1,2]})]},
 (4,5):{'fn':[('c7imp',{'o':[0,1,2]})]},
 (4,6):{'fn':[('c7pg',{'o':[0,1,2],'ph':0.7,'cap':'X_C > X_L: I leads V by φ'})]},
 (5,3):{'fn':[('c7res',{'o':[0,1,2]})]},
 (6,9):{'fn':[('c7pf',{'o':[0,1,2]})]},
 (7,5):{'tbly':820,'rh':62},
 (7,1):{'fn':[('c7xfmr',{'o':[0,1,2]})]},
}
