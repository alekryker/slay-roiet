# เรนเดอร์ภาพหน้าแรก: pip install bpy==4.5.18 แล้วรันจากโฟลเดอร์หลัก  python tools/club.py 2000 1564 72 /tmp/club.png
# ได้ตำแหน่งโต๊ะใน /tmp/club.png.json ด้วย เอาไปใส่ spots ใน assets/scene.js จากนั้นรัน tools/post.py ใส่แสงฟุ้ง
import bpy,math,re,json,random,sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
W,H,SPP,OUT=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
VIEW=sys.argv[5] if len(sys.argv)>5 else ''  # ใส่ bar หรือ dj ต่อท้ายคำสั่ง ได้ภาพมุมใกล้
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;col=sc.collection
V=lambda x,y,z=0:Vector((x/100,-y/100,z))
def hexc(h,a=1):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(((v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4) for v in c)+(a,)
def mat(n,c,r=.5,m=0,e=None,es=0,coat=0,sheen=0,alpha=1,trans=0):
    M=bpy.data.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];i=b.inputs
    i['Base Color'].default_value=hexc(c);i['Roughness'].default_value=r;i['Metallic'].default_value=m;i['Coat Weight'].default_value=coat;i['Sheen Weight'].default_value=sheen;i['Transmission Weight'].default_value=trans
    if e:i['Emission Color'].default_value=hexc(e);i['Emission Strength'].default_value=es
    return M
