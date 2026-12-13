"""Rig the Reverend Clyde Clawford from the Meshy export: decimate, optional white-suit recolor, skeleton with weights, web GLB.
Usage: python rig_clyde.py [--src meshy.glb] [--white] [--small] RATIO OUT.glb   (needs: pip install bpy)"""
import bpy, numpy as np, sys
RATIO=float(sys.argv[-2]); OUT=sys.argv[-1]
SRC=sys.argv[sys.argv.index('--src')+1] if '--src' in sys.argv else 'clyde_src.glb'  # the Meshy export
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
o=[x for x in bpy.context.scene.objects if x.type=='MESH'][0];o.name='Clyde';o.data.name='Clyde'
bpy.context.view_layer.objects.active=o;o.select_set(True)
m=o.modifiers.new('d','DECIMATE');m.ratio=RATIO;bpy.ops.object.modifier_apply(modifier='d')
me=o.data;n=len(me.vertices);print('verts',n,'polys',len(me.polygons))
co=np.zeros(n*3,np.float32);me.vertices.foreach_get('co',co);co=co.reshape(-1,3);x,y,z=co.T
# colors from base texture
mat=o.active_material;nt=mat.node_tree
base=[nd for nd in nt.nodes if nd.type=='TEX_IMAGE' and any(l.to_socket.name=='Base Color' for l in nd.outputs[0].links)][0].image
W,H=base.size;px=np.zeros(W*H*4,np.float32);base.pixels.foreach_get(px);px=px.reshape(H,W,4)
uv=np.zeros(len(me.loops)*2,np.float32);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
lv=np.zeros(len(me.loops),np.int32);me.loops.foreach_get('vertex_index',lv);vuv=np.zeros((n,2),np.float32);vuv[lv]=uv
col=px[np.clip((vuv[:,1]%1)*H,0,H-1).astype(int),np.clip((vuv[:,0]%1)*W,0,W-1).astype(int),:3];r,g,b=col.T
white=(r>.7)&(g>.7)&(b>.7); dark=(r<.15)&(g<.15)&(b<.15)
ramp=lambda v,a,b_:np.clip((v-a)/(b_-a),0,1)
# ---- region weights (Blender coords: Z up, face toward -Y) ----
spine=ramp(z,-.35,-.05)                                   # everything above the hips
arm=lambda s:ramp(s*x,.34,.46)*ramp(z,-.2,-.08)            # sleeves + claws on side s
armL,armR=arm(-1),arm(1)
clawL=ramp(-x,.50,.58)*armL; clawR=ramp(x,.50,.58)*armR
head=ramp(z,.27,.35)*(1-np.maximum(armL,armR))
jaw=head*ramp(-z,-.455,-.425)*ramp(-y,-.16,-.02)          # below the mouth line, front of the head
EYES={'L':(-.095,.735),'R':(.13,.70)}
eye={};stalk={}
for k,(ex,ez) in EYES.items():
  d=np.sqrt((x-ex)**2+((z-ez)*.9)**2)
  front=ramp(-y,.03,.09)
  ball=(d<.085)*front*(~dark)
  st=ramp(.13,.075,d)*ramp(z,.60,.66)*front*(~dark)
  eye[k]=ball.astype(np.float32);stalk[k]=np.maximum(st,eye[k])
# ---- partition into exclusive weights ----
w={}
w['Root']=1-spine; rest=spine.copy()
aL=rest*armL; aR=rest*armR; rest=rest-aL-aR
w['Claw_L']=aL*clawL/np.maximum(armL,1e-6)*armL; w['Arm_L']=aL-w['Claw_L']
w['Claw_R']=aR*clawR/np.maximum(armR,1e-6)*armR; w['Arm_R']=aR-w['Claw_R']
h=rest*head; w['Spine']=rest-h
j=h*np.clip(jaw/np.maximum(head,1e-6),0,1); h=h-j; w['Jaw']=j
for k in 'LR':
  s=h*stalk[k]; h=h-s; e=s*np.clip(eye[k]/np.maximum(stalk[k],1e-6),0,1); w['Eye_'+k]=e; w['Stalk_'+k]=s-e
