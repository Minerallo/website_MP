"""Convert original March 2018 Slab2 regional dep + unc grids to sparse rows.
Usage: python3 prepare-slab.py Slab2Distribute_Mar2018 slab-sections.json
Requires numpy and libnetcdf. Input remains on the researcher's machine.
"""
from pathlib import Path
from ctypes import CDLL,c_int,c_size_t,byref
from ctypes.util import find_library
import sys, json, numpy as np, hashlib
nc=CDLL(find_library("netcdf") or "libnetcdf.dylib")
def check(result):
 if result: raise ValueError(f"netCDF error {result}")
def read(file):
 fid=c_int()
 check(nc.nc_open(bytes(file),0,byref(fid)))
 try:
  def size(name):
   d=c_int(); n=c_size_t()
   check(nc.nc_inq_dimid(fid,name,byref(d)))
   check(nc.nc_inq_dimlen(fid,d,byref(n)))
   return n.value
  def get(key,shape):
   k=c_int(); check(nc.nc_inq_varid(fid,key,byref(k)))
   a=np.empty(shape,dtype=np.float64)
   check(nc.nc_get_var_double(fid,k,a.ctypes))
   return a
  w,h=size(b'x'),size(b'y')
  return get(b'x',w),get(b'y',h),get(b'z',(h,w))
 finally: check(nc.nc_close(fid))
out={'source':'Hayes (2018), USGS Slab2, doi:10.5066/F7PV6JNV, March 2018 distribution. CC0 1.0','step':0.2,'units':'tenths of km, positive depth, unc as supplied, -1 missing','models':[]}
for file in sorted(Path(sys.argv[1]).glob('*_slab2_dep*.grd')):
 unc=next(file.parent.glob(file.name[:3]+'_slab2_unc*.grd'))
 x,y,z=read(file);a,b,u=read(unc)
 step=round(.2/(x[1]-x[0]))
 assert np.array_equal(a,x) and np.array_equal(b,y) and np.allclose(np.diff(x),.2/step) and np.allclose(np.diff(y),.2/step)
 rows=[]
 for i in range(0,len(y),step):
  k=np.flatnonzero(np.isfinite(z[i,::step]))
  if not len(k):continue
  for segment in np.split(k,np.where(np.diff(k)>1)[0]+1):
   row=[i//step,int(segment[0])]
   for j in step*segment:
    row.extend([round(-z[i,j]*10),round(u[i,j]*10) if np.isfinite(u[i,j]) else -1])
   rows.append(row)
 out['models'].append(dict(code=file.name[:3],x=x[0],y=y[0],files={p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in (file,unc)},rows=rows))
assert len(out['models'])==27
Path(sys.argv[2]).write_text(json.dumps(out,separators=(',',':'))+'\n')