floorM=mat('floor','#2a0d14',.16,coat=.6);wall=mat('wall','#3d1119',.55);slat=mat('slat','#6a1c26',.42,coat=.2);wood=mat('wood','#3c1a14',.35,coat=.4);black=mat('black','#0c0709',.3,coat=.3);brass=mat('brass','#e8b268',.22,1);velvet=mat('velvet','#8e1424',.7,sheen=.25);plat=mat('plat','#4a1620',.3,coat=.4);marble=mat('marble','#e9d3b4',.18,coat=.5);seat=mat('seat','#3a161b',.45,coat=.3);top=mat('top','#c98a55',.28,coat=.5);carpet=mat('carpet','#7d0f1e',.95,sheen=.1);slab=mat('slab','#12070a',.6)
led=mat('led','#ff9a55',.5,e='#ff7a30',es=4.5);ledr=mat('ledr','#ff4030',.5,e='#ff2a1c',es=5);ledw=mat('ledw','#ffd9a0',.5,e='#ffc67c',es=4);neon=mat('neon','#fff0da',.5,e='#ffcf92',es=1.25);lamp=mat('lamp','#ffd090',.5,e='#ffb458',es=9);shelfM=mat('shelfglow','#ffb060',.5,e='#ff9040',es=1.0);glass=mat('glass','#fff2e0',.05,trans=1);mirror=mat('mirror','#ffffff',.06,1)
# พื้นมีรอยต่อกระเบื้อง
nt=floorM.node_tree;br=nt.nodes.new('ShaderNodeTexBrick');br.offset=0;br.inputs['Scale'].default_value=1;br.inputs['Brick Width'].default_value=.9;br.inputs['Row Height'].default_value=.9;br.inputs['Mortar Size'].default_value=.008
tc=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(tc.outputs['Object'],br.inputs['Vector']);br.inputs['Color1'].default_value=hexc('#2c0e15');br.inputs['Color2'].default_value=hexc('#35121a');br.inputs['Mortar'].default_value=hexc('#0a0305');nt.links.new(br.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Base Color'])
def add(me,n,m,loc=(0,0,0),bev=0,smooth=False):
    o=bpy.data.objects.new(n,me);o.location=loc;col.objects.link(o)
    if m:o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3;b.limit_method='ANGLE'
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def prism(pts,z0,z1,m,bev=0,n='prism'):
    k=len(pts);v=[(p[0],p[1],z0) for p in pts]+[(p[0],p[1],z1) for p in pts]
    f=[list(range(k))[::-1],list(range(k,2*k))]+[[i,(i+1)%k,(i+1)%k+k,i+k] for i in range(k)]
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.validate()
    import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();return add(me,n,m,bev=bev)
def box(x,y,w,d,z0,z1,m,bev=.02):
    a,b=V(x,y),V(x+w,y+d);return prism([(a.x,b.y),(b.x,b.y),(b.x,a.y),(a.x,a.y)],z0,z1,m,bev)
cache={}
def lathe(prof,loc,m,seg=36,key=None):
    if key and key in cache:me=cache[key]
    else:
        v=[];f=[];k=len(prof)
        for i in range(seg):
            a=2*math.pi*i/seg
            v+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
        for i in range(seg):
            j=(i+1)%seg
            f+=[[i*k+q,j*k+q,j*k+q+1,i*k+q+1] for q in range(k-1)]
        f+=[[i*k+k-1 for i in range(seg)],[i*k for i in range(seg)][::-1]]
        me=bpy.data.meshes.new(key or 'lathe');me.from_pydata(v,[],f)
        for p in me.polygons:p.use_smooth=len(p.vertices)==4
        me.materials.append(m)
        if key:cache[key]=me
    o=bpy.data.objects.new('l',me);o.location=loc;col.objects.link(o)
    e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=.6;return o
def tube(pts,r,m,closed=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;s=c.splines.new('POLY');s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,1)
    s.use_cyclic_u=closed;o=bpy.data.objects.new('t',c);c.materials.append(m);col.objects.link(o);return o
def light(kind,loc,e,c,size=.1,to=None,**k):
    l=bpy.data.lights.new('L',kind);l.energy=e;l.color=hexc(c)[:3]
    if kind=='AREA':l.size=size
    else:l.shadow_soft_size=size
    for a,b in k.items():setattr(l,a,b)
    o=bpy.data.objects.new('L',l);o.location=loc;col.objects.link(o)
    if to is not None:o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o
N=1254;HT=3.7
box(0,0,N,N,-.5,0,floorM,.03);box(-14,-14,N+28,N+28,-.62,-.45,slab,.04)
box(-14,-14,14,N+14,-.5,HT,wall,.02);box(-14,-14,N+14,14,-.5,HT,wall,.02)
for i in range(62):
    k=8+i*20
    box(0,k,7,10,.12,HT-.12,slat,.015)
    if not(80<k<455 or 800<k<1175 or 565<k<690):box(k,0,10,7,.12,HT-.12,slat,.015)
z=HT+.03;tube([V(-7,N,z),V(-7,-7,z),V(N,-7,z)],.035,ledw)
tube([V(9,N,.06),V(9,9,.06),V(N,9,.06)],.022,ledr)
# โลโก้
h=open('index.html').read();d=re.search(r'<symbol id="logo".*?d="([^"]+)"',h)[1]
c=bpy.data.curves.new('logo','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=1.6;c.bevel_depth=.25
for sub in re.findall(r'M[^Z]+Z',d):
    seg=re.findall(r'([MLC])([^MLCZ]+)',sub);P=[]
    for t,a in seg:
        n=[float(q) for q in re.findall(r'-?\d+\.?\d*',a)];n=[(n[i],-n[i+1]) for i in range(0,len(n),2)]
        if t=='C':P[-1][2]=n[0];P.append([n[1],n[2],n[2]])
        else:P.append([n[0],n[0],n[0]])
    if (Vector(P[0][1])-Vector(P[-1][1])).length<.05:P[0][0]=P[-1][0];P.pop()
    s=c.splines.new('BEZIER');s.bezier_points.add(len(P)-1);s.use_cyclic_u=True
    for b,(l,q,r) in zip(s.bezier_points,P):b.handle_left_type=b.handle_right_type='FREE';b.co=(*q,0);b.handle_left=(*l,0);b.handle_right=(*r,0)
c.materials.append(neon);o=bpy.data.objects.new('logo',c);col.objects.link(o);k=5.3/466;o.scale=(k,k,k)
o.rotation_euler=(math.pi/2,0,math.pi/2);o.location=V(24,940,3.36)
# บาร์ ชั้นขวดเรืองแสง
glassM=[mat('g%d'%i,c,.12,coat=.6,e=c,es=.5) for i,c in enumerate(['#c4622a','#e8b35a','#7a1f1a','#2e6b46','#e9ddc0','#a8322a','#d98a3a'])]
for bx in(103,822):
    box(bx,0,330,6,.95,3.15,shelfM,.01)
    for q in range(4):box(bx+q*108,2,6,30,.9,3.2,wood,.01)
    for zz in(.95,1.62,2.29,3.1):box(bx,2,330,30,zz,zz+.05,wood,.01)
    for zz in(1.0,1.67,2.34):
        x=bx+12
        while x<bx+322:
            if abs((x-bx)%108-3)>7:
                hh=random.uniform(.34,.5);r=random.uniform(.035,.052);lathe([(r,0),(r,hh*.6),(r*.35,hh*.76),(r*.35,hh)],V(x,18,zz),random.choice(glassM),14)
            x+=random.uniform(11,14)
    box(bx,0,330,30,.0,.92,wood,.02);box(bx,98,330,46,0,1.05,wood,.03);box(bx-7,92,344,62,1.05,1.13,marble,.025)
    for i in range(27):box(bx+3+i*12.2,144,7,4,.1,.95,slat,.01)
    a,b=V(bx,150,1.02),V(bx+330,150,1.02);tube([a,b],.02,led);tube([V(bx,150,.05),V(bx+330,150,.05)],.016,ledr)
    for i in range(4):
        p=V(bx+42+i*82,176);lathe([(.17,0),(.17,.03),(.03,.05),(.03,.62),(.15,.64),(.16,.72),(.14,.74)],p,seat,24,'stool2')
    for i in range(3):
        p=V(bx+60+i*105,120,2.75);lathe([(.03,.24),(.13,.02),(.14,0)],p,brass,20,'pend');lathe([(.06,-.05),(.075,0),(.05,.04)],p,lamp,16,'pendl');tube([p+Vector((0,0,.24)),p+Vector((0,0,1.0))],.008,black);light('POINT',p-Vector((0,0,.12)),9,'#ffb066',.06)
    light('AREA',V(bx+165,60,2.9),45,'#ff9a50',2.4,V(bx+165,170,.6))
# ห้องน้ำ
box(572,0,110,9,0,2.5,brass,.03);box(580,2,94,10,0,2.42,black,.02);tube([V(627-14,14,1.7),V(627+14,14,1.7)],.02,ledw);light('POINT',V(627,40,2.4),8,'#ffb878',.1)
# เวทีดีเจ
C=(312,675)
def arc(r,z=0,a0=-90,a1=90,n=48):return [V(C[0]+r*math.cos(math.radians(a0+(a1-a0)*i/n)),C[1]+r*math.sin(math.radians(a0+(a1-a0)*i/n)),z) for i in range(n+1)]
prism([(p.x,p.y) for p in arc(299)],0,.3,plat,.02);tube(arc(300.5,.27),.026,led);tube(arc(300.5,.05),.016,ledr)
box(170,408,112,507,0,.3,plat,.02);tube([V(170,916,.27),V(283,916,.27),V(283,407,.27)],.024,led)
outer,inner=arc(165),arc(108)
prism([(p.x,p.y) for p in outer+inner[::-1]],.3,1.32,black,.02);prism([(p.x,p.y) for p in arc(172)+arc(100)[::-1]],1.32,1.4,top,.02)
for i in range(25):
    a=math.radians(-86+i*172/24);p=V(C[0]+168*math.cos(a),C[1]+168*math.sin(a));tube([p+Vector((0,0,.42)),p+Vector((0,0,.42+.8*(.45+.55*abs(math.sin(i*1.3+.6)))))],.026,led if i%2 else ledr)
def flat(ang,r,w,dp,z0,z1,m):
    a=math.radians(ang);u=Vector((math.cos(a),-math.sin(a)));t=Vector((-u.y,u.x));c0=V(C[0]+r*math.cos(a),C[1]+r*math.sin(a)).to_2d()
    return prism([tuple(c0+u*sx*dp/2+t*sy*w/2) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))],z0,z1,m,.012),c0
