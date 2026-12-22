import importlib.util
_s=importlib.util.spec_from_file_location('q9','parts/Q9.py');_m=importlib.util.module_from_spec(_s);_s.loader.exec_module(_m)
PART=dict(_m.PART,id='TEST')
SCENES=[_m.SCENES[3]]
