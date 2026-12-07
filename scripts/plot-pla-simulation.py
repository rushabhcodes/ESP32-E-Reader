"""Render actual solid-FEM deformation without geometric exaggeration."""
from pathlib import Path
import json,numpy as np
import matplotlib;matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.colors import Normalize
from mpl_toolkits.mplot3d.art3d import Poly3DCollection
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla';WORK=ROOT/'checks/fit-feedback/fea';r=json.loads((OUT/'snap-elasticity.json').read_text())
fig=plt.figure(figsize=(12,8),layout='constrained');norm=Normalize(0,1.3);cmap=plt.get_cmap('viridis')
for i,(name,label,size) in enumerate([('rev-n-snap','Printed Rev N',.65),('revised-snap','Revised prototype',.45)]):
 d=np.load(WORK/f'{name}-{size}.npz');p=d['points'].T;u=d['displacement'].T;faces=d['faces'].T;deformed=p+u;deformed[:,0]-=37.1 if i else 34;deformed[:,1]+=45
 ax=fig.add_subplot(1,2,i+1,projection='3d');v=deformed[faces];colors=cmap(norm(np.linalg.norm(u,axis=1)[faces].mean(axis=1)));ax.add_collection3d(Poly3DCollection(v,facecolors=colors,edgecolors='none'))
 case=next(c for c in r['cases'] if c['case']==name and c['mesh_size_mm']==size);ax.set_title(f"{label}\n{abs(case['prescribed_x_mm']):.2f} mm hook displacement | {abs(case['reaction_x_N']):.2f} N lateral reaction",fontsize=12,pad=20)
 ax.set_xlim(-3,3);ax.set_ylim(-8,8);ax.set_zlim(-9,12);ax.set_box_aspect((6,16,21));ax.view_init(elev=13,azim=-70);ax.set_xlabel('X (mm)');ax.set_ylabel('Y (mm)');ax.set_zlabel('Z (mm)');ax.grid(True,alpha=.2)
fig.colorbar(plt.cm.ScalarMappable(norm=norm,cmap=cmap),ax=fig.axes,shrink=.55,label='Displacement magnitude (mm)')
fig.suptitle('Exact STEP snap geometry: 3D quadratic-solid elastic simulation',fontsize=16,weight='bold')
fig.text(.5,.025,'Actual deformation, 1× scale. Isotropic E = 2060 MPa, ν = 0.35. Prescribed hook motion; friction and layer defects omitted.\nNot a measured closing-force or strength qualification.',ha='center',fontsize=10)
fig.savefig(OUT/'snap-simulation.png',dpi=180);plt.close(fig)