for g in(-38,38):
    _,p=flat(g,136,.62,.5,1.4,1.47,slab);lathe([(.2,0),(.2,.03),(.05,.035)],(p.x,p.y,1.47),mat('vinyl','#1a1012',.2,coat=1),40);lathe([(.065,0),(.065,.01)],(p.x,p.y,1.505),ledr,24)
_,p=flat(0,136,.42,.5,1.4,1.5,slab)
for i in range(4):
    for j in range(3):lathe([(.022,0),(.018,.035)],(p.x-.14+j*.12,p.y-.13+i*.085,1.5),[ledw,ledr,brass][(i+j)%3],10)
for y in(505,845):
    box(318,y-24,44,48,.3,1.75,black,.03)
    for zz,r in((.72,.17),(1.25,.17)):
        o=lathe([(r,0),(r,.02),(r*.4,.035),(.02,.05)],V(362.5,y,zz),slab,28);o.rotation_euler=(0,math.pi/2,0)
# คน แบบหุ่นเรียบ ๆ
skin=[mat('s%d'%i,c,.6) for i,c in enumerate(['#d79a72','#b97a55','#e4b08a'])];cloth=[mat('c%d'%i,c,.7,sheen=.4) for i,c in enumerate(['#f0e2cc','#1c1014','#c2352b','#d99a4a','#5c1822','#8a8078','#e8694a'])];hair=mat('hair','#120a0a',.5)
def limb(a,b,r,m):
    c=tube([a,(Vector(a)+Vector(b))/2,b],r,m);c.data.use_fill_caps=True
    for q in(a,b):lathe([(r*math.sin(t*math.pi/6)+.0001,-r*math.cos(t*math.pi/6)) for t in range(7)],q,m,12)