w['Head']=h
tot=sum(w.values());print('weight sum range',tot.min(),tot.max())
for k,v in w.items():print(k,int((v>.5).sum()))
# ---- armature ----
arm_d=bpy.data.armatures.new('ClydeRig');ao=bpy.data.objects.new('ClydeRig',arm_d);bpy.context.scene.collection.objects.link(ao)
bpy.context.view_layer.objects.active=ao;bpy.ops.object.mode_set(mode='EDIT')
B={}
def bone(name,h,t,parent=None):
  e=arm_d.edit_bones.new(name);e.head=h;e.tail=t
  if parent:e.parent=B[parent]
  B[name]=e
bone('Root',(0,.05,-.95),(0,.05,-.6))
bone('Spine',(0,.08,-.2),(0,.08,.25),'Root')
bone('Head',(0,.1,.30),(0,.1,.6),'Spine')
bone('Jaw',(0,.12,.445),(0,-.15,.40),'Head')
for k,(ex,ez) in EYES.items():
  bone('Stalk_'+k,(ex*.8,-.10,.62),(ex,-.12,ez-.04),'Head')
  bone('Eye_'+k,(ex,-.14,ez),(ex,-.14,ez+.08),'Stalk_'+k)
bone('Arm_L',(-.36,.05,.30),(-.55,.0,.30),'Spine');bone('Claw_L',(-.56,-.02,.30),(-.68,-.25,.55),'Arm_L')
bone('Arm_R',(.36,.05,.28),(.55,.0,.08),'Spine');bone('Claw_R',(.56,-.02,.04),(.68,-.1,.25),'Arm_R')
bpy.ops.object.mode_set(mode='OBJECT')
for k,v in w.items():
  vg=o.vertex_groups.new(name=k);idx=np.nonzero(v>.003)[0]
  for wt in np.unique(np.round(v[idx],3)):
    sel=idx[np.round(v[idx],3)==wt];vg.add(sel.tolist(),float(wt),'REPLACE')
o.parent=ao;md=o.modifiers.new('rig','ARMATURE');md.object=ao
# ---- televangelist wardrobe: white suit, gold silk shirt, silver hair ----
if '--white' in sys.argv:
  import colorsys
  P=np.zeros(W*H*4,np.float32);base.pixels.foreach_get(P);P=P.reshape(-1,4)
  R,G,Bc=P[:,0],P[:,1],P[:,2];mx=np.max(P[:,:3],1);mn=np.min(P[:,:3],1);v=mx;sat=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
  d=np.maximum(mx-mn,1e-6);hue=np.where(mx==R,((G-Bc)/d)%6,np.where(mx==G,(Bc-R)/d+2,(R-G)/d+4))*60
  purple=(hue>225)&(hue<300)
  suit=purple&(sat<.5)&(v>.55); shirt=purple&~suit&(v>.12)
  hair=(hue>8)&(hue<55)&(sat>.25)&(v<.42)&(v>.02)
  lum=(.3*R+.59*G+.11*Bc)
  def put(mask,rgb,l):
    for i,c in enumerate(rgb):P[mask,i]=np.clip(c*l[mask],0,1)
  put(suit,(1.0,.985,.95),np.clip(lum/np.percentile(lum[suit],70),0,1.08))
  put(shirt,(1.0,.80,.38),np.clip(lum/np.percentile(lum[shirt],70),.3,1.1)*.95)
  put(hair,(1,1,1),np.clip(.42+lum/np.percentile(lum[hair],90)*.5,0,.97))
  print('recolor suit',suit.sum(),'shirt',shirt.sum(),'hair',hair.sum())
  base.pixels.foreach_set(P.ravel())
# textures smaller for the web
for nd in nt.nodes:
  if nd.type=='TEX_IMAGE':
    im=nd.image;s=2048 if im.size[0]>2048 else 1024
    if '--small' in sys.argv: s=s//2
    im.scale(s,s)
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='JPEG',export_jpeg_quality=88,export_skins=True,export_animations=False,export_apply=False,export_yup=True)
print('exported',OUT)
