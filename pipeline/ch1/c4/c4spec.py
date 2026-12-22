SER=['Charges','Currents','Fields','Meters']
SHORT={'Magnetic Field due to a Current Element, Biot-Savart Law': 'Biot-Savart Law', 'Magnetic Field on the Axis of a Circular Current Loop': 'Axis of a Circular Loop', 'Torque on Current Loop, Magnetic Dipole': 'Torque on a Current Loop', 'Force between Two Parallel Currents, the Ampere': 'Parallel Currents, Ampere', 'Torque on a Rectangular Current Loop': 'Torque on a Rectangular Loop', 'Circular Current Loop as a Magnetic Dipole': 'Loop as a Magnetic Dipole', 'The Moving Coil Galvanometer': 'Moving Coil Galvanometer', 'Force between Two Parallel Currents': 'Parallel Currents'}
FUN={(1, 10): ('F = q (E + v × B)', 'I am the Lorentz force ❤'), (2, 10): ('r = m v / q B', 'I am the radius of the circle ❤'), (3, 9): ('dB = (μ₀/4π) I dl × r / r³', 'I am the Biot–Savart law ❤'), (4, 7): ('B = μ₀ I / 2R', 'I am the field at the centre ❤'), (5, 8): ('B = μ₀ I / 2π r', 'I am the field of a long wire ❤'), (6, 6): ('B = μ₀ n I', 'I am the field in a solenoid ❤'), (7, 9): ('τ = m × B', 'I am the torque on a loop ❤'), (8, 11): ('k φ = N I A B', 'I am the galvanometer equation ❤')}
FUNH={(1, 10): ('F = q (E + v × B)', 'मैं हूँ Lorentz force ❤'), (2, 10): ('r = m v / q B', 'मैं हूँ circle की radius ❤'), (3, 9): ('dB = (μ₀/4π) I dl × r / r³', 'मैं हूँ Biot–Savart law ❤'), (4, 7): ('B = μ₀ I / 2R', 'मैं हूँ centre पर field ❤'), (5, 8): ('B = μ₀ I / 2π r', 'मैं हूँ long wire की field ❤'), (6, 6): ('B = μ₀ n I', 'मैं हूँ solenoid की field ❤'), (7, 9): ('τ = m × B', 'मैं हूँ loop पर torque ❤'), (8, 11): ('k φ = N I A B', 'मैं हूँ galvanometer equation ❤')}
SPEC={
 (1, 2):{'fn':[('c4oer',{'o':[0, 1, 2, 3]})]},
 (1, 9):{'fn':[('c4lor',{'o':[0, 1, 2, 3]})]},
 (2, 1):{'fn':[('c4rod',{'o':[0, 1, 2]})]},
 (2, 7):{'fn':[('c4circ',{'o':[0, 1, 2]})]},
 (2, 11):{'fn':[('c4helix',{'o':[0, 1, 2]})]},
 (3, 2):{'fn':[('c4bs',{'o':[0, 1, 2, 3]})]},
 (4, 1):{'fn':[('c4loopaxis',{'o':[0, 1, 2, 3]})]},
 (4, 3):{'fn':[('c4loopres',{'o':[0, 1, 2]})]},
 (4, 8):{'fn':[('c4loopfield',{'o':[0, 1, 2]})]},
 (5, 1):{'fn':[('c4surf',{'o':[0, 1, 2]})]},
 (5, 4):{'fn':[('c4wire',{'o':[0, 1, 2]})]},
 (5, 9):{'fn':[('c4thick',{'o':[0, 1, 2]})]},
 (5, 10):{'fn':[('c4Bgraph',{'o':[0, 1, 2]})]},
 (6, 2):{'fn':[('c4sol',{'o':[0, 1, 2]})]},
 (6, 3):{'fn':[('c4amp',{'o':[0, 1, 2]})]},
 (6, 7):{'fn':[('c4par',{'o':[0, 1, 2, 3]})]},
 (7, 2):{'fn':[('c4loopT',{'o':[0, 1, 2, 3]})]},
 (7, 4):{'fn':[('c4loopA',{'o':[0, 1, 2]})]},
 (8, 2):{'fn':[('c4mcg',{'o':[0, 1, 2, 3]})]},
 (8, 6):{'fn':[('c4shunt',{'o':[0, 1],'dy':-60})]},
 (8, 8):{'fn':[('c4volt',{'o':[0, 1],'dy':-40})]},
}