def person(x,y,z,face,arms,cl,sit=False):
    if VIEW:return
    b=V(x,y,z);f=Vector((math.cos(face),math.sin(face),0));s=Vector((-f.y,f.x,0));up=Vector((0,0,1));leg=random.choice([cloth[1],cloth[4],cloth[5]]);sk=random.choice(skin)
    st=random.uniform(-.05,.05)
    for q in(-1,1):
        hip=b+s*q*.075+up*.76;kn=b+s*q*.09+f*(.05+st*q)+up*.4;limb(hip,kn,.062,leg);limb(kn,b+s*q*.11+f*st*q*2+up*.06,.05,leg)
    o=lathe([(.10,0),(.125,.1),(.12,.25),(.165,.46),(.15,.55),(.06,.6)],b+up*.74,cl,22);o.scale=(1,1,1)
    limb(b+up*1.33,b+up*1.4,.045,sk);hd=b+up*1.52+f*.015
    lathe([(.105*math.sin(t*math.pi/12)+.0001,-.125*math.cos(t*math.pi/12)) for t in range(13)],hd,sk,22)
    lathe([(.114*math.sin(t*math.pi/12)+.0001,.13*math.cos(t*math.pi/12)) for t in range(7)][::-1],hd-f*.022+up*.012,hair,22)
    for q,(e1,e2) in zip((-1,1),arms):
        sh=b+s*q*.17+up*1.25;el=sh+s*q*.13+f*.1+up*e1;ha=el+f*.12+s*q*-.02+up*e2;limb(sh,el,.043,cl);limb(el,ha,.036,sk)
person(345,675,.3,0,((-.12,.08),(.2,.24)),cloth[1])
if not VIEW:o=tube([V(345,675,.3)+Vector((0,.12*math.cos(t),1.54+.15*math.sin(t))) for t in [i*math.pi/14 for i in range(15)]],.016,ledw)
dn=[(655,470),(700,560),(652,650),(712,690),(668,745),(655,860),(715,850),(640,955),(705,985),(655,380),(712,420),(600,1000),(735,780)]
for i,(x,y) in enumerate(dn):
    person(x+random.uniform(-6,6),y,0.03,math.pi+random.uniform(-.7,.7),random.choice([((.2,.25),(.2,.25)),((-.15,.12),(.2,.26)),((-.18,-.05),(-.12,.1)),((.18,.24),(-.15,.05))]),cloth[i%7])
# ฟลอร์ไฟ
tile=[mat('tl%d'%i,'#2a0c12',.1,coat=1,e=c,es=e) for i,(c,e) in enumerate([('#ff3a22',1.1),('#ff8a3c',.9),('#8a1420',.8),('#3a0c14',.4),('#ffb866',.8)])]
for i in range(2):
    for j in range(11):box(617+i*67,330+j*67,62,62,0,.03,random.choice(tile),.008)
# ยกพื้นกลาง
box(762,311,130,708,0,.3,plat,.02);tube([V(761,1020,.27),V(893,1020,.27),V(893,310,.27)],.024,led);tube([V(761,1020,.04),V(893,1020,.04),V(893,310,.04)],.015,ledr)
# โต๊ะ
src=open('assets/scene.js').read();T=[]
for pre,a in re.findall(r'add\("(\w+)", (\[\[.*?\]\])\)',src):
    for i,(x,y) in enumerate(json.loads(a)):T.append((pre,pre+str(i+1),x,y))
