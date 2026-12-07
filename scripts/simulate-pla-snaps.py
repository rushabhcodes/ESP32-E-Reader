"""Small-displacement 3D solid elasticity of exact snap STEP solids.

Dependencies: gmsh, meshio, scikit-fem, scipy, numpy. Units: mm, N, MPa.
This is an isotropic material scenario, not certification of a user's printed PLA.
"""
from pathlib import Path
import argparse,json,hashlib,shutil
import gmsh,meshio,numpy as np
from scipy.spatial import cKDTree
from skfem import MeshTet,Basis,ElementVector,ElementTetP2,asm,condense,solve
from skfem.models.elasticity import lame_parameters,linear_elasticity
from skfem.helpers import sym_grad
ROOT=Path(__file__).resolve().parents[1];WORK=ROOT/'checks/fit-feedback/fea';WORK.mkdir(parents=True,exist_ok=True)
p=argparse.ArgumentParser(__doc__);p.add_argument('--youngs-mpa',type=float,default=2060);p.add_argument('--poisson',type=float,default=.35);p.add_argument('--baseline-root',type=Path);args=p.parse_args();E=args.youngs_mpa;nu=args.poisson

def run(name,size,delta,step=None,old=False):
 gmsh.initialize();gmsh.option.setNumber('General.Terminal',0);gmsh.model.add(name)
 if step:
  frozen=WORK/f'{name}-input.step';shutil.copyfile(step,frozen);step=frozen;step_hash=hashlib.sha256(step.read_bytes()).hexdigest();gmsh.model.occ.importShapes(str(step))
 else:gmsh.model.occ.addBox(0,-3,0,1,6,20)
 gmsh.model.occ.synchronize();gmsh.option.setNumber('Mesh.MeshSizeMin',size/2);gmsh.option.setNumber('Mesh.MeshSizeMax',size);gmsh.option.setNumber('Mesh.MeshSizeFromCurvature',12);gmsh.model.mesh.generate(3);gmsh.model.mesh.optimize('Netgen');path=WORK/f'{name}-{size}.msh';gmsh.write(str(path));gmsh.finalize()
 source=meshio.read(path);m=MeshTet(source.points.T,source.cells_dict['tetra'].T);basis=Basis(m,ElementVector(ElementTetP2()),intorder=4)
 lam,mu=lame_parameters(E,nu);K=asm(linear_elasticity(lam,mu),basis);xyz=basis.doflocs;zmax=xyz[2].max()
 if step:
  ymin,ymax=xyz[1].min(),xyz[1].max();fixed=(xyz[2]>zmax-1e-5)
  if not old:fixed|=((xyz[1]<ymin+1e-5)|(xyz[1]>ymax-1e-5))&(xyz[2]>9.3-1e-5)
  contact=(xyz[0]>xyz[0,xyz[2]<0].max()-1e-4)&(xyz[2]<0) if old else (xyz[0]<35.6+1e-4)&(xyz[2]<-6.9)
 else:fixed=xyz[2]>20-1e-5;contact=xyz[2]<1e-5
 fixed_dofs=np.flatnonzero(fixed);load=np.intersect1d(basis.split_indices()[0],np.flatnonzero(contact));assert len(load)>=3,(name,len(load))
 prescribed=np.zeros(basis.N);prescribed[load]=delta;D=np.union1d(fixed_dofs,load)
 u=solve(*condense(K,np.zeros(basis.N),x=prescribed,D=D));reaction=float((K@u)[load].sum());energy=float(.5*u@(K@u))
 eps=sym_grad(basis.interpolate(u));trace=np.einsum('iieq->eq',eps);stress=2*mu*eps+lam*np.eye(3)[:,:,None,None]*trace[None,None,:,:];dev=stress-np.eye(3)[:,:,None,None]*np.einsum('iieq->eq',stress)[None,None,:,:]/3;vm=np.sqrt(1.5*np.einsum('ijeq,ijeq->eq',dev,dev))
 coords=basis.global_coordinates();dist_fixed=cKDTree(xyz[:,fixed_dofs].T).query(coords.reshape(3,-1).T)[0];dist_load=cKDTree(xyz[:,load].T).query(coords.reshape(3,-1).T)[0];mask=((dist_fixed>.7)&(dist_load>.7)).reshape(vm.shape);assert mask.any()
 nodal=u[basis.nodal_dofs].T;meshio.write(WORK/f'{name}-{size}.vtu',meshio.Mesh(m.p.T,[('tetra',m.t.T)],point_data={'displacement_mm':nodal},cell_data={'von_mises_MPa':[vm.mean(axis=1)]}))
 result={'case':name,'mesh_size_mm':size,'tetrahedra':m.t.shape[1],'dofs':int(basis.N),'prescribed_x_mm':delta,'reaction_x_N':reaction,'strain_energy_Nmm':energy,'maximum_von_mises_MPa':float(vm.max()),'maximum_away_from_constraints_MPa':float(vm[mask].max()),'p99_away_from_constraints_MPa':float(np.percentile(vm[mask],99)),'maximum_nodal_displacement_mm':float(np.linalg.norm(nodal,axis=1).max()),'mesh_file':str((WORK/f'{name}-{size}.vtu').relative_to(ROOT))}
 if step:result['step_sha256']=step_hash
 if step and not old and size==.45:
  stations=np.linspace(-7,9.3,42);inner=36.7+(36.3-36.7)*(stations+7)/16.3;center=(inner+37.5)/2;probe=np.array([center,np.full_like(stations,(ymin+ymax)/2),stations]);movement=(basis.probes(probe)@u).reshape(3,-1)
  result['centerline']={'z_mm':stations.tolist(),'x_mm':center.tolist(),'displacement_x_mm':movement[0].tolist(),'displacement_z_mm':movement[2].tolist()}
 np.savez_compressed(WORK/f'{name}-{size}.npz',points=m.p,tetrahedra=m.t,faces=m.facets[:,m.boundary_facets()],displacement=nodal.T,stress_MPa=vm.mean(axis=1),face_elements=m.f2t[0,m.boundary_facets()])
 (WORK/f'{name}-{size}.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:v for k,v in result.items() if k!='centerline'}),flush=True);return result

benchmark=run('rectangular-benchmark',.7,1.0);analytic=3*E*(6*1**3/12)/20**3;benchmark['analytic_reaction_N']=analytic;benchmark['relative_error']=abs(benchmark['reaction_x_N']/analytic-1);assert benchmark['relative_error']<.06,benchmark
step=ROOT/'assets/enclosure/pla/step/snap-1-0-DO-NOT-PRINT.step';fine=run('revised-snap',.45,1.2,step);coarse=run('revised-snap',.65,1.2,step);convergence=abs(fine['reaction_x_N']/coarse['reaction_x_N']-1);assert convergence<.06,convergence
results=[fine,coarse]
if args.baseline_root:results.append(run('rev-n-snap',.65,-.45,args.baseline_root/'assets/enclosure/pla/step/snap-1-0-DO-NOT-PRINT.step',True))
report={'status':'complete','solver':{'gmsh':gmsh.__version__,'scikit_fem':__import__('skfem').__version__,'element':'quadratic tetrahedron, small-displacement linear elasticity'},'assumptions':{'youngs_modulus_MPa':E,'poisson_ratio':nu,'material':'isotropic PLA scenario; actual filament and interlayer strength are unmeasured','contact':'prescribed displacement on the hook contact face; contact friction and layer defects are not modeled'},'benchmark':benchmark,'reaction_mesh_convergence_relative':convergence,'cases':results,'scope':'Predicts elastic displacement, reaction and stress for stated inputs. Does not prove printed fit, ultimate strength, fatigue or snap feel.'}
(ROOT/'assets/enclosure/pla/snap-elasticity.json').write_text(json.dumps(report,indent=2)+'\n')
