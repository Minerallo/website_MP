"""Prepare the small public rotation table and a present-day plate lookup grid.

Usage: python3 prepare-plate-paths.py MERDITH_DIR MANTLE_OPT.rot plates.bin plate-paths.json
Requires pyGPlates 1.0. MERDITH_DIR contains Rotations/ and Topologies/ from
Merdith et al. 2021 v1.2.4. Use Optimisation/1000_0_Merdith_etal_opt.rot from
Müller et al. 2022 v1.1.0. The output stores finite rotations relative to
plate 0. Missing rotations stay null. Source files are not modified.
"""
import gzip, hashlib, json, sys
from pathlib import Path
import pygplates as pg

root, opt, atlas, out = map(Path, sys.argv[1:])
pmag = root / 'Rotations/1000_0_rotfile_Merdith_etal.rot'
tops = sorted((root/'Topologies').glob('*.gpml'))
models = [pg.RotationModel(str(p)) for p in [pmag,opt]]
with gzip.open(atlas) as f:
    ages = sorted(row['a'][0] for row in json.load(f)['frames'])
snap = pg.TopologicalSnapshot([str(p) for p in tops],models[0],0)
names = {p.get_feature().get_reconstruction_plate_id():p.get_feature().get_name()
         for p in snap.get_resolved_topologies()}
names.update({101:'North America',201:'South America',224:'Caribbean',301:'Eurasia',
    501:'India',503:'Arabia',511:'Capricorn',608:'Philippine Sea',659:'Izu',699:'Mariana',
    701:'Africa',709:'Somalia',801:'Australia',802:'Antarctica',815:'South Sandwich',
    818:'Scotia',821:'Tonga',824:'North Fiji Basin',849:'Solomon',901:'Pacific',
    903:'Juan de Fuca',909:'Cocos',911:'Nazca'})
rows = []
for y in range(360):
    points = [(89.75-y*.5,-179.75+x*.5) for x in range(720)]
    line = []
    for x,loc in enumerate(snap.get_point_locations(points)):
        polygon = loc.located_in_resolved_boundary()
        pid = polygon.get_feature().get_reconstruction_plate_id() if polygon else None
        if not line or line[-1] != pid:
            line.extend([x,pid])
    rows.append(line)
def encode(r):
    if r is None:
        return None
    return [round(v,7) for v in r.get_lat_lon_euler_pole_and_angle_degrees()]
def rotation(model,age,pid):
    return model.get_rotation(age,pid,use_identity_for_missing_plate_ids=False)
def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()
# The two reconstructions share relative rotations. The Africa circuit gives
# a global frame transform for the Merdith mask and boundary polylines.
# The end of the dense Cryogenian window needs four extra stage endpoints
# for the 5 Myr velocities at 726–729 Ma. These are not map snapshots.
stage_ages = ages + sorted({t+5 for t in ages if t+5<=1000} - set(ages))
shift = []
for age in stage_ages:
    a,b = (rotation(m,age,701) for m in models)
    shift.append(encode(b*a.get_inverse()))
rotations = {pid:[encode(rotation(models[0],age,pid)) for age in stage_ages] for pid in names}
result = dict(ages=ages,stageAges=stage_ages,grid=rows,names=names,rotations=rotations,shift=shift,
    pygplates=pg.__version__,sha256={p.name:digest(p) for p in [pmag,opt,atlas,*tops]},
    sources=['Merdith et al. (2021) https://doi.org/10.5281/zenodo.13635864',
             'Müller et al. (2022) https://doi.org/10.5281/zenodo.10699350'])
out.write_text(json.dumps(result,separators=(',',':'))+'\n')
print(len(names),'plates',len(ages),'ages',out.stat().st_size,'bytes')