assert len(T)==44
info={}
for pre,i,x,y in T:
    z=.3 if pre in'DB' else 0;vip=pre=='VIP';th=.52 if vip else .98;r=.36 if vip else .3;p=V(x,y,z)
    if vip:lathe([(.2,0),(.2,.03),(.07,.06),(.07,.46),(r-.03,.47),(r,.49),(r,.52)],p,top,48,'tv')
    else:lathe([(.17,0),(.17,.025),(.03,.05),(.03,.92),(r-.03,.93),(r,.95),(r,.98)],p,top,40,'tt')
    lathe([(r+.004,-.034),(r+.014,-.018),(r+.004,-.004)],p+Vector((0,0,th)),brass,40,'rim'+str(vip))
    q=p+Vector((0,0,th));lathe([(.055,0),(.055,.015),(.012,.03),(.012,.12)],q,brass,16,'lb');lathe([(.075,.11),(.07,.15),(.045,.2),(.001,.215)],q,lamp,20,'lm')
    light('POINT',q+Vector((0,0,.3)),5 if vip else 3.2,'#ffa850',.05)
    for a in(.7,2.5,4.4):
        a+=random.random();lathe([(.022,0),(.028,.1)],q+Vector((.17*math.cos(a),.17*math.sin(a),0)),glass,12,'gl')
    if vip:
        R=.6
        def ring(r):return [(p.x+r*math.cos(t),p.y+r*math.sin(t)) for t in [math.radians(10+i*200/30) for i in range(31)]]
        R0,R1,R2=.42,.58,.68
        prism(ring(R1)+ring(R0)[::-1],.06,.36,velvet,.05);prism(ring(R2)+ring(R1-.03)[::-1],.06,.74,velvet,.06)
    else:
        rot=0
        if pre=='D' and int(i[1:])<8:rot=-math.atan2(y-C[1],x-C[0])
        for dx,dy in((.35,.27),(-.35,.27),(.35,-.27),(-.35,-.27)):
            s=Vector((dx*math.cos(rot)-dy*math.sin(rot),dx*math.sin(rot)+dy*math.cos(rot),0));lathe([(.1,0),(.1,.02),(.02,.04),(.02,.6),(.1,.61),(.115,.65),(.11,.69),(.08,.71)],p+s,seat,20,'st')
    info[i]=(q,r)
# ทางเข้า
box(945,1085,135,169,0,.02,carpet,.005)
for sx in(930,1095):
    ps=[V(sx,y) for y in(1095,1165,1235)]
    for p in ps:lathe([(.11,0),(.11,.025),(.02,.05),(.02,.78),(.045,.8),(.045,.85),(.01,.88)],p,brass,20,'post')
    for a,b in zip(ps,ps[1:]):tube([a.lerp(b,t/12)+Vector((0,0,.76-.22*math.sin(math.pi*t/12))) for t in range(13)],.022,velvet)
# คานไฟและลูกบอลดิสโก้
zt=3.55
for dy in(-14,14):
    for dz in(0,.24):tube([V(240,675+dy,zt+dz),V(690,675+dy,zt+dz)],.02,black)
for i in range(8,23):
    a=1 if i%2 else -1;tube([V(i*30,675-14*a,zt),V(i*30+30,675+14*a,zt+.24)],.011,black)
for xx in(245,685):
    for dy in(-14,14):tube([V(xx,675+dy,zt+.24),V(xx,675+dy,zt+.75)],.007,black)
ball=V(672,675,2.95);bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=20,radius=.4,location=ball);b=bpy.context.object;b.data.materials.append(mirror);tube([ball,V(672,675,zt)],.012,black)
light('POINT',V(640,560,3.4),60,'#ffd9a8',.12)
def beam(src,dst,r,c,e):
    M=bpy.data.materials.new('beam');M.use_nodes=True;n=M.node_tree;n.nodes.clear();o=n.nodes.new('ShaderNodeOutputMaterial');mx=n.nodes.new('ShaderNodeMixShader');t=n.nodes.new('ShaderNodeBsdfTransparent');em=n.nodes.new('ShaderNodeEmission');em.inputs[0].default_value=hexc(c);em.inputs[1].default_value=e
    g=n.nodes.new('ShaderNodeTexCoord');sp=n.nodes.new('ShaderNodeSeparateXYZ');lw=n.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;m1=n.nodes.new('ShaderNodeMath');m1.operation='SUBTRACT';m1.inputs[0].default_value=1;m2=n.nodes.new('ShaderNodeMath');m2.operation='POWER';m2.inputs[1].default_value=2.2;m3=n.nodes.new('ShaderNodeMath');m3.operation='MULTIPLY';m4=n.nodes.new('ShaderNodeMath');m4.operation='MULTIPLY';m4.inputs[1].default_value=.17
    n.links.new(g.outputs['Generated'],sp.inputs[0]);n.links.new(lw.outputs['Facing'],m1.inputs[1]);n.links.new(m1.outputs[0],m2.inputs[0]);n.links.new(m2.outputs[0],m3.inputs[0]);n.links.new(sp.outputs['Z'],m3.inputs[1]);n.links.new(m3.outputs[0],m4.inputs[0]);n.links.new(m4.outputs[0],mx.inputs[0]);n.links.new(t.outputs[0],mx.inputs[1]);n.links.new(em.outputs[0],mx.inputs[2]);n.links.new(mx.outputs[0],o.inputs[0])
    v=Vector(dst)-Vector(src);L=v.length;ob=lathe([(r,-L),(.04,0)],src,M,40);ob.data.polygons[-1].use_smooth=False
    import bmesh;bm=bmesh.new();bm.from_mesh(ob.data);bmesh.ops.delete(bm,geom=[f for f in bm.faces if len(f.verts)>4],context='FACES');bm.to_mesh(ob.data);bm.free()
    ob.rotation_euler=(-v).to_track_quat('Z','Y').to_euler();ob.visible_shadow=False;ob.visible_glossy=False;ob.visible_diffuse=False
    light('SPOT',src,900 if e>1 else 500,c,.05,dst,spot_size=2*math.atan(r/L)*1.15,spot_blend=.5)
    hd=lathe([(.1,-.16),(.1,.1),(.06,.14)],src,black,20);hd.rotation_euler=ob.rotation_euler
