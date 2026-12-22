PART={'id':'N4S','n':0,'pn':4,'ch':1,'name':'Electric Charges and Fields','ser':['Electric dipole','Field on the axis','Field on the equator','Dipole moment']}
def N(sec,lab,title,subt,say,items,**k):
    d={'type':'norm','sec':sec,'title':title,'subt':subt,'say':say,'items':items,'lab':lab};d.update(k);return d
A='ELECTRIC DIPOLE';B='FIELD OF AN ELECTRIC DIPOLE';C='DIPOLE MOMENT';D='PHYSICAL SIGNIFICANCE OF DIPOLES'
T=lambda a,b,c:[('neet',a),('jee',b),('brd',c)]
SCENES=[
 N(B,'1.10.1','Field of a Dipole','(i) Points on the axis',
   ['One point ten point one. Points on the axis.',
    'Take a point P on the axis, at distance r from the centre.',
    'First, the field of minus q, at distance r plus a.',
    'Then the field of plus q, at distance r minus a.',
    'Now we add the two fields.',
    'Over a common denominator, the numerator becomes four a r.',
    'Remember this. For r much greater than a, E is four q a over four pi epsilon naught r cubed, along p hat.'],
   [[1,'fig','dipaxis'],[2,'eq',r'\vec E_{-q}=-\dfrac{q}{4\pi\varepsilon_0(r+a)^2}\,\hat p'],[3,'eq',r'\vec E_{+q}=\dfrac{q}{4\pi\varepsilon_0(r-a)^2}\,\hat p'],[4,'eq',r'\vec E=\dfrac{q}{4\pi\varepsilon_0}\left[\dfrac{1}{(r-a)^2}-\dfrac{1}{(r+a)^2}\right]\hat p'],[5,'eq',r'\vec E=\dfrac{q}{4\pi\varepsilon_0}\dfrac{4ar}{(r^2-a^2)^2}\,\hat p'],[6,'rem',r'\vec E=\dfrac{4qa}{4\pi\varepsilon_0 r^3}\,\hat p\quad(r\gg a)']],
   tags=T('NEET ★★★','JEE ★★★','Boards: derivation'),tagAt=-1,stack=True),
 N(B,'1.10.1','Field of a Dipole','(ii) Equatorial plane',
   ['One point ten point one. Points on the equatorial plane.',
    'Now take a point P on the equatorial plane, at distance r.',
    'Both charges are equally far from P, so the two fields have equal magnitude.',
    'The normal components cancel, and the components along the axis add up.',
    'Each field makes an angle theta with the axis.',
    'So the total field is minus the sum of the two, times cos theta.',
    'Putting in the values, we get this.',
    'Remember this. For r much greater than a, E is minus two q a over four pi epsilon naught r cubed, along p hat.'],
   [[1,'fig','dipeq'],[2,'eq',r'E_{+q}=E_{-q}=\dfrac{q}{4\pi\varepsilon_0}\dfrac{1}{r^2+a^2}'],[4,'eq',r'\cos\theta=\dfrac{a}{\sqrt{r^2+a^2}}'],[5,'eq',r'\vec E=-(E_{+q}+E_{-q})\cos\theta\,\hat p'],[6,'eq',r'\vec E=-\dfrac{2qa}{4\pi\varepsilon_0(r^2+a^2)^{3/2}}\,\hat p'],[7,'rem',r'\vec E=-\dfrac{2qa}{4\pi\varepsilon_0 r^3}\,\hat p\quad(r\gg a)']],
   tags=T('NEET ★★★','JEE ★★★','Boards: derivation'),tagAt=-1,stack=True),
]
