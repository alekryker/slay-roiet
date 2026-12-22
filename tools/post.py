import sys,numpy as np,subprocess
from PIL import Image
from scipy.ndimage import gaussian_filter as G
import bpy
p,out=sys.argv[1:]
im=bpy.data.images.load(p);im.colorspace_settings.name='Non-Color';w,h=im.size;a=np.array(im.pixels[:],dtype='f4').reshape(h,w,4)[::-1]
A=a[...,3:];C=a[...,:3]*A;hi=C*np.clip((C.max(2,keepdims=True)-.72)/.28,0,1);k=w/2000
g=sum(np.dstack([G(hi[...,c],s*k) for c in range(3)])*q for s,q in((5,.22),(18,.2),(60,.22)));g*=np.array([1,.72,.5])
o=1-(1-np.clip(C,0,1))*(1-np.clip(g,0,1));al=np.maximum(A[...,0],np.clip(g.max(2),0,1));rgb=np.where(al[...,None]>1e-4,o/np.maximum(al[...,None],1e-4),0)
Image.fromarray((np.clip(np.dstack([rgb,al]),0,1)*255+.5).astype('u1'),'RGBA').save(out)