for (sx,sy),(dx,dy),r,c,e in [((270,675),(560,330),.6,'#ff5a3a',1.6),((330,675),(640,400),.55,'#ffc27a',1.5),((450,675),(700,560),.5,'#ff4632',1.7),((570,675),(690,820),.5,'#ffb060',1.5),((510,675),(620,1000),.6,'#ff5038',1.6),((390,675),(470,1080),.65,'#ffc88a',1.3)]:beam(V(sx,sy,zt-.08),V(dx,dy,0),r,c,e)
# แสงรวม
light('AREA',V(420,675,3.3),230,'#ff5a3c',3.5,V(420,675,0));light('AREA',V(1700,1500,8),400 if VIEW else 3000,'#ffc8a8',7,V(600,620,0));light('AREA',V(1500,-200,8),500 if VIEW else 1500,'#a878ff',5,V(700,600,0));light('AREA',V(120,660,2.3),70,'#ff7a50',3,V(0,660,2.2))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=hexc('#5a2430');w.node_tree.nodes['Background'].inputs[1].default_value=.8
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);col.objects.link(co);sc.camera=co;tg=V(640,640,.35);el=math.radians(36);D=34;az=math.radians(-45)
co.location=tg+Vector((D*math.cos(el)*math.cos(az),D*math.cos(el)*math.sin(az),D*math.sin(el)));co.rotation_euler=(tg-co.location).to_track_quat('-Z','Y').to_euler();cam.angle=math.radians(33);cam.clip_end=200
if VIEW:
    a,b,f=dict(bar=((987,600,1.8),(987,20,1.7),47),dj=((960,780,2.75),(200,655,1.6),50))[VIEW]
    co.location=V(*a);co.rotation_euler=(V(*b)-V(*a)).to_track_quat('-Z','Y').to_euler();cam.angle=math.radians(f)
    o=box(-400,-400,2000,2000,3.78,3.9,slab);o.visible_shadow=o.visible_diffuse=o.visible_glossy=o.visible_transmission=False
r=sc.render;r.engine='CYCLES';r.resolution_x=W;r.resolution_y=H;r.film_transparent=True;r.filepath=OUT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='16'
cy=sc.cycles;cy.device='CPU';cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=7;cy.transparent_max_bounces=24;cy.sample_clamp_indirect=4;cy.caustics_reflective=False;cy.caustics_refractive=False
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=-.35 if VIEW else .55
bpy.context.view_layer.update();J={}
for i,(q,rr) in info.items():
    f=lambda v:(w2c(sc,co,v).x*1600,(1-w2c(sc,co,v).y)*1600*H/W)
    c0=f(q);e=[f(q+Vector((rr*math.cos(a),rr*math.sin(a),0))) for a in [k*math.pi/12 for k in range(24)]]
    J[i]=[round(c0[0],1),round(c0[1],1),round((max(p[0] for p in e)-min(p[0] for p in e))/2,1),round((max(p[1] for p in e)-min(p[1] for p in e))/2,1)]
if not VIEW:json.dump(J,open(OUT+'.json','w'))
bpy.ops.render.render(write_still=True)
