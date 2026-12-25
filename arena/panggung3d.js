/* PANGGUNG 3D MPI — tokoh stik (Kak Wahid, Bima, Sari), dunia, dan gerakan untuk semua web materi. Perlu three.js r128.
   Pakai: const P=Panggung3D({kanvas, wadah:()=>elemen, tunjuk}); P.atur({g:'jalan',d:'taman',h:'kucing',f:'kaki',t:'Tumit dulu',lambat:1}); P.mulai();
   g gerak · d dunia · h hewan · l gerak lawan · f fokus (kepala badan tangan kiri siku lutut kaki tumit) · k tokoh utama · m jumlah teman · w Kak Wahid ikut (nama gerak) · a alat · pr properti · p papan {s,x,y} */
window.Panggung3D=function(opsi){
 const PI=Math.PI,sin=Math.sin,cos=Math.cos,mix=(a,b,t)=>a+(b-a)*t,jepit=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),hal=x=>{x=jepit(x);return x*x*(3-2*x)};
 const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z);
 const R=new T.WebGLRenderer({canvas:opsi.kanvas,preserveDrawingBuffer:!!opsi.simpan,antialias:true});
 R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,120);
 const C=c=>new T.Color(c).convertSRGBToLinear();
 sc.fog=new T.Fog(0xffffff,17,44);
 const hemi=new T.HemisphereLight(C('#cfe9ff'),C('#a3a46a'),.76);sc.add(hemi);
 const sun=new T.DirectionalLight(C('#ffe9c4'),.92);sun.position.set(-3,8,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=2.2;
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-3,near:1,far:24});sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;sc.add(sun);const rim=new T.DirectionalLight(C('#8fd0ff'),.55);rim.position.set(4,4,-6);sc.add(rim);

 /* bahan & garis tepi tebal */
 const HITAM='#1b1420',mats={},outs={},TEPI={value:new T.Color(1,.9,.7)};
 const kilau=(m,k)=>{if(m.color&&m.color.r+m.color.g+m.color.b<.05)return m;m.onBeforeCompile=s=>{s.uniforms.tepi=TEPI;s.uniforms.kT={value:k};s.fragmentShader='uniform vec3 tepi;uniform float kT;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>','{float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);gl_FragColor.rgb+=tepi*fr*kT*(.35+.65*clamp(normal.y*.6+.4+normal.x*.35,0.,1.));}\n#include <tonemapping_fragment>')};return m};
 const M=(c,r=.62)=>mats[c+r]||(mats[c+r]=kilau(new T.MeshStandardMaterial({color:C(c),roughness:r,metalness:0}),.3));
 const garis=w=>outs[w]||(outs[w]=(()=>{const m=new T.MeshBasicMaterial({color:C(HITAM),side:T.BackSide});m.onBeforeCompile=s=>{s.uniforms.tb={value:w};s.vertexShader='uniform float tb;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*tb;')};return m})());
 function benda(geo,mat,w=.022,bayang=true){const m=new T.Mesh(geo,typeof mat==='string'?M(mat):mat);m.castShadow=bayang;if(w)m.add(new T.Mesh(geo,garis(w)));return m}
 const bulat=(x,y,z,seg=24)=>{const g=new T.SphereGeometry(1,seg,Math.round(seg*.75));g.scale(x,y,z);return g};
 const taruh=(m,x,y,z,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m};
 function kanvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}

 /* ---- tokoh stik ---- */
 function wajah(kulit,alis,mode){return kanvasTex(320,320,g=>{g.fillStyle=kulit;g.fillRect(0,0,320,320);g.lineCap=g.lineJoin='round';g.strokeStyle=HITAM;
  g.fillStyle='rgba(255,80,70,.3)';[84,236].forEach(x=>{g.beginPath();g.ellipse(x,206,20,13,0,0,7);g.fill()});
  const tutup=mode==='kedip'||mode==='senang',lebar=mode==='kaget'?1.18:1;
  [118,202].forEach((x,i)=>{const d=i?1:-1;g.lineWidth=9;
   if(tutup){g.beginPath();g.arc(x,mode==='senang'?158:142,25,mode==='senang'?PI*1.1:.1*PI,mode==='senang'?PI*1.9:.9*PI);g.stroke()}
   else{g.fillStyle='#fff';g.beginPath();g.ellipse(x,144,28*lebar,36*lebar,0,0,7);g.fill();g.stroke();const pr=mode==='kaget'?9:14;g.fillStyle=HITAM;g.beginPath();g.ellipse(x+(mode==='kaget'?0:8),148+(mode==='sedih'?6:0),pr,pr*1.35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+12,140,5,0,7);g.fill();
    if(mode==='fokus'||mode==='sedih'){g.save();g.beginPath();g.ellipse(x,144,28,36,0,0,7);g.clip();g.fillStyle=kulit;g.beginPath();if(mode==='fokus'){g.moveTo(x-40,i?128:104);g.lineTo(x+40,i?104:128)}else{g.moveTo(x-40,i?104:130);g.lineTo(x+40,i?130:104)}g.lineTo(x+40,90);g.lineTo(x-40,90);g.fill();g.stroke();g.restore()}}
   g.lineWidth=alis*1.35;g.beginPath();if(mode==='fokus'){g.moveTo(x-d*28,106);g.lineTo(x+d*24,84)}else if(mode==='sedih'){g.moveTo(x-d*24,78);g.lineTo(x+d*26,98)}else{const y=mode==='kaget'?72:mode==='senang'?92:88;g.moveTo(x-25,y+8);g.quadraticCurveTo(x,y-8,x+25,y+8)}g.stroke()});
  g.lineWidth=9;g.beginPath();
  if(mode==='sedih'){g.arc(160,250,28,PI*1.15,PI*1.85);g.stroke()}
  else if(mode==='tiup'){g.fillStyle='#5a1f28';g.ellipse(166,224,13,15,0,0,7);g.fill();g.stroke()}
  else if(mode==='kaget'){g.fillStyle='#5a1f28';g.ellipse(160,230,21,29,0,0,7);g.fill();g.stroke();g.fillStyle='#ff8d92';g.beginPath();g.ellipse(160,246,12,9,0,0,7);g.fill()}
  else if(mode==='gigi'){g.fillStyle='#fff';g.moveTo(108,200);g.quadraticCurveTo(160,210,212,200);g.quadraticCurveTo(208,252,160,254);g.quadraticCurveTo(112,252,108,200);g.fill();g.stroke();g.lineWidth=4;g.strokeStyle='#8fa3bd';g.beginPath();[128,144,160,176,192].forEach(x=>{g.moveTo(x,206);g.lineTo(x,248-Math.abs(x-160)*.35)});g.moveTo(112,227);g.quadraticCurveTo(160,234,208,227);g.stroke();g.strokeStyle=HITAM}
  else if(mode==='fokus'){g.fillStyle='#fff';g.moveTo(126,212);g.lineTo(194,212);g.quadraticCurveTo(202,236,180,238);g.lineTo(140,238);g.quadraticCurveTo(118,236,126,212);g.fill();g.stroke();g.lineWidth=5;g.beginPath();[143,160,177].forEach(x=>{g.moveTo(x,213);g.lineTo(x,237)});g.moveTo(124,225);g.lineTo(196,225);g.stroke()}
  else{const b=mode==='senang'?1.15:mode==='bicara'?1:.8,h=mode==='bicara'?.8:1;g.moveTo(160-38*b,206);g.quadraticCurveTo(160,214,160+38*b,206);g.quadraticCurveTo(160,206+66*b*h,160-38*b,206);g.fillStyle='#7a2230';g.fill();g.stroke();g.save();g.clip();g.fillStyle='#fff';g.fillRect(120,200,80,14);g.fillStyle='#ff8d92';g.beginPath();g.ellipse(160,206+31*b,20*b,11*b,0,0,7);g.fill();g.restore()}
 })}
 const gKep=bulat(.36,.43,.25,32);{const p=gKep.attributes.position,u=gKep.attributes.uv;for(let i=0;i<p.count;i++){let x=p.getX(i)/.36,y=p.getY(i)/.43;if(p.getZ(i)<0){const l=Math.hypot(x,y)||1;x/=l;y/=l}u.setXY(i,.5+x*.5,.5+y*.5)}}
 const gSil=new T.CylinderGeometry(1,1,1,10),hitam=M(HITAM,.45);
 const gSendi=new T.SphereGeometry(1,12,9);
 function tulang(g,r,w){const mt=w?M(w):hitam,m=new T.Mesh(gSil,mt),s=new T.Mesh(gSendi,mt);m.castShadow=true;s.scale.setScalar(r);g.add(m,s);const up=V(0,1,0),d=V();return(a,b)=>{d.subVectors(b,a);const L=d.length()||.001;m.position.addVectors(a,b).multiplyScalar(.5);m.scale.set(r,L,r);m.quaternion.setFromUnitVectors(up,d.divideScalar(L));s.position.copy(b)}}
 /* lengan yang terangkat lewat di samping kepala, jangan melintang di atas mata */
 const lenganBlk=()=>{const m=hitam.clone(),yk={value:9};m.yk=yk;m.customProgramCacheKey=()=>'lenganblk';m.onBeforeCompile=s=>{s.uniforms.yk=yk;s.vertexShader='uniform float yk;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 q=projectionMatrix*vec4(mvPosition.xy,mvPosition.z-.75*smoothstep(yk-.36,yk-.24,position.y),1.);gl_Position.z=q.z/q.w*gl_Position.w;}')};return m};
 /* selang lentur: melengkung halus lewat siku/lutut */
 function selang(g,r0,r1){const N=12,Q=9,geo=new T.BufferGeometry(),n=(N+1)*Q,ps=new Float32Array(n*3),nr=new Float32Array(n*3),ix=[];
  for(let i=0;i<N;i++)for(let j=0;j<Q-1;j++){const a=i*Q+j,b=a+Q;ix.push(a,b,a+1,b,b+1,a+1)}
  geo.setAttribute('position',new T.BufferAttribute(ps,3));geo.setAttribute('normal',new T.BufferAttribute(nr,3));geo.setIndex(ix);const m=new T.Mesh(geo,hitam);g.slg=m;m.castShadow=true;m.frustumCulled=false;g.add(m);
  const c=V(),p=V(),d=V(),u=V(),w=V(),X=V(1,0,0),Y=V(0,0,1);
  return(a,k,b)=>{c.copy(k).multiplyScalar(4/3).addScaledVector(a,-1/6).addScaledVector(b,-1/6);for(let i=0;i<=N;i++){const t=i/N,o=1-t,r=mix(r0,r1,t);
    p.set(0,0,0).addScaledVector(a,o*o*o).addScaledVector(c,3*o*t).addScaledVector(b,t*t*t);d.set(0,0,0).addScaledVector(a,-3*o*o).addScaledVector(c,3*o-3*t).addScaledVector(b,3*t*t).normalize();
    u.crossVectors(d,Math.abs(d.x)>.9?Y:X).normalize();w.crossVectors(d,u);for(let j=0;j<Q;j++){const q=j/(Q-1)*2*PI,x=cos(q),y=sin(q),e=(i*Q+j)*3;for(const[l,h]of[['x',0],['y',1],['z',2]]){const v=u[l]*x+w[l]*y;nr[e+h]=v;ps[e+h]=p[l]+v*r}}}
   geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true}}
 const MTs={},MT=c=>MTs[c]||(MTs[c]=kilau(new T.MeshStandardMaterial({color:C(c).multiplyScalar(.62),emissive:C(c),emissiveIntensity:.4,roughness:.55}),.2));
 const bendaT=(g,m,w=.022,b)=>benda(g,typeof m==='string'?MT(m):m,w?w*1.35:0,b);
 /* tangan 5 jari: 12 ruas digambar sekali (instanced) supaya ringan. Lokal: jari ke -y, telapak menghadap +z, ibu jari di sisi x=sisi */
 const gRuas=new T.SphereGeometry(1,12,9),gOb=new T.Object3D(),_q=new T.Matrix4();
 function tangan(sisi){const g=new T.Group(),N=12,a=new T.InstancedMesh(gRuas,new T.MeshStandardMaterial({color:C('#ffffff').multiplyScalar(.72),emissive:C('#dfe8f5'),emissiveIntensity:.3,roughness:.85}),N),sk=new T.Group(),b=new T.InstancedMesh(gRuas,new T.MeshBasicMaterial({color:C(HITAM),side:T.BackSide}),N);a.castShadow=true;a.frustumCulled=b.frustumCulled=false;sk.add(b,a);sk.scale.setScalar(1.34);g.add(sk,taruh(bendaT(new T.TorusGeometry(.046,.022,8,16),'#ffffff',.014),0,.005,0,PI/2));
  let kc=-1,ks=-1;const p0=V(),p1=V(),ax=V(),ar=V(),up=V(0,1,0);
  const ruas=(i,m,rx,ry,rz,arah,normal)=>{gOb.position.copy(m);if(arah){const y=arah.clone().negate(),z=normal.clone().addScaledVector(y,-normal.dot(y)).normalize(),x=V().crossVectors(y,z);_q.makeBasis(x,y,z);gOb.quaternion.setFromRotationMatrix(_q)}else gOb.quaternion.set(0,0,0,1);gOb.scale.set(rx,ry,rz);gOb.updateMatrix();a.setMatrixAt(i,gOb.matrix);gOb.scale.set(rx+.0088,ry+.0088,rz+.0088);gOb.updateMatrix();b.setMatrixAt(i,gOb.matrix)};
  let kj='';g.jari=(c,s,J)=>{const jx=J?J.map(x=>x.toFixed(2)).join():'';if(Math.abs(c-kc)<.01&&Math.abs(s-ks)<.01&&jx===kj)return;kc=c;ks=s;kj=jx;const c0=c;const Z=V(0,0,1);ruas(0,p0.set(0,-.06,0),.054,.05,.023);ruas(1,p0.set(sisi*.012,-.04,.006),.036,.034,.024);
   for(let j=0;j<4;j++){const c=J?J[3-j]:c0,x=(j-1.5)*.0305*sisi,sp=(j-1.5)*.25*s*sisi*(1-c*.75),t1=c*1.5,t2=c*3.0,L1=[.05,.056,.053,.043][3-j]*1.0,L2=L1*.82;p0.set(x,-.104+Math.abs(j-1.5)*.006,.0);
    ar.set(sin(sp)*cos(t1),-cos(sp)*cos(t1),sin(t1)).normalize();p1.copy(p0).addScaledVector(ar,L1);ruas(2+j*2,ax.copy(p0).lerp(p1,.5),.0128,L1*.62,.0128,ar.clone(),Z);
    ar.set(sin(sp)*cos(t2),-cos(sp)*cos(t2),sin(t2)).normalize();const q=ax.copy(p1).addScaledVector(ar,L2*.5);ruas(3+j*2,q,.0118,L2*.66,.0118,ar.clone(),Math.abs(ar.z)>.95?up:Z)}
   const k=mix(1.05,.25,c)*mix(.75,1,s);p0.set(sisi*.043,-.038,.006);ar.set(sisi*k,-.62-c*.5,.28+c*.9).normalize();p1.copy(p0).addScaledVector(ar,.05);ruas(10,ax.copy(p0).lerp(p1,.5),.0152,.034,.0152,ar.clone(),up);ar.set(sisi*k*mix(.7,-.9,c),-.8,.35+c*.7).normalize();ruas(11,ax.copy(p1).addScaledVector(ar,.022),.0138,.031,.0138,ar.clone(),up);
   a.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=true};
  g.jari(.22,.5);g.kepal=v=>g.jari(v?1:.2,v?0:.5);
  /* arahkan: f arah jari, n hadap telapak */
  g.arah=(f,n)=>{const y=f.clone().negate(),z=n.clone().addScaledVector(y,-n.dot(y));if(z.lengthSq()<1e-4)z.set(0,.01,1).addScaledVector(y,-y.z);z.normalize();const x=V().crossVectors(y,z);_q.makeBasis(x,y,z);g.quaternion.setFromRotationMatrix(_q)};return g}
 function sepatu(w){const g=new T.Group();g.add(taruh(bendaT(bulat(.095,.085,.165,18),w,.02),0,.085,.055));const sol=bendaT(bulat(.1,.032,.175,18),'#ffffff',.016);g.add(taruh(sol,0,.03,.055));for(let i=0;i<2;i++)g.add(taruh(new T.Mesh(new T.CylinderGeometry(.012,.012,.1,6),M('#ffffff')),0,.163-i*.02,.05+i*.055,0,0,PI/2));
  g.add(taruh(new T.Mesh(new T.TorusGeometry(.028,.01,6,12),M('#ffffff')),.035,.175,.035,.5,.4,0),taruh(new T.Mesh(new T.TorusGeometry(.028,.01,6,12),M('#ffffff')),-.035,.175,.035,.5,-.4,0));
  g.add(taruh(bendaT(new T.CylinderGeometry(.045,.05,.09,12),'#ffffff',.014),0,.17,-.03));return g}
 function kakiPolos(w,s){const g=new T.Group();g.add(taruh(bendaT(bulat(.066,.05,.15,16),w,.018),0,.052,.05),taruh(bendaT(bulat(.045,.075,.05,12),w,.016),0,.115,-.04));for(let i=0;i<5;i++)g.add(taruh(bendaT(bulat(i?.017:.024,i?.018:.024,.026,8),w,.01),-s*(.046-i*.023),.035,.195-i*.012));return g}
  /* ===================== WAJAH HIDUP ===================== */
 const E0={ay:0,ar:0,aa:0,kl:0,kd:0,sy:0,mb:1,ps:1,px:7,py:3,ml:31,mo:.3,s:.55,bl:0,gg:0,ld:0,mr:.15,kr:0},EK={
  biasa:{},kedip:{kd:1,s:.4,ml:26,mo:.06},senang:{kd:1,sy:1,ay:.25,ml:44,mo:.9,s:.8,mr:.6},girang:{mb:1.12,ay:.75,ml:45,mo:1.05,s:.8,mr:.6,px:3},sedih:{ar:-1,kl:.25,ay:.15,s:-1,ml:27,mo:.02,py:9,mr:0},
  tiup:{ml:14,bl:.9,mo:.36,ay:.25,mr:.7,kl:.18},hirup:{ml:22,bl:.95,mo:.8,ay:.45,mb:1.05},fokus:{ar:.85,kl:.24,ml:34,mo:.4,s:.05,gg:1,px:9},kaget:{mb:1.2,ps:.62,ay:1,ml:25,bl:1,mo:1.05,s:0,px:2,py:3},bicara:{ml:33,mo:.55,s:.5,ay:.2},gigi:{ml:50,mo:.62,s:.35,gg:1,ay:.2},
  incar:{ar:.5,aa:.35,kl:.36,ml:17,mo:.02,s:.2,ld:1,px:10},hentak:{ar:1.05,kl:.4,ml:46,mo:.6,s:-.05,gg:1,mr:.75,ay:-.1},teriak:{ar:1.05,kl:.16,ml:37,mo:1.2,s:-.1,bl:.35,mr:.6,mb:1.04},lelah:{ar:-.45,kl:.42,ml:25,mo:.72,bl:.3,s:0,mr:.95,kr:1,py:6},
  lega:{kd:1,ml:29,mo:.06,s:.8,ay:.25,mr:.4,kr:.35},bangga:{aa:.8,kl:.26,ay:.2,ml:36,mo:.16,s:1,px:11,mr:.35},tegang:{ar:.8,kl:.26,ml:42,mo:.46,gg:1,s:-.1,mr:.8,kr:1},tenang:{kd:1,ml:23,mo:.02,s:.7,ay:.05},waspada:{mb:1.08,ar:.4,ay:.35,ml:16,mo:0,s:-.15,px:11},semangat:{ar:.45,mb:1.06,ml:41,mo:.75,s:.7,mr:.4,px:9}};
 function gambarMuka(g,kulit,al,e,t){const H=HITAM;g.fillStyle=kulit;g.fillRect(0,0,320,320);g.lineCap=g.lineJoin='round';g.strokeStyle=H;
  g.fillStyle='rgba(255,80,70,'+(.24+e.mr*.3).toFixed(3)+')';[84,236].forEach(x=>{g.beginPath();g.ellipse(x,206,19+e.mr*5,12+e.mr*3,0,0,7);g.fill()});
  [118,202].forEach((x,i)=>{const d=i?1:-1,ry=36*e.mb*(1-e.kd);g.lineWidth=9;
   if(ry<9){const y=mix(150,154,e.sy),c=mix(12,-22,jepit(e.sy))*(1-Math.min(.8,Math.max(0,e.ar)));g.beginPath();g.moveTo(x-25,y+(d<0?-1:1)*0-c*.35+(e.ar>.3?-d*5:0));g.quadraticCurveTo(x,y+c,x+25,y-c*.35+(e.ar>.3?d*-5:0));g.stroke()}
   else{const rx=28*(1+(e.mb-1)*.9),cy=145+e.kd*9;g.fillStyle='#fff';g.beginPath();g.ellipse(x,cy,rx,ry,0,0,7);g.fill();g.save();g.clip();const pr=14*e.ps;g.fillStyle=H;g.beginPath();g.ellipse(x+e.px,cy+e.py,pr,pr*1.35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+e.px+4.5*e.ps,cy+e.py-8*e.ps,5*Math.sqrt(e.ps),0,7);g.fill();
    if(e.kl>.03){const b=cy-ry+ry*2*e.kl,m=e.ar*13;g.fillStyle=kulit;g.beginPath();g.moveTo(x-d*44,b+m);g.lineTo(x+d*44,b-m);g.lineTo(x+d*44,40);g.lineTo(x-d*44,40);g.closePath();g.fill();g.beginPath();g.moveTo(x-d*44,b+m);g.lineTo(x+d*44,b-m);g.stroke()}g.restore();g.beginPath();g.ellipse(x,cy,rx,ry,0,0,7);g.stroke()}
   /* alis: ujung dalam turun saat marah/tegang, naik saat sedih */
   const y=91-e.ay*20-(i?e.aa*15:-e.aa*3),dl=x-d*26,lu=x+d*26;g.lineWidth=al*1.35;g.beginPath();g.moveTo(dl,y+4+e.ar*14);g.quadraticCurveTo(x,y-9*(1-Math.min(1,Math.abs(e.ar))*.7),lu,y+4-e.ar*9);g.stroke()});
  /* mulut */
  const w=e.ml,y=207-e.s*5,at=y+e.s*9-e.bl*27*Math.min(1,e.mo),bw=y+e.s*20+66*e.mo+4;g.lineWidth=9;const bibir=()=>{g.beginPath();g.moveTo(160-w,y);if(e.bl>.02){const k=e.bl*w*.35;g.bezierCurveTo(160-w-k*.2,at+(y-at)*(1-e.bl),160-w*.55,at,160,at);g.bezierCurveTo(160+w*.55,at,160+w+k*.2,at+(y-at)*(1-e.bl),160+w,y)}else g.quadraticCurveTo(160,at,160+w,y);const B=(y+bw)/2+4,q=y+(B-y)*.62;g.bezierCurveTo(160+w*.97,q,160+w*.6,B,160,B);g.bezierCurveTo(160-w*.6,B,160-w*.97,q,160-w,y);g.closePath()};
  if(e.mo<.09){g.beginPath();g.moveTo(160-w,y);g.quadraticCurveTo(160,y+e.s*26,160+w,y);g.stroke()}
  else{const dasar=(y+bw)/2+4,tg=dasar-Math.min(y,at);bibir();g.fillStyle='#7a2230';g.fill();g.save();g.clip();g.fillStyle='#ff8d92';g.beginPath();g.ellipse(160,dasar+1,w*.55,tg*.34,0,0,7);g.fill();if(e.gg>.05){g.globalAlpha=jepit(e.gg);g.fillStyle='#fff';g.fillRect(100,100,120,200);g.strokeStyle='#8fa3bd';g.lineWidth=3;g.beginPath();for(let k=-3;k<=3;k++){g.moveTo(160+k*15,150);g.lineTo(160+k*15,300)}g.moveTo(100,y+tg*.42);g.lineTo(220,y+tg*.42);g.stroke();g.globalAlpha=1;g.strokeStyle=H}else if(e.bl<.6){g.fillStyle='#fff';g.fillRect(100,at-6,120,Math.min(16,tg*.32)+8)}g.restore();g.strokeStyle=H;g.lineWidth=9;bibir();g.stroke()}
  if(e.ld>.1){g.fillStyle='#ff8d92';g.lineWidth=6;g.beginPath();g.ellipse(160+w*.7,y+7,9*e.ld,10*e.ld,-.3,0,7);g.fill();g.stroke()}
  /* keringat: butir meluncur di pelipis */
  if(e.kr>.08)[[62,.0,.55],[258,.45,.47],[92,.7,.4]].forEach(([x,f,v])=>{const u=(t*v+f)%1,yy=74+u*105,a=Math.min(1,u*6,(1-u)*5)*Math.min(1,e.kr);g.globalAlpha=a;g.fillStyle='#8fe0ff';g.strokeStyle='#2b86c5';g.lineWidth=3.5;g.beginPath();g.moveTo(x,yy-15);g.quadraticCurveTo(x+11,yy+1,x+8,yy+6);g.arc(x,yy+5,8,0,PI);g.quadraticCurveTo(x-10,yy,x,yy-15);g.fill();g.stroke();g.globalAlpha=1;g.strokeStyle=H})}
 /* ekspresi menurut gerakan g, fase u (0..1), lama bermain t, dan saat puncak kn */
 function raut(g,nama,u,t,kn,p){const G1=nama||g,x=kn===undefined?9:((u-kn+.5)%1+1)%1-.5,ada=r=>r.test(g)||r.test(G1),berat=t>7;
  if(ada(/^gaya(bebas|dada)$/))return p.muka==='bicara'?'hirup':'tiup';
  if(ada(/^(pukul|pukulsamping|pukulatas|tendangdepan|tendangt|tendangsabit|sabitatas|kombinasi)$/))return kn===undefined?((t%1.3)<.35?'teriak':'fokus'):x>-.32&&x<-.07?'incar':x>=-.07&&x<.12?'teriak':'waspada';
  if(ada(/^tangkis/))return x>-.12&&x<.12?'hentak':'waspada';if(ada(/^elak/))return x>-.3&&x<.14?'kaget':x<.36?'lega':'waspada';
  if(ada(/^(smash|smashraket|smashkasti|tolakpeluru|blok|servis|lompatjauh|lambung|kasti|raket|raketbawah|netting|drive|sundul)$/)){const k=kn===undefined?.4:kn,y=((u-k+.5)%1+1)%1-.5;return y>-.36&&y<-.08?'incar':y>=-.08&&y<.11?'hentak':y<.36?(ada(/smash|jauh|peluru|kasti/)?'girang':'semangat'):'waspada'}
  if(ada(/^(tembak|layup|tendang|tendangdalam|tendangluar|crossing|bowling|gelinding|lempar|lemparbawah|kedalam)$/)){const k=kn===undefined?.4:kn,y=((u-k+.5)%1+1)%1-.5;return y>-.36&&y<-.05?'incar':y>=-.05&&y<.09?'hentak':y<.4?'girang':'biasa'}
  if(ada(/^(squat|beban|lunge)$/)){const y=((u-.52+.5)%1+1)%1-.5;return y>-.16&&y<.2?'hentak':berat&&y>=.2?'lelah':y>=.2?'lega':'tiup'}
  if(g==='pushup')return u>.28&&u<.72?'hentak':berat?'lelah':'tiup';if(ada(/^(plank|kapal|lilin|kudatengah|tolakan)$/))return t%6>4.4?'hentak':'tegang';
  if(g==='tarik'||g==='tarik2')return t%2.4<1.5?'hentak':'tegang';
  if(ada(/^(bangau|titian|jinjit|berputar|meliuk)$/))return t%5<3.4?'incar':t%5<4.1?'kaget':'lega';
  if(ada(/^(lari|zigzag|lariDribel|jogging|siapstart|bersedia|tegap)$/)){if(ada(/siapstart|bersedia/))return'incar';const q=t%6;return berat&&q<3?'lelah':q<2.6?'semangat':q<3.8?'tiup':'fokus'}
  if(ada(/^(loncat|lompat|bintang|lompattali|engklek|squatjump|lutut|zigzag)$/)){const q=t%5;return berat&&q<1.6?'lelah':q<3?'girang':q<3.8?'tiup':'senang'}
  if(ada(/^(guling)$/))return u<.18?'incar':u<.75?'tegang':'girang';if(ada(/^(bungkuk|peregpaha|rentang|bungkukluncur|putarlengan|ayunlengan|ayunsamping|tekuklengan|ayunkaki)$/))return t%4.4<2.2?'tiup':'lega';
  if(ada(/^(tari|sorak|ayunan|injakair|lambai|hompimpa|tepuk|jabat|makan|merangkak)$/))return t%2.6<1.5?'girang':'senang';
  if(ada(/^(dribel|silang|giringkaki|sepeda)$/))return t%4<1.6?'fokus':t%4<3?'semangat':'incar';if(ada(/^(tangkap|passbawah|passatas|jaga|operdada|operpantul|operatas)$/))return x>-.2&&x<.1?'fokus':x<.32&&x>0?'semangat':'waspada';
  if(ada(/^(siap|pasang|kuda|kudabelakang|boxout)$/))return t%4<2.8?'waspada':'fokus';if(ada(/^(jelas|tulis|foul)$/))return sin(t*11)>.1?'bicara':'biasa';
  if(ada(/^(jalan|jalantegap|jalancepat|mundur|menyamping)$/))return t%7<4.6?'biasa':t%7<5.8?'girang':'tiup';
  if(ada(/^(berdiri|hormat|minum|lihat)$/)){const q=t%9;return q<4?'biasa':q<5.4?'bangga':q<7?'biasa':q<8?'girang':'senang'}return p.muka}
 const MOTIF=(c,j)=>{if(!j||j==='garis')c.fillRect(0,112,256,20);else if(j==='belang')for(let y=30;y<190;y+=40)c.fillRect(0,y,256,17);else if(j==='tegak')for(let x=8;x<256;x+=34)c.fillRect(x,0,14,196);else if(j==='titik')for(let y=16;y<196;y+=30)for(let x=(y/30&1)*15+8;x<256;x+=30){c.beginPath();c.arc(x,y,6.5,0,7);c.fill()}else if(j==='dua')c.fillRect(128,0,128,196);else if(j==='selempang'){c.beginPath();c.moveTo(40,0);c.lineTo(84,0);c.lineTo(226,196);c.lineTo(182,196);c.fill()}else if(j==='petir'){c.beginPath();[[0,118],[52,86],[72,112],[128,78],[148,104],[204,72],[256,100],[256,124],[204,98],[148,130],[128,104],[72,138],[52,112],[0,144]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()}};
 function tokoh(o){
  const g=new T.Group(),k={};
  const tex={};for(const m of['biasa','kedip','senang','sedih','tiup','fokus','kaget','bicara','gigi'])tex[m]=wajah(o.kulit,o.alis||7,m);
  const rata=t=>kilau(new T.MeshStandardMaterial({map:t,color:new T.Color(.62,.62,.62),emissive:new T.Color(1,1,1),emissiveMap:t,emissiveIntensity:.4,roughness:.55}),.2),mk=rata(tex.biasa);
  const kep=new T.Group();kep.add(bendaT(gKep,mk,.026));g.add(kep);
  const nR=kep.children.length;let AY=[],ax9=0,vx9=0,az9=0,vz9=0,lb9=0,vb9=0,z09=0,t09=0;
  if(o.rambut==='jabrik'){const c=bendaT(new T.SphereGeometry(.385,24,12,0,PI*2,0,PI*.36),o.wr||'#2b1a12',.02);c.scale.set(1,1.05,.76);c.position.y=.04;kep.add(c);for(let i=-2;i<3;i++)kep.add(taruh(bendaT(new T.ConeGeometry(.075,.24,10),o.wr||'#2b1a12',.02),i*.105,.46-Math.abs(i)*.045,0,.12,0,-i*.32))}
  if(o.rambut==='kuncir'){const w=o.wr||'#3a2014',c=bendaT(new T.SphereGeometry(.392,28,14,0,PI*2,0,PI*.4),w,.02);c.scale.set(1,1.08,.78);c.position.y=.04;kep.add(c,taruh(bendaT(bulat(.15,.075,.05,14),w,.016),.13,.3,.215,.3,0,-.45),taruh(bendaT(bulat(.15,.075,.05,14),w,.016),-.13,.3,.215,.3,0,.45));[-1,1].forEach(s=>{const k=new T.Group();k.add(bendaT(bulat(.055,.045,.055,12),o.pita,.014),taruh(bendaT(bulat(.1,.17,.095,16),w,.02),s*.07,-.14,-.01,0,0,s*.28),taruh(bendaT(bulat(.06,.09,.055,12),w,.018),s*.12,-.29,-.01,0,0,s*.1));k.position.set(s*.37,.14,-.05);kep.add(k)})}
  if(o.rambut==='topi'){const c=bendaT(new T.SphereGeometry(.385,28,14,0,PI*2,0,PI*.42),o.topi,.024);c.scale.set(1,1.1,.8);c.position.y=.05;kep.add(c);kep.add(taruh(bendaT(bulat(.27,.03,.2,20),o.brim,.02),0,.17,.3,.18));kep.add(taruh(bendaT(bulat(.035,.03,.035,10),o.brim,.014),0,.475,0))}
  if(o.renang){const c=bendaT(new T.SphereGeometry(.395,28,14,0,PI*2,0,PI*.43),o.topi,.024);c.scale.set(1,1.1,.8);c.position.y=.05;kep.add(c,taruh(polos(new T.SphereGeometry(.4,28,6,0,PI*2,PI*.3,PI*.05),'#ffffff'),0,.05,0));kep.children[kep.children.length-1].scale.set(1,1.1,.8);
   [-1,1].forEach(s=>kep.add(taruh(bendaT(bulat(.095,.07,.04,16),'#22304a',.014),s*.115,.255,.25,-.45,s*.2,0),taruh(bendaT(bulat(.07,.047,.03,14),'#7fe0ff',.006),s*.115,.262,.275,-.45,s*.2,0)))}
  {const w=o.wr||'#2b1a12',topi=(t,s=1.05)=>{const c=bendaT(new T.SphereGeometry(.39,28,14,0,PI*2,0,PI*t),w,.02);c.scale.set(1,s,.78);c.position.y=.04;return c},b=(x,y,z,a,B,c,k,rz)=>taruh(bendaT(bulat(a,B,c,14),k||w,.018),x,y,z,0,0,rz||0);
  if(o.rambut==='cepak')kep.add(topi(.35,1.04));
  if(o.rambut==='ikal'){kep.add(topi(.36));for(let i=0;i<22;i++){const a=i*2.4,r=Math.sqrt((i+.5)/22),x=cos(a)*r*.38,z=sin(a)*r*.27;kep.add(b(x,.17+Math.sqrt(Math.max(0,1-r*r))*.34,z,.12,.115,.11))}}
  if(o.rambut==='mohawk'){kep.add(topi(.3,1.02));for(let i=0;i<5;i++)kep.add(taruh(bendaT(new T.ConeGeometry(.1,.34,10),w,.02),0,.52-Math.abs(i-1.6)*.03,.17-i*.1,.35-i*.22))}
  if(o.rambut==='bob'){kep.add(topi(.4,1.08),b(0,-.02,-.17,.37,.36,.15));[-1,1].forEach(s=>kep.add(b(s*.36,.0,.02,.085,.29,.17,w,s*.06),b(s*.15,.29,.21,.16,.07,.05,w,s*-.4)))}
  if(o.rambut==='ekor'){kep.add(topi(.4,1.08),b(.12,.3,.215,.17,.07,.05,w,-.4),b(-.15,.29,.21,.13,.065,.05,w,.45),b(.2,.5,-.12,.07,.06,.07,o.pita),b(.38,.48,-.14,.13,.1,.1,w,-.5),b(.5,.3,-.14,.09,.17,.09,w,.2))}
  if(o.rambut==='sanggul'){kep.add(topi(.4,1.08),b(.12,.3,.215,.16,.07,.05,w,-.42),b(-.12,.3,.215,.16,.07,.05,w,.42));[-1,1].forEach(s=>kep.add(b(s*.25,.45,-.02,.13,.125,.12),b(s*.2,.38,.02,.075,.035,.07,o.pita,s*-.6)))}
  if(o.rambut==='kepang'){kep.add(topi(.4,1.08),b(.12,.3,.215,.17,.07,.05,w,-.42),b(-.14,.29,.21,.14,.065,.05,w,.45));for(let i=0;i<5;i++)kep.add(b(.36+(i%2)*.025,-.02-i*.105,.05+i*.02,.085-i*.007,.075,.08));kep.add(b(.37,-.52,.13,.055,.035,.055,o.pita),b(.37,-.6,.13,.045,.07,.045))}
  if(o.rambut==='robot'){kep.add(topi(.3,1.03),taruh(bendaT(new T.CylinderGeometry(.018,.018,.2,8),w,.014),0,.53,0),b(0,.66,0,.06,.06,.06,'#ff4b3e'));[-1,1].forEach(s=>kep.add(taruh(bendaT(new T.CylinderGeometry(.09,.09,.08,16),'#4cc9ff',.016),s*.4,.02,0,0,0,PI/2)))}
  if(o.rambut==='harimau'){[-1,1].forEach(s=>{kep.add(b(s*.25,.38,0,.12,.12,.06,o.kulit),b(s*.25,.375,.045,.07,.07,.035,'#fff3d6'));kep.add(b(s*.37,.06,.08,.02,.07,.05,'#1b1420',s*.9),b(s*.37,-.08,.08,.02,.06,.05,'#1b1420',s*1.2))});kep.add(b(0,.4,.13,.028,.1,.05,'#1b1420'),b(.11,.37,.15,.024,.08,.05,'#1b1420',-.3),b(-.11,.37,.15,.024,.08,.05,'#1b1420',.3))}
  if(o.rambut==='poni'){kep.add(topi(.4,1.08));for(let i=-2;i<3;i++)kep.add(b(i*.125,.235-Math.abs(i)*.02,.26-Math.abs(i)*.035,.08,.1,.05,w,i*-.12))}
  if(o.rambut==='gondrong'){kep.add(topi(.42,1.08),b(0,-.16,-.17,.4,.5,.14));[-1,1].forEach(s=>kep.add(b(s*.385,-.12,-.02,.075,.42,.13,w,s*.05),b(s*.16,.3,.21,.17,.06,.05,w,s*-.5)))}
  if(o.rambut==='belah'){kep.add(topi(.38,1.1),b(-.06,.4,.12,.3,.13,.22,w,.18),b(.17,.33,.2,.18,.09,.08,w,-.35))}
  if(o.rambut==='plontos')kep.add(topi(.33,1.0));
  if(o.rambut==='afro')for(let i=0;i<34;i++){const a=i*2.4,q=i/34,r=Math.sqrt(1-Math.pow(1-q*.85,2));kep.add(b(cos(a)*r*.43,.14+(1-q*.85)*.42,sin(a)*r*.33-.05,.17,.165,.16))}
  AY=(/gondrong|ekor|kepang|kuncir|bob/.test(o.rambut)?kep.children.slice(nR).filter(q=>q.position.y<.34&&(Math.abs(q.position.x)>.3||q.position.z<-.1)):[]).map(q=>({q,p:q.position.clone(),r:q.rotation.clone(),s:Math.sign(Math.round(q.position.x*9))}));
  if(o.hias==='topi'){const c=bendaT(new T.SphereGeometry(.415,28,14,0,PI*2,0,PI*.4),o.hw,.024);c.scale.set(1,1.12,.84);c.position.y=.06;kep.add(c,taruh(bendaT(bulat(.28,.03,.21,20),o.hw,.02),0,.2,.33,.18),b(0,.53,0,.035,.03,.035,'#ffffff'))}
  if(o.hias==='telinga')[-1,1].forEach(s=>kep.add(taruh(bendaT(new T.ConeGeometry(.12,.24,12),o.hw,.018),s*.24,.5,.02,0,0,-s*.35),taruh(bendaT(new T.ConeGeometry(.06,.14,10),'#ffd3df',.004),s*.235,.48,.095,0,0,-s*.35)));
  if(o.hias==='headphone'){const r=bendaT(new T.TorusGeometry(.43,.03,10,30,PI),o.hw,.014);r.position.y=.06;r.scale.set(1,1.12,1);kep.add(r);[-1,1].forEach(s=>kep.add(b(s*.42,.0,0,.07,.14,.12,o.hw)))}
  if(o.hias==='mahkota'){const r=bendaT(new T.CylinderGeometry(.25,.23,.11,20),'#ffc91f',.016);r.position.y=.5;kep.add(r);for(let i=0;i<5;i++){const a=i*PI*2/5+PI/2;kep.add(taruh(bendaT(new T.ConeGeometry(.06,.16,8),'#ffc91f',.014),cos(a)*.21,.61,sin(a)*.21),b(cos(a)*.25,.5,sin(a)*.25,.03,.03,.02,o.hw))}}
  if(o.hias==='bunga'){for(let i=0;i<5;i++){const a=i*PI*2/5;kep.add(b(.27+cos(a)*.1,.33+sin(a)*.1,.2,.068,.068,.035,o.hw))}kep.add(b(.27,.33,.24,.05,.05,.03,'#ffd21f'))}
  if(o.pipi==='bintik')[-1,1].forEach(s=>[[.16,-.1],[.21,-.13],[.25,-.08]].forEach(([x,y])=>kep.add(taruh(polos(bulat(.014,.014,.01,8),'#8a4a26'),s*x,y,.33-x*.32))));
  if(o.pipi==='plester')kep.add(taruh(polos(bulat(.075,.028,.02,12),'#f6d6a8'),.21,-.1,.285,0,.4,.5),taruh(polos(bulat(.022,.024,.02,8),'#e0a86a'),.213,-.1,.296,0,.4,.5));
  if(o.pipi==='cat')[-1,1].forEach(s=>[-.075,-.125].forEach(y=>kep.add(taruh(polos(bulat(.065,.014,.014,10),o.hw||'#ff4b3e'),s*.235,y,.275,0,s*.5,0))));
  if(o.ikat){const r=bendaT(new T.TorusGeometry(.392,.036,10,36),o.ikat,.014);r.rotation.x=PI/2;r.scale.set(1,.79,1);r.position.y=.2;kep.add(r)}
  if(o.kaca)[-1,1].forEach(s=>{const r=bendaT(new T.TorusGeometry(.095,.014,8,24),o.kaca,.004);r.position.set(s*.115,.03,.315);r.rotation.y=s*.22;kep.add(r)})}
{const ki=new T.Group();while(kep.children.length)ki.add(kep.children[0]);ki.scale.set(.77,.77,.57);kep.add(ki)}
  /* badan */
  const baju=kanvasTex(256,256,c=>{c.fillStyle=o.baju;c.fillRect(0,0,256,256);c.fillStyle=o.strip;MOTIF(c,o.motif);c.fillStyle=o.celana;c.fillRect(0,196,256,60);c.fillStyle=HITAM;c.fillRect(0,193,256,5);
   c.beginPath();c.moveTo(104,22);c.lineTo(128,66);c.lineTo(152,22);c.closePath();c.fillStyle=o.kulit;c.fill();c.lineWidth=5;c.strokeStyle=HITAM;c.stroke();
   if(o.renang){c.fillStyle=o.baju;c.fillRect(0,0,256,256);c.fillStyle=o.strip;c.fillRect(40,0,14,256);c.fillRect(202,0,14,256);c.fillStyle=o.celana;c.fillRect(0,196,256,60);c.beginPath();c.moveTo(92,0);c.lineTo(128,58);c.lineTo(164,0);c.closePath();c.fillStyle=o.kulit;c.fill();c.stroke()}else if(o.nomor){c.fillStyle=o.strip;c.strokeStyle=HITAM;c.lineWidth=7;c.font='900 62px Arial Black,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.strokeText(o.nomor,128,156);c.fillText(o.nomor,128,156)}else{c.fillStyle='#ffffff';c.fillRect(146,142,34,26);c.strokeRect(146,142,34,26)}});
  const gB=new T.LatheGeometry([[0,-.35],[.16,-.345],[.235,-.29],[.255,-.12],[.235,.1],[.19,.27],[.11,.335],[0,.345]].map(p=>new T.Vector2(...p)),26,PI);gB.scale(1,1,.56);
  const bad=bendaT(gB,rata(baju),.026);g.add(bad);
  const leher=tulang(g,.036);
  const L={},R_={};[['L',1,L],['R',-1,R_]].forEach(([n,s,h])=>{h.s=s;h.a=selang(g,.034,.029);h.am=g.slg;h.mb=lenganBlk();h.k=selang(g,.038,.033);h.t=tangan(s);h.p=o.renang?kakiPolos(o.kulit,s):sepatu(o.sepatu);g.add(h.t,h.p)});
  let eh=null,ctx9=null,lirik=1,lx9=0,ly9=0,ub9=0,tg9=0,muka='biasa',kedip=2,py=0,vy=0,pg0=0;
  Object.assign(k,{g,kep,L,R:R_,titik:{},muka:m=>muka=m,skala:o.skala||1});g.scale.setScalar(k.skala);
  const v1=V(),bah=V(),pgl=V(),lea=V(),q=V();
  k.pose=(p,dt)=>{
   kedip-=dt;if(kedip<-.12)kedip=1.5+Math.random()*3;const tx=(p.muka||(kedip<0&&muka==='biasa'?'kedip':muka));if(!jalan||st.jeda){const x=tex[tx]||tex.biasa;if(mk.map!==x)mk.map=mk.emissiveMap=x}else{
    if(!eh){eh=Object.assign({},E0);ctx9=kanvasTex(320,320,()=>{})}const nd=Math.min(.05,dt||0),tj=Object.assign({},E0,EK[tx==='kedip'&&kedip<0?(muka in EK?muka:'biasa'):tx]);if(kedip<0&&!tj.kd)tj.kd=1;
    lirik-=nd;if(lirik<0){lirik=.8+Math.random()*2.2;lx9=(Math.random()-.5)*12;ly9=(Math.random()-.5)*7}if(!EK[tx]||EK[tx].px===undefined){tj.px+=lx9;tj.py+=ly9}
    if(tx==='lelah')tj.mo+=sin(wT*7)*.26;if(tx==='bicara')tj.mo=.35+Math.abs(sin(wT*9)*sin(wT*5.3))*.6;if(tx==='tegang'||tx==='hentak'){tj.ml+=sin(wT*38)*1.6;tj.ar+=sin(wT*31)*.07}if(tx==='girang')tj.mo+=sin(wT*8)*.09;
    let ub=0;const c9=1-Math.exp(-nd*(tx==='kaget'||tx==='teriak'||tx==='hentak'?22:13)),c8=1-Math.exp(-nd*34);for(const q in tj){const v=(tj[q]-eh[q])*(q==='kd'&&!(EK[tx]||{}).kd?c8:q==='kr'?c9*.12:c9);eh[q]+=v;ub+=Math.abs(v)/(q==='ml'||q==='px'||q==='py'?20:1)}
    ub9+=ub;tg9+=nd;if(tg9>.03&&(ub9>.012||eh.kr>.08)||mk.map!==ctx9){ub9=tg9=0;gambarMuka(ctx9.image.getContext('2d'),o.kulit,o.alis||7,eh,wT);ctx9.needsUpdate=true}if(mk.map!==ctx9){mk.map=mk.emissiveMap=ctx9}}
   const ln=p.lean||0,hy=p.hy,hz=p.hz||0;pgl.set(0,hy,hz);bah.set(0,hy+cos(ln)*.5,hz+sin(ln)*.5);
   bad.position.set(0,hy+cos(ln)*.24,hz+sin(ln)*.24);const yb=(p.putar||0)+(p.kamera||0);bad.rotation.set(ln,yb,0);{const nf=jalan?sin(wT*2.3)*.013:0,l=jalan?py*.4:0;bad.scale.set(1-l*.6+nf,(p.gepeng||1)*(1+l),1-l*.6+nf)}
   const kl=p.kp!==undefined?p.kp:ln*.7;kep.position.set(0,bah.y+cos(kl)*.4,bah.z+sin(kl)*.4);kep.rotation.set((p.kp!==undefined?kl:kl*.5)+(p.angguk||0),p.toleh||0,p.miring||0);
   {const yy=kep.position.y+(p.rootY||0),va=dt>0?jepit((yy-pg0)/dt,-4,4):0;pg0=yy;const n=dt>0?Math.min(dt,.03):0;vy+=((-va*.045)-py)*150*n-vy*11*n;py=jepit(py+vy*n,-.13,.13);kep.scale.set(1-py*.5,1+py,1-py*.5)}
   if(AY.length){const n=dt>0?Math.min(dt,.03):0,vz=dt>0?jepit((kep.position.z-z09)/dt,-3,3):0,vt=dt>0?jepit((kep.rotation.y-t09)/dt,-6,6):0;z09=kep.position.z;t09=kep.rotation.y;
    vx9+=((-kep.rotation.x*.7+vz*.12+Math.min(.3,(p.v||0)*.1))-ax9)*95*n-vx9*8*n;ax9=jepit(ax9+vx9*n,-.7,.7);vz9+=((-kep.rotation.z*.7-vt*.05)-az9)*95*n-vz9*8*n;az9=jepit(az9+vz9*n,-.6,.6);vb9+=(-py*3.2-lb9)*110*n-vb9*8*n;lb9=jepit(lb9+vb9*n,-.12,.6);
    AY.forEach(a=>{const rz=az9+a.s*lb9,y0=.34,dy=a.p.y-y0,px=a.p.x*.82,dx=a.p.x-px,c=cos(rz),s=sin(rz),y1=dx*s+dy*c;a.q.position.set(px+dx*c-dy*s,y0+y1*cos(ax9),a.p.z+y1*sin(ax9));a.q.rotation.set(a.r.x+ax9,a.r.y,a.r.z+rz)})}
   leher(bah,q.copy(kep.position).lerp(bah,.55));
   [L,R_].forEach(h=>{const n=h===L?'L':'R',a=p['a'+n]||0,e=p['e'+n]===undefined?.3:p['e'+n],b=p['b'+n]===undefined?.18:p['b'+n];
    const s0=V(h.s*.185*cos(yb),bah.y-.03,bah.z-h.s*.185*sin(yb)),d=(x,o)=>o.set(h.s*sin(b),-cos(x)*cos(b),sin(x)*cos(b));
    const sb=s0.clone(),na=p.X?0:jepit(-cos(a)*cos(b)),ul=1+.1*na;s0.y+=.07*na;h.sb=sb;const siku=d(a,V()).multiplyScalar(.36*ul).add(s0),tg=d(a+e,V()).multiplyScalar(.335*ul).add(siku);h.siku=siku;h.tg=tg;h.bahu=s0;h.lb=d(a+e,V()).normalize();h.kp=p['k'+n]===undefined?p.kepal:p['k'+n];
    
    const f=p['f'+n],m=V(f.x===undefined?h.s*.1:f.x,f.y+.14,f.z-.02),pg=V(h.s*.09,hy-.04,hz);
    /* ujung kaki berputar pada tumit/jari */
    const pt=f.p||0;{const tp=p.X?0:1-jepit((f.y-.05)/.15),n=.15*(1-cos(pt));if(pt>0){m.y+=(sin(pt)*.2-n)*tp;m.z+=((1-cos(pt))*.2+sin(pt)*.0)*tp}else if(pt<0){m.y+=(-sin(pt)*.09-n)*tp}}
    const D=lea.subVectors(m,pg),len=Math.min(D.length(),.7515),l=.376;D.normalize();const tn=V(0,D.z,-D.y).multiplyScalar(-1);if(tn.z<0)tn.multiplyScalar(-1);
    const h2=Math.sqrt(Math.max(0,l*l-len*len/4)),lt=D.clone().multiplyScalar(len/2).add(pg).add(tn.multiplyScalar(h2)),ujung=D.clone().multiplyScalar(len).add(pg);
    h.k(pg,lt,ujung);h.lutut=lt;h.pangkal=pg;h.mata=ujung;h.f=f;h.p.position.set(m.x,ujung.y,ujung.z);h.p.rotation.set(pt,f.w||0,f.r||0,'YXZ');h.p.translateY(-.15);h.kk=h.p.position});
   /* tangan: menempel di bola / sasaran menurut jejak HT, siku dihitung ulang; bahu ikut terangkat saat meraih ke atas */
   {const tr=p.tr,u=p.uh===undefined?(p.u||0):p.uh,H=tr?bacaTangan(tr,u):null,r=.135+(tr&&tr.celah!==undefined?tr.celah:.05),pj=.1;let c=null;k.bolaC=null;
    const ik=(h,t,o,penuh)=>{const U=p.X?0:jepit((t.y-h.sb.y)/Math.max(.2,t.distanceTo(h.sb))),A=h.sb.clone();A.y+=.07*U;const D=V().subVectors(t,A),q0=penuh?D.length()/.6945:tr&&tr.ulur||1+.1*U,l1=.36*q0,l2=.335*q0,mx=(l1+l2)*.9992,m=penuh?mx:jepit(D.length(),.09,mx);D.normalize();const q1=(l1*l1-l2*l2+m*m)/(2*m),hh=Math.sqrt(Math.max(0,l1*l1-q1*q1)),pl=(o?o.clone():V(h.s*.25,-1,-.35));pl.addScaledVector(D,-pl.dot(D)).normalize();h.bahu=A;h.siku=A.clone().addScaledVector(D,q1).addScaledVector(pl,hh);h.tg=A.clone().addScaledVector(D,m);h.lb=V().subVectors(h.tg,h.siku).normalize()};
    if(H){[['R',R_],['L',L]].forEach(([n,h])=>{const x=H[n];if(x.d){x.nb=x.d.clone().negate();x.n.lerp(x.nb,x.w).normalize()}
      if(x.p&&x.g>0){const W=x.p.clone();if(!x.m)W.add(bah);ik(h,h.tg.clone().lerp(W,x.g),x.o)}});
     if(H.R.rp>0){let y=(L.tg.y+R_.tg.y)/2,z=(L.tg.z+R_.tg.z)/2;if(tr.lurus&&H.R.rp>.6){const m=V().addVectors(L.sb,R_.sb).multiplyScalar(.5),q=V(0,y,z).sub(V(0,m.y,m.z)).normalize().multiplyScalar(.7);y=m.y+q.y;z=m.z+q.z}[['R',R_],['L',L]].forEach(([n,h])=>{const x=H[n];ik(h,V(mix(h.tg.x,h.s*x.gp,x.rp),mix(h.tg.y,y,x.rp),mix(h.tg.z,z,x.rp)),V(h.s*.6,-1,-.2),tr.lurus&&x.rp>.6)})}
     [['R',R_],['L',L]].forEach(([n,h])=>{const x=H[n];if(!x.f)x.f=h.lb.clone();if(!x.n)x.n=V(-h.s,0,.15);x.f.addScaledVector(x.n,-x.f.dot(x.n));if(x.f.lengthSq()<.02)x.f.copy(h.lb);x.f.normalize()});
     if(tr.Cb)c=V(...tr.Cb(u)).add(bah);else if(typeof tr.C==='function')c=V(...tr.C(u));else if(Array.isArray(tr.C))c=V(...tr.C);else if(tr.C==='T'){c=V().addVectors(L.tg,R_.tg).multiplyScalar(.5);[H.R,H.L].forEach(x=>{c.addScaledVector(x.f,pj*.5).addScaledVector(x.d||x.n.clone().negate(),-r*.5)});c.x=0}else if(tr.C==='R'){const x=H.R,dd=x.d||x.n.clone().negate();c=R_.tg.clone().addScaledVector(x.f,pj).addScaledVector(dd,-r)}k.bolaC=c}
    [R_,L].forEach(h=>{const x=H&&H[h===L?'L':'R'];let f=h.lb,n=V(-h.s,0,.15);if(x){f=x.f;n=x.n;const w=tr.C==='R'&&h===R_?0:x.w;if(w>0&&c&&x.d){const W=c.clone().addScaledVector(x.d,r).addScaledVector(f,-pj);ik(h,h.tg.clone().lerp(W,w),x.o)}h.t.jari(x.c,x.s,x.j)}else h.t.kepal(h.kp);
     if(k.alih){const a=k.alih[h===L?'L':'R'],s=k.alih.s;h.siku=a.siku.clone().lerp(h.siku,s);h.tg=a.tg.clone().lerp(h.tg,s);f=a.f3.clone().lerp(f,s);if(f.lengthSq()<.02)f=h.lb.clone();f.normalize();n=a.n3.clone().lerp(n,s);if(n.lengthSq()<.02)n=V(-h.s,0,.15);n.normalize()}
     h.am.material=!p.X&&h.tg.y>kep.position.y-.05?h.mb:hitam;h.mb.yk.value=kep.position.y;h.a(h.bahu,h.siku,h.tg);h.t.position.copy(h.tg);h.t.arah(f,n);h.f3=f;h.n3=n})}
   k.bah=bah;k.pgl=pgl;k.ln=ln;const t=k.titik;t.kepala=kep.position;t.badan=bad.position;t.tangan=R_.tg;t.siku=R_.siku;t.lutut=R_.lutut;t.kaki=R_.kk;
  };
  return k}

 /* ===================== GERAK ===================== */
 const kaki=(u,stance,z0,z1,tinggi,tumit)=>{u=((u%1)+1)%1;if(u<stance){const s=u/stance;return{z:mix(z0,z1,s),y:0,p:tumit?(s<.18?mix(-.45,0,s/.18):s>.66?mix(0,.75,(s-.66)/.34):0):(s>.5?mix(.12,.8,(s-.5)*2):.12)}}
   const s=(u-stance)/(1-stance);return{z:mix(z1,z0,hal(s)),y:sin(s*PI)*tinggi,p:tumit?mix(.75,-.45,hal(s)):mix(.9,.05,s)}};
 const G={
  berdiri:t=>({hy:.93+sin(t*2.2)*.008,aL:.05+sin(t*2.2)*.05,aR:.05-sin(t*2.2)*.05,eL:.35,eR:.35,bL:.25,bR:.25,fL:{y:0,z:.03},fR:{y:0,z:-.03},v:0}),
  jalan:t=>{const u=t/1.05,a=sin((u+.2)*2*PI);return{hy:.905+cos(u*4*PI)*.018,lean:.03,fL:kaki(u,.6,.31,-.31,.13,1),fR:kaki(u+.5,.6,.31,-.31,.13,1),aL:-a*.62,aR:a*.62,eL:.38,eR:.38,putar:a*.1,v:.62/.63}},
  lari:t=>{const T0=.62,u=t/T0,a=sin((u+.13)*2*PI),y=Math.max(0,sin((u*2-.61)*2*PI))*.13;return{hy:.875,lean:.24,rootY:y,fL:kaki(u,.36,.3,-.36,.4),fR:kaki(u+.5,.36,.3,-.36,.4),aL:-a*.95,aR:a*.95,eL:1.45,eR:1.45,bL:.22,bR:.22,putar:a*.16,v:.66/(.36*T0)*.8}},
  /* melompat: tolakan kaki kanan, mendarat kaki kiri */
  lompat:t=>{const T0=2.1,u=(t%T0)/T0,p={v:0,bL:.3,bR:.3,eL:.7,eR:.7,fase:0};
   if(u<.26){const s=hal(u/.26);Object.assign(p,{hy:mix(.92,.79,s),lean:mix(.05,.2,s),aL:mix(.1,-.9,s),aR:mix(.1,-.9,s),fR:{y:0,z:.05,p:0},fL:{y:mix(0,.14,s),z:mix(0,-.25,s),p:mix(0,.6,s)}})}
   else if(u<.36){const s=hal((u-.26)/.1);Object.assign(p,{hy:mix(.79,1,s),hz:s*.1,lean:.15,aL:mix(-.9,2.2,s),aR:mix(-.9,1.4,s),fR:{y:0,z:mix(.05,-.12,s),p:s*.8},fL:{y:mix(.14,.45,s),z:mix(-.25,.32,s),p:.1}})}
   else if(u<.66){const s=(u-.36)/.3;Object.assign(p,{rootY:sin(s*PI)*.62,hy:.95,hz:mix(.1,0,s),lean:.12,aL:mix(2.2,1.2,s),aR:mix(1.4,-.6,s),fR:{y:mix(.05,.3,sin(s*PI)),z:mix(-.35,-.5,sin(s*PI)),p:.9},fL:{y:mix(.45,.02,s*s),z:mix(.32,.3,s),p:mix(.1,-.1,s)},v:2.3/(.3*T0),fase:1})}
   else{const s=(u-.66)/.34,k=sin(jepit(s*1.6)*PI);Object.assign(p,{hy:.93-k*.2,lean:.1+k*.14,hz:mix(0,0,s),aL:mix(1.2,.1,hal(s)),aR:mix(-.6,.1,hal(s)),fL:{y:0,z:mix(.3,0,hal(s*1.2)),p:0},fR:{y:mix(.16,0,hal(s*1.8)),z:mix(-.5,.05,hal(s*1.8)),p:mix(.8,0,hal(s*1.8))},fase:2})}
   return p},
  loncat:t=>{const T0=1.9,u=(t%T0)/T0,p={v:0,bL:.26,bR:.26,eL:.45,eR:.45,fase:0},dua=(y,z,pt)=>{p.fL={y,z,p:pt};p.fR={y,z:z-.02,p:pt}};
   if(u<.3){const s=hal(u/.3);Object.assign(p,{hy:mix(.92,.6,s),hz:-.1*s,lean:mix(.03,.5,s),aL:mix(.1,-1.2,s),aR:mix(.1,-1.2,s)});dua(0,.04,0)}
   else if(u<.38){const s=hal((u-.3)/.08);Object.assign(p,{hy:mix(.6,1,s),hz:mix(-.1,.1,s),lean:mix(.5,.08,s),aL:mix(-1.2,2.6,s),aR:mix(-1.2,2.6,s)});dua(0,mix(.04,-.06,s),s*.8)}
   else if(u<.66){const s=(u-.38)/.28,k=sin(s*PI);Object.assign(p,{rootY:k*.68,hy:.95,hz:mix(.1,-.06,s),lean:.1+k*.15,aL:mix(2.6,1.2,s),aR:mix(2.6,1.2,s),v:1.9/(.28*T0),fase:1});dua(k*.3,mix(-.1,.16,s),mix(.7,-.05,s))}
   else{const s=(u-.66)/.34,k=sin(jepit(s*1.5)*PI)*(1-s*.3);Object.assign(p,{hy:.92-k*.34,hz:-.12*k,lean:.05+k*.45,aL:mix(1.2,.1,hal(s)),aR:mix(1.2,.1,hal(s)),fase:2});dua(0,mix(.16,.04,hal(s)),0)}
   return p},
  rentang:t=>({hy:.93+sin(t*3)*.01,aL:.1,aR:.1,eL:.05,eR:.05,bL:1.5+sin(t*3)*.06,bR:1.5-sin(t*3)*.06,fL:{y:0,z:.02},fR:{y:0,z:-.02},v:0,muka:'senang'}),
  patung:t=>{const u=t%5.2;return u<2.6?Object.assign(G.lari(t),{v:0,ditempat:1}):Object.assign(G.lari(.16+Math.floor(t/5.2)*0),{rootY:0,v:0,beku:1,fR:{y:.3,z:.3,p:0},fL:{y:0,z:0,p:0},lean:.1,hy:.92})},
  minum:t=>{const s=hal(sin(t*1.3)*2+.6);return{hy:.93,lean:-.06*s,angguk:-.25*s,aL:.05,eL:.3,bL:.22,aR:mix(.4,1.15,s),eR:mix(1,1.75,s),bR:mix(.2,-.05,s),fL:{y:0,z:.02},fR:{y:0,z:-.02},v:0}},
  lambai:t=>({hy:.93+sin(t*4)*.01,aL:.1,eL:.4,bL:.25,aR:.15,bR:2.45+sin(t*7)*.22,eR:.05,fL:{y:0,z:.02},fR:{y:0,z:-.02},v:0,muka:'senang'}),
  peluit:t=>{const p=t%5.2>2.5;return{hy:.93,aL:.1,eL:.4,bL:.25,aR:p?1.35:.6,eR:p?1.25:.9,bR:p?-.1:.15,fL:{y:0,z:.02},fR:{y:0,z:-.02},v:0,muka:p&&t%5.2<3.8?'tiup':undefined}},
  sorak:t=>{const j=Math.abs(sin(t*5));return{hy:.93-(1-j)*.08,rootY:j*.28,aL:.15,aR:.15,eL:.1,eR:.1,bL:2.35+sin(t*10)*.2,bR:2.35-sin(t*10)*.2,fL:{y:j*.08,z:.02,p:j*.5},fR:{y:j*.08,z:-.02,p:j*.5},v:0,muka:'senang'}},
  sedih:t=>({hy:.9,lean:.14,angguk:.2+sin(t*2)*.04,aL:.1,aR:.1,eL:.15,eR:.15,bL:.12,bR:.12,fL:{y:0,z:.03},fR:{y:0,z:-.02},v:0,muka:'sedih'})
 };
 /* pose kunci: [waktu 0-1, {h tinggi pinggul, n condong, ar/er/br lengan kanan (ayun/siku/samping), al/el/bl kiri, rz/ry/rp/rx kaki kanan, lz/ly/lp/lx kaki kiri, q putar badan, X rebah, Y naik, R miring, t toleh, a angguk}] */
 const DASAR={h:.928,hz:0,n:.03,ar:.05,er:.35,br:.25,al:.05,el:.35,bl:.25,rz:-.03,ry:0,rp:0,rx:0,lz:.03,ly:0,lp:0,lx:0,q:0,X:0,Y:0,R:0,a:0,x:0,kp:9,rw:0,lw:0,rr:0,lr:0};
 const NM=Object.keys(DASAR);
 function K(T0,keys,ex){let c=Object.assign({},DASAR);const F=keys.map(([u,k])=>(c=Object.assign({},c,k),[u,Object.assign({},c)]));F.push([1,F[0][1]]);
  const M=NM.map(n=>{const m=[],L=F.length-1,sl=i=>(F[i+1][1][n]-F[i][1][n])/Math.max(1e-6,F[i+1][0]-F[i][0]);for(let i=0;i<=L;i++){const h0=i?F[i][0]-F[i-1][0]:F[L][0]-F[L-1][0],h1=i<L?F[i+1][0]-F[i][0]:F[1][0]-F[0][0],a=sl(i?i-1:L-1),b=sl(i<L?i:0);m.push(a*b<=0?0:3*(h0+h1)/((2*h1+h0)/a+(h1+2*h0)/b))}return m});
  const f=t=>{const u=(t%T0)/T0;let i=0;while(i<F.length-2&&u>=F[i+1][0])i++;const[a,A]=F[i],[b,B]=F[i+1],w=b-a||1,s=jepit((u-a)/w),s2=s*s,s3=s2*s,k={};for(let j=0;j<NM.length;j++){const n=NM[j];k[n]=A[n]===B[n]?A[n]:(2*s3-3*s2+1)*A[n]+(s3-2*s2+s)*w*M[j][i]+(3*s2-2*s3)*B[n]+(s3-s2)*w*M[j][i+1]}const nf=sin(t*3)*.006;
   return Object.assign({hy:k.h+nf,hz:k.hz,lean:k.n,aR:k.ar,eR:k.er,bR:k.br,aL:k.al,eL:k.el,bL:k.bl,putar:k.q,angguk:k.a,rootY:k.Y,X:k.X,R:k.R,geserX:k.x,kp:k.kp>4?undefined:k.kp,v:0,u,fR:{y:k.ry,z:k.rz,p:k.rp,x:-.1+k.rx,w:k.rw,r:k.rr},fL:{y:k.ly,z:k.lz,p:k.lp,x:.1+k.lx,w:k.lw,r:k.lr}},ex&&ex.p)};
  f.T=T0;return f}
 const dua=(a,e,b)=>({ar:a,al:a,er:e,el:e,br:b,bl:b}),KD={h:.68,lz:.42,rz:-.42,n:.02,rp:.25},PG=-.3;
 Object.assign(G,{
  /* bola tangan & basket */
  dribel:K(.72,[[0,{h:.8,n:.3,ar:.62,er:.5,br:.2,al:.7,el:1.2,bl:.55,lz:.22,rz:-.24}],[.5,{ar:.95,er:.72,h:.82}]]),
  silang:K(1.5,[[0,{h:.74,n:.32,ar:.6,er:.5,br:.45,al:.9,el:.9,bl:.2,lx:.14,rx:-.14,lz:.05,rz:-.05}],[.25,{h:.7,q:.25}],[.5,{ar:.9,er:.9,br:.2,al:.6,el:.5,bl:.45,h:.74,q:.25}],[.75,{h:.7,q:-.25}]]),
  operdada:K(2.3,[[0,Object.assign({h:.86,n:.1,rz:.1,lz:-.1},dua(.55,1.9,-.12))],[.1,Object.assign({h:.82},dua(.3,2.1,-.1))],[.22,Object.assign({h:.9,n:.2,rz:.32,lz:-.26},dua(1.5,.05,-.12))],[.4,dua(1.25,.25,-.05)],[.62,Object.assign({n:.08,rz:.1,lz:-.1},dua(1.1,.75,-.02))],[.92,dua(1.3,.4,-.1)]]),
  operatas:K(2.3,[[0,Object.assign({h:.9,rz:.12,lz:-.12},dua(2.9,.55,.02))],[.1,Object.assign({n:-.12,h:.87},dua(3.1,.95,.02))],[.22,Object.assign({n:.18,rz:.24,lz:-.2,h:.89},dua(2.3,.02,-.12))],[.4,dua(1.4,.3,0)],[.62,Object.assign({n:.04,rz:.12,lz:-.12},dua(2.2,.5,0))],[.92,dua(2.5,.45,-.05)]]),
  lempar:K(2.3,[[0,Object.assign({h:.88,rz:-.2,lz:.2},dua(.8,1.6,-.05))],[.12,{n:-.14,ar:2.5,er:1.7,br:.4,al:1.5,el:.1,bl:.1,q:-.5,rz:-.3,lz:.32}],[.22,{n:.24,ar:2.3,er:.1,br:.1,al:.2,el:1.2,q:.4}],[.36,{ar:.7,er:.3,n:.3}],[.62,Object.assign({n:.06,q:0,rz:-.1,lz:.12},dua(1.3,.7,-.05))],[.92,dua(1.4,.45,-.12)]]),
  lemparbawah:K(2.3,[[0,Object.assign({h:.86,rz:-.2,lz:.2},dua(.8,1.5,-.05))],[.11,{n:.18,ar:-1.15,er:.05,br:.12,al:.8,el:.4,h:.8}],[.22,{n:.16,ar:1.15,er:.05,h:.84}],[.36,{ar:1.7,er:.1}],[.62,Object.assign({n:.06,rz:-.1,lz:.12},dua(1.2,.7,-.05))],[.92,dua(1.3,.45,-.12)]]),
  gelinding:K(2.5,[[0,Object.assign({h:.7,n:.6,rz:-.3,lz:.26,rp:.5},dua(.3,.6,-.05))],[.11,{ar:-1.25,er:.05,al:.5,el:.6,bl:.4,h:.62}],[.22,{ar:.55,er:.02,h:.5,n:.85,rz:-.45,rp:.9}],[.36,{ar:1.3,h:.6}],[.62,Object.assign({h:.62,n:.7,rz:-.2,rp:.3},dua(.35,.1,-.1))],[.92,Object.assign({h:.55,n:.85},dua(.45,.05,-.12))]]),
  tangkap:K(2.3,[[0,Object.assign({h:.84,n:.12,rz:-.14,lz:.16},dua(.7,1.9,-.12))],[.3,dua(.8,1.7,-.1)],[.62,Object.assign({h:.88},dua(1.35,.3,-.02))],[.92,Object.assign({h:.86},dua(1.4,.35,-.12))]]),
  tembak:K(2.8,[[0,Object.assign({h:.88},dua(1.0,1.8,-.08))],[.16,Object.assign({h:.7,n:.14},dua(1.2,1.9,-.08))],[.3,{h:1,n:0,Y:.14,lp:.7,rp:.7,ar:2.45,er:.05,br:-.02,al:2.2,el:.8,bl:.1}],[.42,{h:.92,Y:0,lp:0,rp:0,ar:2.4,er:-.25}],[.62,{ar:2.1,er:.1,al:.4,el:.4}],[.8,dua(.9,1.2,0)]]),
  boxout:K(1.6,[[0,{h:.7,n:.25,lx:.2,rx:-.2,br:1.1,bl:1.1,ar:.4,al:.4,er:.9,el:.9}],[.5,{h:.66,x:-.06}]]),
  pivot:K(2.4,[[0,Object.assign({h:.8,n:.15,rz:.3,lz:0},dua(.8,1.6,-.1))],[.25,{rx:-.35,rz:.1,ry:.06,q:-.5}],[.5,{rx:0,rz:-.35,ry:0,q:-.2}],[.75,{rx:-.35,rz:.05,ry:.06,q:-.5}]]),
  /* sepak bola */
  tendang:K(2.5,[[0,{rz:.3,ry:.13,rp:-.35,h:.9,al:.4,bl:.6,ar:.2,br:.6}],[.1,{rz:.12,ry:.02,rp:0}],[.2,{rz:-.46,ry:.32,rp:.9,n:-.02,al:1,el:.3,ar:-.6}],[.3,{rz:.32,ry:.07,rp:.05,n:.1}],[.42,{rz:.6,ry:.42,rp:-.1,al:-.5,ar:.8,n:-.06}],[.62,{rz:0,ry:0,rp:0,al:.2,ar:.2,n:.03}],[.9,{rz:.2,ry:.08,rp:-.2}]]),
  sundul:K(1.9,[[0,Object.assign({h:.78,n:-.1},dua(.6,1.2,.6))],[.2,{h:.95,Y:.22,n:-.16,a:-.2,lz:-.1,rz:-.16,lp:.7,rp:.7}],[.26,{Y:.24,n:.2,a:.3}],[.42,{Y:0,h:.8,n:.08,a:0,lz:.05,rz:-.05,lp:0,rp:0}],[.7,{h:.88}]]),
  /* voli */
  passbawah:K(2,[[0,Object.assign({h:.72,n:.34,lz:.16,rz:-.16},dua(.75,0,-.24))],[.25,Object.assign({h:.88,n:.2},dua(1.1,0,-.24))],[.42,Object.assign({h:.86},dua(1.2,.1,-.22))],[.7,Object.assign({h:.74,n:.32},dua(.7,.05,-.22))]]),
  passatas:K(2,[[0,Object.assign({h:.76,lz:.14,rz:-.14},dua(2.3,1.1,.12))],[.25,Object.assign({h:.96,lp:.4,rp:.4},dua(2.85,.1,.05))],[.45,Object.assign({h:.9,lp:0,rp:0},dua(2.7,.3,.06))],[.75,Object.assign({h:.78},dua(2.3,1,.12))]]),
  smash:K(2.4,[[0,{h:.86,n:.1,ar:-.4,al:-.4}],[.2,{h:.62,n:.4,ar:-1.2,al:-1.2,er:.1,el:.1}],[.36,{h:.95,Y:.42,n:-.16,ar:2.6,er:1.6,br:.35,al:2.3,el:.1,lz:-.16,rz:-.24,ly:.12,ry:.2,lp:.8,rp:.8}],[.45,{Y:.46,n:.22,ar:2.4,er:.05,br:.05,al:.6,el:.7}],[.56,{Y:.2,ar:.8,n:.3}],[.68,{Y:0,h:.66,n:.35,lz:.08,rz:-.08,ly:0,ry:0,lp:0,rp:0}],[.85,{h:.88,n:.08,ar:.1,al:.1}]]),
  blok:K(2.4,[[0,Object.assign({h:.8,n:.1},dua(1.6,1.5,.15))],[.3,Object.assign({h:.64},dua(1.5,1.6,.15))],[.44,Object.assign({h:.98,Y:.38,n:.03,lp:.7,rp:.7},dua(2.95,.02,.08))],[.6,{Y:.16}],[.7,Object.assign({Y:0,h:.7,lp:0,rp:0},dua(2.2,.8,.12))]]),
  servis:K(2.6,[[0,{h:.88,ar:-.3,er:.3,al:1.2,el:.2,lz:.22,rz:-.2}],[.2,{al:2.1,ar:2.4,er:1.7,br:.5,q:-.4,n:-.1}],[.36,{ar:2.5,er:.05,br:.1,al:.5,q:.3,n:.16}],[.5,{ar:.8,n:.24}],[.75,{ar:-.1,al:.8,q:0,n:.05}]]),
  /* raket */
  raket:K(1.9,[[0,{h:.84,n:.06,ar:1.3,er:1.5,br:.35,al:1,el:.8,bl:.4,lz:.16,rz:-.18}],[.13,{ar:2.6,er:1.6,br:.45,al:2.1,el:.2,q:-.5,n:-.12,rz:-.3}],[.25,{ar:2.7,er:.05,br:.1,al:.5,q:.4,n:.14}],[.4,{ar:.8,er:.4,n:.2}],[.65,{ar:1.3,er:1.4,q:0,n:.08,rz:-.18}]]),
  raketbawah:K(1.9,[[0,{h:.76,n:.24,ar:1,er:.9,br:.25,al:.8,el:.8,bl:.6,lz:.1,rz:-.1}],[.13,{ar:.1,er:.5,rz:.3,h:.72}],[.25,{ar:1.15,er:.05,rz:.42,lz:-.26,h:.68,n:.34}],[.4,{ar:1.7,er:.2}],[.7,{ar:1,er:.9,rz:-.1,lz:.1,h:.76}]]),
  drive:K(1.5,[[0,{h:.76,n:.3,ar:.6,er:1.2,br:.4,al:.8,el:1.1,bl:.4,lx:.1,rx:-.1,lz:.1,rz:-.1}],[.12,{ar:-.55,er:.7,br:.4,q:-.55}],[.25,{ar:1,er:.7,br:.15,q:.2}],[.4,{ar:1.9,er:1,br:-.1,q:.5}],[.65,{ar:.7,er:1.2,br:.4,q:0}]]),
  grip:K(3,[[0,{ar:1.25,er:.75,br:.1,al:.1}],[.5,{ar:1.35,er:.9}]]),
  /* silat */
  hormat:K(3.4,[[0,{}],[.2,Object.assign({lx:-.05,rx:.05},dua(.62,1.75,-.28))],[.42,{n:.42,a:.2}],[.62,{n:.03,a:0}],[.85,Object.assign({lx:0,rx:0},dua(.05,.35,.25))]]),
  siap:K(2,[[0,Object.assign({lx:.06,rx:-.06},dua(-.25,1.9,.2))]]),
  kuda:K(2,[[0,Object.assign({},KD,dua(PG,1.95,.16))],[.5,{h:.66}]]),
  kudabelakang:K(2,[[0,Object.assign({h:.7,hz:-.2,lz:.4,rz:-.24,n:-.02},dua(PG,1.95,.16))],[.5,{h:.67}]]),
  kudatengah:K(2,[[0,Object.assign({h:.68,lx:.3,rx:-.3,lz:0,rz:0},dua(PG,1.95,.2))],[.5,{h:.65}]]),
  pasang:K(2.6,[[0,Object.assign({},KD,{h:.72,al:1.25,el:.55,bl:.12,ar:.7,er:1.7,br:.05})],[.5,{al:1.45,el:.35,ar:.9,h:.69}]]),
  pukul:K(1.8,[[0,Object.assign({},KD,{al:1.1,el:1.2,ar:PG,er:2})],[.3,{ar:-.45,er:2.05,q:-.35}],[.42,{ar:1.52,er:.02,br:-.05,al:-.2,el:1.9,q:.35,n:.1}],[.62,{ar:1.52}],[.82,{al:1.1,el:1.2,ar:PG,er:2,br:.25,q:0,n:.02}]]),
  pukulsamping:K(1.8,[[0,Object.assign({h:.7,lx:.28,rx:-.28,lz:0,rz:0},dua(.9,1.9,0))],[.3,{al:.35,bl:1.5,el:.6,q:.5}],[.45,{al:1.4,bl:-.15,el:.7,q:-.6}],[.62,{al:1.4}],[.82,{al:.9,el:1.9,bl:0,q:0}]]),
  tendangdepan:K(2.2,[[0,Object.assign({},KD,{h:.76},dua(.9,1.6,.05))],[.24,{h:.88,rz:.28,ry:.62,rp:.5,n:-.05,lz:.05}],[.38,{h:.92,rz:.8,ry:1,rp:-.35,n:-.26,al:.6,ar:.2,br:.4}],[.52,{rz:.76,ry:.96}],[.66,{rz:.24,ry:.6,rp:.4,n:0}],[.84,Object.assign({},KD,{h:.76},dua(.9,1.6,.05))]]),
  tendangt:K(2.4,[[0,Object.assign({h:.78,lx:.12,rx:-.12,lz:0,rz:0},dua(.9,1.7,.05))],[.26,{h:.9,lx:.12,ly:.6,R:.1}],[.4,{lx:.62,ly:.86,R:.34,lp:-.2,bl:.7,al:.3,el:.5}],[.54,{lx:.6,ly:.85}],[.68,{lx:.12,ly:.5,R:.08}],[.85,Object.assign({lx:.12,ly:0,R:0,h:.78,lp:0},dua(.9,1.7,.05))]]),
  tendangsabit:K(2.3,[[0,Object.assign({},KD,{h:.76},dua(.9,1.6,.05))],[.22,{h:.9,rx:-.5,rz:-.1,ry:.6,rp:.6,q:-.5,lz:.04}],[.38,{rx:.12,rz:.78,ry:1.02,rp:-.1,q:.6,n:-.24,ar:-.4,al:1.2}],[.5,{rx:.3,rz:.66,ry:.9}],[.66,{rx:0,rz:.2,ry:.5,q:.1,n:0}],[.84,Object.assign({},KD,{h:.76,rx:0,q:0},dua(.9,1.6,.05))]]),
  tangkisatas:K(1.8,[[0,Object.assign({},KD,{h:.72,al:.8,el:1.6,ar:PG,er:1.95})],[.42,{al:2.15,el:1,bl:-.15,n:-.04}],[.62,{al:2.15}],[.85,{al:.8,el:1.6,bl:.2}]]),
  tangkisbawah:K(1.8,[[0,Object.assign({},KD,{h:.68,al:1.4,el:1.6,ar:PG,er:1.95})],[.42,{al:.62,el:.05,bl:.1,n:.14}],[.62,{al:.62}],[.85,{al:1.4,el:1.6,n:.02}]]),
  tangkisdalam:K(1.8,[[0,Object.assign({},KD,{h:.72,al:1,el:1.5,bl:.8,ar:PG,er:1.95})],[.42,{al:1.15,el:1.2,bl:-.45,q:-.25}],[.62,{bl:-.42}],[.85,{al:1,el:1.5,bl:.8,q:0}]]),
  elakbelakang:K(2,[[0,Object.assign({},KD,{h:.76},dua(.9,1.6,.05))],[.4,{h:.7,hz:-.24,n:-.42,rz:-.5}],[.62,{n:-.4}],[.85,{h:.76,hz:0,n:.02,rz:-.42}]]),
  elakbawah:K(2,[[0,Object.assign({},KD,{h:.76},dua(.9,1.6,.05))],[.4,{h:.44,n:.5}],[.62,{h:.44}],[.85,{h:.76,n:.02}]]),
  elaksamping:K(2,[[0,Object.assign({h:.76,lx:.16,rx:-.16,lz:.05,rz:-.05},dua(.9,1.6,.05))],[.4,{x:.32,R:-.16,h:.68}],[.62,{x:.32}],[.85,{x:0,R:0,h:.76}]]),
  kombinasi:K(4.2,[[0,Object.assign({},KD,{h:.72},dua(.9,1.6,.05))],[.14,{al:2.15,el:1,bl:-.15}],[.24,{al:2.1}],[.34,{ar:1.52,er:.02,al:-.2,el:1.9,bl:.2,q:.3}],[.46,{q:.3}],[.56,{rz:.28,ry:.62,rp:.5,h:.88,q:0,ar:.6,er:1.2,al:.8,el:1.2}],[.64,{rz:.8,ry:1,rp:-.35,n:-.24}],[.72,{rz:.24,ry:.6,n:0}],[.84,Object.assign({},KD,{h:.72,al:1.35,el:.45,ar:.7,er:1.7})]]),
  /* kebugaran & senam */
  squat:K(2.4,[[0,Object.assign({lx:.05,rx:-.05},dua(.5,.2,.05))],[.45,Object.assign({h:.5,hz:-.22,n:.62},dua(1.35,.05,.02))],[.6,{h:.5}]]),
  squatjump:K(2,[[0,dua(.2,.2,.1)],[.3,Object.assign({h:.52,hz:-.2,n:.6},dua(-.8,.1,.1))],[.42,Object.assign({h:1,hz:0,n:0,Y:.4,lp:.8,rp:.8},dua(2.9,.05,.1))],[.56,{Y:.1}],[.64,Object.assign({Y:0,h:.6,n:.45,hz:-.15,lp:0,rp:0},dua(1,.2,.1))]]),
  pushup:K(2.2,[[0,Object.assign({X:1.2,n:0,h:1.03,lp:.5,rp:.5,lz:0,rz:0,a:-.35},dua(1.45,.02,.08))],[.5,Object.assign({X:1.42},dua(.55,1.75,.3))]]),
  plank:K(2.4,[[0,Object.assign({X:1.3,h:1.03,lp:.5,rp:.5,lz:0,rz:0,a:-.3},dua(1.4,1.35,.05))],[.5,{h:1.02}]]),
  lompattali:K(.62,[[0,Object.assign({h:.88,n:.03},dua(.25,.9,.42))],[.25,{h:.95,Y:.16,lp:.5,rp:.5}],[.6,{Y:0,h:.86,lp:0,rp:0}]]),
  bintang:K(1,[[0,{ar:.1,al:.1,er:.1,el:.1}],[.25,{Y:.12}],[.5,{Y:0,lx:.28,rx:-.28,br:2.75,bl:2.75}],[.75,{Y:.12}]]),
  lutut:K(.8,[[0,{rz:.26,ry:.5,rp:.4,al:1,el:1.4,ar:-.4,er:1.4}],[.5,{rz:0,ry:0,rp:0,lz:.26,ly:.5,lp:.4,al:-.4,ar:1}]]),
  bungkuk:K(3.6,[[0,dua(2.9,.05,.1)],[.4,Object.assign({n:1.95,hz:-.16,h:.93,a:.2},dua(.12,.02,.02))],[.75,{n:1.95}]]),
  lunge:K(2.6,[[0,dua(-.2,1.6,.4)],[.45,{h:.58,lz:.44,rz:-.5,rp:.9}],[.65,{h:.56}]]),
  putar:K(2.6,[[0,Object.assign({q:-.9,lx:.08,rx:-.08},dua(1.1,1.7,.7))],[.5,{q:.9}]]),
  meliuk:K(3,[[0,Object.assign({R:-.2,lx:.1,rx:-.1},dua(2.95,.1,.18))],[.5,{R:.2}]]),
  ayunlengan:K(1.8,[[0,Object.assign({h:.88},dua(-.9,.1,.12))],[.5,Object.assign({h:.92},dua(2.6,.1,.12))]]),
  ayunsamping:K(2.6,[[0,{br:.1,bl:.1,er:.05,el:.05}],[.3,{br:1.55,bl:1.55}],[.42,{br:1.55}],[.65,{br:2.5,bl:2.5}]]),
  ayunkaki:K(1.8,[[0,{rz:-.5,ry:.2,rp:.6,bl:1.1,br:1.1,n:.08}],[.5,{rz:.62,ry:.32,rp:-.1,n:-.06}]]),
  tekuklengan:K(1.6,[[0,dua(.1,.1,.2)],[.5,dua(.25,2.2,.2)]]),
  bangau:K(3,[[0,{rx:.02,rz:.2,ry:.46,rp:.5,br:1.45,bl:1.45,er:.05,el:.05,R:.03}],[.5,{R:-.03,br:1.55,bl:1.4}]]),
  kapal:K(3,[[0,Object.assign({h:.88,n:1.25,rz:-.72,ry:.84,rp:1.4,a:-.5},dua(.2,.02,1.45))],[.5,{n:1.18,ry:.9}]]),
  jinjit:K(2.4,[[0,dua(2.9,.05,.12)],[.4,{h:1.02,lp:.75,rp:.75}],[.7,{h:1.02}]]),
  lilin:K(3,[[0,Object.assign({kp:1.5,X:PI,Y:1.76,h:.93,n:0,lp:.8,rp:.8,lz:0,rz:0},dua(-.7,1.5,.2))],[.5,{Y:1.78}]]),
  jongkok:K(2.4,[[0,Object.assign({h:.42,n:.7,lp:.3,rp:.3},dua(.7,.1,.05))],[.5,{h:.4,n:.8}]]),
  guling:K(3,[[0,dua(1.4,.1,.05)],[.18,Object.assign({h:.42,n:.9,x:0,lp:.4,rp:.4},dua(.75,.05,.05))],[.3,{X:.9,h:.4,n:1.5,x:.15,a:.5}],[.56,Object.assign({X:5.5,x:.95},dua(.5,1.2,.1))],[.66,Object.assign({X:2*PI,x:1.1,h:.42,n:.8,a:0},dua(1.3,.1,.1))],[.8,Object.assign({h:.92,n:.02,lp:0,rp:0},dua(2.8,.05,.2))],[.99,{x:1.1}]]),
  duduk:K(3,[[0,Object.assign({h:.17,lz:.78,rz:.78,n:.05,lp:-.6,rp:-.6},dua(.5,.4,.15))],[.5,{n:.09}]]),
  tidur:K(4,[[0,Object.assign({X:-1.5,Y:.3,h:.925,lp:0},dua(.1,.2,.2))],[.5,{Y:.32}]],{p:{muka:'kedip'}}),
  bersedia:K(3,[[0,Object.assign({h:.5,n:1.2,lz:.22,rz:-.46,rp:1,ry:.02,a:-.2},dua(.42,.02,.02))]]),
  siapstart:K(3,[[0,Object.assign({h:.78,n:1.42,lz:.16,rz:-.42,rp:.9,a:-.3},dua(.62,.02,.02))]]),
  beban:K(2.8,[[0,Object.assign({h:.54,hz:-.18,n:.6},dua(.35,.05,.12))],[.3,Object.assign({h:.86,hz:0,n:.08},dua(.9,2,.12))],[.5,Object.assign({h:.95,n:0},dua(3.05,.05,.12))],[.72,{h:.95}]]),
  nadi:K(3,[[0,{al:.85,el:1.25,bl:-.28,ar:.8,er:1.55,br:-.34,a:.22}],[.5,{ar:.83}]]),
  cuci:K(.8,[[0,Object.assign({n:.2,a:.25},dua(.85,1,-.28))],[.5,{ar:.95,al:.75}]]),
  tari:K(2.2,[[0,{br:2.5,er:.4,bl:1.1,el:.6,q:.3,rz:.12,h:.86}],[.25,{h:.93,rz:0,ry:.12}],[.5,{br:1.1,er:.6,bl:2.5,el:.4,q:-.3,lz:.12,h:.86,ry:0}],[.75,{h:.93,lz:0,ly:.12}]],{p:{muka:'senang'}}),
  tenang:K(4,[[0,dua(.55,1.5,.02)],[.5,dua(.7,1.7,.12)]],{p:{muka:'kedip'}}),
  tolakan:K(2.6,[[0,{}],[.25,{ar:1.5,er:.02,br:0,n:.02}],[.8,{ar:1.55}]]),
  tolakpeluru:K(2.8,[[0,{h:.62,n:-.05,hz:-.14,rz:-.24,lz:.3,ar:1.5,er:2.35,br:.7,al:1.3,el:.1,bl:.2,q:-.8}],[.22,{h:.6}],[.38,{h:.98,hz:.12,n:.1,ar:2.1,er:.05,br:.1,al:-.3,q:.4,rp:.8}],[.6,{ar:1.6}],[.82,{h:.62,hz:-.14,n:-.05,ar:1.5,er:2.35,br:.7,al:1.3,q:-.8,rp:0}]]),
  jelas:K(3.6,[[0,{ar:1.1,er:.8,br:.55,al:.2,el:.6}],[.3,{ar:2,er:.35,br:.75}],[.55,{ar:1.9,al:.9,el:.9,bl:.3}],[.8,{ar:1.1,al:.2}]]),
  tulis:K(1.6,[[0,{al:.95,el:.9,bl:-.1,ar:1.05,er:1.2,br:-.25,a:.25}],[.5,{ar:1.15,br:-.12}]]),
  foul:K(3,[[0,{}],[.25,{ar:.25,br:2.05,er:.05}],[.8,{br:2.1}]]),
  putarkepal:K(.9,[[0,{al:1,ar:1.25,el:1.5,er:1.5,br:-.3,bl:-.3}],[.5,{al:1.25,ar:1}]]),
  tepuk:K(.7,[[0,dua(1,.5,.05)],[.5,dua(.75,.4,.05)]]),
  jabat:K(1,[[0,{ar:1.15,er:.35,br:-.1}],[.5,{ar:1.25}]],{p:{muka:'senang'}}),
  angkattangan:K(3,[[0,{al:.25,bl:2.05,el:.05}],[.5,{bl:2.15}]]),
  sepeda:K(1,[[0,Object.assign({Y:.12,h:.9,n:.45,lz:.12,ly:.5,rz:.16,ry:.08},dua(1.15,.25,.05))],[.25,{lz:.34,ly:.28,rz:-.04,ry:.28}],[.5,{lz:.16,ly:.08,rz:.12,ry:.5}],[.75,{lz:-.04,ly:.28,rz:.34,ry:.28}]]),
  meluncur:t=>({hy:.93,lean:0,aL:PI,aR:PI,eL:.02,eR:.02,bL:-.12,bR:-.12,X:1.53,rootY:.62+sin(t*2)*.03,fL:{y:0,z:sin(t*9)*.13,p:1.1},fR:{y:0,z:-sin(t*9)*.13,p:1.1},v:.9}),
  apung:t=>({hy:.93,lean:0,aL:.1,aR:.1,eL:.05,eR:.05,bL:1.35,bR:1.35,X:-1.48,rootY:.66+sin(t*1.6)*.05,fL:{y:0,z:0,p:.7,x:.2},fR:{y:0,z:0,p:.7,x:-.2},v:0}),
  jalanair:t=>Object.assign(G.jalan(t*.75),{v:.42,bL:.8,bR:.8}),
  gelembung:t=>{const s=hal(sin(t*1.6)*1.6+.5);return{hy:mix(.86,.62,s),lean:mix(.1,.75,s),angguk:.2*s,aL:.9,aR:.9,eL:.3,eR:.3,bL:.5,bR:.5,fL:{y:0,z:.05},fR:{y:0,z:-.05},v:0,muka:s>.6?'tiup':undefined}},
  jalantegap:t=>{const p=G.jalan(t);p.aL*=1.7;p.aR*=1.7;p.eL=p.eR=.03;p.fL.y*=1.7;p.fR.y*=1.7;return p},
  mundur:t=>{const p=G.jalan(1e3-t*.8);p.v=-.7;return p},
  menyamping:t=>{const s=sin(t*5);return{hy:.86,lean:.06,aL:.4,aR:.4,eL:.8,eR:.8,bL:.7,bR:.7,fL:{y:Math.max(0,s)*.1,z:0,x:.2+cos(t*5)*.1},fR:{y:Math.max(0,-s)*.1,z:0,x:-.2+cos(t*5)*.1},v:.8}},
  jalancepat:t=>{const p=G.jalan(t*1.55);p.v*=1.55;p.eL=p.eR=1.5;p.lean=.07;return p},
  jogging:t=>{const p=G.lari(t*.8);p.v*=.62;p.lean=.12;return p},
  zigzag:t=>{const p=G.lari(t);p.R=sin(t*2.6)*.16;p.samping=sin(t*2.6)*.42;p.v*=.7;return p},
  lariDribel:t=>{const p=G.lari(t*.85);p.v*=.6;p.aR=.8+sin(t*8.7)*.15;p.eR=.6;return p},
  layup:t=>{const p=G.lompat(t);const u=t%2.1/2.1;if(u<.36){p.aR=p.aL=.8;p.eR=p.eL=1.5}else if(u<.66){p.aR=2.75;p.eR=.1;p.aL=2.1;p.eL=.5}return p}
 });
 G.giringkaki=t=>{const p=G.lari(t*.8);p.v*=.6;p.lean=.14;p.aL*=.7;p.aR*=.7;return p};G.engklek=t=>{const p=G.loncat(0),u=t%.75/.75,k=sin(u*PI);return{hy:.88-Math.max(0,cos(u*2*PI))*.08,lean:.06,rootY:k*.2,aL:.3,aR:.3,eL:.5,eR:.5,bL:1.1,bR:1.1,fL:{y:k*.05,z:0,p:k*.4},fR:{y:.4,z:-.3,p:.9},v:.9*(k>.2?1:0)}};
 G.peregpaha=K(3,[[0,{h:.92,rz:-.16,ry:.52,rp:1.9,ar:-.55,er:.05,br:.1,bl:1.5,el:.05}],[.5,{bl:1.4}]]);G.bungkukluncur=K(3,[[0,Object.assign({n:.9,h:.86,hz:-.08},dua(2.45,.02,-.1))],[.5,{n:1.15}]]);
 G.tangkisluar=K(1.8,[[0,Object.assign({},KD,{h:.72,al:1.1,el:1.3,bl:-.5,ar:PG,er:1.95,q:-.2})],[.42,{al:1,el:1.35,bl:.75,q:.15}],[.62,{bl:.72}],[.85,{al:1.1,el:1.3,bl:-.5,q:-.2}]]);G.putarlengan=t=>{const p=G.berdiri(t),a=(t*2.6)%(2*PI);p.aL=p.aR=a;p.eL=p.eR=.02;p.bL=p.bR=.14;return p};
 G.titian=t=>Object.assign(G.jalan(t*.6),{bL:1.5,bR:1.5,aL:.1,aR:.1,eL:.05,eR:.05,v:.35,rootY:.05});
 G.lambung=G.tendang;

 /* ===================== TEKNIK (hasil analisa gerak; standar & uji angkanya di scripts/teknik.mjs) ===================== */
 const tegakP=(z,L=.744)=>.18+Math.sqrt(Math.max(0,L*L-z*z)); /* tinggi pinggul supaya kaki tumpu hampir lurus */
 Object.assign(G,{
  jalan:t=>{const u=t/1.05,a=cos(u*2*PI),L=kaki(u,.6,.25,-.25,.12,1),R=kaki(u+.5,.6,.25,-.25,.12,1),zs=(((u%1)+1)%1)<.5?L.z:R.z;return{hy:Math.min(.915,tegakP(Math.abs(zs)*.8,.738)),lean:.03,fL:L,fR:R,aL:-a*.55,aR:a*.55,eL:.3,eR:.3,putar:a*.1,v:.5/.63}},
  jalancepat:t=>{const T0=.68,u=t/T0,a=cos(u*2*PI),L=kaki(u,.53,.27,-.27,.07,1),R=kaki(u+.5,.53,.27,-.27,.07,1),w=((u%1)+1)%1,zs=w<.5?L.z:R.z;return{hy:tegakP(zs,.7515)+Math.max(0,zs)*.09,lean:.05,fL:L,fR:R,aL:-a*.75,aR:a*.75,eL:1.5,eR:1.5,bL:.15,bR:.15,putar:a*.2,v:.54/(.53*T0)}},
  lari:t=>{const T0=.62,u=t/T0,a=cos((u-.06)*2*PI),y=Math.max(0,sin((u*2-.61)*2*PI))*.13;return{hy:.875,lean:.2,rootY:y,fL:kaki(u,.36,.22,-.36,.42),fR:kaki(u+.5,.36,.22,-.36,.42),aL:-a*.85-.05,aR:a*.85-.05,eL:1.55,eR:1.55,bL:.2,bR:.2,putar:a*.14,v:.58/(.36*T0)*.85}},
  /* meloncat: dua kaki menolak dan mendarat bersamaan, lutut ±90-110°, ayunan dua lengan */
  loncat:t=>{const T0=1.9,u=(t%T0)/T0,p={v:0,bL:.26,bR:.26,eL:.35,eR:.35,fase:0},dua=(y,z,pt)=>{p.fL={y,z,p:pt};p.fR={y,z,p:pt}};
   if(u<.3){const s=hal(u/.3);Object.assign(p,{hy:mix(.928,.7,s),hz:-.14*s,lean:mix(.03,.62,s),aL:mix(.1,-1.2,s),aR:mix(.1,-1.2,s)});dua(0,.04,0)}
   else if(u<.38){const s=hal((u-.3)/.08);Object.assign(p,{hy:mix(.7,1.02,s),hz:mix(-.14,.08,s),lean:mix(.62,.06,s),aL:mix(-1.2,2.7,s),aR:mix(-1.2,2.7,s)});dua(0,mix(.04,-.04,s),s*.8)}
   else if(u<.66){const s=(u-.38)/.28,k=sin(s*PI);Object.assign(p,{rootY:k*.62,hy:.94,hz:mix(.08,-.06,s),lean:.08+k*.18,aL:mix(2.7,1.3,s),aR:mix(2.7,1.3,s),v:1.9/(.28*T0),fase:1});dua(k*.26,mix(-.08,.16,s),mix(.7,-.1,s))}
   else{const s=(u-.66)/.34,k=sin(jepit(s*1.5)*PI)*(1-s*.3);Object.assign(p,{hy:.925-k*.21,hz:-.12*k,lean:.05+k*.5,aL:mix(1.3,.1,hal(s)),aR:mix(1.3,.1,hal(s)),fase:2});dua(0,mix(.12,.04,hal(s)),0)}
   return p},
  /* lompat jauh: tolakan satu kaki (kiri), melayang, mendarat dua kaki di pasir dengan lutut mengeper */
  lompatjauh:t=>{const T0=3,u=(t%T0)/T0,p={v:0,fase:0,bL:.25,bR:.25,eL:.6,eR:.6};
   if(u<.38){const q=G.lari(t*1.02);q.v*=.9;return Object.assign(q,{fase:0})}
   if(u<.44){const s=hal((u-.38)/.06);return Object.assign(p,{hy:mix(.86,1.02,s),lean:mix(.1,0,s),aL:mix(-.5,2,s),aR:mix(.8,-.5,s),fL:{y:0,z:mix(.16,-.16,s),p:s*.8},fR:{y:mix(.2,.42,s),z:mix(-.2,.32,s),p:.1},v:1.6})}
   if(u<.68){const s=(u-.44)/.24,k=sin(s*PI);return Object.assign(p,{rootY:k*.62*(1-s*.12)+.0,hy:mix(.95,.78,s),hz:mix(0,-.1,s),lean:mix(-.12,.62,s),aL:mix(2.7,1.3,s),aR:mix(2.7,1.3,s),fL:{y:mix(.06,.1,s),z:mix(-.3,.5,hal(s)),p:mix(.7,-.5,s)},fR:{y:mix(.42,.1,s),z:mix(.32,.5,hal(s)),p:mix(.1,-.5,s)},v:2.1,fase:1})}
   {const s=(u-.68)/.32,k=1-hal(jepit((s-.35)*2));return Object.assign(p,{hy:mix(.925,.52,k),hz:mix(0,mix(-.1,.05,hal(s*3)),k),lean:mix(.03,.75,k),aL:mix(.1,1.4,k),aR:mix(.1,1.4,k),fL:{y:0,z:mix(.03,.28,k),p:0},fR:{y:0,z:mix(-.03,.28,k),p:0},fase:2})}},
  /* lay-up kanan: langkah kanan, langkah kiri, TOLAK KAKI KIRI, lutut kanan naik, bola di tangan kanan */
  layup:(()=>{const f=K(2.6,[[0,Object.assign({h:.84,n:.16,rz:.22,ry:0,lz:-.3,ly:.12,lp:.7},dua(.85,1.6,-.05))],[.14,{h:.82,rz:-.12,lz:.05,ly:.2,lp:.4}],[.2,{rz:-.3,rp:.7,lz:.26,ly:0,lp:0}],[.3,{h:.78,n:.1,rz:-.1,ry:.24,rp:.6,lz:.06}],[.38,{h:1.02,n:0,rz:.27,ry:.5,rp:.15,lz:-.1,lp:.8,ar:2.4,er:.7,br:.05,al:1.9,el:.9}],[.47,{Y:.42,h:.95,rz:.26,ry:.46,lz:-.14,ly:.02,ar:2.95,er:.04,al:1.6,el:.9}],[.56,{Y:.4,ar:2.9,er:.02}],[.66,{Y:.12,rz:.08,ry:.08,rp:.1,lz:-.04,ly:.03,lp:.4,ar:2,er:.4,al:.8}],[.72,Object.assign({Y:0,h:.72,hz:-.06,n:.24,rz:.06,ry:0,rp:0,lz:-.02,ly:0,lp:0},dua(1,.5,.15))],[.86,Object.assign({h:.92,hz:0,n:.05},dua(.3,.4,.2))]]);const g=t=>{const u=(t%2.6)/2.6,p=f(t);p.v=u<.32?.85:u<.62?.35:0;p.fase=u>.4&&u<.68?1:u>=.68?2:0;return p};g.T=2.6;return g})(),
  /* bola basket */
  operpantul:K(2.3,[[0,Object.assign({h:.86,n:.12,rz:.1,lz:-.1},dua(.55,1.9,-.12))],[.1,Object.assign({h:.8},dua(.35,2,-.1))],[.22,Object.assign({h:.82,n:.36,rz:.32,lz:-.3,lp:.4},dua(1.0,.05,-.12))],[.4,Object.assign({lp:0},dua(1,.25,-.05))],[.62,Object.assign({h:.86,n:.12,rz:.1,lz:-.1},dua(.9,.75,-.02))],[.92,dua(1,.5,-.1)]]),
  tembak:K(2.8,[[0,Object.assign({h:.9,rz:.05,lz:-.05,rx:-.03,lx:.03},dua(1.0,1.8,-.08))],[.16,{h:.76,hz:-.06,n:.16,ar:1.45,er:1.6,br:.04,al:1.35,el:1.5,bl:-.12}],[.29,{h:1.03,hz:0,n:0,Y:.1,lp:.75,rp:.75,ar:2.5,er:.05,br:.02,al:2.2,el:.8,bl:.05}],[.4,{h:.925,Y:0,lp:0,rp:0,ar:2.5,er:.02}],[.6,{ar:2.45,al:1.6,el:.6}],[.78,dua(.9,1.2,0)]]),
  jaga:K(1.6,[[0,{h:.72,hz:-.08,n:.32,lx:.18,rx:-.18,br:1.05,bl:1.05,ar:.5,al:.5,er:.7,el:.7}],[.5,{h:.69,x:-.06}]]),
  boxout:K(1.8,[[0,{h:.68,hz:-.12,n:.3,lx:.2,rx:-.2,ar:.6,al:.6,er:1.2,el:1.2,br:1,bl:1}],[.5,{h:.65,hz:-.17}]]),
  /* lemparan atas & pukulan atas kepala: siku ke belakang setinggi bahu, tangan di belakang kepala, lepas di depan-atas */
  lempar:K(2.3,[[0,Object.assign({h:.88,rz:-.16,lz:.16},dua(.8,1.6,-.05))],[.06,{ar:-.6,er:.6,q:-.35}],[.13,{h:.86,n:-.16,ar:-1.9,er:-1.15,br:.35,al:1.5,el:.1,bl:.1,q:-.6,rz:-.34,rp:.1,lz:.34}],[.22,{h:.87,n:.22,ar:-3.85,er:-.05,br:.12,al:.3,el:1.3,q:.35,rp:.8}],[.36,{ar:-5.4,er:.35,n:.32,q:.5}],[.6,{ar:-5.0,er:.7,br:-.05,al:1.3,el:.7,bl:-.05,n:.06,q:0,rz:-.1,rp:0,lz:.12}],[.92,{ar:-4.9,er:.45,br:-.12,al:1.4,el:.45,bl:-.12}],[.9995,{ar:.8-2*PI,er:1.6,br:-.05,al:.8,el:1.6,bl:-.05,rz:-.16,lz:.16}]]),
  servis:K(2.6,[[0,{h:.9,ar:.2,er:1.1,al:1.2,el:.15,lz:.2,rz:-.18}],[.2,{h:.88,al:2.3,ar:-1.7,er:-1.25,br:.4,q:-.5,n:-.12,rz:-.24}],[.36,{h:.93,ar:-3.6,er:-.03,br:.08,al:.7,el:.8,q:.3,n:.14,rp:.7}],[.5,{ar:-5.4,er:.2,n:.26}],[.74,{ar:.25-2*PI,er:1,al:.8,q:0,n:.05,rp:0}],[.9995,{ar:.2-2*PI,er:1.1,al:1.2,el:.15,h:.9,n:.03,rz:-.18}]]),
  smash:K(2.6,[[0,{h:.88,n:.1,ar:.2,al:.2,rz:-.1,lz:.1}],[.2,{h:.7,hz:-.08,n:.5,ar:-1.25,al:-1.25,er:.05,el:.05,rz:-.04,lz:.08}],[.3,{h:1.02,hz:0,n:0,lp:.8,rp:.8,ar:2.2,al:2.4,er:.3,el:.1}],[.38,{Y:.42,h:.92,n:-.2,ar:4.35,er:-1.2,br:.35,al:2.5,el:.05,rz:-.22,ry:.24,rp:.9,lz:-.16,ly:.16,lp:.9,q:-.4}],[.45,{Y:.48,n:.14,ar:2.6,er:.02,br:.08,al:.8,el:.9,q:.3}],[.56,{Y:.26,ar:.9,er:.3,n:.34,rz:-.05,lz:.05,ry:.05,ly:.05,rp:.4,lp:.4}],[.68,{Y:0,h:.7,hz:-.08,n:.4,ry:0,ly:0,rp:0,lp:0,ar:.4,al:.4,q:0}],[.86,{h:.9,hz:0,n:.08,ar:.2,al:.2}]]),
  raket:K(1.9,[[0,{h:.86,n:.06,ar:1.1,er:1.3,br:.35,al:1.1,el:.6,bl:.35,lz:.14,rz:-.16}],[.13,{h:.84,n:-.14,ar:4.2,er:-1.25,br:.4,al:2.2,el:.1,q:-.55,rz:-.3,lz:.2}],[.25,{h:.94,n:.1,ar:2.75,er:.03,br:.08,al:.7,el:.8,q:.35,rp:.7}],[.4,{ar:.9,er:.3,n:.24,h:.88}],[.64,{ar:1.1,er:1.3,br:.35,al:1.1,el:.6,q:0,n:.06,rz:-.16,rp:0,lz:.14}]]),
  /* menendang: r = terima (sol/dalam), kontak dalam/luar/punggung. Kaki tumpu di samping bola (z .30) */
  ...(()=>{const F=(kw,kp,tr,naik,nn)=>K(2.5,[[0,tr==='sol'?{h:.9,hz:.04,rz:.24,ry:.19,rp:-.35,rw:0,lz:0,al:.4,bl:.6,ar:.2,br:.5}:{h:.88,hz:.04,rz:.16,ry:.05,rp:0,rw:-1.35,lz:.02,al:.4,bl:.6,ar:.2,br:.5}],[.07,tr==='sol'?{}:{rz:-.02,ry:.04}],[.13,{rz:-.06,ry:.02,rp:0,rw:0,hz:.02}],[.2,{h:.89,hz:.14,lz:.29,ly:0,rz:-.36,ry:.3,rp:.8,rw:kw*.5,n:.02,al:.95,el:.3,bl:.45,ar:-.6}],[.3,{h:.9,hz:.2,lz:.29,rz:.17,ry:.02,rp:kp,rw:kw,n:nn,al:.3,ar:.3}],[.4,{rz:.62,ry:naik,rp:kp*.6,al:-.5,ar:.8,n:nn}],[.6,{h:.9,hz:.06,lz:.08,rz:.0,ry:0,rp:0,rw:0,al:.2,ar:.2,n:.05}],[.85,tr==='sol'?{lz:0,rz:.14,ry:.14,rp:-.3}:{lz:.02,rz:.2,ry:.05,rw:-1.35}]]);
   return{tendang:F(-1.35,-.05,'sol',.16,.14),tendangdalam:F(-1.35,-.05,'dalam',.16,.14),tendangluar:F(.7,.2,'sol',.16,.12),lambung:F(-.15,.85,'dalam',.5,-.1),crossing:F(-.7,.45,'dalam',.42,-.08)}})(),
  /* silat */
  kuda:K(2,[[0,Object.assign({h:.7,lz:.4,rz:-.53,rp:.12,n:.02},dua(PG,1.95,.16))],[.5,{h:.69}]]),
  kudabelakang:K(2,[[0,Object.assign({h:.72,hz:-.22,lz:.38,rz:-.26,n:-.02},dua(PG,1.95,.16))],[.5,{h:.7}]]),
  kudatengah:K(2,[[0,Object.assign({h:.7,lx:.3,rx:-.3,lz:0,rz:0,n:.02},dua(PG,1.95,.2))],[.5,{h:.68}]]),
  pasang:K(2.6,[[0,{h:.74,lz:.38,rz:-.48,rp:.12,al:1.3,el:.5,bl:.1,ar:.75,er:1.6,br:.02,n:.03}],[.5,{al:1.42,el:.4,h:.72}]]),
  pukul:K(1.8,[[0,{h:.71,lz:.4,rz:-.52,rp:.12,al:1.1,el:1.3,ar:PG,er:2,q:.1}],[.3,{ar:-.5,er:2.05,q:-.3}],[.42,{ar:1.55,er:.01,br:-.12,al:PG,el:2,q:.35,n:.08}],[.62,{ar:1.55}],[.82,{al:1.1,el:1.3,ar:PG,er:2,br:.25,q:.1,n:.03}]]),
  tendangdepan:K(2.2,[[0,Object.assign({h:.8,lz:.24,rz:-.36,rp:.1},dua(1,1.6,.05))],[.24,{h:.9,rz:.2,ry:.4,rp:.1,n:-.03,lz:.06}],[.38,{h:.915,rz:.79,ry:.8,rp:-1.15,n:-.24,al:.7,ar:.5,br:.35}],[.52,{rz:.79,ry:.79}],[.66,{h:.9,rz:.2,ry:.38,rp:.1,n:0}],[.86,Object.assign({h:.8,lz:.24,rz:-.36,ry:0,rp:.1},dua(1,1.6,.05))]]),
  tendangt:K(2.4,[[0,Object.assign({h:.82,lx:.1,rx:-.12,lz:0,rz:0},dua(1,1.7,.05))],[.26,{h:.9,lx:.08,ly:.4,lz:.12,R:.12,lr:.4}],[.4,{h:.92,Y:.05,lx:.66,ly:.62,lz:0,R:.4,lr:1.25,bl:.6,al:.4,el:.6}],[.54,{lx:.65,ly:.61}],[.68,{Y:.01,lx:.08,ly:.38,lz:.12,R:.1,lr:.3}],[.86,Object.assign({Y:0,lx:.1,ly:0,lz:0,R:0,lr:0,h:.82},dua(1,1.7,.05))]]),
  tendangsabit:K(2.3,[[0,Object.assign({h:.8,lz:.22,rz:-.36,rp:.1},dua(1,1.6,.05))],[.22,{h:.9,rx:-.46,rz:-.05,ry:.52,rp:.8,q:-.5,lz:.05}],[.38,{h:.915,rx:.05,rz:.79,ry:.84,rp:.75,q:.55,n:-.24,ar:-.5,al:1.1}],[.48,{rx:.34,rz:.6,ry:.74}],[.64,{rx:.04,rz:.2,ry:.48,q:.1,n:0,rp:.5}],[.85,Object.assign({h:.8,lz:.22,rz:-.36,ry:0,rp:.1,rx:0,q:0},dua(1,1.6,.05))]]),
  tangkisatas:K(1.8,[[0,{h:.74,lz:.38,rz:-.48,rp:.12,al:.8,el:1.6,ar:PG,er:1.95}],[.42,{al:2.3,el:.8,bl:-.12,n:-.04}],[.62,{al:2.3}],[.85,{al:.8,el:1.6,bl:.2,n:.03}]]),
  /* guling depan: jongkok, tangan di matras, DAGU KE DADA, tengkuk - punggung - pinggul, jongkok, berdiri */
  guling:K(3.6,[[0,Object.assign({kp:.02},dua(1.4,.1,.05))],[.16,Object.assign({h:.44,n:.85,kp:1.3,lp:.3,rp:.3},dua(.7,.05,.05))],[.26,Object.assign({X:.62,h:.52,n:1.5,kp:3.2,x:.12,lp:.8,rp:.8},dua(.95,.05,.08))],[.36,Object.assign({X:1.9,h:.44,n:1.45,kp:3.1,x:.42,lp:.2,rp:.2},dua(1.2,.9,.1))],[.5,Object.assign({X:4.2,h:.42,n:1.35,kp:2.8,x:.85},dua(1.1,1,.1))],[.62,Object.assign({X:2*PI,h:.44,n:.9,kp:1.1,x:1.15},dua(1.4,.1,.1))],[.78,Object.assign({h:.928,n:.02,kp:.02,lp:0,rp:0},dua(2.8,.05,.2))],[.97,{x:1.15}]]),
  /* kebugaran & senam */
  kombinasi:K(4.6,[[0,Object.assign({h:.76,lz:.38,rz:-.48,rp:.12},dua(1,1.6,.05))],[.13,{al:2.3,el:.8,bl:-.12}],[.23,{al:2.3}],[.33,{ar:1.55,er:.01,br:-.12,al:PG,el:2,bl:.2,q:.35}],[.44,{q:.35}],[.55,{h:.9,lz:.06,rz:.2,ry:.4,rp:.1,q:0,ar:.8,er:1.4,br:.1,al:1,el:1.5}],[.62,{h:.915,rz:.79,ry:.8,rp:-1.15,n:-.24}],[.67,{rz:.79,ry:.79}],[.75,{h:.9,rz:.2,ry:.38,rp:.1,n:0}],[.87,{h:.74,lz:.38,rz:-.48,ry:0,rp:.12,al:1.35,el:.45,bl:.1,ar:.75,er:1.6,br:.02}]]),
  squat:K(2.6,[[0,Object.assign({lx:.05,rx:-.05},dua(.6,.1,.05))],[.45,Object.assign({h:.61,hz:-.3,n:.66},dua(1.5,.03,.02))],[.6,{h:.61}]]),
  squatjump:K(2,[[0,dua(.2,.2,.1)],[.3,Object.assign({h:.62,hz:-.28,n:.66},dua(-1,.1,.1))],[.42,Object.assign({h:1.04,hz:0,n:0,Y:.4,lp:.85,rp:.85},dua(2.9,.05,.1))],[.56,{Y:.12}],[.64,Object.assign({Y:0,h:.7,n:.5,hz:-.2,lp:0,rp:0},dua(1.2,.2,.1))]]),
  pushup:K(2.4,[[0,Object.assign({X:1.0,n:0,h:.925,lp:.9,rp:.9,lz:0,rz:0,a:-.5},dua(1.0,.02,.08))],[.48,Object.assign({X:1.22},dua(.02,1.6,.18))]]),
  plank:K(3,[[0,Object.assign({X:1.24,h:.925,lp:.9,rp:.9,lz:0,rz:0,a:-.45},dua(1.24,1.52,.05))],[.5,{a:-.4}]]),
  lunge:K(2.8,[[0,dua(-.3,2,.35)],[.42,{h:.6,lz:.4,rz:-.42,rp:.95,n:.02}],[.62,{h:.58}]]),
  bungkuk:K(3.8,[[0,dua(2.9,.03,.08)],[.4,Object.assign({n:1.84,hz:-.15,h:.915,a:.35},dua(.1,.02,.0))],[.78,{n:1.88}]]),
  bangau:K(3,[[0,{h:.928,rx:.02,rz:.24,ry:.4,rp:.3,br:1.5,bl:1.5,er:.03,el:.03,R:.025}],[.5,{R:-.025}]]),
  kapal:K(3,[[0,Object.assign({h:.925,n:1.46,rz:-.76,ry:.74,rp:1.5,a:-.75},dua(.1,.02,1.5))],[.5,{n:1.42,ry:.77}]]),
  jinjit:K(2.6,[[0,dua(2.95,.03,.1)],[.4,{h:1.045,lp:.8,rp:.8}],[.7,{h:1.045}]]),
  bersedia:K(3,[[0,Object.assign({h:.47,n:.98,hz:-.08,lz:.2,rz:-.4,rp:1.15,a:-.2},dua(.3,.02,.08))]]),
  siapstart:K(3,[[0,Object.assign({h:.8,n:1.58,hz:-.02,lz:.14,rz:-.34,rp:.7,a:-.35},dua(.22,.02,.08))]]),
  lompattali:K(.62,[[0,Object.assign({h:.9,n:.02},dua(.3,1.1,.45))],[.25,{h:.95,Y:.13,lp:.55,rp:.55}],[.55,{Y:0,h:.885,lp:.12,rp:.12}]]),
  peregpaha:K(3,[[0,{h:.928,n:0,rz:-.2,ry:.42,rp:2.3,ar:-.62,er:.02,br:.02,bl:1.45,el:.03}],[.5,{bl:1.35}]]),
  tolakpeluru:K(2.8,[[0,{h:.7,n:.05,hz:-.1,rz:-.22,lz:.32,ar:1.0,er:2.45,br:.35,al:1.4,el:.1,bl:.1,q:-.8}],[.24,{h:.68}],[.4,{h:.97,hz:.12,n:.04,ar:2.25,er:.03,br:.05,al:-.2,el:.8,q:.4,rp:.85}],[.58,{ar:1.9}],[.82,{h:.7,hz:-.1,n:.05,ar:1.0,er:2.45,br:.35,al:1.4,el:.1,q:-.8,rp:0}]]),
  beban:K(3,[[0,Object.assign({h:.62,hz:-.26,n:.72},dua(.45,.02,.1))],[.3,Object.assign({h:.92,hz:0,n:.04},dua(.75,2.1,.1))],[.5,Object.assign({h:.928,n:0},dua(3.05,.03,.1))],[.7,{h:.928}],[.86,Object.assign({n:.04},dua(.75,2.1,.1))]]),
  gelembung:t=>{const s=hal(sin(t*1.6)*1.6+.5);return{hy:mix(.72,.31,s),hz:-.16*s,lean:mix(.15,1.1,s),angguk:.25*s,aL:.9,aR:.9,eL:.3,eR:.3,bL:.5,bR:.5,fL:{y:0,z:.05},fR:{y:0,z:-.05},v:0,muka:s>.6?'tiup':undefined}}
 });
 G.jogging=t=>{const p=G.lari(t*.82);p.v*=.62;p.lean=.1;return p};G.giringkaki=t=>{const p=G.lari(t*.75);p.v*=.55;p.lean=.14;p.aL*=.7;p.aR*=.7;return p};G.zigzag=t=>{const p=G.lari(t);p.R=sin(t*2.6)*.16;p.samping=sin(t*2.6)*.42;p.v*=.7;return p};G.lariDribel=t=>{const p=G.lari(t*.85);p.v*=.6;p.aR=.8+sin(t*8.7)*.15;p.eR=.6;return p};
 G.jalantegap=t=>{const p=G.jalan(t);p.aL*=1.6;p.aR*=1.6;p.eL=p.eR=.03;p.fL.y*=1.7;p.fR.y*=1.7;return p};G.mundur=t=>{const p=G.jalan(1e3-t*.8);p.v=-.6;return p};G.jalanair=t=>Object.assign(G.jalan(t*.7),{v:.35,bL:.8,bR:.8});G.titian=t=>Object.assign(G.jalan(t*.6),{bL:1.5,bR:1.5,aL:.1,aR:.1,eL:.03,eR:.03,v:.3,rootY:.05});
 /* satu kaki yang sama menolak dan mendarat */
 G.engklek=t=>{const T0=.75,u=(t%T0)/T0,air=u<.5?sin(u*2*PI):0,k=u>=.5?sin((u-.5)*2*PI):0;return{hy:.925-k*.12+(u<.08||u>.92?.03:0),lean:.08,rootY:air*.2,aL:.35+air*.5,aR:.35+air*.5,eL:.7,eR:.7,bL:.7,bR:.7,fL:{y:air*.04,z:0,p:u<.5?.6*(1-u):0},fR:{y:.42,z:-.24,p:1.1},v:u<.5?1.4:0}};
 /* tangan mengepal pada gerak bela diri & kebugaran tertentu */
 const KEPAL=/^(kuda|kudabelakang|kudatengah|pukul|pukulsamping|tendang(depan|t|sabit)|tangkis\w+|kombinasi|elak\w+|siap|putarkepal|foul|lari|jogging|zigzag|jalancepat|beban|lompattali|lutut|lunge)$/;

 /* ===================== TANGAN & JARI =====================
    Sumbu badan: +z depan, +y atas, +x sisi KIRI pemain. Tiap tangan: d arah dari pusat bola ke telapak, f arah jari, n arah hadap telapak (di bola n = -d),
    c tekuk jari 0-1, s renggang jari 0-1, w menempel di bola 0-1. Ditulis untuk tangan kanan; tangan kiri dicerminkan kecuali ditulis sendiri (kunci L). */
 const dadaH={w:1,d:[-.86,.04,-.5],f:[.04,.74,.67],n:[.86,-.04,.5],c:.32,s:1},
  dorongH={w:1,d:[-.52,0,-.85],f:[0,.74,.67],n:[.52,0,.85],c:.26,s:1},
  lepasH={w:0,f:[0,-.22,.97],n:[-.72,-.68,-.15],c:.06,s:.8},                    /* telapak keluar, ibu jari ke bawah */
  sambutH={w:0,f:[.12,.8,.58],n:[.3,-.56,.77],c:.22,s:1};                       /* jari ke atas, ibu jari berdekatan: huruf W */
 const RT=(a,b,c,d2)=>({C:'T',k:[[0,a],[.12,a],[.205,b],[.225,Object.assign({},b,{w:1})],[.265,c],[.42,c],[.6,d2],[.885,d2],[.925,Object.assign({},b,{w:1})],[1,a]]});
 const atasH={w:1,d:[-.84,-.1,-.53],f:[.02,.86,.5],n:[.84,.1,.53],c:.3,s:1};
 const HT={
  operdada:RT(dadaH,dorongH,lepasH,sambutH),operpantul:RT(dadaH,dorongH,Object.assign({},lepasH,{f:[0,-.5,.87],n:[-.7,-.62,-.36]}),sambutH),
  operatas:RT(atasH,Object.assign({},atasH,{d:[-.6,0,-.8],n:[.6,0,.8]}),{w:0,f:[0,.05,1],n:[-.45,-.88,.05],c:.08,s:.8},Object.assign({},sambutH,{f:[.12,.92,.36],n:[.28,-.38,.88]})),
  tangkap:RT(dadaH,Object.assign({},dadaH),{w:0,f:[.05,.7,.7],n:[.4,-.6,.68],c:.2,s:1},sambutH),
  pegang:{C:[0,1.02,.36],k:[[0,dadaH],[1,dadaH]]},
  pivot:{C:'T',k:[[0,dadaH],[1,dadaH]]},
  /* menembak: kanan di bawah-belakang bola & pergelangan tertekuk; kiri penjaga di samping; lepas = lecutan, jari menunjuk ring */
  tembak:{C:'R',k:[
   [0,{w:1,d:[-.3,-.35,-.89],f:[0,.93,-.36],n:[.3,.35,.89],c:.24,s:1,L:{w:1,d:[.9,-.1,-.42],f:[0,.9,.44],n:[-.9,.1,.42],c:.26,s:1}}],
   [.16,{w:1,d:[-.05,-.86,-.51],f:[0,.5,-.86],n:[.05,.86,.51],c:.24,s:1,L:{w:1,d:[.98,.08,-.18],f:[0,.95,.3],n:[-.98,-.08,.18],c:.24,s:.9}}],
   [.27,{w:1,d:[0,-.5,-.87],f:[0,.87,-.5],n:[0,.5,.87],c:.18,s:1,L:{w:1,d:[.98,.08,-.18],f:[0,.95,.3],n:[-.98,-.08,.18],c:.2,s:.9}}],
   [.305,{w:1,d:[0,-.2,-.98],f:[0,.98,-.2],n:[0,.2,.98],c:.1,s:1,L:{w:0,f:[0,.95,.3],n:[-1,0,0],c:.16,s:.8}}],
   [.35,{w:0,f:[0,-.62,.78],n:[0,-.78,-.62],c:.12,s:.7,L:{w:0,f:[0,.95,.3],n:[-1,0,0],c:.16,s:.8}}],
   [.62,{w:0,f:[0,-.66,.75],n:[0,-.75,-.66],c:.14,s:.7,L:{w:0,f:[0,.85,.52],n:[-1,0,0],c:.2,s:.7}}],
   [.8,sambutH],[.96,sambutH],[1,{w:1,d:[-.3,-.35,-.89],f:[0,.93,-.36],n:[.3,.35,.89],c:.24,s:1,L:{w:1,d:[.9,-.1,-.42],f:[0,.9,.44],n:[-.9,.1,.42],c:.26,s:1}}]]},
  /* menggiring: bantalan jari di atas bola, telapak tidak menempel, pergelangan melecut */
  dribel:{C:u=>{const a=u<.3?u/.3:u>.7?(1-u)/.3:1;return[-.27,u>=.3&&u<=.7?.66+.07*sin((u-.3)/.4*PI):mix(.135,.66,1-(1-a)*(1-a)),.47]},celah:.062,k:[
   [0,{w:0,f:[0,-.42,.91],n:[0,-.91,-.42],c:.16,s:1,y:.93}],[.24,{w:.4,f:[0,.02,1],n:[0,-1,.02],c:.3,s:1}],[.32,{w:1,d:[-.1,.95,-.28],f:[0,.28,.96],n:[.1,-.95,.28],c:.42,s:1}],[.52,{w:1,d:[-.1,.95,-.28],f:[0,.22,.97],n:[.1,-.95,.28],c:.42,s:1}],
   [.69,{w:1,d:[-.05,.99,-.1],f:[0,-.12,.99],n:[.05,-.99,.1],c:.3,s:1}],[.77,{w:0,f:[0,-.66,.75],n:[0,-.75,-.66],c:.12,s:1}],[1,{w:0,f:[0,-.42,.91],n:[0,-.91,-.42],c:.16,s:1}]],
   kiri:{f:[.35,.55,.76],n:[-.2,-.76,.62],c:.25,s:.7}},
  /* crossover: tangan di sisi luar-atas bola, mendorong menyilang rendah; tangan lain menyambut di sisi luar */
  silang:{C:u=>{const h=u*2%1,b=u<.5?1:-1,sk=h<.22?0:h>.84?1:(h-.22)/.62,x=mix(-.33,.33,sk)*b,y=h<.22?.6:h>.84?.6:sk<.55?mix(.6,.135,(sk/.55)**1.4):mix(.135,.6,1-Math.pow(1-(sk-.55)/.45,1.6));return[x,y,.44]},celah:.06,dua:1,k:[
   [0,{w:1,d:[-.62,.76,-.2],f:[.1,.2,.97],n:[.62,-.76,.2],c:.4,s:1,L:{w:0,f:[-.1,-.2,.97],n:[-.6,-.75,-.1],c:.22,s:1}}],[.11,{w:1,d:[-.86,.5,-.12],f:[.1,-.05,.99],n:[.86,-.5,.12],c:.36,s:1,L:{w:0,f:[-.1,-.2,.97],n:[-.6,-.75,-.1],c:.22,s:1}}],[.16,{w:0,f:[.55,-.35,.76],n:[.6,-.75,-.3],c:.14,s:1,L:{w:0,f:[-.1,-.2,.97],n:[-.6,-.75,-.1],c:.22,s:1}}],
   [.4,{w:0,f:[.1,-.2,.97],n:[.6,-.75,-.1],c:.22,s:1,L:{w:.5,d:[.62,.76,-.2],f:[-.1,.2,.97],n:[-.62,-.76,.2],c:.34,s:1}}],[.45,{w:0,f:[.1,-.2,.97],n:[.6,-.75,-.1],c:.22,s:1,L:{w:1,d:[.62,.76,-.2],f:[-.1,.2,.97],n:[-.62,-.76,.2],c:.4,s:1}}],
   [.61,{w:0,f:[.1,-.2,.97],n:[.6,-.75,-.1],c:.22,s:1,L:{w:1,d:[.86,.5,-.12],f:[-.1,-.05,.99],n:[-.86,-.5,.12],c:.36,s:1}}],[.66,{w:0,f:[.1,-.2,.97],n:[.6,-.75,-.1],c:.22,s:1,L:{w:0,f:[-.55,-.35,.76],n:[-.6,-.75,-.3],c:.14,s:1}}],
   [.9,{w:.5,d:[-.62,.76,-.2],f:[.1,.2,.97],n:[.62,-.76,.2],c:.34,s:1,L:{w:0,f:[-.1,-.2,.97],n:[-.6,-.75,-.1],c:.22,s:1}}],[1,{w:1,d:[-.62,.76,-.2],f:[.1,.2,.97],n:[.62,-.76,.2],c:.4,s:1,L:{w:0,f:[-.1,-.2,.97],n:[-.6,-.75,-.1],c:.22,s:1}}]]},
  /* lay-up: dua tangan mengangkat, lalu telapak kanan di belakang-bawah bola, lepas dari ujung jari */
  layup:{C:'R',k:[[0,{w:1,d:[-.55,-.2,-.81],f:[0,.95,-.24],n:[.55,.2,.81],c:.28,s:1,L:{w:1,d:[.9,-.2,-.35],f:[0,.88,.46],n:[-.9,.2,.35],c:.28,s:1}}],
   [.34,{w:1,d:[-.25,-.62,-.74],f:[0,.76,-.64],n:[.25,.62,.74],c:.26,s:1,L:{w:1,d:[.95,-.05,-.3],f:[0,.94,.33],n:[-.95,.05,.3],c:.26,s:1}}],[.4,{w:1,d:[0,-.6,-.8],f:[0,.8,-.6],n:[0,.6,.8],c:.22,s:1,L:{w:0,f:[-.1,.8,.58],n:[-.8,0,.5],c:.25,s:.8}}],
   [.52,{w:1,d:[0,-.35,-.94],f:[0,.94,-.35],n:[0,.35,.94],c:.14,s:1,L:{w:0,f:[-.1,.8,.58],n:[-.8,0,.5],c:.25,s:.8}}],[.58,{w:0,f:[0,.35,.94],n:[0,-.94,.35],c:.14,s:.9,L:{w:0,f:[-.1,.7,.7],n:[-.8,0,.5],c:.3,s:.6}}],[.75,{w:0,f:[0,-.2,.98],n:[.6,-.7,-.1],c:.3,s:.5}],
   [.97,sambutH],[1,{w:1,d:[-.55,-.2,-.81],f:[0,.95,-.24],n:[.55,.2,.81],c:.28,s:1,L:{w:1,d:[.9,-.2,-.35],f:[0,.88,.46],n:[-.9,.2,.35],c:.28,s:1}}]]},
  jaga:{k:[[0,{w:0,f:[-.45,.72,.53],n:[.1,-.55,.83],c:.12,s:1}],[1,{w:0,f:[-.45,.72,.53],n:[.1,-.55,.83],c:.12,s:1}]]},
  boxout:{k:[[0,{w:0,f:[-.5,.8,.3],n:[.2,-.3,.93],c:.15,s:1}],[1,{w:0,f:[-.5,.8,.3],n:[.2,-.3,.93],c:.15,s:1}]]}
 };
 /* hormat silat: telapak rapat di depan dada, jari rapat ke atas */
 {const bw={w:0,f:[0,-1,.12],n:[1,0,.1],c:.2,s:.4},sl={w:0,f:[.12,.97,.2],n:[1,-.1,0],c:.03,s:.06};HT.hormat={k:[[0,bw],[.17,sl],[.66,sl],[.85,bw],[1,bw]]}}
 HT.lariDribel=HT.dribel;
 const cerminH=h=>{const m=v=>v&&[-v[0],v[1],v[2]];return{w:h.w,d:m(h.d),f:m(h.f),n:m(h.n),p:m(h.p),o:m(h.o),m:h.m,rp:h.rp,gp:h.gp,c:h.c,s:h.s}};
 function bacaTangan(tr,u){if(tr.fn)return tr.fn(u);const K=tr.k;let i=0;while(i<K.length-2&&u>=K[i+1][0])i++;const[a,A]=K[i],[b,B]=K[i+1],s0=jepit((u-a)/(b-a||1)),s=mix(s0,hal(s0),.6);
  const campur=(x,y)=>{const v=(p,q)=>{p=p||q;q=q||p;return p&&V(mix(p[0],q[0],s),mix(p[1],q[1],s),mix(p[2],q[2],s)).normalize()};return{w:mix(x.w,y.w,s),d:v(x.d,y.d),f:v(x.f,y.f),n:v(x.n,y.n),c:mix(x.c,y.c,s),s:mix(x.s,y.s,s),p:(x.p||y.p)&&V(...(x.p||y.p)).lerp(V(...(y.p||x.p)),s),g:mix(x.p?1:0,y.p?1:0,s),o:v(x.o,y.o),m:x.m||y.m,rp:mix(x.rp||0,y.rp||0,s),gp:mix(x.gp||0,y.gp||0,s)}};
  const L0=h=>tr.kiri?Object.assign({w:0},tr.kiri):h.L||cerminH(h);return{R:campur(A,B),L:campur(L0(A),L0(B))}}
 /* ===================== ANALISA TAHAP 2: voli, kasti, sundulan, silat, bulu tangkis, renang =====================
    p = letak pergelangan dari pangkal leher (+x kiri pemain, +y atas, +z depan); m:1 = dari lantai; o = arah siku; rp = tangan dirapatkan; gp = jarak dari garis tengah. f kosong = searah lengan bawah. */
 {const N=(a,...b)=>Object.assign({},a,...b),kpl={w:0,c:.95,s:0};
 const pgR=N(kpl,{p:[-.27,-.31,.07],o:[-.5,-.2,-1],f:[0,.1,1],n:[.2,1,0]}),pgL=N(kpl,{p:[.27,-.31,.07],o:[.5,-.2,-1],f:[0,.1,1],n:[-.2,1,0]});
 const jgR=N(kpl,{p:[-.1,-.13,.27],o:[-.6,-1,-.2],n:[1,0,.1]}),jgL=N(kpl,{p:[.13,-.03,.42],o:[.6,-1,-.1],n:[-1,0,.1]});
 const dua2=(R,L)=>N(R,{L}),tetap=x=>({k:[[0,x],[1,x]]}),sikap=dua2(jgR,jgL),pinggang=dua2(pgR,pgL);
 const lurusR=N(kpl,{p:[-.03,-.05,.95],o:[-.3,-1,0],f:[0,0,1],n:[0,-1,0]});
 Object.assign(HT,{kuda:tetap(pinggang),kudabelakang:tetap(pinggang),kudatengah:tetap(pinggang),siap:tetap(pinggang),
  pasang:(()=>{const a=y=>dua2({w:0,p:[-.03,-.17+y,.27],o:[-.8,-.8,0],f:[.3,.93,.15],n:[.95,-.3,.1],c:.06,s:.12},{w:0,p:[.08,.08+y,.45],o:[.5,-1,0],f:[0,.95,.3],n:[-1,0,.15],c:.05,s:.12});return{k:[[0,a(0)],[.5,a(.04)],[1,a(0)]]}})(),
  /* pukulan: kepalan di pinggang telapak ke atas, berputar menjadi telapak ke bawah saat lurus */
  pukul:{k:[[0,dua2(pgR,jgL)],[.3,dua2(N(pgR,{p:[-.27,-.29,-.02]}),jgL)],[.42,dua2(lurusR,pgL)],[.62,dua2(lurusR,pgL)],[.84,dua2(pgR,jgL)],[1,dua2(pgR,jgL)]]},
  pukulsamping:{k:[[0,sikap],[.26,dua2(jgR,N(kpl,{p:[.62,-.04,.12],o:[.3,-.6,-1],n:[-.3,-1,0]}))],[.45,dua2(jgR,N(kpl,{p:[-.04,0,.61],o:[1,-.1,0],f:[-.75,0,.66],n:[0,-1,0]}))],[.6,dua2(jgR,N(kpl,{p:[-.03,0,.58],o:[1,-.1,0],f:[-.75,0,.66],n:[0,-1,0]}))],[.84,sikap],[1,sikap]]},
  tendangdepan:tetap(sikap),elakbelakang:tetap(sikap),elakbawah:tetap(sikap),elaksamping:tetap(sikap),
  tendangt:{k:[[0,sikap],[.26,sikap],[.4,dua2(N(jgR,{p:[-.05,-.05,.26]}),N(kpl,{p:[.42,-.36,.2],o:[.6,-.4,-1],n:[-1,0,.1]}))],[.54,dua2(N(jgR,{p:[-.05,-.05,.26]}),N(kpl,{p:[.42,-.36,.2],o:[.6,-.4,-1],n:[-1,0,.1]}))],[.72,sikap],[1,sikap]]},
  tendangsabit:{k:[[0,sikap],[.2,sikap],[.38,dua2(N(kpl,{p:[-.36,-.5,-.1],o:[-1,-.2,-.6],n:[1,0,0]}),jgL)],[.5,dua2(N(kpl,{p:[-.36,-.5,-.1],o:[-1,-.2,-.6],n:[1,0,0]}),jgL)],[.72,sikap],[1,sikap]]},
  tangkisatas:(()=>{const a=dua2(pgR,N(kpl,{p:[.05,-.22,.32],o:[1,-.6,0],n:[-1,0,.1]})),b=dua2(pgR,N(kpl,{p:[-.17,.6,.31],o:[1,-.12,.25],n:[0,.35,.93]}));return{k:[[0,a],[.38,b],[.64,b],[.86,a],[1,a]]}})(),
  tangkisbawah:(()=>{const a=dua2(pgR,N(kpl,{p:[-.12,.04,.3],o:[1,-.6,0],n:[0,-.2,-1]})),b=dua2(pgR,N(kpl,{p:[.22,-.56,.33],o:[1,-.1,-.3],n:[-.4,-.4,-.8]}));return{k:[[0,a],[.38,b],[.64,b],[.86,a],[1,a]]}})(),
  tangkisdalam:(()=>{const a=dua2(pgR,N(kpl,{p:[.52,.06,.24],o:[.5,-1,0],n:[-.3,0,1]})),b=dua2(pgR,N(kpl,{p:[-.1,.04,.4],o:[.35,-1,0],n:[-.2,0,-1]}));return{k:[[0,a],[.38,b],[.64,b],[.86,a],[1,a]]}})(),
  tangkisluar:(()=>{const a=dua2(pgR,N(kpl,{p:[-.12,-.06,.3],o:[.5,-1,0],n:[-.2,0,-1]})),b=dua2(pgR,N(kpl,{p:[.5,.05,.34],o:[.4,-1,0],n:[.3,0,1]}));return{k:[[0,a],[.38,b],[.64,b],[.86,a],[1,a]]}})()});
 {const a=HT.tangkisatas.k[1][1],p=HT.pukul.k[2][1];HT.kombinasi={k:[[0,sikap],[.12,a],[.23,a],[.33,p],[.44,p],[.55,sikap],[1,sikap]]}}
 /* telapak kaki belakang terbuka ke luar supaya kuda-kuda kokoh */
 'kuda kudabelakang pasang pukul tangkisatas tangkisbawah tangkisdalam tangkisluar'.split(' ').forEach(n=>{const f=G[n],g=t=>{const p=f(t);p.fR.w=(p.fR.w||0)-.75;p.fR.x-=.05;p.fL.x+=.02;return p};g.T=f.T;G[n]=g});

 /* ---- VOLI ---- */
 /* passing bawah: satu tangan mengepal dibungkus tangan lain, ibu jari sejajar, siku terkunci, bola di lengan bawah */
 {const R={w:0,rp:1,gp:-.005,f:[0,-.62,.78],n:[1,.1,0],c:.92,s:0},L={w:0,rp:1,gp:.045,f:[0,-.6,.8],n:[-1,.05,0],c:.52,s:.05},b={w:0,rp:0,gp:.1,f:[0,.1,1],n:[.55,.8,0],c:.22,s:.5},A=N(R,{L}),B=N(b,{L:cerminH(b)});
  HT.passbawah={lurus:1,k:[[0,A],[.44,A],[.58,B],[.8,B],[.93,A],[1,A]]};
  G.passbawah=K(2.4,[[0,N({h:.7,hz:-.06,n:.36,lz:.18,rz:-.18,lx:.07,rx:-.07},dua(.78,0,-.24))],[.13,N({h:.67},dua(.72,0,-.24))],[.25,N({h:.86,hz:.03,n:.2},dua(1.02,0,-.24))],[.36,N({h:.9,n:.15},dua(1.16,0,-.24))],[.58,N({h:.78,n:.24},dua(.95,.6,.08))],[.8,N({h:.74,n:.3},dua(.95,.55,.08))]])}
 /* passing atas: sepuluh jari terbuka mengelilingi bola, kedua ibu jari berdekatan (segitiga) di atas dahi */
 {const x={w:1,d:[-.6,-.56,-.57],f:[-.13,.76,-.62],n:[.6,.56,.57],o:[-.5,-.5,1],c:.2,s:1},y=N(x,{w:0,f:[-.1,.9,.4],n:[.3,-.38,.87],c:.1});
  const J=[[0,.79,.33],[.17,.74,.31],[.25,.9,.37],[.34,.97,.5],[.6,.8,.36],[1,.79,.33]];
  HT.passatas={celah:.03,Cb:u=>{let i=0;while(i<J.length-2&&u>=J[i+1][0])i++;const a=J[i],b=J[i+1],s=hal((u-a[0])/(b[0]-a[0]));return[0,mix(a[1],b[1],s),mix(a[2],b[2],s)]},k:[[0,x],[.25,x],[.34,y],[.6,x],[1,x]]};
  G.passatas=K(2.4,[[0,N({h:.78,n:.05,lz:.17,rz:-.15,lx:.03,rx:-.03},dua(2.3,1.1,.12))],[.15,{h:.73,n:.06}],[.27,N({h:.95,n:.03,lp:.35,rp:.45},dua(2.85,.1,.05))],[.36,{h:.96}],[.6,N({h:.82,lp:0,rp:0,n:.05},dua(2.3,1,.12))]])}
 {const s={w:0,p:[-.33,.1,.3],o:[-.6,-1,0],f:[-.05,.97,.22],n:[.1,-.2,.97],c:.12,s:.9},a={w:0,p:[-.16,.8,.24],o:[-1,0,.2],f:[0,.97,.24],n:[.1,-.26,.96],c:.05,s:1};HT.blok={k:[[0,s],[.3,s],[.42,a],[.56,a],[.72,s],[1,s]]}}
 {const buka={w:0,f:[0,.5,.86],n:[.3,-.8,.5],c:.2,s:.5},cok={w:0,f:[-.1,.62,-.78],n:[0,.78,.62],c:.12,s:.6},kon={w:0,f:[0,.95,.3],n:[0,-.3,.95],c:.1,s:.6},lct={w:0,f:[0,-.45,.9],n:[0,-.9,-.45],c:.12,s:.5},tl={w:0,f:[0,.12,1],n:[0,1,-.12],c:.16,s:.8},ls={w:0,c:.25,s:.5,n:[-.8,-.5,.2]};
  HT.servis={k:[[0,N(buka,{f:[0,.2,.98],L:tl})],[.17,N(cok,{L:tl})],[.27,N(cok,{L:N(tl,{f:[0,.6,.8],n:[0,.8,-.6]})})],[.35,N(kon,{L:ls})],[.38,N(kon,{L:ls})],[.48,N(lct,{L:ls})],[.72,N(buka,{f:[0,.2,.98],L:tl})],[1,N(buka,{f:[0,.2,.98],L:tl})]]};
  HT.smash={k:[[0,{w:0,c:.25,s:.5,n:[1,0,.2]}],[.24,{w:0,c:.2,s:.5,n:[1,0,.2]}],[.37,N(cok,{L:{w:0,f:[0,.95,.3],n:[-1,0,.2],c:.1,s:.5}})],[.44,N(kon,{L:ls})],[.465,N(kon,{L:ls})],[.52,N(lct,{L:ls})],[.7,{w:0,c:.25,s:.5,n:[1,0,.2]}],[1,{w:0,c:.25,s:.5,n:[1,0,.2]}]]}}

 /* ---- KASTI ---- melempar: bola dijepit jari, siku setinggi bahu, pergelangan melecut. menangkap: dua tangan dirapatkan seperti mangkuk, lalu menutup & ditarik ke dada */
 {const mk={w:0,p:[-.085,-.03,.55],o:[-.5,-1,0],f:[-.1,.86,.5],n:[.42,-.34,.84],c:.2,s:.9},tp=N(mk,{p:[-.075,-.05,.5],c:.52,s:.5}),dd=N(mk,{p:[-.07,-.23,.3],c:.55,s:.4,f:[-.05,.8,.6]}),ls={w:0,c:.25,s:.5,n:[-.8,-.5,.2]};
  const g=o=>N({w:0,c:.5,s:.35},o);
  HT.lempar={k:[[0,dd],[.045,N(g({f:[0,.3,.95],n:[.9,.1,0]}),{L:N(ls,{c:.4})})],[.13,N(g({f:[-.1,.72,-.68],n:[-.1,.68,.72]}),{L:{w:0,f:[0,.1,1],n:[-.6,-.8,0],c:.1,s:.4}})],[.19,N(g({f:[0,.9,-.4],n:[0,.4,.9]}),{L:ls})],[.225,N(g({f:[0,.85,.52],n:[0,-.52,.85],c:.4}),{L:ls})],[.29,N(g({f:[0,-.5,.86],n:[0,-.86,-.5],c:.15,s:.4}),{L:ls})],[.42,N(g({n:[.6,-.6,-.3],c:.25}),{L:ls})],[.62,mk],[.9,mk],[.93,tp],[.97,tp],[1,dd]]};
  /* ayunan bawah: telapak menghadap depan di bawah bola */
  const bw=(f,n,c=.36)=>N({w:0,f,n,c,s:.7},{L:N(ls,{c:.3})});
  HT.lemparbawah={C:'T',k:[[0,dadaH],[.05,bw([0,-1,.1],[.1,.1,1])],[.11,bw([0,-.5,-.86],[.1,-.86,.5])],[.17,bw([0,-1,0],[.05,0,1])],[.22,bw([0,-.35,.94],[0,.94,.35])],[.27,bw([0,.2,.98],[0,.98,-.2],.12)],[.42,bw([0,.2,.98],[0,.98,-.2],.2)],[.62,sambutH],[.9,sambutH],[.925,N(dadaH,{w:1})],[1,dadaH]]};
  const rh=N({w:0,f:[-.05,-.72,.69],n:[.45,.6,.66],c:.24,s:.9});
  HT.gelinding={C:'T',k:[[0,rh],[.05,bw([0,-1,.1],[.1,.1,1])],[.11,bw([0,-.5,-.86],[.1,-.86,.5])],[.17,bw([0,-1,0],[.05,0,1])],[.22,bw([0,-.7,.7],[0,.7,.7])],[.3,bw([0,-.1,1],[0,1,.1],.12)],[.45,bw([0,-.2,.98],[0,.98,.2],.2)],[.62,rh],[1,rh]]};
  /* memukul bola kasti: dua kepalan bertumpuk di gagang */
  const pk=(p,f,q)=>N(kpl,{p,f,n:[0,-1,0],o:[-1,-.6,0],c:.85},{L:N(kpl,{p:q,f,n:[0,-1,0],o:[1,-.8,0],c:.85})});
  HT.smashkasti={k:[[0,pk([-.16,.02,.24],[-.25,.92,-.3],[-.12,-.11,.28])],[.28,pk([-.24,.06,.12],[-.3,.75,-.6],[-.18,-.07,.18])],[.37,pk([-.1,-.1,.42],[-.8,.25,-.4],[.02,-.13,.45])],[.42,pk([-.04,-.14,.55],[-.95,.02,.28],[.08,-.16,.52])],[.48,pk([.14,-.05,.52],[-.2,.1,.97],[.18,-.05,.4])],[.58,pk([.3,.12,.3],[.75,.5,-.3],[.3,0,.24])],[.8,pk([-.16,.02,.24],[-.25,.92,-.3],[-.12,-.11,.28])],[1,pk([-.16,.02,.24],[-.25,.92,-.3],[-.12,-.11,.28])]]}}

 /* ---- MENYUNDUL ---- badan melenting, mata ke bola, DAHI menjemput bola, tangan terbuka menjaga imbang */
 G.sundul=K(2.2,[[0,N({h:.84,n:.04,lz:.08,rz:-.08},dua(.5,1,.55))],[.1,N({h:.74,hz:-.05,n:.14},dua(-.3,.9,.5))],[.18,N({h:.98,hz:0,Y:.16,n:-.25,a:-.18,lz:-.06,rz:-.16,ly:.05,ry:.1,lp:.7,rp:.8},dua(1.35,.7,.75))],[.26,N({h:.95,Y:.27,n:.25,a:.16,lz:.02,rz:-.06},dua(-.15,1.1,.75))],[.34,N({Y:.14,n:.22,a:.1},dua(-.2,1,.7))],[.43,N({Y:0,h:.74,hz:-.05,n:.22,a:0,lz:.08,rz:-.08,ly:0,ry:0,lp:0,rp:0},dua(.35,.9,.6))],[.62,{h:.87,hz:0,n:.05}]]);
 HT.sundul=tetap({w:0,c:.55,s:.3,n:[1,-.3,0]});

 /* ---- BULU TANGKIS ---- raket diayun oleh pergelangan: siap, jatuh di belakang punggung, melecut, lewat silang badan */
 {const gg=(f,n)=>({w:0,c:.86,s:0,f,n}),ki={kiri:{c:.28,s:.6,n:[-.6,-.8,.1]}};
  HT.raket={...ki,k:[[0,gg([.1,.8,.6],[0,-.6,.8])],[.09,gg([-.15,.95,-.2],[-1,0,.1])],[.16,gg([.1,-.3,-.95],[-1,-.1,0])],[.21,gg([0,.35,-.94],[-.6,.7,.3])],[.25,gg([0,.99,.14],[0,-.14,.99])],[.29,gg([.1,.1,.99],[0,-.99,.1])],[.37,gg([.5,-.72,.5],[0,-.55,-.83])],[.52,gg([.25,.1,.96],[-.6,-.6,.3])],[.68,gg([.1,.8,.6],[0,-.6,.8])],[1,gg([.1,.8,.6],[0,-.6,.8])]]};
  G.raket=K(2.2,[[0,{h:.84,n:.12,ar:.95,er:1.25,br:.22,al:1,el:.8,bl:.35,lz:.12,rz:-.14,lx:.04,rx:-.04}],[.05,{h:.8}],[.11,{h:.82,n:-.06,q:-.65,ar:2.2,er:1.2,br:.75,al:1.9,el:.3,bl:.15,rz:-.32,lz:.18,rp:.1}],[.17,{h:.85,n:-.17,q:-.75,ar:3.9,er:-1.2,br:.45,al:2.35,el:.1}],[.25,{h:.97,n:.06,q:.25,ar:2.62,er:.02,br:.06,al:.9,el:1,bl:.3,rz:-.2,rp:.7,ry:.03,lz:.1}],[.32,{ar:1.7,er:.12,br:-.15,n:.2,q:.5,h:.9,rz:.05,ry:.1,rp:.3}],[.41,{ar:.65,er:.35,br:-.4,n:.24,rz:.24,ry:0,rp:0,lz:-.12,lp:.4,h:.85,al:.2,el:.9}],[.56,{ar:.9,er:1,br:.05,q:.1,n:.14,rz:.06,lz:.06,lp:0}],[.72,{ar:.95,er:1.25,br:.22,q:0,n:.12,al:1,el:.8,bl:.35,lz:.12,rz:-.14,h:.84}]]);
  HT.smashraket={...ki,k:[[0,gg([.1,.8,.6],[0,-.6,.8])],[.14,gg([-.15,.95,-.2],[-1,0,.1])],[.29,gg([.1,-.3,-.95],[-1,-.1,0])],[.35,gg([0,.35,-.94],[-.6,.7,.3])],[.4,gg([0,.88,.47],[0,-.47,.88])],[.44,gg([.05,-.25,.97],[0,-.97,-.25])],[.52,gg([.45,-.8,.35],[0,-.4,-.9])],[.72,gg([.1,.6,.8],[0,-.8,.6])],[1,gg([.1,.8,.6],[0,-.6,.8])]]};
  G.smashraket=K(2.5,[[0,{h:.84,n:.12,ar:.95,er:1.25,br:.22,al:1,el:.8,bl:.35,lz:.12,rz:-.14}],[.13,{h:.7,hz:-.05,n:.2,q:-.5,ar:1.6,er:1.4,br:.7,al:1.4,el:.5}],[.22,{h:1.0,hz:0,n:0,Y:.05,lp:.8,rp:.8,ar:3,er:.2,br:.6,al:2.3,el:.15}],[.31,{Y:.34,h:.93,n:-.2,q:-.75,ar:4,er:-1.2,br:.45,al:2.45,el:.1,rz:-.26,ry:.24,rp:1,lz:-.02,ly:.1,lp:.8}],[.4,{Y:.38,n:.12,q:.3,ar:2.62,er:.02,br:.05,al:.8,el:1.1}],[.48,{Y:.2,n:.34,q:.5,ar:1.1,er:.2,br:-.25,rz:.1,ry:.1,lz:-.1}],[.58,{Y:0,h:.72,hz:-.05,n:.32,ar:.6,er:.4,br:-.35,ry:0,ly:0,rp:0,lp:0,rz:.16,lz:-.12,al:.4,el:.8}],[.76,{h:.84,hz:0,n:.12,q:0,ar:.95,er:1.25,br:.22,al:1,el:.8,rz:-.14,lz:.12}]]);
  /* netting: langkah panjang kaki kanan, senar mendatar di bawah kok, dorongan halus */
  HT.raketbawah={...ki,k:[[0,gg([.1,.7,.7],[0,-.7,.7])],[.14,gg([0,.3,.95],[0,.95,-.3])],[.21,gg([0,-.1,1],[0,1,.1])],[.25,gg([0,.02,1],[0,.98,.2])],[.32,gg([0,.3,.95],[0,.9,.4])],[.6,gg([.1,.7,.7],[0,.7,.7])],[1,gg([.1,.7,.7],[0,-.7,.7])]]};
  G.raketbawah=K(2.2,[[0,{h:.82,n:.14,ar:.95,er:1.2,br:.2,al:1,el:.8,bl:.4,lz:.06,rz:-.06}],[.12,{h:.78,n:.18,ar:1.05,er:.7,rz:.26,ry:.14,rp:-.35,al:.3,bl:.7}],[.21,{h:.69,hz:.05,n:.24,ar:1.32,er:.08,br:.05,rz:.46,ry:0,rp:0,lz:-.26,lp:.5,al:-.7,el:.2,bl:.75}],[.25,{ar:1.42,er:.04,h:.68}],[.36,{ar:1.5,er:.1}],[.54,{h:.78,hz:0,rz:.18,ry:.06,lz:-.08,lp:.1,ar:1.1,er:.8,al:.4,el:.6}],[.7,{h:.82,n:.14,ar:.95,er:1.2,br:.2,al:1,el:.8,bl:.4,lz:.06,rz:-.06,ry:0,lp:0}]]);
  HT.drive={...ki,k:[[0,gg([-.2,.25,.95],[.95,0,.2])],[.12,gg([-.62,-.45,-.64],[.6,-.1,.55])],[.25,gg([-.72,.12,.68],[.68,-.12,.72])],[.4,gg([.35,.8,.48],[.5,-.6,.6])],[.65,gg([-.2,.25,.95],[.95,0,.2])],[1,gg([-.2,.25,.95],[.95,0,.2])]]}}

 /* ---- RENANG ---- */
 {const air={w:0,p:[-.035,.68,.02],o:[-1,0,-.3],f:[.03,1,.02],n:[0,0,1],c:.03,s:.08};
  HT.meluncur=tetap(N(air,{L:N(air,{p:[.035,.68,.05],f:[-.03,1,.02],o:[1,0,-.3]})}));
  G.meluncur=t=>{const k=t*10.5,n=t%4;return{hy:.93,lean:0,aL:PI,aR:PI,eL:.02,eR:.02,bL:-.12,bR:-.12,X:1.55+sin(t*1.7)*.015,rootY:1.03+sin(t*2)*.015,kp:.02,fL:{y:0,z:sin(k)*.13,p:1.25+sin(k-.8)*.22},fR:{y:0,z:-sin(k)*.13,p:1.25-sin(k-.8)*.22},v:.95,u:t%1,gel:n<2.9?1:0,percik:1,muka:n<2.9?'tiup':undefined}};
  G.apung=t=>{const s=sin(t*2.2);return{hy:.93,lean:0,aL:.1+s*.12,aR:.1+s*.12,eL:.12,eR:.12,bL:1.3+s*.12,bR:1.3+s*.12,X:-1.5,rootY:1.09+sin(t*1.5)*.025,kp:.02,fL:{y:0,z:sin(t*2.4)*.03,p:.95,x:.17},fR:{y:0,z:-sin(t*2.4)*.03,p:.95,x:-.17},v:0,u:t%1}};
  HT.apung=tetap({w:0,c:.06,s:.25,n:[0,0,-1]});
  /* ambil napas di atas air, masukkan wajah, embuskan gelembung lewat mulut & hidung, naik lagi; tangan memegang tepi kolam */
  const T0=5.2,tepi={w:0,m:1,p:[-.3,1.2,.5],o:[-.7,-.8,0],f:[.1,.05,1],n:[0,-1,.05],c:.08,s:.3};HT.gelembung=tetap(tepi);
  G.gelembung=t=>{const u=(t%T0)/T0,s=u<.2?0:u<.36?hal((u-.2)/.16):u<.76?1:u<.9?1-hal((u-.76)/.14):0,nf=u<.2?sin(u/.2*PI):0;return{hy:mix(.925,.47,s)+nf*.012,hz:-.2*s,lean:mix(.03,1.15,s)-nf*.06,angguk:mix(-nf*.12,.12,s),aL:1.3,aR:1.3,eL:.3,eR:.3,bL:.1,bR:.1,fL:{y:0,z:.05},fR:{y:0,z:-.05},v:0,u,gel:s>.92?1:0,percik:(u>.28&&u<.33)||(u>.79&&u<.84)?2:0,muka:s>.8?'tiup':u<.2?'bicara':u>.88?'senang':undefined}};G.gelembung.T=T0;
  G.jalanair=t=>{const p=G.jalan(t*.62),k=t*.62/1.05*2*PI,a=cos(k);return Object.assign(p,{v:.34,lean:.14,aL:.75-a*.55,aR:.75+a*.55,eL:.35,eR:.35,bL:.42,bR:.42,u:t%1})};
  HT.jalanair=tetap({w:0,c:.12,s:.15,n:[.25,-.2,-.95]})}
 }
 /* reli: dua pemain saling mengirim bola. r = saat lepas, f = lama terbang, dari/ke = titik kontak, l = lengkung */
 const TG='T',R1={r:.22,f:.2,b:'basket'};
 const RALI={operdada:{...R1,l:.2,jr:2.05},operpantul:{...R1,pantul:1,jr:2},operatas:{...R1,l:.75,jr:2.3},lempar:{r:.22,f:.2,l:.85,b:'kasti',h:'R',jr:2.45},lemparbawah:{r:.22,f:.2,l:.7,b:'besar',h:'R',jr:1.95},gelinding:{r:.22,f:.24,l:0,b:'besar',h:'R',jr:2},tangkap:{r:.22,f:.2,l:.45,b:'besar',g2:'operdada',jr:1.95},
  tendang:{r:.3,f:.2,l:0,b:'bola',h:'F',jr:2.2},tendangdalam:{r:.3,f:.2,l:0,b:'bola',h:'F',jr:2.2},tendangluar:{r:.3,f:.2,l:0,b:'bola',h:'F',jr:2.2},lambung:{r:.3,f:.2,l:1.7,b:'bola',h:'F',jr:2.6},sundul:{r:.26,f:.5,l:.75,b:'bola',kontak:'dahi',k:[1.7,.3],jr:1.75},
  passbawah:{r:.25,f:.5,l:1.85,b:'voli',kontak:'lengan',k:[1,.5],jr:2.1,nv:1},passatas:{r:.25,f:.5,l:1.05,b:'voli',kontak:'jari',k:[2,.2],jr:2.1,nv:1},balon:{g:'passatas',r:.25,f:.5,l:.8,b:'balon',kontak:'jari',k:[2,.2],jr:1.5},
  raket:{r:.25,f:.5,l:1.35,b:'kok',kontak:'alat',k:[2.2,.42],alat:'raket',net:.95,jr:2.6,yw:.56},netting:{g:'raketbawah',r:.25,f:.5,l:.72,b:'kok',kontak:'alat',k:[1.2,.8],alat:'raket',net:.95,jr:1.6},drive:{r:.25,f:.5,l:.14,b:'pingpong',kontak:'alat',k:[1,.5],alat:'bet',meja:1,pantul:.79,jr:1.92}};
 /* bola sendiri: jalur [waktu, titik, lengkung]; 'T' dua tangan, 'R' tangan kanan, 'L' kiri */
 const SOLO={tembak:{b:'basket',prop:'ring',j:[[0,'T'],[.3,'T'],[.56,[2.58,2.42],.95],[.64,[2.58,1.7],0],[.72,[2.3,.13],0],[.81,[1.1,.7],.14],[.9,[0,.13],0],[1,'T',.05]],yw:-.2,lw:4.7,cx:.85},
  servis:{b:'voli',r:.36,prop:'netvoli',j:[[0,'L'],[.18,'L'],[.36,'K',.12],[.7,[6.8,1],1.45],[.69,'L'],[1,'L']],yw:-.45,lw:5.95,cx:1.75,nx:4.75},
  smash:{b:'voli',r:.45,prop:'netvoli',j:[[0,[-1.4,1.9]],[.45,'K',.6],[.5,[.55,2.32],0],[.64,[3.4,.13],0],[.72,[4.6,.9],.2],[.73,[-3,1.9]],[1,[-1.4,1.9]]],yw:-.26,lw:4.4,cx:.75,nx:.5},
  blok:{b:'voli',prop:'netvoli',r:.47,kon:'dua',j:[[0,[2.9,1.5]],[.24,[1.5,2.2]],[.47,'K',.12],[.62,[1.0,.13],0],[.72,[1.7,.13],.2],[.73,[2.9,1.5]],[1,[2.9,1.5]]],yw:-.26,lw:3.7,cx:.3,nx:-.12},
  smashraket:{b:'kok',alat:'raket',prop:'netbt',r:.4,j:[[0,[1.5,2.2]],[.4,'K',.45],[.6,[3.9,.08],0],[.64,[3.9,.08],0],[.65,[4.2,1.6]],[1,[1.5,2.2]]],yw:-.3,lw:4.9,cx:1.15,nx:1.35},
  tolakpeluru:{b:'peluru',j:[[0,'R'],[.38,'R'],[.72,[1.7,.1],.75],[.8,[1.9,.1]],[.81,'R'],[1,'R']]},
  bowling:{g:'gelinding',b:'basket',prop:'botol',j:[[0,'R'],[.22,'R'],[.5,[1.25,.13]],[.6,[2,.13]],[.61,'R'],[1,'R']]},
  crossing:{b:'bola',prop:'gawang',j:[[0,'F'],[.3,'F'],[.62,[3.2,.95],.8],[.7,[3.3,.13],0],[.71,'F'],[1,'F']],yw:-.3,lw:5.5,cx:1.3},
  kedalam:{g:'operatas',b:'bola',j:[[0,'T'],[.22,'T'],[.55,[2.3,.6],.5],[.56,'T'],[1,'T']]},
  pivot:{b:'basket',j:[[0,'T'],[1,'T']]},beban:{barbel:1},kasti:{g:'smashkasti',b:'kasti'}};
 G.smashkasti=K(2,[[0,Object.assign({h:.84,q:-.7,lz:.2,rz:-.2},dua(1.5,1.3,-.1))],[.3,{q:-.9}],[.42,Object.assign({q:.4,n:.1},dua(1.4,.1,-.15))],[.55,{q:1}],[.8,Object.assign({q:-.7,n:.03},dua(1.5,1.3,-.1))]]);
 SOLO.kasti={g:'smashkasti',b:'kasti',alat:'pemukul',r:.42,j:[[0,[2,1.35]],[.42,'K',.1],[.75,[2.4,2.9],.4],[.76,[3,1.35]],[1,[2,1.35]]]};
 /* arah hadap, bola giring, alat, dunia bawaan, momen penting */
 const H0={rentang:0,minum:.35,berdiri:.35,siap:.35,sorak:.1,sedih:.2,lambai:0,silang:.45,jaga:.3,boxout:.9,grip:.45,hormat:.6,kudatengah:.3,pukulsamping:.75,tendangt:.12,elaksamping:.3,bintang:.15,putar:.25,meliuk:.1,ayunsamping:.1,tekuklengan:.5,bangau:.3,jinjit:.4,nadi:.3,cuci:.45,tari:.2,tenang:.15,tolakan:.35,jelas:.25,tulis:.4,foul:.1,putarkepal:.2,tepuk:.35,angkattangan:.15,squat:.95,menyamping:0,beban:.5,lompattali:.5,duduk:.9,jongkok:.9,peluit:.12,patung:.75};
 const DUNIA={gor:'dribel silang operdada operpantul operatas tembak layup lariDribel jaga boxout pivot passbawah passatas servis smash blok raket raketbawah netting smashraket drive grip squat pushup plank beban senam bowling',arena:'hormat siap kuda kudabelakang kudatengah pasang pukul pukulsamping tendangdepan tendangt tendangsabit tangkisatas tangkisbawah tangkisdalam tangkisluar elakbelakang elakbawah elaksamping kombinasi kapal guling lilin jongkok',stadion:'tendang tendangdalam tendangluar lambung sundul crossing kedalam giringkaki tolakpeluru',lintasan:'lari jogging jalancepat bersedia siapstart zigzag lompatjauh',renang:'meluncur apung jalanair gelembung gayabebas gayapunggung gayadada injakair'};
 const DB={};for(const d in DUNIA)DUNIA[d].split(' ').forEach(g=>DB[g]=d);
 const KN={tembak:.31,layup:.5,lompatjauh:.42,tendangdalam:.31,tendangluar:.31,lambung:.31,tendang:.31,smash:.45,smashraket:.4,blok:.46,servis:.37,raket:.25,raketbawah:.25,passbawah:.25,passatas:.25,pukul:.48,pukulsamping:.48,tendangdepan:.45,tendangt:.47,tendangsabit:.4,tangkisatas:.5,tangkisbawah:.5,tangkisdalam:.5,tangkisluar:.5,elakbelakang:.5,elakbawah:.5,elaksamping:.5,squat:.52,tolakpeluru:.42,sundul:.25};
 /* ---- hewan ---- */
 function hewan4(o){const g=new T.Group(),h=o.kaki,b=new T.Group();g.add(b);
  b.add(taruh(benda(bulat(o.lb,o.tb,o.pb,22),o.w,.022),0,h+o.tb*.7,0));
  if(o.perut)b.add(taruh(new T.Mesh(bulat(o.lb*.8,o.tb*.6,o.pb*.75,16),M(o.perut)),0,h+o.tb*.36,.0));
  const lh=new T.Group();lh.position.set(0,h+o.tb*1.1,o.pb*.82);b.add(lh);
  const nk=benda(new T.CylinderGeometry(o.lh*.8,o.lh*1.15,o.ph,14),o.w,.02);lh.add(taruh(nk,0,o.ph*.36,o.ph*.16,.42));
  const kp=new T.Group();kp.position.set(0,o.ph*.82,o.ph*.42);lh.add(kp);
  kp.add(benda(bulat(o.kx,o.ky,o.kz,20),o.w,.022));if(o.mz)kp.add(taruh(benda(bulat(o.kx*.72,o.ky*.62,o.kz*.6,16),o.mz,.018),0,-o.ky*.3,o.kz*.75));
  kp.add(taruh(new T.Mesh(bulat(.028,.02,.02,8),M(HITAM)),0,-o.ky*.08,o.kz*(o.mz?1.36:1.02)));
  [-1,1].forEach(s=>{kp.add(taruh(new T.Mesh(bulat(.05,.06,.035,12),M('#fff')),s*o.kx*.55,o.ky*.28,o.kz*.74),taruh(new T.Mesh(bulat(.024,.034,.02,10),M(HITAM)),s*o.kx*.6,o.ky*.28,o.kz*.74+.028));
   const t=o.telinga==='lancip'?benda(new T.ConeGeometry(.07,.15,8),o.w,.018):benda(bulat(.045,.12,.03,12),o.w,.018);kp.add(taruh(t,s*o.kx*.72,o.ky*1.08,-.02,0,0,-s*(o.telinga==='lancip'?.12:.75)));
   if(o.tanduk){kp.add(taruh(new T.Mesh(new T.CylinderGeometry(.016,.022,.34,7),M('#8a5a2c')),s*.09,o.ky+.17,0,0,0,-s*.3),taruh(new T.Mesh(new T.CylinderGeometry(.012,.016,.16,7),M('#8a5a2c')),s*.18,o.ky+.24,.02,0,0,-s*1.1))}});
  if(o.surai)for(let i=0;i<5;i++)lh.add(taruh(benda(bulat(.05,.11,.09,10),o.surai,.016),0,o.ph*(.02+i*.21),o.ph*(-.1+i*.09)-.05));
  if(o.loreng)for(let i=-1;i<2;i++){const m=new T.Mesh(new T.TorusGeometry(1,.09,6,20,PI),M(o.loreng));m.scale.set(o.lb*1.01,o.tb*1.01,.3);b.add(taruh(m,0,h+o.tb*.7,i*o.pb*.42))}
  if(o.bintik)for(let i=0;i<9;i++)b.add(taruh(new T.Mesh(bulat(.03,.03,.03,8),M('#fff3dc')),-(o.lb*.94),h+o.tb*(.7+((i*37)%10-4)*.07),(i/8-.5)*o.pb*1.1));
  const ek=[];for(let i=0;i<5;i++)ek.push(tulang(b,o.ek*(o.surai?.8+i*.12:1-i*.08),o.surai||o.w));
  const kk=[];[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([x,z])=>{const t=tulang(b,o.tk*1.15,o.w),t2=tulang(b,o.tk,o.w),k=benda(bulat(o.tk*1.7,o.tk*1.3,o.tk*2.1,12),o.kukuh||o.w,.014);b.add(k);kk.push({x:x*o.lb*.6,z:z*o.pb*.62,t,t2,k})});
  return{g,pose(gerak,t,p){let y=0,rx=0;const F=[0,.5,.75,.25];
   const cepat=gerak==='lari',lompat=gerak==='lompat',T0=cepat?.62:lompat?2.1:1.05;
   if(cepat){y=Math.abs(sin(t/T0*PI*2))*.12;rx=sin(t/T0*PI*2)*.1}if(lompat){y=(p.rootY||0)*1.05;const u=(t%T0)/T0;rx=u<.36?-.0-hal(u/.36)*.16:u<.66?mix(-.35,.3,(u-.36)/.3):mix(.3,0,hal((u-.66)/.2))}
   b.position.y=y;b.rotation.x=rx;lh.rotation.x=cepat?sin(t/T0*PI*2)*.12:sin(t*3)*.04;
   {let a=V(0,h+o.tb*.85,-o.pb*.88);ek.forEach((m,i)=>{const s=(i+1)*.085*(o.ekp||1),e=V(sin(t*4+i*.7)*.035*i,h+o.tb*.85+(o.ekn||0)*s*(.5+i*.14),-o.pb*.88-s*.8);m(a,e);a=e})};
   kk.forEach((k,i)=>{let z=0,yy=0;if(lompat){const d=y>.05;z=d?(k.z>0?.24:-.28):0;yy=d?.1:0}else if(cepat){const u=t/T0+(k.z>0?0:.45)+(k.x>0?.08:0);z=cos(u*2*PI)*.26*o.lk;yy=Math.max(0,-sin(u*2*PI))*.2}else if(gerak==='diam'){}else{const f=kaki(t/T0+F[i],.62,.16*o.lk,-.16*o.lk,.08);z=f.z;yy=f.y}
    const a=V(k.x,h+o.tb*.3,k.z),e=V(k.x,yy+.03,k.z+z),m=a.clone().lerp(e,.5);m.z+=(k.z>0?.05:-.06)*(1+yy*3);k.t(a,m);k.t2(m,e);k.k.position.copy(e)})}}}
 function katak(){const g=new T.Group(),b=new T.Group();g.add(b);const H='#4fc23b';b.add(taruh(benda(bulat(.27,.2,.3,22),H,.022),0,.27,0,-.3),taruh(new T.Mesh(bulat(.22,.14,.24,16),M('#dff5a8')),0,.21,.07,-.3));
  [-1,1].forEach(s=>{b.add(taruh(benda(bulat(.09,.09,.08,14),H,.018),s*.13,.47,.14),taruh(new T.Mesh(bulat(.062,.066,.04,12),M('#fff')),s*.135,.485,.2),taruh(new T.Mesh(bulat(.028,.038,.02,10),M(HITAM)),s*.14,.485,.237))});
  const mu=new T.Mesh(new T.TorusGeometry(.12,.012,6,16,PI),M(HITAM));b.add(taruh(mu,0,.36,.26,-.2,0,PI));
  const kk=[];[1,-1].forEach(x=>{const t1=benda(bulat(.09,.08,.17,14),H,.018),p1=benda(bulat(.1,.03,.13,12),'#2f8f2a',.014),p2=benda(bulat(.07,.025,.08,12),'#2f8f2a',.014),l=tulang(b,.04,'#4fc23b');b.add(t1,p1,p2);kk.push({x,t1,p1,p2,l})});
  return{g,pose(gr,t,p){const y=(p.rootY||0)*1.1,u=jepit(y*2);b.position.y=y;b.rotation.x=-u*.25;b.scale.y=1-(p.fase===2?.12:0)-(p.fase===0?.08:0);kk.forEach(k=>{k.t1.position.set(k.x*.25,mix(.15,.16,u),mix(-.1,-.26,u));k.t1.rotation.set(mix(-.4,.7,u),0,0);k.p1.position.set(k.x*.29,mix(.03,.0,u),mix(.02,-.52,u));k.p1.rotation.x=u*1.1;k.p2.position.set(k.x*.17,mix(.03,.12,u),mix(.24,.34,u));k.l(V(k.x*.14,.2,.14),k.p2.position)})}}}
 const HEWAN={
  kucing:hewan4({w:'#ff9a3c',perut:'#ffe3bf',kaki:.2,lb:.15,tb:.15,pb:.3,lh:.08,ph:.14,kx:.17,ky:.15,kz:.13,telinga:'lancip',loreng:'#c65f10',ek:.045,ekn:1.5,tk:.032,lk:1,kukuh:'#fff'}),
  kuda:hewan4({w:'#b5713c',kaki:.62,lb:.24,tb:.25,pb:.5,lh:.13,ph:.5,kx:.14,ky:.17,kz:.2,mz:'#e8c7a0',telinga:'lancip',surai:'#3a2016',ek:.075,ekn:-1.3,ekp:1.2,tk:.05,lk:1.35,kukuh:'#3a2016'}),
  kijang:hewan4({w:'#d08a45',perut:'#fff0d8',kaki:.55,lb:.18,tb:.19,pb:.38,lh:.085,ph:.42,kx:.12,ky:.14,kz:.15,mz:'#fff0d8',telinga:'daun',tanduk:1,bintik:1,ek:.05,ekn:.5,ekp:.4,tk:.034,lk:1,kukuh:'#3a2016'}),
  katak:katak()};
 Object.values(HEWAN).forEach(h=>{h.g.visible=false;h.g.rotation.y=PI/2;sc.add(h.g)});

 /* ===================== BOLA, ALAT, PROPERTI ===================== */
 const BOLA={};{const ds=(c,g,r)=>{const m=benda(bulat(r,r,r,22),new T.MeshStandardMaterial({map:kanvasTex(256,128,g),roughness:.6}),.018);return m};
  const grs=(q,c,w)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(0,64);q.lineTo(256,64);[0,64,128,192,256].forEach(x=>{q.moveTo(x,0);q.lineTo(x,128)});q.stroke()};
  BOLA.basket=ds(0,q=>{q.fillStyle='#ef7a22';q.fillRect(0,0,256,128);grs(q,'#2a1408',6)},.135);
  BOLA.bola=ds(0,q=>{q.fillStyle='#fff';q.fillRect(0,0,256,128);q.fillStyle='#1b1420';for(let i=0;i<8;i++)for(let j=0;j<3;j++){q.beginPath();q.arc(i*32+(j%2)*16,22+j*42,9,0,7);q.fill()}},.125);
  BOLA.voli=ds(0,q=>{q.fillStyle='#ffd23a';q.fillRect(0,0,256,128);q.fillStyle='#1273d6';for(let i=0;i<4;i++)q.fillRect(i*64,0,30,128);grs(q,'#fff',4)},.13);
  BOLA.besar=ds(0,q=>{q.fillStyle='#e5484d';q.fillRect(0,0,256,128);q.fillStyle='#fff';q.fillRect(0,52,256,24)},.14);
  BOLA.kasti=benda(bulat(.07,.07,.07,14),'#d8f03c',.016);BOLA.pingpong=benda(bulat(.045,.045,.045,12),'#ff9d2e',.014);BOLA.peluru=benda(bulat(.085,.085,.085,16),'#59636f',.016);
  BOLA.balon=benda(bulat(.2,.235,.2,22),'#ff4f8b',.018);
  const k=new T.Group();k.add(benda(new T.ConeGeometry(.075,.13,12,1,true),'#ffffff',.012),taruh(benda(bulat(.035,.035,.035,10),'#ffcb2e',.012),0,.07,0));k.children[0].rotation.x=PI;k.scale.setScalar(1.45);BOLA.kok=k;
  Object.values(BOLA).forEach(b=>{b.visible=false;sc.add(b)})}
 const ALAT={botol:()=>{const g=new T.Group();g.add(benda(new T.CylinderGeometry(.06,.06,.2,14),'#46b9f2',.016),taruh(benda(new T.CylinderGeometry(.032,.032,.06,12),'#ffffff',.014),0,.13,0));g.position.set(0,-.07,.09);return g},
  peluit:()=>{const g=new T.Group();g.add(benda(bulat(.05,.05,.035,14),'#ffcb2e',.014),taruh(benda(new T.BoxGeometry(.08,.03,.04),'#ffcb2e',.012),.05,.025,0));g.position.set(0,-.1,.07);return g},
  raket:()=>{const g=new T.Group();g.add(taruh(benda(new T.CylinderGeometry(.02,.024,.36,10),'#1273d6',.012),0,-.24,0));const h=benda(new T.TorusGeometry(.15,.018,8,26),'#e23b3b',.012);h.scale.y=1.2;g.add(taruh(h,0,-.58,0));for(let i=-2;i<3;i++)g.add(taruh(new T.Mesh(new T.BoxGeometry(.005,.3,.005),M('#ffffff')),i*.05,-.58,0),taruh(new T.Mesh(new T.BoxGeometry(.25,.005,.005),M('#ffffff')),0,-.58+i*.06,0));return g},
  bet:()=>{const g=new T.Group();g.add(taruh(benda(new T.CylinderGeometry(.022,.022,.14,10),'#c08a4e',.012),0,-.13,0),taruh(benda(new T.CylinderGeometry(.115,.115,.025,22),'#d62f2f',.014),0,-.28,0,PI/2));return g},
  pemukul:()=>{const g=new T.Group();g.add(taruh(benda(new T.CylinderGeometry(.03,.055,.72,14),'#c98d4e',.016),0,-.4,0));return g},
  papan:()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.3,.38,.025),'#c98d4e',.014),0,-.06,.1,-.5),taruh(new T.Mesh(new T.BoxGeometry(.25,.31,.03),M('#ffffff')),0,-.055,.106,-.5));return g},
  es:()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.17,.12,.09),'#9fe3ff',.014),0,-.1,.06));return g},
  hp:()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.11,.2,.02),'#22304a',.012),0,-.1,.08));return g},
  apel:()=>{const g=new T.Group();g.add(taruh(benda(bulat(.08,.08,.08,14),'#e23b3b',.014),0,-.1,.08));return g},
  kartu:()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.13,.19,.012),'#1fae52',.012),0,-.16,.04));return g},
  piala:()=>{const g=new T.Group();g.add(taruh(benda(new T.CylinderGeometry(.12,.05,.2,18),'#ffc93a',.016),0,-.22,.02,PI),taruh(benda(new T.CylinderGeometry(.09,.09,.05,16),'#8a5a2c',.014),0,-.06,.02));g.rotation.x=0;return g}};
 const PR={};const prop=(n,f)=>{const g=new T.Group();f(g);g.visible=false;sc.add(g);PR[n]=g};
 const jaring=(w,h,y,c='#ffffff',n=14)=>{const t=kanvasTex(128,128,q=>{q.clearRect(0,0,128,128);q.strokeStyle=c;q.lineWidth=5;for(let i=0;i<=4;i++){q.moveTo(i*32,0);q.lineTo(i*32,128);q.moveTo(0,i*32);q.lineTo(128,i*32)}q.stroke()});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w*3,h*3);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide}));m.position.y=y;return m};
 prop('ring',g=>{g.add(taruh(benda(new T.CylinderGeometry(.06,.08,3.2,12),'#34507e',.02),1.95,1.6,-.1),taruh(benda(new T.BoxGeometry(.06,.8,1.15),'#ffffff',.022),1.66,2.72,0),taruh(new T.Mesh(new T.BoxGeometry(.065,.3,.4),M('#e23b3b')),1.656,2.62,0),taruh(new T.Mesh(new T.BoxGeometry(.075,.24,.34),M('#ffffff')),1.655,2.62,0));const r=benda(new T.TorusGeometry(.23,.022,8,24),'#ff5a1f',.012);g.add(taruh(r,1.36,2.42,0,PI/2));const n=jaring(1.35,.34,0);n.geometry=new T.CylinderGeometry(.22,.14,.34,16,1,true);n.position.set(1.36,2.24,0);g.add(n);g.position.x=-.08});
 const tnet=(n,y,h,b,w,pc)=>prop(n,g=>{[-b,b].forEach(z=>g.add(taruh(benda(new T.CylinderGeometry(.045,.05,y+.05,12),pc,.018),0,y/2,z),taruh(benda(new T.CylinderGeometry(.16,.19,.07,18),'#26364f',.016),0,.03,z)));const j=jaring(b*2,h,y-h/2,w);j.rotation.y=PI/2;g.add(j,taruh(new T.Mesh(new T.BoxGeometry(.035,.075,b*2),M('#ffffff')),0,y-.02,0),taruh(new T.Mesh(new T.BoxGeometry(.02,.035,b*2),M('#ffffff')),0,y-h,0));
  if(n==='netvoli')[-2.9,2.9].forEach(z=>{for(let i=0;i<8;i++)g.add(taruh(new T.Mesh(new T.CylinderGeometry(.018,.018,.18,8),M(i%2?'#ffffff':'#e23b3b')),.03,y-h+.09+i*.18,z))})});
 tnet('netvoli',2.05,.72,3.15,'#f4f8ff','#ffcb2e');tnet('netbt',1.4,.62,2.5,'#f4f8ff','#e8eef5');
 prop('meja',g=>{g.add(taruh(benda(new T.BoxGeometry(2.6,.06,1.45),'#1d62b8',.018),0,.74,0),...[-.71,.71].map(z=>taruh(new T.Mesh(new T.BoxGeometry(2.6,.063,.03),M('#fff')),0,.74,z)),...[-1.285,1.285].map(x=>taruh(new T.Mesh(new T.BoxGeometry(.03,.063,1.45),M('#fff')),x,.74,0)),taruh(new T.Mesh(new T.BoxGeometry(2.6,.063,.015),M('#fff')),0,.74,0));[-1.05,1.05].forEach(x=>[-.55,.55].forEach(z=>g.add(taruh(benda(new T.CylinderGeometry(.03,.03,.72,8),'#26364f',.012),x,.36,z))));const j=jaring(1.6,.15,.85);j.rotation.y=PI/2;g.add(j)});
 prop('gawang',g=>{[[1.55,-.9],[1.55,.9]].forEach(([x,z])=>g.add(taruh(benda(new T.CylinderGeometry(.04,.04,1.7,10),'#ffffff',.018),x,.85,z)));g.add(taruh(benda(new T.CylinderGeometry(.04,.04,1.8,10),'#ffffff',.018),1.55,1.7,0,PI/2));const j=jaring(1.8,1.7,.85);j.rotation.y=PI/2;j.position.x=2.1;g.add(j)});
 prop('botol',g=>{for(let i=0;i<6;i++){const b=new T.Group();b.add(benda(bulat(.075,.17,.075,14),'#ffffff',.016),taruh(benda(bulat(.04,.09,.04,12),'#ffffff',.014),0,.2,0),taruh(new T.Mesh(new T.CylinderGeometry(.045,.05,.03,12),M('#e23b3b')),0,.13,0));b.position.set(1.05+(i>2?.22:i>0?.11:0)+(i>2?0:0),.17,[0,-.13,.13,-.24,0,.24][i]);b.userData={x:b.position.x};g.add(b)}});
 prop('matras',g=>{g.add(taruh(benda(new T.BoxGeometry(3.2,.06,1.5),'#1273d6',.018),0,.0,.1),taruh(new T.Mesh(new T.BoxGeometry(2.9,.063,1.2),M('#2b8bf0')),0,.0,.1))});
 prop('kasur',g=>{g.add(taruh(benda(new T.BoxGeometry(2.5,.2,1.3),'#f4e3c4',.02),0,.06,.1),taruh(benda(bulat(.24,.11,.42,18),'#ffffff',.02),-1,.24,.1),taruh(benda(new T.BoxGeometry(1.25,.1,1.36),'#ff7a1f',.02),.55,.36,.1))});
 prop('cone',g=>{for(let i=0;i<5;i++){const c=new T.Group();c.add(taruh(benda(new T.ConeGeometry(.12,.36,14),'#ff6a1f',.018),0,.2,0),taruh(benda(new T.BoxGeometry(.3,.04,.3),'#ff6a1f',.016),0,.02,0),taruh(new T.Mesh(new T.CylinderGeometry(.062,.085,.08,14),M('#ffffff')),0,.2,0));c.userData.i=i;g.add(c)}});
 prop('titian',g=>{for(let i=0;i<4;i++)g.add(taruh(benda(new T.BoxGeometry(1.9,.09,.34),'#e8a653',.016),i*1.95-3,.02,.1));});
 prop('wastafel',g=>{g.add(taruh(benda(new T.BoxGeometry(.75,.12,.6),'#ffffff',.018),.72,.86,.1),taruh(benda(new T.CylinderGeometry(.09,.13,.8,14),'#e8eef5',.016),.72,.4,.1),taruh(benda(new T.TorusGeometry(.11,.026,8,16,PI),'#a9b8cc',.012),.72,1.16,.1),taruh(new T.Mesh(new T.CylinderGeometry(.017,.022,.26,8),new T.MeshStandardMaterial({color:C('#5cc6ff'),roughness:.1})),.6,1.05,.1))});
 prop('sepeda',g=>{[[-.5],[.62]].forEach(([x])=>g.add(taruh(benda(new T.TorusGeometry(.33,.03,8,28),'#1b1420',.01),x,.36,.1),taruh(new T.Mesh(new T.CylinderGeometry(.035,.035,.1,10),M('#a9b8cc')),x,.36,.1,PI/2)));const b=(a,c)=>{const t=tulang(g,.03,'#e23b3b');t(V(...a),V(...c))};b([-.5,.36,.1],[-.1,.36,.1]);b([-.1,.36,.1],[-.22,.95,.1]);b([-.22,.95,.1],[-.5,.36,.1]);b([-.1,.36,.1],[.45,.98,.1]);b([-.2,.86,.1],[.45,.98,.1]);b([.62,.36,.1],[.42,1.15,.1]);g.add(taruh(benda(bulat(.16,.05,.09,14),'#22304a',.014),-.24,1,.1),taruh(benda(new T.CylinderGeometry(.022,.022,.5,8),'#22304a',.012),.42,1.16,.1,PI/2))});
 const barbel=new T.Group();barbel.add(taruh(benda(new T.CylinderGeometry(.022,.022,1.5,10),'#a9b8cc',.012),0,0,0,0,0,PI/2));[-1,1].forEach(s=>barbel.add(taruh(benda(new T.CylinderGeometry(.2,.2,.08,22),'#e23b3b',.018),s*.64,0,0,0,0,PI/2)));barbel.visible=false;sc.add(barbel);
 const tali=new T.Group();{const c=new T.EllipseCurve(0,0,.42,1.02,PI,2*PI),pt=c.getPoints(24).map(p=>V(p.x,p.y,0));const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),30,.016,7),M('#e23b3b'));tali.add(m)}tali.visible=false;sc.add(tali);
 const air=new T.Mesh(new T.PlaneGeometry(60,30,40,20),new T.MeshStandardMaterial({color:C('#1ba7e6'),transparent:true,opacity:.62,roughness:.08}));air.rotation.x=-PI/2;air.position.y=.68;air.visible=false;sc.add(air);
 /* kolam potongan samping: dinding ubin di belakang & kaca air di depan supaya gerak di dalam air terlihat */
 const kolam=new T.Group(),ubin=kanvasTex(128,128,q=>{q.fillStyle='#2e9fd6';q.fillRect(0,0,128,128);q.strokeStyle='rgba(255,255,255,.35)';q.lineWidth=3;for(let i=0;i<=4;i++){q.moveTo(i*32,0);q.lineTo(i*32,128);q.moveTo(0,i*32);q.lineTo(128,i*32)}q.stroke()});ubin.wrapS=ubin.wrapT=T.RepeatWrapping;ubin.repeat.set(24,1);
 kolam.add(taruh(new T.Mesh(new T.PlaneGeometry(40,1),new T.MeshBasicMaterial({map:ubin})),0,.5,-1.32),taruh(new T.Mesh(new T.PlaneGeometry(40,1),new T.MeshBasicMaterial({color:C('#3db8ee'),transparent:true,opacity:.2,depthWrite:false})),0,.5,1.32),taruh(new T.Mesh(new T.BoxGeometry(40,.012,.02),new T.MeshBasicMaterial({color:C('#e8fbff'),transparent:true,opacity:.75})),0,1,1.32));kolam.children[1].renderOrder=8;kolam.visible=false;sc.add(kolam);
 prop('tepikolam',g=>{g.add(taruh(benda(new T.BoxGeometry(1.4,1.26,2.5),'#d9eef8',.018),1.2,.62,0),taruh(benda(new T.BoxGeometry(1.46,.07,2.56),'#ffffff',.018),1.2,1.27,0))});
 /* papan gambar: menampilkan diagram materi */
 const cPp=document.createElement('canvas');cPp.width=800;cPp.height=450;const tPp=new T.CanvasTexture(cPp);tPp.encoding=T.sRGBEncoding;const papan=new T.Group();
 papan.add(taruh(benda(new T.BoxGeometry(3.02,1.75,.07),'#8a5a2c',.03),0,0,-.05),taruh(new T.Mesh(new T.PlaneGeometry(2.86,1.61),new T.MeshBasicMaterial({map:tPp})),0,0,.0),taruh(benda(new T.CylinderGeometry(.05,.05,3.4,10),'#8a5a2c',.02),-1.15,-1.4,-.14),taruh(benda(new T.CylinderGeometry(.05,.05,3.4,10),'#8a5a2c',.02),1.15,-1.4,-.14));papan.visible=false;sc.add(papan);
 let gPp=null,tpp=0;function setPapan(src){if(gPp&&gPp.dataset.s===src)return;const i=new Image();i.dataset.s=src;i.onload=()=>{gPp=i;tpp=0};i.src=src}

 /* ===================== PEMERAN ===================== */
 const bima=tokoh({kulit:'#dba06a',baju:'#ff7a1f',strip:'#ffffff',celana:'#1d4fa3',sepatu:'#e23b3b',rambut:'jabrik',nomor:'7',alis:8,skala:.96});
 const sari=tokoh({kulit:'#eab98a',baju:'#ffcb2e',strip:'#ffffff',celana:'#7a3fd1',sepatu:'#1273d6',rambut:'kuncir',nomor:'3',pita:'#ff4f8b',alis:6,skala:.94});
 const wahid=tokoh({kulit:'#c98d58',baju:'#1273d6',strip:'#ffcb2e',celana:'#14253f',sepatu:'#ffcb2e',rambut:'topi',topi:'#1273d6',brim:'#ffcb2e',alis:12,skala:1.12});
 const ORG={bima,sari,wahid},siapkan=k=>{sc.add(k.g);k.alat={};k.pegang=n=>{for(const a in k.alat)k.alat[a].visible=a===n;if(n&&!k.alat[n]&&ALAT[n]){const g=ALAT[n]();k.R.t.add(g);k.alat[n]=g}}};Object.values(ORG).forEach(siapkan);
 /* versi baju renang dibuat saat pertama kali dibutuhkan */
 const RNG={bima:{kulit:'#dba06a',baju:'#e3203c',strip:'#ffffff',celana:'#14265c',topi:'#1d4fa3',alis:8,skala:.96},sari:{kulit:'#eab98a',baju:'#7a3fd1',strip:'#ffcb2e',celana:'#7a3fd1',topi:'#ff4f8b',alis:6,skala:.94}},perenang=n=>{const k='r'+n;if(!ORG[k]){ORG[k]=tokoh(Object.assign({renang:1},RNG[n]));siapkan(ORG[k])}return ORG[k]};
 /* gelembung napas & percikan air */
 const nG=120,GLB={a:new T.InstancedMesh(new T.SphereGeometry(1,12,9),new T.MeshStandardMaterial({color:C('#e9fbff'),emissive:C('#bfefff'),emissiveIntensity:.55,transparent:true,opacity:.8,roughness:.1,depthWrite:false}),nG),b:new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshBasicMaterial({color:C('#1b6fa8'),side:T.BackSide,transparent:true,opacity:.75}),nG),l:Array.from({length:nG},()=>({u:0})),i:0,o:new T.Object3D(),q:0,w:0};GLB.a.frustumCulled=GLB.b.frustumCulled=false;GLB.a.renderOrder=6;GLB.b.renderOrder=5;sc.add(GLB.b,GLB.a);
 const tiupan=(x,y,z,j)=>{const g=GLB.l[GLB.i=(GLB.i+1)%nG];Object.assign(g,j?{u:1,j:1,x,y,z,r:.016+Math.random()*.034,vx:(Math.random()-.5)*1.1,vy:.7+Math.random()*1.3,vz:(Math.random()-.3)*.7}:{u:1,j:0,x:x+(Math.random()-.5)*.05,y,z:z+(Math.random()-.3)*.06,r:.02+Math.random()**2*.055,vx:.22*(Math.random()-.2),vy:.34+Math.random()*.4,vz:0,k:Math.random()*9})};
 function airHidup(d,ada,p,muka,kakis){const L=air.position.y;if(ada&&d>0){if(p.gel){GLB.q+=d*(26+14*sin(wT*9));while(GLB.q>1){GLB.q--;tiupan(muka.x,muka.y,muka.z,0)}}if(p.percik){GLB.w+=d*(p.percik>1?150:75);while(GLB.w>1){GLB.w--;const a=p.percik>1?muka:kakis[Math.random()<.5?0:1];if(p.percik>1||a.y>L-.16)tiupan(a.x+(Math.random()-.5)*.3,L+.01,a.z+(Math.random()-.5)*.25,1)}}}
  GLB.l.forEach((g,i)=>{const o=GLB.o;if(g.u){g.x+=g.vx*d-(p.v||0)*d*.55;g.y+=g.vy*d;g.z+=g.vz*d;if(g.j){g.vy-=5.2*d;if(g.y<L-.01)g.u=0}else{g.x+=sin(wT*7+g.k)*.0025;g.vx*=1-d*1.6;g.r+=d*.006;if(g.y>L-g.r*.4)g.u=0}}const r=ada&&g.u?g.r:.00001;o.position.set(g.x||0,g.y||-5,g.z||0);o.scale.setScalar(r);o.updateMatrix();GLB.a.setMatrixAt(i,o.matrix);if(r>.001)o.scale.setScalar(r+.007);o.updateMatrix();GLB.b.setMatrixAt(i,o.matrix)});GLB.a.instanceMatrix.needsUpdate=GLB.b.instanceMatrix.needsUpdate=true}

 /* ===================== DUNIA ===================== */
 const D={taman:{l0:'#0a56cf',lm:'#2f9cf7',l1:'#b9ecff',tanah:'#5fc23a',jalur:'#eebb74',tepi:'#c99a5b'},lintasan:{l0:'#0b4fc4',lm:'#3f9df5',l1:'#ffe2b0',tanah:'#58b838',jalur:'#dc4a2c',tepi:'#ffffff'},kolam:{l0:'#0a62c9',lm:'#2ab0ea',l1:'#c9fbe6',tanah:'#45b050',jalur:'#c9dc74',tepi:'#8fb04f'},lapangan:{l0:'#0c5bd0',lm:'#45a6f7',l1:'#ffeec8',tanah:'#69c642',jalur:'#3fae9e',tepi:'#ffffff'},
  stadion:{l0:'#083fb0',lm:'#2a86ee',l1:'#b5e2ff',tanah:'#36a03a',jalur:'#45b540',tepi:'#ffffff'},gor:{l0:'#f0b765',l1:'#ffe7b8',tanah:'#c98946',jalur:'#dd8f3f',tepi:'#ffffff'},arena:{l0:'#5a2730',l1:'#c96a48',tanah:'#8b3a34',jalur:'#c9473a',tepi:'#ffd34d'},renang:{l0:'#0a5fd0',lm:'#2fa9f3',l1:'#c8f3ff',tanah:'#1583c4',jalur:'#1c8fd0',tepi:'#ffffff'}};
 const lngt={},jl={},buatDunia=n=>{if(lngt[n])return;lngt[n]=kanvasTex(256,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,D[n].l0);q.addColorStop(.36,D[n].lm||D[n].l1);q.addColorStop(.66,D[n].l1);g.fillStyle=q;g.fillRect(0,0,256,512);if(D[n].lm){const s=g.createRadialGradient(30,60,0,30,60,300);s.addColorStop(0,'rgba(255,240,170,.5)');s.addColorStop(.25,'rgba(255,236,170,.16)');s.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=s;g.fillRect(0,0,256,512)}});
  jl[n]=kanvasTex(512,256,g=>{g.fillStyle=D[n].jalur;g.fillRect(0,0,512,256);
   if(n==='gor'){for(let i=0;i<8;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${i*j%2?90:255},${i%2?120:190},60,${.06+((i*5+j*3)%5)*.03})`;g.fillRect(j*128+(i%2)*64,i*32,126,30)}g.fillStyle='rgba(80,40,10,.25)';for(let i=0;i<9;i++)g.fillRect(0,i*32,512,2)}
   else if(n==='arena'){for(let i=0;i<4;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#a53a34':'#8f302e';g.fillRect(i*128,j*128,128,128)}}
   else if(n==='stadion'){g.fillStyle='#5ccf4c';g.fillRect(0,0,256,256);for(let i=0;i<1500;i++){g.fillStyle=i%2?'rgba(255,255,160,.12)':'rgba(0,70,30,.13)';g.fillRect((i*97)%512,(i*53)%256,2,5)}}
   else if(n==='renang'){g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=3;for(let i=0;i<=16;i++){g.moveTo(i*32,0);g.lineTo(i*32,256)}for(let i=0;i<=8;i++){g.moveTo(0,i*32);g.lineTo(512,i*32)}g.stroke()}
   else{g.fillStyle='rgba(90,50,20,.13)';for(let i=0;i<60;i++){g.beginPath();g.ellipse((i*97)%512,(i*53)%256,4+i%6,2+i%3,0,0,7);g.fill()}}
   g.fillStyle=D[n].tepi;g.fillRect(0,0,512,n==='taman'||n==='kolam'?16:9);g.fillRect(0,247,512,9);if(n==='lintasan')g.fillRect(0,123,512,7);if(n==='lapangan')g.fillRect(250,0,9,256)});jl[n].wrapS=T.RepeatWrapping;jl[n].repeat.set(10,1)};
 const rumput=kanvasTex(256,256,g=>{g.fillStyle='#e9e9e9';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){const v=170+(i*37)%86;g.strokeStyle=`rgb(${v},${v},${v-30})`;g.lineWidth=2;const x=(i*73)%256,y=(i*151)%256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(i%5)-2,y-7-(i%6));g.stroke()}});rumput.wrapS=rumput.wrapT=T.RepeatWrapping;rumput.repeat.set(45,30);
 const mT=new T.MeshStandardMaterial({roughness:1,map:rumput}),tanah=new T.Mesh(new T.PlaneGeometry(90,60),mT);tanah.rotation.x=-PI/2;tanah.position.y=-.012;tanah.receiveShadow=true;sc.add(tanah);
 const mJ=new T.MeshStandardMaterial({roughness:.95,map:null}),jalur=new T.Mesh(new T.PlaneGeometry(40,2.9),mJ);jalur.rotation.x=-PI/2;jalur.position.z=-.25;jalur.receiveShadow=true;sc.add(jalur);
 const bukit=new T.Group();[[-9,-22,8,3.4,'#5cb23a'],[4,-28,12,5.2,'#3f9a48'],[13,-21,8,3,'#78c23c'],[-20,-28,11,5,'#348b50']].forEach(([x,z,w,h,c])=>bukit.add(taruh(new T.Mesh(bulat(w,h,5,28),M(c,1)),x,-.6,z)));sc.add(bukit);
 const txAwan=[0,1,2].map(n=>kanvasTex(512,256,g=>{let q=n*977+13;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647},B=[];for(let i=0;i<26;i++){const x=80+rn()*352,t=1-Math.abs(x-256)/210;B.push([x,186-rn()*105*Math.max(.15,t),20+rn()*36*Math.max(.35,t)])}B.sort((a,b)=>a[1]-b[1]);
  [['#8db4ea',1,0,.1,1],['#bcd5f6',.95,-.04,-.02,3],['#e8f2ff',.84,-.1,-.14,5],['#ffffff',.62,-.17,-.28,7]].forEach(([w,k,dx,dy,bl])=>{g.filter='blur('+bl+'px)';g.fillStyle=w;B.forEach(([x,y,r])=>{g.beginPath();g.arc(x+dx*r,y+dy*r,r*k,0,7);g.fill()})});g.filter='none';
  g.globalCompositeOperation='destination-out';const f=g.createLinearGradient(0,150,0,212);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=f;g.fillRect(0,150,512,106)}));
 const awan=[];for(let i=0;i<7;i++){const a=new T.Mesh(new T.PlaneGeometry(6,3),new T.MeshBasicMaterial({map:txAwan[i%3],transparent:true,fog:false,depthWrite:false}));a.position.set(-13+i*4.3,5.4+(i*2.3)%4.4,-17-(i%3)*2);a.scale.setScalar(.75+(i%3)*.38);sc.add(a);awan.push(a)}
 const rumputan=[];
 const gulir=[];const pasang=(m,x,z,jarak)=>{m.position.set(x,0,z);Object.assign(m.userData,{x0:x,j:jarak});sc.add(m);gulir.push(m);return m};
 const ikut=(m,...n)=>{m.userData.d=n;return m},polos=(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>taruh(benda(g,c,0),x,y,z,rx,ry,rz);
 const gDaun=new T.IcosahedronGeometry(1,1),dm=new T.Object3D();
 function daun(titik,n,c,uk){const k=new T.InstancedMesh(gDaun,new T.MeshStandardMaterial({roughness:.85,flatShading:true}),n),w=new T.Color(),dsr=C(c);let q=1;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};
  for(let i=0;i<n;i++){const[x,y,z,r]=titik[i%titik.length],a=rn()*2*PI,e=Math.acos(2*rn()-1);dm.position.set(x+r*sin(e)*cos(a),y+r*.86*cos(e),z+r*.8*sin(e)*sin(a));dm.rotation.set(rn()*3,rn()*3,0);const u=uk*(.7+rn()*.7);dm.scale.set(u,u*.62,u);dm.updateMatrix();k.setMatrixAt(i,dm.matrix);w.copy(dsr).multiplyScalar(.62+rn()*.75+cos(e)*.2);k.setColorAt(i,w)}k.castShadow=true;k.receiveShadow=true;return k}
 function pohon(s,c){const g=new T.Group(),B=[[0,2.05,0,.8],[.62,1.75,.1,.52],[-.62,1.78,.05,.54],[.12,2.62,-.05,.52]];g.add(polos(new T.CylinderGeometry(.13,.24,1.8,10),'#7d4a26',0,.85,0),polos(new T.CylinderGeometry(.06,.09,.8,8),'#7d4a26',.32,1.5,0,0,0,-.8),polos(new T.CylinderGeometry(.06,.09,.8,8),'#7d4a26',-.32,1.5,0,0,0,.8));B.forEach(([x,y,z,r])=>g.add(polos(bulat(r*.93,r*.8,r*.72,16),c,x,y,z)));g.add(daun(B,190,c,.19));g.scale.setScalar(s);return g}
 function semak(c,b){const g=new T.Group(),B=[[0,.26,0,.34],[.36,.2,.05,.25],[-.36,.2,0,.26]];B.forEach(([x,y,z,r])=>g.add(polos(bulat(r*.9,r*.8,r*.8,12),c,x,y,z)));g.add(daun(B,60,c,.1));for(let i=0;i<7;i++)g.add(polos(bulat(.055,.055,.055,8),b,(i-3)*.15,.34+((i*7)%4)*.06,.26));return g}
 const pagar=()=>{const g=new T.Group();for(let i=0;i<4;i++){g.add(polos(new T.BoxGeometry(.17,.72,.06),'#fff3dc',(i-1.5)*.43,.4,0),polos(new T.CylinderGeometry(0,.12,.13,4),'#fff3dc',(i-1.5)*.43,.82,0,0,PI/4))}g.add(polos(new T.BoxGeometry(1.75,.09,.05),'#e6d3b1',0,.58,-.05),polos(new T.BoxGeometry(1.75,.09,.05),'#e6d3b1',0,.28,-.05));return g};
 const WR=['#ff5a4d','#ffcb2e','#22b8c9','#ffffff','#8a5be0','#ff8f2e'];
 const gBdr=new T.BufferGeometry();gBdr.setAttribute('position',new T.Float32BufferAttribute([-.15,0,0,.15,0,0,0,-.38,0],3));gBdr.computeVertexNormals();
 function umbul(){const g=new T.Group();g.add(polos(new T.CylinderGeometry(.05,.07,3.7,8),'#9a5b2c',0,1.85,0));let a=V(0,3.6,0);for(let i=1;i<=12;i++){const x=i*.5,b=V(x,3.6-.75*(1-Math.pow((x-3)/3,2)),0);const t=tulang(g,.012,'#5a4636');t(a,b);if(i<12){const m=new T.Mesh(gBdr,new T.MeshStandardMaterial({color:C(WR[i%6]),side:T.DoubleSide,roughness:.7}));m.position.copy(b);m.castShadow=true;m.userData.k=i;g.add(m);kibar.push(m)}a=b}return g}
 const kibar=[];
 function tribun(){const g=new T.Group();for(let r=0;r<4;r++){g.add(polos(new T.BoxGeometry(6,.42,.75),['#2d6fc4','#ffffff'][r%2],0,.21+r*.42,-r*.75));for(let i=0;i<11;i++){const x=(i-5)*.52+(r%2)*.2,o=new T.Group();o.add(polos(bulat(.14,.2,.11,10),WR[(i*3+r)%6],0,.2,0),polos(bulat(.13,.16,.1,12),['#d99a62','#b97a45','#eebb8a'][(i+r)%3],0,.53,0),polos(bulat(.135,.09,.105,10),(i+r)%4?'#2b1a12':'#7a4a2a',0,.63,-.01));o.position.set(x,.42+r*.42,-r*.75);o.userData={k:i*1.7+r,y:.42+r*.42};g.add(o);penonton.push(o)}}g.add(polos(new T.BoxGeometry(6,.5,.08),'#ffcb2e',0,.25,.42));return g}
 const penonton=[];
 function sekolah(){const g=new T.Group();g.add(polos(new T.BoxGeometry(6.4,1.9,1),'#fff1cf',0,.95,0),polos(new T.BoxGeometry(6.4,.45,1.06),'#e2553b',0,.22,0));const at=polos(new T.CylinderGeometry(.75,1.15,.95,4),'#c8452c',0,2.35,0,0,PI/4);at.scale.set(4.2,1,.95);g.add(at);for(let i=0;i<5;i++)if(i!==2)g.add(polos(new T.BoxGeometry(.8,.7,.06),'#7c4a2a',(i-2)*1.22,1.15,.5),polos(new T.BoxGeometry(.66,.56,.07),'#8fdcff',(i-2)*1.22,1.15,.505));g.add(polos(new T.BoxGeometry(.8,1.35,.08),'#1273d6',0,.68,.5));return g}
 function tiang(){const g=new T.Group();g.add(polos(new T.CylinderGeometry(.035,.045,4.6,8),'#e8eef5',0,2.3,0),polos(new T.BoxGeometry(1.1,.35,.03),'#e02a2a',.58,4.35,0),polos(new T.BoxGeometry(1.1,.35,.03),'#ffffff',.58,4,0));return g}
 for(let i=0;i<8;i++)pasang(ikut(pohon(.92+(i%3)*.22,['#3da63f','#6abf2f','#1f8f58'][i%3]),'taman','kolam'),i*3.2-12,-4.6-(i%2)*1.9,25.6);
 for(let i=0;i<5;i++)pasang(ikut(pohon(.8+(i%2)*.25,['#3da63f','#6abf2f'][i%2]),'lapangan','lintasan'),i*5.2-12,-8.5,26);
 for(let i=0;i<14;i++)pasang(ikut(pagar(),'taman','kolam'),i*1.76-12,-2.5,24.64);
 for(let i=0;i<8;i++)pasang(ikut(semak(['#3da63f','#6abf2f'][i%2],['#ff4f74','#ffcb2e','#ffffff'][i%3]),'taman','kolam','lapangan'),i*3.1-11,i%3?-2.95:2.05,24.8);
 for(let i=0;i<4;i++)pasang(ikut(umbul(),'taman','lintasan','lapangan'),i*6-12,-3.15,24).userData.umbul=1;
 for(let i=0;i<4;i++)pasang(ikut(tribun(),'lintasan'),i*6.3-12,-4.2,25.2);
 for(let i=0;i<3;i++)pasang(ikut(sekolah(),'lapangan'),i*9-9,-6.4,27);for(let i=0;i<3;i++)pasang(ikut(tiang(),'lapangan'),i*9-4.7,-4.6,27);
 {const n=26;for(let i=0;i<n;i++){const g=new T.Group();for(let q=0;q<6;q++)g.add(taruh(new T.Mesh(new T.ConeGeometry(.026,.26,4),M(['#3f9b2a','#6cc13c'][q%2],1)),(q-2.5)*.055,.12,(q%3)*.05,0,0,-(q-2.5)*.2));if(i%4===0)g.add(polos(bulat(.07,.03,.07,8),['#ffffff','#ffcb2e','#ff7fa0'][i%3],.12,.28,.05));rumputan.push(pasang(g,i-12,i%2?1.5+(i*7%5)*.2:-1.85,n))}}
 /* rintangan tepat di bawah lompatan */
 const rint=[];for(let i=0;i<5;i++){const k=new T.Group();const l=benda(new T.CylinderGeometry(.16,.16,1.5,16),'#9b6536',.026);l.rotation.x=PI/2;l.position.y=.16;[-1,1].forEach(s=>k.add(taruh(new T.Mesh(new T.CircleGeometry(.13,18),M('#f0cf98')),0,.16,s*.76,0,s>0?0:PI)));k.add(l);
  const a=new T.Group(),ar=new T.Mesh(new T.CylinderGeometry(.62,.62,.012,30),new T.MeshStandardMaterial({color:C('#27a7e0'),roughness:.08}));ar.scale.set(1,1,1.05);ar.receiveShadow=true;a.add(taruh(new T.Mesh(new T.CylinderGeometry(.7,.7,.01,30),M('#8a6a42')),0,.003,0),taruh(ar,0,.008,0));[-.25,.3].forEach((x,j)=>a.add(taruh(new T.Mesh(new T.CylinderGeometry(.13,.13,.012,18,1,false,.4,5.6),M('#3f9f3c')),x,.02,j?.25:-.28)));
  const g=new T.Group();g.add(k,a);sc.add(g);rint.push({g,k,a})}
 /* debu */
 const debu=[];for(let i=0;i<14;i++){const m=new T.Mesh(bulat(.07,.06,.05,10),new T.MeshBasicMaterial({color:C('#ffe9bd'),transparent:true,opacity:0,depthWrite:false}));sc.add(m);debu.push({m,u:9})}
 const semprot=(x,y,n)=>{for(let i=0;i<n;i++){const d=debu.find(d=>d.u>1);if(!d)return;d.u=0;d.x=x+(Math.random()-.5)*.3;d.y=y+.05;d.z=.05+Math.random()*.25;d.vx=(Math.random()-.5)*1.1;d.vy=.35+Math.random()*.4}};


 /* ---- LAPANGAN: ukuran & garis menurut cabang, digambar sekali lalu dipakai ulang. Satuan 1 = 1 m (ukuran mini untuk anak). titik 0 = garis tengah / net ---- */
 const LP={},pxL=146.2,X_=x=>(x+7)*pxL,Z_=z=>(z+3.5)*pxL;
 const gbrLap={
  kayu(g){g.fillStyle='#dd9a4c';g.fillRect(0,0,2048,1024);for(let i=0;i<32;i++)for(let k=0;k<9;k++){g.fillStyle=`rgba(${(i*7+k*3)%3?120:255},${(i+k)%2?70:200},${40},${.05+((i*5+k*3)%5)*.025})`;g.fillRect(k*256-(i%3)*85,i*32,254,30)}g.fillStyle='rgba(80,40,10,.22)';for(let i=0;i<=32;i++)g.fillRect(0,i*32,2048,2)},
  kotak(g,x0,z0,x1,z1,c){g.fillStyle=c;g.fillRect(X_(x0),Z_(z0),(x1-x0)*pxL,(z1-z0)*pxL)},
  grs(g,x0,z0,x1,z1,w=.06){g.lineWidth=w*pxL;g.beginPath();g.moveTo(X_(x0),Z_(z0));g.lineTo(X_(x1),Z_(z1));g.stroke()},
  bingkai(g,a,b,w=.06){g.lineWidth=w*pxL;g.strokeRect(X_(-a),Z_(-b),2*a*pxL,2*b*pxL)},
  busur(g,x,z,r,a,b,w=.06){g.lineWidth=w*pxL;g.beginPath();g.arc(X_(x),Z_(z),r*pxL,a,b);g.stroke()},
  kilap(g,a){const q=g.createLinearGradient(0,0,2048,1024);q.addColorStop(0,'rgba(255,255,255,'+a+')');q.addColorStop(.45,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(10,20,80,'+a+')');g.fillStyle=q;g.fillRect(0,0,2048,1024);for(let i=0;i<2600;i++){g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,40,.05)';g.fillRect((i*971)%2048,(i*577)%1024,3,3)}}};
 const LUKIS={
  /* voli mini: garis serang 2,2 m dari net */
  voli(g){const L=gbrLap;L.kotak(g,-7,-3.5,7,3.5,'#1f8a86');L.kotak(g,-4.6,-2.9,4.6,2.9,'#f08a3a');L.kotak(g,-2.2,-2.9,2.2,2.9,'#e06a24');L.kilap(g,.14);g.strokeStyle='#fff';L.bingkai(g,4.6,2.9,.07);[-2.2,0,2.2].forEach(x=>L.grs(g,x,-2.9,x,2.9,.07));g.setLineDash([22,22]);[-2.2,2.2].forEach(x=>[-1,1].forEach(s=>L.grs(g,x,s*2.9,x,s*3.45,.07)));g.setLineDash([])},
  /* bulu tangkis: garis tunggal & ganda, servis pendek, servis belakang ganda, garis tengah */
  bt(g){const L=gbrLap;L.kotak(g,-7,-3.5,7,3.5,'#c07a3a');L.kotak(g,-5.7,-2.95,5.7,2.95,'#177a4c');L.kilap(g,.14);g.strokeStyle='#fff';L.bingkai(g,5,2.35);[-1,1].forEach(s=>{L.grs(g,-5,s*1.98,5,s*1.98);L.grs(g,s*1.5,-2.35,s*1.5,2.35);L.grs(g,s*4.45,-2.35,s*4.45,2.35);L.grs(g,s*1.5,0,s*5,0)})},
  /* basket: lingkaran tengah */
  basket(g){const L=gbrLap;L.kayu(g);L.kotak(g,-7,-3.5,7,-3.02,'#1f62b5');L.kotak(g,-7,3.02,7,3.5,'#1f62b5');g.fillStyle='#1f62b5';g.beginPath();g.arc(X_(0),Z_(0),1.25*pxL,0,7);g.fill();L.kilap(g,.12);g.strokeStyle='#fff';L.bingkai(g,7.4,3);L.grs(g,0,-3,0,3);L.busur(g,0,0,1.25,0,7);L.busur(g,0,0,.42,0,7)},
  /* daerah ring: titik 0 = tepat di bawah ring */
  ring(g){const L=gbrLap;L.kayu(g);L.kotak(g,-7,-3.5,7,-3.02,'#1f62b5');L.kotak(g,-7,3.02,7,3.5,'#1f62b5');L.kotak(g,.95,-3.02,7,3.02,'#1f62b5');L.kotak(g,-3.1,-1.2,.95,1.2,'#d8472e');L.kilap(g,.12);g.strokeStyle='#fff';L.grs(g,-7,-3,.95,-3);L.grs(g,-7,3,.95,3);L.grs(g,.95,-3,.95,3);g.strokeRect(X_(-3.1),Z_(-1.2),4.05*pxL,2.4*pxL);L.busur(g,-3.1,0,1.2,PI/2,PI*1.5);g.setLineDash([24,20]);L.busur(g,-3.1,0,1.2,-PI/2,PI/2);g.setLineDash([]);L.busur(g,0,0,.8,PI/2,PI*1.5);L.busur(g,0,0,4.9,PI*.79,PI*1.21)},
  rumput(g){for(let i=0;i<14;i++){g.fillStyle=i%2?'#43b83c':'#55cc48';g.fillRect(i*pxL,0,pxL+1,1024)}for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(255,255,170,.13)':'rgba(0,70,30,.14)';g.fillRect((i*971)%2048,(i*577)%1024,2,6)}},
  bola(g){const L=gbrLap;LUKIS.rumput(g);g.strokeStyle='#fff';L.grs(g,-7,-3.1,7,-3.1,.08);L.grs(g,-7,3.2,7,3.2,.08);L.grs(g,0,-3.1,0,3.2,.08);L.busur(g,0,0,1.5,0,7,.08);g.fillStyle='#fff';g.beginPath();g.arc(X_(0),Z_(0),14,0,7);g.fill()},
  /* daerah gawang: titik 0 = garis gawang */
  gawang(g){const L=gbrLap;LUKIS.rumput(g);g.strokeStyle='#fff';L.grs(g,0,-3.5,0,3.5,.09);L.grs(g,-1.6,-1.7,-1.6,1.7,.08);[-1.7,1.7].forEach(z=>L.grs(g,-1.6,z,0,z,.08));L.grs(g,-4.3,-3,-4.3,3,.08);[-3,3].forEach(z=>L.grs(g,-4.3,z,0,z,.08));g.fillStyle='#fff';g.beginPath();g.arc(X_(-2.9),Z_(0),12,0,7);g.fill();L.busur(g,-2.9,0,2,PI*.76,PI*1.24,.08)},
  meja(g){const L=gbrLap;L.kotak(g,-7,-3.5,7,3.5,'#1c4fa0');L.kotak(g,-4,-2.3,4,2.3,'#c43a3a');L.kilap(g,.14);g.strokeStyle='#fff';L.bingkai(g,4,2.3,.05)}};
 const lapangan=new T.Mesh(new T.PlaneGeometry(14,7),new T.MeshStandardMaterial({roughness:.62,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));lapangan.rotation.x=-PI/2;lapangan.position.y=.005;lapangan.receiveShadow=true;lapangan.visible=false;sc.add(lapangan);
 const LAPN={};Object.entries({voli:'passbawah passatas servis smash blok',bt:'raket raketbawah netting smashraket',basket:'operdada operpantul operatas dribel silang pivot jaga boxout tangkap',ring:'tembak layup',bola:'tendang tendangdalam tendangluar lambung sundul',gawang:'crossing kedalam',meja:'drive'}).forEach(([k,v])=>v.split(' ').forEach(g=>LAPN[g]=k));
 let lapA='';function pasangLapangan(nama,n){let k=LAPN[nama]||'';if(k==='basket'&&n==='stadion')k=nama==='jaga'?'bola':'';if(k==='basket'&&prA==='ring')k='ring';if(!/gor|lapangan|stadion/.test(n)||(n==='stadion'&&!/bola|gawang/.test(k)))k='';lapA=k;lapangan.visible=!!k;jalur.visible=!k;if(k){if(!LP[k]){LP[k]=kanvasTex(2048,1024,g=>LUKIS[k](g));LP[k].anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}lapangan.material.map=LP[k];lapangan.material.needsUpdate=true;lapangan.material.roughness=/bola|gawang/.test(k)?1:.86}
  gulir.forEach(m=>{const u=m.userData;if(u.z0===undefined)u.z0=m.position.z;m.position.z=u.z0-(k&&u.z0<-3.3?1.9:0);if(k&&(u.umbul||u.z0>-3.3))m.visible=false})}
 /* gedung olahraga & arena: dinding dalam */
 const txD=[0,1].map(a=>kanvasTex(512,512,g=>{const q=g.createLinearGradient(0,0,0,512);(a?['#35101f','#8a3530','#5a1f28']:['#ffe9c0','#f3c485','#cf9450']).forEach((c,i)=>q.addColorStop(i/2,c));g.fillStyle=q;g.fillRect(0,0,512,512);for(let i=0;i<=8;i++){g.fillStyle='rgba(60,20,20,.22)';g.fillRect(i*64-2,0,3,512);g.fillStyle='rgba(255,240,200,.16)';g.fillRect(i*64+1,0,3,512)}for(let i=0;i<260;i++){g.fillStyle=i%2?'rgba(255,240,210,.05)':'rgba(60,20,30,.05)';g.fillRect((i*137)%512,(i*89)%512,3,40+i%60)}const s=g.createRadialGradient(256,170,0,256,170,300);s.addColorStop(0,a?'rgba(255,150,70,.34)':'rgba(255,246,215,.24)');s.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=s;g.fillRect(0,0,512,512)}));
 function dinding(a){const g=new T.Group(),w=a?'#7c2f33':'#f6d9a4',b=a?'#ffd34d':'#1f62b5';g.add(polos(new T.BoxGeometry(6,5.6,.2),new T.MeshStandardMaterial({map:txD[a?1:0],roughness:.8,emissive:C('#ffffff'),emissiveMap:txD[a?1:0],emissiveIntensity:.22}),0,2.8,0),polos(new T.BoxGeometry(6,1.05,.24),a?'#4d1c24':'#1f62b5',0,.52,.02),polos(new T.BoxGeometry(6,.09,.26),a?'#ffd34d':'#ffffff',0,1.08,.03));
  if(a){[-2.2,0,2.2].forEach((x,i)=>{g.add(polos(new T.BoxGeometry(.7,1.9,.04),['#e2b23a','#c8372f','#e2b23a'][i],x,3.1,.14),polos(bulat(.2,.2,.03,18),i%2?'#ffd34d':'#7c2f33',x,3.2,.17),polos(new T.CylinderGeometry(.03,.03,.95,8),'#ffd34d',x,4.08,.16,0,0,PI/2));});[-1.1,1.1].forEach(x=>g.add(polos(bulat(.2,.26,.2,16),'#ff8a3a',x,4.1,.5),polos(new T.CylinderGeometry(.13,.13,.05,14),'#4d1c24',x,4.34,.5)))}
  else{[-2,0,2].forEach(x=>{g.add(polos(new T.BoxGeometry(1.4,1.05,.06),'#ffffff',x,3.45,.12),polos(new T.BoxGeometry(1.24,.9,.07),'#8fdcff',x,3.45,.125),polos(new T.BoxGeometry(.05,.95,.08),'#ffffff',x,3.45,.13))});g.add(polos(new T.BoxGeometry(1.7,.5,.06),'#ff7a1f',-1,2.25,.13),polos(new T.BoxGeometry(1.7,.5,.06),'#1f9d4d',1,2.25,.13));}
  return g}
 for(let i=0;i<5;i++){pasang(ikut(dinding(0),'gor'),i*6-12,-3.6,30);pasang(ikut(dinding(1),'arena'),i*6-12,-3.6,30)}
 for(let i=0;i<4;i++)pasang(ikut(umbul(),'gor','renang','stadion'),i*6-12,-3.25,24).userData.umbul=1;
 for(let i=0;i<4;i++)pasang(ikut(tribun(),'stadion','renang'),i*6.3-12,-5,25.2);
 for(let i=0;i<8;i++){const g=new T.Group();for(let k=0;k<6;k++)g.add(polos(bulat(.11,.11,.11,10),k%2?'#ffffff':'#e23b3b',k*.5-1.25,.69,0));{const m=pasang(ikut(g,'renang'),i*3-12,-1.26,24)||g;m.userData.tl=1}}

 /* ===================== SUTRADARA ===================== */
 let W=1,H=1;let alatR='';const st={g:'jalan',o:{},lambat:0,jeda:matchMedia('(prefers-reduced-motion: reduce)').matches,t:0,s:0,fokus:null};let rata=.016,mutu=0,getar=0,dun='',prevF=0,wT=0,akhir=0,utama=bima,lain=null,RL=null,SL=null,pB=V(0,1,0),dariB=V(),faseB=-1,bl=null,prA='',aktif=[],sw=false;
 let rt0=0,rg0='',rk0='';function atur(o){
  o=G9.siap(o);let g=o.g||'berdiri';RL=RALI[g]&&!o.l&&!o.h?RALI[g]:null;SL=!RL&&SOLO[g]?SOLO[g]:null;const nama=g;g=(RL&&RL.g)||(SL&&SL.g)||g;if(!G[g])g='berdiri';
  if(o.k!==rk0||g!==rg0){rk0=o.k;rg0=g;rt0=wT}st.t=0;st.s=0;prevF=0;faseB=-1;Object.assign(st,{g,nama,o,fokus:o.f||null,label:o.t||'',lambat:o.lambat?1:0,hadap:o.hadap});
  const n=o.d||DB[nama]||DB[g]||'taman';if(n!==dun){dun=n;buatDunia(n);suasana(n);sc.background=lngt[n];sc.fog.color.copy(C(D[n].l1));mT.color.copy(C(D[n].tanah));{const q=/gor|arena|kamar|uks|mandi/.test(n)?null:rumput;if(mT.map!==q){mT.map=q;mT.needsUpdate=true}}mJ.map=jl[n];mJ.needsUpdate=true;jalur.scale.y=n==='gor'||n==='arena'||/renang|stadion|kamar|uks|mandi/.test(n)?2.6:1;bukit.visible=!/gor|arena|kamar|uks|mandi/.test(n);awan.forEach(a=>a.visible=bukit.visible);gulir.forEach(m=>m.visible=!m.userData.d||m.userData.d.includes(dun));rumputan.forEach(m=>m.visible=!/gor|arena|renang|kamar|uks|mandi/.test(n))}
  for(const k in HEWAN)HEWAN[k].g.visible=k===o.h;
  sw=/^(meluncur|apung|gelembung|jalanair|gayabebas|gayapunggung|gayadada|injakair)$/.test(g);air.position.y=sw?(g==='gelembung'?1.2:1.12):.68;air.scale.y=sw?.088:1;kolam.visible=sw;kolam.scale.y=air.position.y;GLB.l.forEach(b=>b.u=0);gulir.forEach(m=>{if(m.userData.tl)m.position.y=air.position.y-.68});
  st.yw=o.p?0:RL?(RL.yw||.5):SL&&SL.yw||0;if(nama==='blok'&&o.m)st.yw=-.8;st.kt=0;const org=n=>sw&&RNG[n]?perenang(n):ORG[n];utama=ORG[o.k]?org(o.k):o.p?wahid:org('bima');const cad=utama===org('bima')?org('sari'):org('bima');lain=RL?cad:o.l?cad:null;aktif=[utama];if(lain)aktif.push(lain);if(o.m)[cad,wahid].slice(0,o.m).forEach(x=>{if(!aktif.includes(x))aktif.push(x)});if(o.w&&!aktif.includes(wahid))aktif.push(wahid);
  Object.values(ORG).forEach(k=>{k.g.scale.setScalar(k.skala);k.g.visible=aktif.includes(k);k.pegang(null);k.muka('biasa')});if(o.muka)utama.muka(o.muka);
  const al=(RL&&RL.alat)||(SL&&SL.alat)||o.a||{minum:'botol',peluit:'peluit',tulis:'papan',grip:'raket'}[g];alatR=al||'';if(al)utama.pegang(al);if(RL&&RL.alat)lain.pegang(RL.alat);if(o.al&&lain)lain.pegang(o.al);if(o.w&&o.w!=='1')wahid.pegang({peluit:'peluit'}[o.w]);
  bl=null;for(const b in BOLA)BOLA[b].visible=false;const nb=(RL&&RL.b)||(SL&&SL.b)||{dribel:'basket',silang:'basket',lariDribel:'basket',layup:'basket',giringkaki:'bola',boxout:null}[nama]||(o.b);if(nb){bl=BOLA[nb];bl.visible=true}
  prA=o.pr||(RL&&(RL.meja?'meja':/taman|kolam/.test(n)?'':RL.nv?'netvoli':RL.net?'netbt':''))||(SL&&SL.prop)||{guling:'matras',lilin:'matras',jongkok:'matras',tidur:'ranjang',elevasi:'ranjang',merangkak:'matras',zigzag:'cone',titian:'titian',cuci:'keran',sepeda:'sepeda',layup:'ring'}[nama]||'';for(const p in PR)PR[p].visible=p===prA;pasangLapangan(nama,n);
  barbel.visible=g==='beban';tali.visible=g==='lompattali';air.visible=n==='renang';papan.visible=!!o.p;if(o.p)setPapan(o.p.s);hitungKontak();G9.atur();AL=null;if(jalan&&!st.jeda){if(UT&&UT.k===utama)AL=Object.assign({},UT,{u:0});else MC=0}}
 const tangan2=k=>k.g.localToWorld(V().addVectors(k.L.t.position,k.R.t.position).multiplyScalar(.5).add(V(0,-.01,.07))),RB=()=>bl===BOLA.kasti?.07:bl===BOLA.peluru?.085:bl===BOLA.voli?.13:bl===BOLA.besar?.14:bl===BOLA.basket||bl===BOLA.bola?.135:.02,tpk=(k,n,q=.02)=>k[n].t.localToWorld(V(0,-.15,RB()+q)),tg1=(k,n)=>{const h=k[n].t,v=V(0,-.15,.025+RB()).applyQuaternion(h.quaternion).add(h.position);return k.g.localToWorld(v)};
 const pegangan=(k,h)=>h==='T'&&bl===BOLA.kasti?k.g.localToWorld(tg0(k,'R').add(tg0(k,'L')).multiplyScalar(.5)):k.bolaC&&h!=='F'&&!(h==='R'&&RL)?k.g.localToWorld(k.bolaC.clone()):h==='F'?k.g.localToWorld(V(-.1,.125,.3)):h==='R'?tg1(k,'R'):h==='L'?tg1(k,'L'):tangan2(k);
 function letak(k,x,z,arah,p,sk){const b=k.skala;k.g.position.set(x+(p.geserX||0)*(Math.abs(sin(arah))>.5?Math.sign(sin(arah)):1),(p.rootY||0)*b,z+(p.samping||0));k.g.rotation.set(0,arah,0);if(p.X||p.R){k.g.rotation.order='YXZ';k.g.rotation.x=p.X||0;k.g.rotation.z=p.R||0;if(st.g==='guling'&&p.X){const c=.42*b;k.g.position.y+=c*(1-cos(p.X))+.4*Math.max(0,sin(p.X));k.g.position.x+=-c*sin(p.X)}}}
 /* titik kontak nyata (raket, lengan, jari) dihitung dari pose saat memukul */
 const KT=[V(),V()],KS=V(),tg0=(k,n)=>{const h=k[n].t;return V(0,-.15,.025+RB()).applyQuaternion(h.quaternion).add(h.position)};function hitungKontak(){
  if(SL&&SL.r){const f=G[st.g],p=f(SL.r*f.T+f.T*2);p.tr=HT[st.g];p.toleh=0;const a9=H0[st.g]===undefined?PI/2-.18:H0[st.g];p.kamera=-Math.max(0,a9-.72)+Math.min(0,st.yw)*.6;utama.g.scale.setScalar(utama.skala);letak(utama,-.78,.1,a9,p);utama.pose(p,0);utama.g.updateMatrixWorld(true);KS.copy(SL.alat?utama.R.t.localToWorld(SL.alat==='pemukul'?V(-.46,-.11,.048):V(0,-.6,.05)):SL.kon==='dua'?utama.g.localToWorld(tg0(utama,'R').add(tg0(utama,'L')).multiplyScalar(.5)):utama.g.localToWorld(tg0(utama,'R')))}
  if(!RL||RL.f<.5)return;const jr=RL.jr||(RL.meja?1.28:1.02);[[utama,-jr,PI/2-.12,st.g],[lain,jr,-(PI/2-.12),RL.g2||st.g]].forEach(([k,x,a,g],i)=>{const p=G[g](RL.r*G[g].T+G[g].T*2);p.kamera=i?PI/2-.12-.72+st.yw*.6:-(PI/2-.12-.72-st.yw*.6);p.toleh=0;p.tr=HT[g];k.g.scale.setScalar(k.skala);letak(k,x,.1,a,p);k.pose(p,0);k.g.updateMatrixWorld(true);if(RL.kontak==='alat'){const n=RL.alat==='raket'?-.6:-.29;KT[i].copy(k.R.t.localToWorld(V(0,n,0)))}else if(RL.kontak==='lengan'){{const s=V().addVectors(k.L.siku,k.R.siku).multiplyScalar(.5),e=V().addVectors(k.L.tg,k.R.tg).multiplyScalar(.5),q=V().subVectors(e,s).normalize();KT[i].copy(k.g.localToWorld(s.lerp(e,.74).add(V(0,q.z,-q.y).multiplyScalar(.175))))}}else if(RL.kontak==='jari')KT[i].copy(k.g.localToWorld(k.bolaC.clone()));else if(RL.kontak==='dahi')KT[i].copy(k.kep.localToWorld(V(0,.24,.27)));else KT[i].copy(k.g.localToWorld(V(0,RL.k[0],RL.k[1])))})}
 /* ukuran sudut & tinggi untuk uji teknik (scripts/teknik.mjs) */
 function ukurGerak(g,u){const gf=G[g],T0=gf.T||{loncat:1.9,lompat:2.1,lompatjauh:3,jalan:1.05,jalancepat:.68,lari:.62,engklek:.75,gelembung:5.2,meluncur:1,apung:1,berdiri:2}[g]||2,p=gf(T0*4+u*T0);const k=bima;k.g.position.set(0,0,0);k.g.rotation.set(0,0,0);k.g.scale.setScalar(1);p.tr=HT[g];if(/ribel/.test(g))p.uh=u;k.pose(p,0);k.g.updateMatrixWorld(true);const d=180/PI,sd=(a,b,c)=>V().subVectors(a,b).angleTo(V().subVectors(c,b))*d,X=p.X||0,Y=p.rootY||0,W=v=>{const c=cos(X),s=sin(X);return V(v.x,v.y*c-v.z*s+Y,v.y*s+v.z*c)},sol=h=>{const f=h.f,y=h.p.position.y,pt=f.p||0;return W(V(0,y,h.p.position.z)).y},h=[k.R,k.L],n=['R','L'],o={};
  h.forEach((q,i)=>{const a=n[i];o['lut'+a]=sd(q.pangkal,q.lutut,q.mata);o['sik'+a]=sd(q.bahu,q.siku,q.tg);const tk=q.p.localToWorld(V(0,0,-.08)),uj=q.p.localToWorld(V(0,0,.2));const wt=W(tk),wu=W(uj);q.p.updateMatrixWorld();o['tumit'+a]=wt.y;o['ujung'+a]=wu.y;o['tapak'+a]=Math.min(wt.y,wu.y);const w=W(q.mata),t=W(q.tg);o['kaki'+a+'.z']=w.z;o['kaki'+a+'.x']=w.x;o['tan'+a+'.y']=t.y-.1;o['tan'+a+'.z']=t.z;o['tan'+a+'.x']=t.x;o['tan'+a+'.bahu']=t.y-W(q.bahu).y;o['tan'+a+'.dada']=t.y-(W(q.bahu).y-.1);o['tan'+a+'.lantai']=t.y-.08;o['lutut'+a+'.y']=W(q.lutut).y;o['putar'+a]=-(q.f.w||0)*d});
  o.condong=k.ln*d;o.melayang=Math.min(o.tapakR,o.tapakL);o.bedaTapak=Math.abs(o.tapakR-o.tapakL);o.lebar=Math.abs(o['kakiL.x']-o['kakiR.x']);o.langkah=Math.abs(o['kakiL.z']-o['kakiR.z']);n.forEach((a,i)=>{const q=h[i];o['jari'+a+'.y']=q.f3.y;o['jari'+a+'.z']=q.f3.z;o['telapak'+a+'.y']=q.n3.y;o['telapak'+a+'.z']=q.n3.z;const th=V().crossVectors(q.f3,q.n3).multiplyScalar(q.s<0?1:-1);o['jempol'+a+'.y']=th.y;o['jempol'+a+'.z']=th.z;o['jempol'+a+'.dalam']=th.x*-q.s;o['tekuk'+a]=(Math.atan2(q.n3.dot(q.lb)<0?1:-1,0)>0?1:-1)*Math.acos(jepit(q.f3.dot(q.lb),-1,1))*d;o['celah'+a]=k.bolaC?q.tg.clone().addScaledVector(q.f3,.1).distanceTo(k.bolaC)-.135:9;const v=k.bolaC?V().subVectors(q.tg.clone().addScaledVector(q.f3,.1),k.bolaC).normalize():V();o['sisi'+a+'.x']=v.x*q.s;o['sisi'+a+'.y']=v.y;o['sisi'+a+'.z']=v.z});o.bolaY=k.bolaC?k.bolaC.y:0;o.bolaKepala=k.bolaC?k.bolaC.y-k.kep.position.y:0;o.jarakTangan=k.L.tg.distanceTo(k.R.tg);o.bahu=W(k.bah).y;o.kepala=W(k.kep.position).y;o.pinggul=W(k.pgl).y;o['pinggul.z']=p.hz||0;o.pinggulBahu=o.pinggul-o.bahu;o.geser=Math.abs(p.geserX||0);o.lenturBadan=Math.abs(k.ln*d);o.lututDepan=k.R.lutut.z-(k.R.p.position.z+.2);o.silang=(o['kakiL.z']-o['kakiR.z'])*(o['tanR.z']-o['tanL.z'])>0?1:0;if(g==='lompattali'){const a=((u*T0/.62*2*PI-PI/2)%(2*PI)+2*PI)%(2*PI);o.taliBawah=Math.min(a,2*PI-a)<.35?1:0}return o}
 const LEWAT=/^(v|fase|u|uh|kR|gepeng)$/,DEF={eL:.3,eR:.3,bL:.18,bR:.18},hs=s=>{s=jepit(s);return s*s*s*(s*(s*6-15)+10)};let UT=null,AL=null,MC=1;
 function campurP(a,b,u){const s=hs(u),o={};for(const k in b)o[k]=b[k];const kpA=a.kp===undefined?(a.lean||0)*.7:a.kp,kpB=b.kp===undefined?(b.lean||0)*.7:b.kp;for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(LEWAT.test(k)||k==='kp')continue;const x=a[k],y=b[k];if(k==='fL'||k==='fR'){const w=hs(k==='fL'?u/.72:(u-.28)/.72),f={},d=k==='fL'?.1:-.1,X=x||{y:0,z:0},Y=y||{y:0,z:0};for(const q of['x','y','z','p','w','r']){const i=X[q]===undefined?(q==='x'?d:0):X[q],j=Y[q]===undefined?(q==='x'?d:0):Y[q];f[q]=mix(i,j,w)}f.y+=sin(w*PI)*Math.min(.13,Math.hypot((X.z||0)-(Y.z||0),(X.x===undefined?d:X.x)-(Y.x===undefined?d:Y.x))*.4);o[k]=f}else if((typeof x==='number'||x===undefined)&&(typeof y==='number'||y===undefined))o[k]=mix(x===undefined?DEF[k]||0:x,y===undefined?DEF[k]||0:y,s)}o.kp=mix(kpA,kpB,s);return o}
 function langkah(dt){wT+=dt;const o=st.o,gf=G[st.g];let f=st.jeda?0:st.lambat?.32:1;const kn=KN[st.nama]||KN[st.g],T0=gf.T||{loncat:1.9,lompat:2.1,lompatjauh:3,jalan:1.05,lari:.62}[st.g],ku=o.kunci!==undefined?o.kunci:kn;
  if(st.lambat&&ku!==undefined&&T0){const u=st.t/T0%1,j=Math.abs(u-ku);if(Math.min(j,1-j)*T0<.03)f*=.1}const d=dt*f;st.t+=d;
  const p=gf(st.t),had=st.hadap!==undefined?st.hadap:H0[st.g],duo=!!lain;let arah=duo?PI/2-.12:had===undefined?PI/2-.18:had,x9=0;if(st.g==='merangkak'&&!duo&&!o.h)[x9,arah]=G9.jalur(st.t);
  p.kamera=p.X?0:-Math.max(0,arah-.72-st.yw*.6);if(p.toleh===undefined)p.toleh=-Math.max(0,arah-(duo?.95:.55)-st.yw*(RL?.9:.7));if(p.X)p.toleh=p.nafas!==undefined?p.nafas:st.g==='ayunan'?-.85:st.g==='meluncur'?-.45:/pushup|plank|apung|tidur|elevasi/.test(st.g)?-.85:0;if(st.g==='merangkak'&&x9){const s9=arah<0?-1:1;p.toleh=-s9*Math.max(0,Math.abs(arah)-.75);p.kamera=0}if(st.g==='sundul')p.toleh*=.45;if(st.g==='gelembung')p.toleh*=1-.55*jepit((p.lean-.1));if(st.g==='guling'){p.toleh=-.6;p.kamera=-.55}
  const nt=st.nama==='berdiri'||st.nama==='jalan'?(bl===BOLA.basket||bl===BOLA.besar||bl===BOLA.bola?'pegang':''):HT[st.nama]?st.nama:HT[st.g]?st.g:'';p.tr=HT[nt];if(/ribel/.test(nt))p.uh=(st.t/.72)%1;
  p.kepal=KEPAL.test(st.g)&&!bl;if(p.kepal&&st.g==='siap')p.kepal=true;p.kR=p.kepal||!!alatR;
  const u9=T0?(st.t/T0)%1:(st.t/2)%1;if(jalan&&!o.muka){const r=raut(st.g,st.nama,u9,wT-rt0,ku,p);if(r&&(!p.muka||/^(senang|biasa|tiup|bicara|fokus)$/.test(p.muka)&&!/^(peluit|telepon|suit|suit2|nadi|cuci|gelembung|meluncur)$/.test(st.g)))p.muka=r;if(p.muka==='tegang'||p.muka==='hentak')p.angguk=(p.angguk||0)+sin(wT*44)*.011}
  if(!p.muka&&!o.muka){if(/jelas/.test(st.g))p.muka=sin(wT*11)>.1?'bicara':undefined;else if(/pukul|tendang|sabit|smash|blok|tembak|pushup|plank|beban|squat|siapstart|bersedia|tolakpeluru|kombinasi|tangkis|sundul|servis|lunge/.test(st.g)&&(wT%3.4)<2.7)p.muka='fokus';else if(/^elak/.test(st.g))p.muka='kaget';else if(/lompattali|bintang|lari$|loncat|lompat|engklek|sepeda/.test(st.g)&&(wT%5)<1.8)p.muka='senang'}
  st.s+=(p.v||0)*d*utama.skala;
  const jr=RL?RL.jr||(RL.meja?1.28:1.02):o.l==='pukulatas'?.5:o.l==='sabitatas'?.62:/^(suit|hompimpa)$/.test(st.g)?.89:st.g==='tarik'?1.12:o.l?(/tendang|sabit/.test(st.g+o.l)?.9:/^(hormat|pasang|jaga|silang|dribel|rentang|tolakan|suit)$/.test(st.nama)?.98:.76):0;
  let dx=duo&&st.nama==='boxout'?-.02:duo?-jr:o.h?-.52:o.p?-.86:SL&&SL.j&&st.g!=='pivot'?-.78:st.g==='guling'?-.6:st.nama==='layup'?.35:st.g==='meluncur'||st.g==='gayabebas'||st.g==='gayadada'?-1.35:/pushup|plank/.test(st.g)?-.95:/tidur|apung|elevasi/.test(st.g)?.95:st.g==='gayapunggung'?1.1:st.g==="merangkak"?x9:o.m?-.05:o.w?.45:0;
  if(jalan&&!st.jeda){p.toleh=(p.toleh||0)+(p.X?0:sin(wT*.83)*.035+sin(wT*2.03)*.014);p.angguk=(p.angguk||0)+(p.X?0:sin(wT*1.31)*.016)}
  if(MC<1)MC=Math.min(1,MC+dt/.55);{const e=MC>=1?1:1-Math.pow(2,-8*MC)*cos(MC*9)*.16;utama.g.scale.setScalar((o.p?.8:utama.skala)*e)}letak(utama,dx,o.p?.55:.1,arah,p);let pk=p;
  if(AL){AL.u+=dt/.42;if(AL.u>=1||AL.k!==utama)AL=null;else{const s=hs(AL.u);pk=campurP(AL.p,p,AL.u);utama.g.position.lerpVectors(AL.pos,utama.g.position.clone(),s);{const q=utama.g.quaternion.clone();utama.g.quaternion.copy(AL.q).slerp(q,s)}utama.alih={s,L:AL.L,R:AL.R}}}
  utama.pose(pk,d);utama.alih=null;if(jalan){const w=h=>({siku:h.siku.clone(),tg:h.tg.clone(),f3:h.f3.clone(),n3:h.n3.clone()});UT={k:utama,p:pk,L:w(utama.L),R:w(utama.R),pos:utama.g.position.clone(),q:utama.g.quaternion.clone()}}
  if(p.fase===2&&prevF===1){semprot(dx+.1,0,7);getar=.045}if(/lari|zigzag|jogging/.test(st.g)&&!duo&&Math.random()<d*5)semprot(dx-.35,0,1);prevF=p.fase||0;
  if(o.h){const h=HEWAN[o.h];h.g.position.set(o.h==='kuda'?.62:.68,0,o.h==='kuda'?-.75:-.3);h.pose(st.g,st.t,p)}
  if(lain){const bo=st.nama==='boxout'&&!RL,g2=RL?(RL.g2||st.g):bo?'jaga':o.l,q=(G[g2+'2']||G[g2]||G.berdiri)(RL?st.t+gf.T*.5:st.t),a2=-(PI/2-.12);q.toleh=Math.max(0,PI/2-.12-.95+st.yw*.7);q.kamera=q.X?0:PI/2-.12-.72+st.yw*.6;q.tr=HT[RL&&HT[st.nama]?(st.nama==='tangkap'?'operdada':st.nama):HT[g2+'2']?g2+'2':g2];if(g2==='sundul')q.toleh*=.45;q.kepal=KEPAL.test(g2);q.kR=q.kepal||!!(RL&&RL.alat);if(jalan&&!q.muka){const f2=G[g2+'2']||G[g2]||G.berdiri,T2=f2.T,uu=T2?((RL?st.t+gf.T*.5:st.t)/T2)%1:u9;q.muka=raut(g2,RL?st.nama:g2,uu,wT-rt0+2.3,KN[RL?st.nama:g2]===undefined?KN[g2]:KN[RL?st.nama:g2],q)}if(!q.muka&&/^elak/.test(g2))q.muka='kaget';else if(!q.muka&&/pukul|tendang|tangkis|smash|blok/.test(g2))q.muka='fokus';letak(lain,bo?-.72:jr,.1,bo?PI/2-.12:a2,q);if(bo){q.toleh=-.6;q.kamera=-.8}lain.pose(q,d)}
  const lbr=/^(rentang|bintang|ayunsamping|putarlengan)$/.test(st.g)?1.24:.98;aktif.forEach((k,i)=>{if(k===utama||k===lain)return;if(k===wahid&&o.w){const g3=o.w==='1'?'lambai':G[o.w]?o.w:'berdiri',q=G[g3](st.t);letak(k,duo?0:SL?.35:-.62,duo?-1.9:SL?-1.5:-.75,.12,q);k.pose(q,d);return}
   const g3=o.mg||st.g,q=(G[g3]||G.berdiri)(st.t+(st.g==='blok'?0:i*.37)),sb=k===wahid?0:1,x1=k===wahid?-.02:lbr;const a3=st.hadap!==undefined?st.hadap:H0[g3]===undefined?PI/2-.18:H0[g3];q.toleh=-Math.max(0,a3-.55);q.kamera=q.X?0:-Math.max(0,a3-.72);if(jalan&&!q.muka)q.muka=raut(g3,'',u9,wT-rt0+i*1.9,ku,q);if(st.g==='blok'){q.kamera=-.67+st.yw*.6;letak(k,-.78,-.95,arah,q)}else letak(k,x1,k===wahid?-1.05:-.1,a3,q);k.pose(q,d)});
  if(o.m&&!lain&&st.g!=='blok')utama.g.position.x=-lbr;
  /* bola */
  if(bl){const u=gf.T?(st.t%gf.T)/gf.T:0;
   if(RL){const A=utama,B=lain,kt=k=>k===B?KT[1].clone():KT[0].clone();const f1=u>=RL.r&&u<RL.r+RL.f,u2=(u+.5)%1,f2=u2>=RL.r&&u2<RL.r+RL.f;
    if(RL.f>=.5){const a=u2>=RL.r&&u2<RL.r+.5?1:0,s=a?(u2-RL.r)/.5:((u-RL.r+1)%1)/.5,x=a?kt(B):kt(A),y=a?kt(A):kt(B);x.y-=B.g.position.y*0;pB.lerpVectors(x,y,s);if(RL.pantul){pB.y=s<.62?mix(x.y,RL.pantul+.05,(s/.62)**2):mix(RL.pantul+.05,y.y,sin((s-.62)/.38*PI/2))}else pB.y+=RL.l*4*s*(1-s)}
    else if(f1||f2){const s=((f1?u:u2)-RL.r)/RL.f,ke=pegangan(f1?B:A,RL.h==='F'?'F':'T');if(faseB!==(f1?1:2)){faseB=f1?1:2;dariB.copy(pB)}pB.lerpVectors(dariB,ke,s);if(RL.pantul)pB.y=s<.64?mix(dariB.y,.14,s/.64):mix(.14,ke.y,(s-.64)/.36);else if(st.nama==='gelinding')pB.y=mix(dariB.y,.145,Math.min(1,s*5))*(s<.85?1:1)+(s>.85?(ke.y-.145)*(s-.85)/.15:0);else pB.y+=RL.l*4*s*(1-s)}
    else{const siA=(u-(RL.r+RL.f+.5-1)+1)%1<(1-RL.f*2)/2+.0001||u<RL.r;faseB=0;const k=siA?A:B,uu=siA?u:u2;pB.copy(pegangan(k,RL.h==='R'&&uu>.03&&uu<RL.r?'R':RL.h==='F'?'F':'T'))}}
   else if(SL&&SL.j){const J=SL.j;let i=0;while(i<J.length-2&&u>=J[i+1][0])i++;const tt=x=>x==='K'?KS.clone():typeof x==='string'?pegangan(utama,x):V(x[0],x[1],.1),a=J[i],b=J[i+1],s=jepit((u-a[0])/(b[0]-a[0]||1));pB.lerpVectors(tt(a[1]),tt(b[1]),s);pB.y+=(b[2]||0)*4*s*(1-s)}
   else if(st.nama==='dribel'||st.nama==='lariDribel'){const h=tg1(utama,'R'),q=st.nama==='dribel'?u:(st.t/.72)%1;pB.copy(utama.g.localToWorld(utama.bolaC.clone()))}
   else if(st.nama==='silang')pB.copy(utama.g.localToWorld(utama.bolaC.clone()));
   else if(st.nama==='layup'){const u=(st.t%2.6)/2.6;if(u<.54)pB.copy(pegangan(utama,u<.36?'T':'R'));else{if(faseB!==9){faseB=9;dariB.copy(pB)}if(u<.62){const s=(u-.54)/.08;pB.lerpVectors(dariB,V(1.56,2.72,.1),s)}else if(u<.68)pB.lerpVectors(V(1.56,2.72,.1),V(1.28,2.42,.1),(u-.62)/.06);else pB.set(1.28,mix(2.42,.14,jepit((u-.68)/.12)**2),.1)}if(u<.05)faseB=0}
   else if(st.nama==='giringkaki'){pB.set(dx+.52+sin(st.t*6)*.12,.125,.18)}
   else pB.copy(pegangan(utama,o.bh||'T'));
   if(bl===BOLA.kok){const v=V().subVectors(pB,bl.position);bl.position.copy(pB);if(v.length()>.002&&v.length()<.6)bl.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()),.6)}else bl.position.copy(pB);if(bl===BOLA.kok);else{bl.rotation.z-=d*5;bl.rotation.y=.6}}
  if(barbel.visible)barbel.rotation.y=arah;
  if(tali.visible){utama.g.updateMatrixWorld();tali.position.copy(tangan2(utama));tali.position.y+=.0;tali.rotation.set(0,arah,0);tali.rotateX(st.t/.62*2*PI-PI/2)}
  if(prA==='botol')PR.botol.children.forEach((b,i)=>{const u=(st.t%gf.T)/gf.T,s=u>.48&&u<.95?jepit((u-.48-i*.012)/.1):0;b.rotation.z=-s*1.5;b.position.x=b.userData.x+s*.2;b.position.y=mix(.17,.08,s)});
  if(prA==='cone')PR.cone.children.forEach(c=>{const n=8;c.position.set(((c.userData.i*1.6-st.s+dx+n*.4)%n+n)%n-n*.4,0,.1+(c.userData.i%2?.05:-.05))});
  if(prA==='titian')PR.titian.position.x=-(st.s%1.95);
  PR.netvoli.position.x=PR.netbt.position.x=SL&&SL.nx||0;PR.netvoli.position.z=PR.netbt.position.z=lapangan.position.z=RL&&lapA==='voli'?-1.8:RL&&lapA==='bt'?-1.55:0;PR.gawang.position.x=1.65;
  if(prA==='ring')PR.ring.position.x=st.nama==='tembak'?1.22:st.nama==='layup'?0:-.08;if(lapA)lapangan.position.x=lapA==='ring'?PR.ring.position.x+1.36:lapA==='gawang'?3.2:SL&&SL.nx||0;
  if(air.visible){const a=air.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,sin(a.getX(i)*1.7+wT*2)*.035+cos(a.getY(i)*2+wT*1.6)*.03);a.needsUpdate=true;air.geometry.computeVertexNormals()}
  if(dun==='renang'){utama.g.updateMatrixWorld();airHidup(d,sw,p,utama.kep.localToWorld(V(0,-.12,.2)),[utama.g.localToWorld(utama.L.kk.clone()),utama.g.localToWorld(utama.R.kk.clone())])}GLB.a.visible=GLB.b.visible=dun==='renang';if(sw)ubin.offset.x=st.s*.6;
  G9.gerak(d,p);
  /* guliran */
  if(mJ.map)mJ.map.offset.x=st.s/4;rumput.offset.x=st.s/2;gulir.forEach(m=>{if(!m.visible)return;const j=m.userData.j;m.position.x=((m.userData.x0-st.s+j/2)%j+j)%j-j/2});bukit.position.x=-(st.s*.03)%6;awan.forEach((a,i)=>{a.position.x+=dt*(.08+i*.02);if(a.position.x>14)a.position.x=-14});
  kibar.forEach(m=>{m.rotation.x=sin(wT*4+m.userData.k)*.35;m.rotation.y=sin(wT*3+m.userData.k*2)*.25});if(/lintasan|stadion|renang/.test(dun))penonton.forEach(q=>q.position.y=q.userData.y+Math.abs(sin(wT*5+q.userData.k))*.13);
  const lom=(st.nama==='lompat'||st.nama==='loncat')&&!o.polos,Dj=(st.g==='lompat'?2.3:1.9)*utama.skala;rint.forEach((r,i)=>{r.g.visible=lom&&dun!=='gor'&&dun!=='arena';if(!lom)return;r.k.visible=st.g==='lompat';r.a.visible=st.g==='loncat';const n=5*Dj;r.g.position.set((((i+.5)*Dj-st.s+dx+n*.4)%n+n)%n-n*.4,0,-.12)});
  debu.forEach(b=>{b.u+=d*1.7;const q=b.u<1?(1-b.u)*.8:0;b.m.material.opacity=q;b.m.visible=q>0;if(q){b.m.position.set(b.x+b.vx*b.u,b.y+b.vy*b.u*(1-b.u*.5),b.z);b.m.scale.setScalar(.6+b.u*1.6)}});
  if(o.p){papan.position.set(0,2.62,-.55);tpp-=dt;if(gPp&&tpp<=0){tpp=.14;const q=cPp.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,800,450);const z=st.pz=mix(st.pz||1,o.p.x===undefined?1:1.45,.3),w=800/z,h=450/z;st.px=mix(st.px===undefined?400:st.px,jepit((o.p.x===undefined?50:o.p.x)*8,w/2,800-w/2),.35);st.py=mix(st.py===undefined?225:st.py,jepit((o.p.y===undefined?50:o.p.y)*4.5,h/2,450-h/2),.35);try{q.drawImage(gPp,0,0,gPp.naturalWidth,gPp.naturalHeight,-(st.px-w/2)*z,-(st.py-h/2)*z,800*z,450*z);if(o.p.x!==undefined){const x=(o.p.x*8-st.px+w/2)*z,y=(o.p.y*4.5-st.py+h/2)*z;q.strokeStyle='#17233a';q.lineWidth=15;q.beginPath();q.arc(x,y,44+sin(wT*5)*4,0,7);q.stroke();q.strokeStyle='#ffcb2e';q.lineWidth=9;q.stroke()}}catch(e){}tPp.needsUpdate=true}}
  /* kamera */
  const lp=/^(lompat|loncat|layup|lompatjauh)$/.test(st.g),tggi=RL?(RL.net&&RL.l>1?4.6:RL.k||RL.l>1?3.7:3.1):SL&&SL.prop&&/ring|netvoli|netbt/.test(SL.prop)||prA==='ring'?3.7:0;
  let lw=o.p?3.25:RL?2*jr*cos(st.yw)+1.15:o.l?1.75+jr*2:SL&&SL.j&&st.g!=='pivot'?(SL.lw||3.4):o.h?3.05:o.m?1.64+lbr*2:o.w?2.9:/meluncur|apung|gaya/.test(st.g)?3:/pushup|plank|tidur|elevasi|merangkak/.test(st.g)?3.45:/guling|sepeda/.test(st.g)?2.9:2.45,cx=o.p?0:SL&&SL.j&&st.g!=='pivot'?(SL.cx||.35):0,cy=o.p?1.8:RL?(RL.net&&RL.l>1?1.75:tggi*.37):tggi?tggi*.47:lp?1.42:1.27,min=o.p?3.75:tggi||(lp?3.1:2.75);const a=anchor();st.kt+=st.jeda?0:dt;if((RL&&jr>1.55||SL&&SL.lw>4)&&!o.m&&!o.w&&!st.fokus&&st.kt%10.5>6){cx=dx+.34;lw=2.65;min=RL&&RL.net&&RL.l>1||SL?3.2:2.9;cy=min*.47}
  if(/^(tidur|elevasi)$/.test(st.g)){cx=-.08;cy=.98;lw=2.75;min=2.3}else if(/^(nadi|gosokgigi|telepon)$/.test(st.g)&&!o.p&&!o.m&&!o.w){cy=1.36;lw=1.5;min=1.75}else if(st.g==='cuci'){cy=1.3;lw=1.7;min=1.9;cx=.2}else if(/^(suit|hompimpa)$/.test(st.g)){cy=1.3;lw=2.55;min=2.2}else if(st.g==='tarik'){lw=3.7;cy=1.1}else if(st.g==='merangkak'){lw=2.9;cy=.85;min=2.2}else if(st.g==='smashkasti'&&!SL){lw=2.7}else if(st.g==='ayunan'){lw=2.9;min=2.9;cy=1.38}
  if(st.fokus&&!o.p&&!/^(cuci|nadi|gosokgigi|telepon|tidur|elevasi)$/.test(st.g)){const kecil=/kaki|tumit|lutut|tumpu/.test(st.fokus),r=/loncat|jongkok|squat|kuda/.test(st.g);cx=dx+.04;lw=kecil?1.5:st.fokus==='kepala'?1.7:st.fokus==='tangan'&&bl&&!duo?1.05:2.15;cy=kecil?(r?.6:.52):st.fokus==='kepala'?Math.max(.75,a.y-.14):1.2;min=kecil?(r?1.75:1.35):1.9;if(duo){lw=2.6;cx=dx+.42;min=2.3}}
  if(API.dekat){const c=utama.bolaC?utama.g.localToWorld(utama.bolaC.clone()):utama.g.localToWorld(utama.R.tg.clone());cx=c.x;cy=c.y;lw=min=API.dekat}
  if(sw){cy=st.g==='jalanair'||st.g==='gelembung'?1.12:1.02;if(st.g==='gelembung'){cx=-.05;lw=2.2;min=2.4}}
  const k=st.awal?1:1-Math.pow(.02,dt);st.awal=0;lebar=mix(lebar,lw,k);tgt.x=mix(tgt.x,cx,k);tgt.y=mix(tgt.y,cy,k);mn=mix(mn,min,k);
  const tn=Math.tan(cam.fov*PI/360),dist=Math.max(lebar/(2*tn*cam.aspect),mn/(2*tn));getar*=Math.pow(.002,dt);const gy=sin(wT*46)*getar;yaw=mix(yaw,st.yw,k);nai=mix(nai,lapA?.15:RL?.09:.02,k);const ox=(o.p?.1:.5)+sin(wT*.35)*(o.p?.08:.22);cam.position.set(tgt.x+ox*cos(yaw)+dist*sin(yaw),Math.max(.35,tgt.y+dist*nai+sin(wT*.5)*.06)+gy,dist*cos(yaw)-ox*sin(yaw));cam.lookAt(tgt.x,tgt.y+gy,0);
  hidupkan(d,dt,p);tampil();tunjuk(st.fokus&&!o.p?a:null);return p}
 const tgt=V(0,1.3,0),wp=V();let lebar=3.1,mn=2.75,yaw=0,nai=.02;
 function anchor(){const f=st.fokus;if(!f)return null;const key=f==='tumit'?'kaki':f==='kiri'?'badan':f;wp.copy(utama.titik[key]||utama.titik.badan);if(f==='kiri')wp.copy(utama.L.tg);if(f==='tumpu'){wp.copy(utama.L.p.position);wp.y+=.05;wp.z+=.05}if(f==='kaki'){wp.y+=.03;wp.z+=.1}if(f==='tumit'){wp.y+=.05;wp.z-=.03}if(f==='kepala'){wp.x+=.12;wp.z+=.18;wp.y+=.03}return utama.g.localToWorld(wp)}
 const el=opsi.tunjuk,lb=el&&el.querySelector('span'),gr=el&&el.querySelector('line'),lk=el&&el.querySelector('circle');
 function tunjuk(a){if(!el)return;if(!a||!st.label){el.hidden=true;return}el.hidden=false;const p=a.clone().project(cam),x=(p.x*.5+.5)*W,y=(-p.y*.5+.5)*H;lb.textContent=st.label;const lw=lb.offsetWidth,r=jepit(W*.085,26,46),atas=/kaki|tumit|tumpu|lutut|kepala/.test(st.fokus),lx=atas?jepit(W*.5-lw/2,10,Math.max(10,W-lw-10)):12,ly=atas?H*.13:H*.72;lb.style.left=lx+'px';lb.style.top=ly+'px';
  const by=ly>y?ly:ly+lb.offsetHeight,bx=jepit(x,lx+18,lx+lw-18),d=Math.hypot(bx-x,by-y)||1;gr.setAttribute('x1',bx);gr.setAttribute('y1',by);gr.setAttribute('x2',x+(bx-x)/d*r);gr.setAttribute('y2',y+(by-y)/d*r);lk.setAttribute('cx',x);lk.setAttribute('cy',y);lk.setAttribute('r',r+sin(wT*5)*3)}
 function ukur(){const e=opsi.wadah();if(!e)return;const r=[e.clientWidth,e.clientHeight];if(!r[0]||!r[1]||(r[0]===W&&r[1]===H))return;W=r[0];H=r[1];R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
 let jalan=false,rt9=1/60;function putar(n){if(!jalan)return;requestAnimationFrame(putar);if(document.hidden||window.__HENTI3D)return;const e=opsi.wadah();if(!e||!e.clientWidth){akhir=n;return}ukur();const dt=Math.min(.05,(n-akhir)/1000||0);akhir=n;rt9=dt>rt9*2.2?dt:rt9+(dt-rt9)*.2;const p=langkah(rt9);
  if(n>2500&&!st.jeda){rata=rata*.97+dt*.03;if(rata>.03&&mutu<4){mutu++;rata=.016;if(mutu===1)R.setPixelRatio(1.25);else if(mutu===2)pasca=false;else if(mutu===3)R.setPixelRatio(1);else sun.castShadow=false;W=0}}if(API.tiap)API.tiap(dt,p)}
 /* ===================== CAHAYA, WARNA, EFEK ===================== */
 const pendar=kanvasTex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
 const berkas=kanvasTex(64,256,g=>{const q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.6,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,256);g.globalCompositeOperation='destination-in';const s=g.createLinearGradient(0,0,64,0);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(.35,'rgba(0,0,0,1)');s.addColorStop(.65,'rgba(0,0,0,1)');s.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(0,0,64,256)});
 const tambah=(t,c,o)=>new T.MeshBasicMaterial({map:t,color:C(c),transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide});
 /* suasana tiap dunia: kunci hangat, langit & pantulan sejuk, tepi berkilau, pendar */
 const CHY={taman:{k:['#ffdca0',1.22],h:['#8cc4ff','#6d7fc4',.7],r:['#ffe6a8',.7],b:.3,s:1.2},kolam:{k:['#ffdca0',1.22],h:['#8cc4ff','#6d7fc4',.7],r:['#ffe6a8',.7],b:.3,s:1.2},lapangan:{k:['#ffdca0',1.2],h:['#94c8ff','#7180c6',.7],r:['#ffe6a8',.6],b:.28,s:1.18},lintasan:{k:['#ffd79a',1.24],h:['#8cc0ff','#8066b8',.68],r:['#ffd9a0',.7],b:.3,s:1.2},stadion:{k:['#fff0c8',1.2],h:['#86bcff','#5a78c0',.68],r:['#bfe4ff',.8],b:.32,s:1.2},gor:{k:['#ffe0b0',1.08],h:['#fff0dc','#7468b8',.62],r:['#8fccff',.8],b:.26,s:1.06},arena:{k:['#ffd6a0',1.12],h:['#ffc4a8','#4b3a8a',.55],r:['#ffa56a',.8],b:.38,s:1.0},renang:{k:['#fff2cc',1.2],h:['#8fe0ff','#2f78c8',.76],r:['#9ff0ff',.95],b:.36,s:1.18}};
 /* berkas sinar, bercak cahaya di lantai, dan pendar lampion ikut bergulir bersama latar */
 const efek=[];const efekD=(m,...n)=>{ikut(m,...n);return m};
 for(let i=0;i<4;i++){const g=new T.Group();[-2,0,2].forEach((x,j)=>{const s=new T.Mesh(new T.PlaneGeometry(1.25,4.6),tambah(berkas,'#ffe6b8',.13));s.position.set(x+.95,1.75,-1.5);s.rotation.set(-.42,.12,.38);g.add(s);efek.push({m:s,o:.13,k:i+j*1.7});const l=new T.Mesh(new T.PlaneGeometry(1.7,1.05),tambah(pendar,'#ffdc9c',.24));l.rotation.x=-PI/2;l.position.set(x+1.6,.008,-.35);g.add(l)});pasang(efekD(g,'gor'),i*6-12,0,24)}
 for(let i=0;i<5;i++){const g=new T.Group();[-1.1,1.1].forEach((x,j)=>{const p=new T.Mesh(new T.PlaneGeometry(2.6,2.6),tambah(pendar,'#ff8a35',.62));p.position.set(x,4.1,-2.95);g.add(p);efek.push({m:p,o:.62,k:i*2+j*3})});const l=new T.Mesh(new T.PlaneGeometry(4.2,2),tambah(pendar,'#ff7a30',.2));l.rotation.x=-PI/2;l.position.set(0,.008,-.4);g.add(l);pasang(efekD(g,'arena'),i*6-12,0,30)}
 /* sinar matahari miring dari kiri atas untuk dunia luar */
 const surya=new T.Group();{const f=new T.Mesh(new T.PlaneGeometry(6,6),tambah(pendar,'#ffe79a',.5));f.position.set(-3.7,7.6,-13);surya.add(f);efek.push({m:f,o:.5,k:0});for(let i=0;i<5;i++){const s=new T.Mesh(new T.PlaneGeometry(.55+i%3*.35,8),tambah(berkas,'#ffeaa8',.09));s.geometry.translate(0,-4,0);s.position.set(-2.7,5.6,-2.2);s.rotation.z=.18+i*.17;surya.add(s);efek.push({m:s,o:.09,k:i*1.9})}}sc.add(surya);
 /* di dalam air: sinar turun & jaring cahaya (kaustik) */
 const kaus=kanvasTex(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);g.strokeStyle='rgba(255,255,255,.75)';g.lineCap='round';g.filter='blur(1.6px)';const P=[];let q=7;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};for(let i=0;i<26;i++)P.push([rn()*256,rn()*256]);for(let i=0;i<26;i++){const a=P[i],d=P.map((b,j)=>[Math.hypot(b[0]-a[0],b[1]-a[1]),j]).sort((x,y)=>x[0]-y[0]);for(let k=1;k<4;k++){const b=P[d[k][1]];g.lineWidth=2+rn()*4;[-256,0,256].forEach(ox=>[-256,0,256].forEach(oy=>{g.beginPath();g.moveTo(a[0]+ox,a[1]+oy);g.quadraticCurveTo((a[0]+b[0])/2+ox+14,(a[1]+b[1])/2+oy-14,b[0]+ox,b[1]+oy);g.stroke()}))}}});kaus.wrapS=kaus.wrapT=T.RepeatWrapping;const kaus2=kaus.clone();kaus2.needsUpdate=true;kaus.repeat.set(9,.9);kaus2.repeat.set(7,.7);
 const bawahAir=new T.Group();[[kaus,.3],[kaus2,.24]].forEach(([t,o],i)=>{const w=new T.Mesh(new T.PlaneGeometry(22,1),tambah(t,'#bff4ff',o));w.position.set(0,.5,-1.3+i*.004);const f=new T.Mesh(new T.PlaneGeometry(22,2.6),tambah(t,'#d6f8ff',o*.42));f.rotation.x=-PI/2;f.position.set(0,.01+i*.002,0);bawahAir.add(w,f)});for(let i=0;i<6;i++){const s=new T.Mesh(new T.PlaneGeometry(.35+i%3*.2,1),tambah(berkas,'#c8f6ff',.24));s.position.set(-2.4+i*.95,.5,-.7+(i%2)*.4);s.rotation.z=.22;bawahAir.add(s);efek.push({m:s,o:.24,k:i*1.3})}bawahAir.visible=false;sc.add(bawahAir);
 /* bayangan sentuh yang lembut di bawah kaki & bola */
 const bs=[];for(let i=0;i<13;i++){const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:pendar,color:C('#1c1040'),transparent:true,opacity:0,depthWrite:false,fog:false}));m.rotation.x=-PI/2;m.position.y=.012;m.renderOrder=1;sc.add(m);bs.push(m)}
 /* debu cahaya / serbuk bunga / bara melayang */
 const nS=46,srb=new Float32Array(nS*3),gS=new T.BufferGeometry();for(let i=0;i<nS;i++){srb[i*3]=(Math.random()-.5)*6;srb[i*3+1]=Math.random()*3.6;srb[i*3+2]=-1.4+Math.random()*2.6}gS.setAttribute('position',new T.BufferAttribute(srb,3));const mS=new T.PointsMaterial({map:pendar,size:.075,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,color:C('#ffe2a0')}),serbuk=new T.Points(gS,mS);serbuk.frustumCulled=false;sc.add(serbuk);
 const WS={gor:['#ffdf9a',.06,.75],arena:['#ff9a45',.075,.95],taman:['#fffbd0',.075,.8],kolam:['#fffbd0',.075,.8],lapangan:['#fffbd0',.06,.6],lintasan:['#ffe9b0',.06,.6],stadion:['#ffffff',.06,.6],renang:['#e0fbff',.05,.6]};
 /* bintang benturan, cincin, dan ekor bola */
 const bint=kanvasTex(256,256,g=>{g.translate(128,128);const st=(r,q,c)=>{g.beginPath();for(let i=0;i<20;i++){const a=i/20*2*PI,d=i%2?q:r*(i%4?.8:1);g[i?'lineTo':'moveTo'](cos(a)*d,sin(a)*d)}g.closePath();g.fillStyle=c;g.fill()};st(126,62,'#1b1420');st(112,54,'#ffc21f');st(80,40,'#fff8d8')});
 const ben=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:bint,transparent:true,depthWrite:false,fog:false})),cin=new T.Mesh(new T.RingGeometry(.42,.5,40),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,depthWrite:false,depthTest:false,fog:false,side:T.DoubleSide}));ben.renderOrder=9;cin.renderOrder=9;ben.visible=cin.visible=false;sc.add(ben,cin);let bU=9,bUk=1;
 const benturan=(v,uk=1)=>{bU=0;bUk=uk;ben.position.copy(v);ben.position.z-=.12;cin.position.copy(ben.position);ben.rotation.z=Math.random()*3};
 const ekor=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.PlaneGeometry(1,1),tambah(pendar,'#fff3c0',0));m.renderOrder=4;sc.add(m);ekor.push({m,p:V()})}
 let uL=0;const kakiW=V(),pBl=V();
 function hidupkan(d,dt,p){
  efek.forEach(e=>e.m.material.opacity=e.o*(.78+.22*sin(wT*.9+e.k)));
  surya.visible=!/gor|arena|kamar|uks|mandi/.test(dun)&&!st.o.p;bawahAir.visible=sw;if(sw){bawahAir.scale.y=air.position.y;kaus.offset.set(wT*.035+st.s*.25,sin(wT*.5)*.05);kaus2.offset.set(-wT*.028+st.s*.25,cos(wT*.4)*.06)}
  let i=0;aktif.forEach(k=>['L','R'].forEach(n=>{const m=bs[i++];if(!m)return;k.g.localToWorld(kakiW.copy(k[n].kk));const t=Math.max(0,kakiW.y);m.position.set(kakiW.x+.03,.012,kakiW.z+.03);m.scale.set(.62+t*.5,.4+t*.3,1);m.material.opacity=sw&&(p.X||0)?0:.62*jepit(1-t*1.3)}));
  while(i<bs.length-1)bs[i++].material.opacity=0;{const m=bs[bs.length-1];if(bl){m.position.set(bl.position.x,.013,bl.position.z);const t=Math.max(0,bl.position.y-.13),r=RB()*3;m.scale.set(r+t*.18,r*.7+t*.12,1);m.material.opacity=.6*jepit(1-t*.42)}else m.material.opacity=0}
  const w=WS[dun]||WS.taman;mS.color.copy(C(w[0]));mS.size=w[1];mS.opacity=w[2];for(let j=0;j<nS;j++){srb[j*3]+=dt*(.05+.05*sin(wT*.7+j))-(p.v||0)*d*.5;srb[j*3+1]+=dt*(dun==='arena'?.22:.045*sin(wT*.5+j*2));if(srb[j*3]<-3)srb[j*3]+=6;if(srb[j*3]>3)srb[j*3]-=6;if(srb[j*3+1]>3.6)srb[j*3+1]=.1}gS.attributes.position.needsUpdate=true;
  /* benturan tepat saat kontak */
  const T0=(G[st.g].T)||0,u=T0?(st.t/T0)%1:0,lewat=x=>uL<x&&u>=x&&u-uL<.2;if(T0&&d>0){if(RL&&RL.f>=.5&&RL.kontak&&!RL.meja){if(lewat(RL.r))benturan(KT[0],.42);if(lewat(RL.r+.5))benturan(KT[1],.42)}else if(SL&&SL.r&&lewat(SL.r))benturan(SL.kon==='dua'?KS:KS,.55);
   else if(st.o.l&&/^(pukul|tendang)/.test(st.o.l)&&/^tangkis/.test(st.g)&&lewat(.44))benturan(utama.g.localToWorld(utama.L.tg.clone()),.45);
   else if(/^tendang(dalam|luar)?$|^lambung$|^crossing$/.test(st.nama)&&lewat(.3))benturan(pB,.4)}uL=u;
  bU+=dt*(st.lambat?1.6:3.4);const bv=bU<1;ben.visible=cin.visible=bv;if(bv){const s=bU<.25?bU/.25:1,o=bU<.45?1:1-(bU-.45)/.55;ben.scale.setScalar(bUk*(.35+.75*Math.sqrt(s)));ben.material.opacity=o;cin.scale.setScalar(bUk*(.6+bU*2));cin.material.opacity=.75*(1-bU);ben.quaternion.copy(cam.quaternion);ben.rotateZ(bU*.5);cin.quaternion.copy(cam.quaternion)}
  if(bl&&d>0){const v=pBl.distanceTo(bl.position)/d;for(let j=ekor.length-1;j>0;j--){ekor[j].p.copy(ekor[j-1].p);ekor[j].v=ekor[j-1].v}ekor[0].p.copy(bl.position);ekor[0].v=v>2.2&&v<40?jepit((v-2.2)/3):0;pBl.copy(bl.position);ekor.forEach((e,j)=>{e.m.position.copy(e.p);e.m.position.z-=.05;e.m.quaternion.copy(cam.quaternion);e.m.scale.setScalar(Math.max(.16,RB()*3)*(1-j*.08));e.m.material.opacity=(e.v||0)*.3*(1-j/ekor.length)})}else if(!bl)ekor.forEach(e=>e.m.material.opacity=0)}
 /* pasca-olah: pendar lembut, gradasi warna sinematik, vinyet */
 let PS=null,pasca=!!R.capabilities.isWebGL2;
 function siapPasca(){const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',S=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false}),o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};
  const rt=new T.WebGLMultisampleRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat});rt.texture.encoding=T.sRGBEncoding;const a=new T.WebGLRenderTarget(4,4,o),b=new T.WebGLRenderTarget(4,4,o);
  const cr=S({t:{value:rt.texture},p:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);c+=texture2D(t,v+o*p).rgb;}c*=.25;float l=dot(c,vec3(.3,.55,.15));float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.,mix(l,m,.35)),1.);}'),
   kb=S({t:{value:null},p:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.2;c+=(texture2D(t,v+p*1.4).rgb+texture2D(t,v-p*1.4).rgb)*.17;c+=(texture2D(t,v+p*3.3).rgb+texture2D(t,v-p*3.3).rgb)*.13;c+=(texture2D(t,v+p*5.6).rgb+texture2D(t,v-p*5.6).rgb)*.1;gl_FragColor=vec4(c,1.);}'),
   ak=S({t:{value:rt.texture},g:{value:a.texture},kb:{value:.3},s:{value:1.2},b:{value:new T.Color(1,1,1)}},'uniform sampler2D t,g;uniform float kb,s;uniform vec3 b;void main(){vec3 c=texture2D(t,v).rgb;c+=texture2D(g,v).rgb*b*kb*(1.-c*.55);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,s);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.32);c+=vec3(-.012,-.004,.034)*(1.-smoothstep(0.,.5,l));c*=mix(vec3(1.),vec3(1.035,1.005,.955),smoothstep(.45,1.,l));vec2 q=v-vec2(.5,.52);c*=1.-.2*smoothstep(.16,.62,dot(q,q)*1.5);gl_FragColor=vec4(c,1.);}');
  const q=new T.Mesh(new T.PlaneGeometry(2,2),ak),s2=new T.Scene();q.frustumCulled=false;s2.add(q);PS={rt,a,b,cr,kb,ak,q,s2,c:new T.OrthographicCamera(-1,1,1,-1,0,1),w:0,h:0}}
 const infoR={triangles:0,calls:0},catat=()=>{infoR.triangles=R.info.render.triangles;infoR.calls=R.info.render.calls};
 function tampil(){if(!pasca){R.render(sc,cam);catat();return}if(!PS)siapPasca();const z=R.getDrawingBufferSize(new T.Vector2());if(z.x!==PS.w||z.y!==PS.h){PS.w=z.x;PS.h=z.y;PS.rt.setSize(z.x,z.y);const w=Math.max(2,z.x>>2),h=Math.max(2,z.y>>2);PS.a.setSize(w,h);PS.b.setSize(w,h);PS.cr.uniforms.p.value.set(1/z.x,1/z.y)}
  const y=CHY[dun]||CHY.taman,go=(m,t)=>{PS.q.material=m;R.setRenderTarget(t);R.render(PS.s2,PS.c)},w=PS.a.width,h=PS.a.height;R.setRenderTarget(PS.rt);R.render(sc,cam);catat();go(PS.cr,PS.a);for(let i=0;i<2;i++){const k=1+i*1.3;PS.kb.uniforms.t.value=PS.a.texture;PS.kb.uniforms.p.value.set(k/w,0);go(PS.kb,PS.b);PS.kb.uniforms.t.value=PS.b.texture;PS.kb.uniforms.p.value.set(0,k/h);go(PS.kb,PS.a)}PS.ak.uniforms.kb.value=y.b*1.5;PS.ak.uniforms.s.value=y.s;go(PS.ak,null)}
 function suasana(n){const y=CHY[n]||CHY.taman;sun.color.copy(C(y.k[0]));sun.intensity=y.k[1];hemi.color.copy(C(y.h[0]));hemi.groundColor.copy(C(y.h[1]));hemi.intensity=y.h[2];rim.color.copy(C(y.r[0]));rim.intensity=y.r[1];TEPI.value.copy(C(y.r[0]))}
 /* ===== gerak bab kesehatan & keselamatan (semester 2) ===== */
 ALAT.sikat=()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.035,.26,.03),'#22a7f0',.012),0,-.13,.06),taruh(benda(new T.BoxGeometry(.05,.08,.05),'#ffffff',.01),.03,-.24,.06));return g};
 ALAT.roti=()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.2,.15,.06),'#e9b365',.014),0,-.1,.08),taruh(benda(new T.BoxGeometry(.21,.03,.07),'#58b838',.01),0,-.1,.08));return g};
 ALAT.label=()=>{const g=new T.Group();g.add(taruh(benda(new T.BoxGeometry(.24,.32,.06),'#ff8a1f',.014),0,-.14,.08),taruh(benda(new T.BoxGeometry(.18,.16,.064),'#ffffff',.006),0,-.17,.082));return g};
 Object.assign(G,{
  makan:K(2.6,[[0,{ar:.55,er:1.15,br:.1,al:.55,el:1.2,bl:0}],[.3,{ar:1.12,er:1.75,br:-.06,a:-.05}],[.55,{ar:1.15,a:.05}],[.8,{ar:.55,er:1.15,br:.1,a:0}]],{p:{muka:'senang'}}),
  gosokgigi:K(.5,[[0,{ar:1.12,er:1.72,br:.02,al:.1,el:.4}],[.5,{ar:1.16,br:.2}]]),
  suit:K(1.4,[[0,{ar:.75,er:1.5,br:-.02,al:.1}],[.22,{ar:.95,er:1.2}],[.42,{ar:.75,er:1.5}],[.62,{ar:1.05,er:.85}],[.86,{ar:1.07}]]),
  lihat:(()=>{const f=K(4,[[0,{q:0}],[.2,{q:.3}],[.36,{q:.3}],[.58,{q:-.3}],[.78,{q:-.3}]]),h=t=>{const p=f(t);p.toleh=p.putar*3;p.putar*=.4;return p};h.T=4;return h})(),
  telepon:K(3,[[0,{br:.42,ar:.8,er:2.25,al:.4,el:1,bl:.1}],[.5,{al:.8,el:.7,bl:.35}]]),
  rawat:K(2,[[0,Object.assign({h:.5,n:.42,lz:.3,rz:-.36,rp:1,a:.25},dua(.85,.55,.02))],[.5,{ar:.98,al:.72}]]),
  elevasi:K(3,[[0,Object.assign({X:-1.5,Y:.3,h:.925,lp:0,rp:0,lz:.42,rz:.42,ly:.06,ry:.06},dua(.1,.2,.25))],[.5,{lz:.44,rz:.44}]]),
  merangkak:K(1.1,[[0,Object.assign({h:.52,hz:-.2,n:1.08,a:-.45,rz:-.6,lz:-.8,rp:1.1,lp:1.1,ry:.04,ly:.04},{ar:.34,al:-.1,er:.5,el:.5,br:.08,bl:.08})],[.25,{ly:.12}],[.5,{rz:-.8,lz:-.6,ly:.04,ar:-.1,al:.34}],[.75,{ry:.12}]],{p:{v:.42}}),
  tarik:K(1.8,[[0,Object.assign({h:.74,n:-.18,lz:.34,rz:-.2,q:.1},dua(1.25,.5,-.12))],[.5,Object.assign({n:-.34,h:.7,hz:-.1},dua(1.05,1.25,-.12))]],{p:{muka:'fokus'}})
 });
 Object.assign(H0,{makan:.35,gosokgigi:.35,suit:.5,lihat:0,telepon:.3,rawat:.9,elevasi:1.15,merangkak:.9,tarik:.9,tidur:H0.tidur});
 /* ===================== REVISI GURU 25 DES 2026: 14 gerakan ditulis ulang =====================
    Jejak tangan halus (spline) + genggaman benar: benda melintang di dalam kepalan searah ibu jari, bukan keluar dari buku jari.
    p/C dihitung dari pangkal leher (+x kiri pemain, +y atas, +z depan) atau dari lantai bila mutlak. */
 const G9={};{
 const ang=(...x)=>x.reduce((a,q)=>a.concat(q),[]),satu=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},sil=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],tk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],jml=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k);
 /* spline monoton berkala: halus, tidak berhenti di tiap pose kunci */
 const jejak=K=>{const F=K.map(x=>x);if(F[F.length-1][0]<1)F.push([1,F[0][1]]);const N=F[0][1].length,L=F.length-1,M=[];for(let n=0;n<N;n++){const sl=i=>(F[i+1][1][n]-F[i][1][n])/Math.max(1e-6,F[i+1][0]-F[i][0]),m=[];for(let i=0;i<=L;i++){const h0=i?F[i][0]-F[i-1][0]:F[L][0]-F[L-1][0],h1=i<L?F[i+1][0]-F[i][0]:F[1][0]-F[0][0],a=sl(i?i-1:L-1),b=sl(i<L?i:0);m.push(a*b<=0?0:3*(h0+h1)/((2*h1+h0)/a+(h1+2*h0)/b))}M.push(m)}
  return u=>{u=((u%1)+1)%1;let i=0;while(i<L-1&&u>=F[i+1][0])i++;const[a,A]=F[i],[b,B]=F[i+1],w=b-a||1,s=jepit((u-a)/w),s2=s*s,s3=s2*s;return A.map((x,n)=>(2*s3-3*s2+1)*x+(s3-2*s2+s)*w*M[n][i]+(3*s2-2*s3)*B[n]+(s3-s2)*w*M[n][i+1])}};
 const jadi=(o,m)=>({w:0,f:V(...o.f),n:V(...o.n),c:o.c===undefined?.2:o.c,s:o.s===undefined?.4:o.s,p:o.p&&V(...o.p),g:o.p?1:0,o:o.o&&V(...o.o),m,rp:0,gp:0,j:o.j});
 /* tangan menggenggam batang: C titik genggam, b arah batang ke sisi ibu jari, f arah buku jari */
 const gen=(sisi,C,b,f,x)=>{b=satu(b);f=satu(jml(f,b,-tk(f,b)));const n=sisi==='R'?sil(b,f):sil(f,b);return Object.assign({p:C.map((c,i)=>c-f[i]*.11-n[i]*.048),f,n,c:1,s:0},x)};
 const cer=o=>{const m=v=>v&&[-v[0],v[1],v[2]];return Object.assign({},o,{p:m(o.p),f:m(o.f),n:m(o.n),o:m(o.o)})};
 /* jejak dua tangan dari pose kunci lengkap */
 const pipih=o=>ang(o.p,o.f,o.n,o.o||[0,-1,0],o.c===undefined?.2:o.c,o.s===undefined?.4:o.s,o.j||[-1,-1,-1,-1]),urai9=a=>({p:a.slice(0,3),f:a.slice(3,6),n:a.slice(6,9),o:a.slice(9,12),c:a[12],s:a[13],j:a[14]<-.5?undefined:a.slice(14,18)});
 const dua9=(keys,m)=>{const f=jejak(keys.map(([u,R,L])=>[u,ang(pipih(R),pipih(L||cer(R)))]));return{fn:u=>{const a=f(u);return{R:jadi(urai9(a.slice(0,18)),m),L:jadi(urai9(a.slice(18)),m)}}}};
 const N=(a,...b)=>Object.assign({},a,...b),kel=(u,a,b,l=.04)=>hal((u-a)/l)*(1-hal((u-b)/l));

 /* ---- 1. MEMUKUL BOLA KASTI ---- berdiri menyamping, pemukul tegak di atas bahu belakang, mengayun mendatar di DEPAN dada, lalu ditarik kembali lewat jalur yang sama */
 ALAT.pemukul=()=>{const g=new T.Group(),q=new T.Group();q.add(taruh(benda(new T.CylinderGeometry(.021,.021,.36,12),'#2b2f45',.012),0,.0,0),taruh(benda(bulat(.034,.018,.034,12),'#2b2f45',.012),0,-.19,0),taruh(benda(new T.CylinderGeometry(.056,.023,.36,16),'#d99a55',.015),0,.36,0),taruh(benda(bulat(.056,.03,.056,14),'#d99a55',.015),0,.54,0),taruh(polos(new T.CylinderGeometry(.05,.047,.05,16),'#e23b3b'),0,.43,0));q.rotation.z=PI/2;q.position.set(0,-.11,.048);g.add(q);return g};
 {const k=jejak([[0,[-.27,.0,.2, -.3,.92,-.2, .5,.3,.75]],[.26,[-.36,.05,.1, -.12,.96,-.3, .5,.25,.75]],[.35,[-.24,-.12,.34, -.9,.3,.25, .35,0,.95]],[.42,[.02,-.2,.5, .42,-.03,.9, .9,0,-.42]],[.49,[.24,-.13,.48, .97,.1,.2, .2,0,-.97]],[.58,[.34,-.05,.4, .93,.3,-.05, 0,0,-1]],[.66,[.33,-.05,.4, .93,.3,-.05, 0,0,-1]],[.78,[.06,-.14,.46, .25,.25,.93, .93,.1,-.25]],[.88,[-.18,-.06,.34, -.6,.65,.35, .55,.2,.75]],[.96,[-.27,.0,.2, -.3,.92,-.2, .5,.3,.75]]]);
  HT.smashkasti={fn:u=>{const a=k(u),C=a.slice(0,3),b=satu(a.slice(3,6)),f=a.slice(6);return{R:jadi(gen('R',C,b,f,{o:[-1,-.7,0]})),L:jadi(gen('L',jml(C,b,-.135),b,f,{o:[1,-.8,0]}))}}}}
 G.smashkasti=K(2.4,[[0,{h:.85,n:.12,lx:.16,rx:-.16,lz:0,rz:0,q:-.35}],[.24,{q:-.7,h:.86,ly:.08,lx:.08,x:-.04}],[.34,{ly:0,lx:.28,q:-.45,h:.83}],[.42,{q:.35,rp:.35,x:.05}],[.5,{q:.85,rp:.75}],[.66,{q:.9,rp:.75}],[.8,{q:.1,rp:.3,x:.02}],[.94,{q:-.35,rp:0,lx:.16,h:.85,x:0}]],{p:{toleh:.55}});
 SOLO.kasti.j=[[0,[2.3,1.45]],[.3,[2.3,1.45]],[.42,'K',.08],[.72,[2.6,2.9],.35],[.73,[3.4,1.45]],[1,[2.3,1.45]]];H0.smashkasti=.42;KN.smashkasti=.42;

 /* ---- 2. TANGKISAN ATAS ---- serangan datang dari ATAS ke arah kepala, ditahan lengan bawah di atas dahi */
 {const jL={p:[.13,-.03,.42],f:[0,.3,1],n:[-1,0,.1],o:[.6,-1,-.1],c:.95,s:0},j2=N(jL,{p:[.24,-.24,.2]});
  HT.pukulatas=dua9([[0,{p:[-.12,-.13,.27],f:[0,.3,1],n:[1,0,.1],o:[-.6,-1,-.2],c:.95,s:0},jL],[.26,{p:[-.26,.56,-.08],f:[.1,.75,-.6],n:[.2,.6,.75],o:[-1,.1,-.2],c:.95,s:0},jL],[.33,{p:[-.27,.7,.04],f:[.1,1,-.1],n:[.2,.1,1],o:[-1,.2,0],c:.95,s:0},jL],[.44,{p:[-.02,.5,.5],f:[.05,.45,.9],n:[1,0,0],o:[-1,-.3,0],c:.95,s:0},j2],[.62,{p:[-.02,.5,.5],f:[.05,.45,.9],n:[1,0,0],o:[-1,-.3,0],c:.95,s:0},j2],[.84,{p:[-.12,-.13,.27],f:[0,.3,1],n:[1,0,.1],o:[-.6,-1,-.2],c:.95,s:0},jL]])}
 G.pukulatas=K(1.8,[[0,{h:.84,lz:.22,rz:-.26,n:.04,x:-.34}],[.27,{h:.93,x:-.1,n:-.14,q:-.3,rp:.2}],[.44,{h:.88,n:.24,q:.25,x:0,lz:.3,rz:-.3,rp:.6}],[.62,{h:.88,n:.24}],[.85,{x:-.34,h:.84,n:.04,q:0,lz:.22,rz:-.26,rp:0}]]);

 /* ---- 3. ELAKAN BAWAH ---- lawan menendang TINGGI ke arah kepala; badan merendah sehingga tendangan lewat di atas kepala */
 G.elakbawah=K(2,[[0,Object.assign({},KD,{h:.76,kp:.02},dua(.9,1.6,.05))],[.18,{h:.74}],[.36,{h:.31,hz:-.1,n:1.0,kp:1.1,a:-.95,rp:.7}],[.66,{h:.31,hz:-.1,n:1.0,kp:1.1,a:-.95}],[.86,{h:.76,hz:0,n:.02,kp:.02,a:0,rp:.25}]]);
 HT.elakbawah=dua9([[0,{p:[-.1,-.13,.27],f:[0,.4,1],n:[1,0,.1],o:[-.6,-1,-.2],c:.95,s:0},{p:[.13,-.03,.42],f:[0,.4,1],n:[-1,0,.1],o:[.6,-1,-.1],c:.95,s:0}],[.4,{p:[-.17,.1,.3],f:[0,.95,.3],n:[1,0,.1],o:[-.7,-1,0],c:.95,s:0},{p:[.17,.12,.36],f:[0,.95,.3],n:[-1,0,.1],o:[.7,-1,0],c:.95,s:0}],[.66,{p:[-.17,.1,.3],f:[0,.95,.3],n:[1,0,.1],o:[-.7,-1,0],c:.95,s:0},{p:[.17,.12,.36],f:[0,.95,.3],n:[-1,0,.1],o:[.7,-1,0],c:.95,s:0}]]);
 G.sabitatas=K(2,[[0,{x:-.42,h:.84,lz:.26,rz:-.3,n:.02,ar:.8,er:1.6,al:.9,el:1.4,br:.1,bl:.1}],[.2,{h:.82,rz:-.26,q:-.2}],[.32,{x:-.36,h:.97,rz:.1,ry:.75,rx:-.22,rp:.5,n:-.14,lp:.12,lz:.02,q:.1}],[.42,{x:-.12,h:1.01,rz:.42,ry:1.62,rx:-.16,rp:.25,n:-.4,lp:.24,al:1,bl:.5,ar:.3,er:1,br:.7}],[.52,{h:1.01,rz:.42,ry:1.64,rx:.12,n:-.42,q:.35}],[.62,{x:-.16,rz:.42,ry:1.58,rx:.16,n:-.4}],[.71,{x:-.5,h:.97,rz:.2,ry:.9,rx:.12,rp:.4,n:-.15,lp:.05}],[.77,{x:-.52,h:.92,ry:.3,rz:.05,rx:.03,n:0}],[.86,{x:-.42,h:.84,rz:-.3,ry:0,rx:0,rp:0,lp:0,lz:.26,n:.02,q:0,ar:.8,er:1.6,br:.1,al:.9,el:1.4,bl:.1}]]);H0.elakbawah=undefined;HT.sabitatas=dua9([[0,{p:[-.1,-.15,.25],f:[0,.4,1],n:[1,0,.1],o:[-.6,-1,-.2],c:.95,s:0},{p:[.13,-.05,.36],f:[0,.4,1],n:[-1,0,.1],o:[.6,-1,-.1],c:.95,s:0}],[.44,{p:[-.36,-.36,-.02],f:[-.2,-.9,.2],n:[1,0,0],o:[-1,-.3,-.5],c:.95,s:0},{p:[.12,-.02,.3],f:[0,.7,.7],n:[-1,0,.1],o:[.7,-1,0],c:.95,s:0}],[.56,{p:[-.36,-.36,-.02],f:[-.2,-.9,.2],n:[1,0,0],o:[-1,-.3,-.5],c:.95,s:0},{p:[.12,-.02,.3],f:[0,.7,.7],n:[-1,0,.1],o:[.7,-1,0],c:.95,s:0}]]);

 /* ---- 4. ANGKAT BEBAN ---- palang di dalam genggaman: dari lantai, ke bahu, lurus di atas kepala, turun terkendali */
 {const g=(y,z,f,o)=>{const R=gen('R',[-.27,y,z],[1,0,0],f,{o});return[R,cer(R)]},bw=[-.4,-.2,-1],ds=[-.5,-1,.35];
  HT.beban=dua9([[0,...g(.2,.2,[0,-1,.05],bw)],[.08,...g(.2,.2,[0,-1,.05],bw)],[.2,...g(.62,.17,[0,-1,.1],bw)],[.28,...g(1.02,.2,[0,-.35,.94],[-1,.2,-.4])],[.36,...g(1.24,.2,[0,.75,.65],ds)],[.46,...g(1.25,.2,[0,.8,.6],ds)],[.57,...g(2.36,.08,[0,.95,-.2],[-1,0,-.1])],[.74,...g(2.36,.08,[0,.95,-.2],[-1,0,-.1])],[.83,...g(1.25,.2,[0,.8,.6],ds)],[.89,...g(1.0,.22,[0,-.35,.94],[-1,.2,-.4])],[.95,...g(.6,.18,[0,-1,.1],bw)]],1)}
 G.beban=K(4,[[0,{h:.54,hz:-.26,n:.8,a:-.45,lx:.05,rx:-.05}],[.08,{}],[.2,{h:.8,hz:-.14,n:.42,a:-.2}],[.27,{h:.95,hz:0,n:0,lp:.35,rp:.35,a:0}],[.36,{h:.82,n:.04,lp:0,rp:0}],[.46,{h:.9}],[.5,{h:.84}],[.57,{h:.93,n:0}],[.74,{h:.93}],[.84,{h:.86,n:.04}],[.95,{h:.72,hz:-.18,n:.52,a:-.25}]]);KN.beban=.62;

 /* ---- 5. BERJALAN DI AIR ---- tangan terendam, berlawanan dengan kaki: telapak mendorong air ke belakang, kembali dengan sisi tangan */
 {const k=jejak([[0,[-.25,-.4,.44, 0,-.35,.94, .1,-.94,-.35, .16]],[.24,[-.3,-.55,.18, 0,-1,.12, 0,-.12,-1, .08]],[.48,[-.29,-.58,-.2, 0,-.9,-.42, 0,.42,-.9, .1]],[.72,[-.24,-.5,.1, .1,-.75,.65, 1,.1,0, .3]]]);const t=u=>{const a=k(u);return{p:a.slice(0,3),f:satu(a.slice(3,6)),n:satu(a.slice(6,9)),o:[-.8,-.2,-.8],c:a[9],s:.1}};HT.jalanair={fn:u=>({R:jadi(t(u)),L:jadi(cer(t(u+.5)))})}}
 G.jalanair=t=>{const w=t*.62,p=G.jalan(w);return Object.assign(p,{v:.36,lean:.13,uh:(w/1.05)%1,u:t%1,putar:cos(w/1.05*2*PI)*.12})};

 /* ---- 6. MERABA NADI ---- telapak kiri menghadap atas; telunjuk dan jari tengah kanan menempel di pergelangan sisi ibu jari; mata melihat dan menghitung */
 {const L={p:[.03,-.3,.33],f:[-.95,.12,.28],n:[.12,.99,0],o:[.9,-1,-.3],c:.2,s:.35},R={p:[.0,-.1,.425],f:[.42,-.9,.05],n:[0,-.06,-1],o:[-1,-.3,-.1],c:.8,s:.05,j:[.1,.1,.95,1]};HT.nadi={fn:()=>({R:jadi(R),L:jadi(L)})}}
 G.nadi=t=>{const p=G.berdiri(t*.6);return Object.assign(p,{angguk:.14,u:t%3/3,muka:t%3<2.7?'biasa':'kedip'})};G.nadi.T=3;H0.nadi=.3;

 /* ---- 7. MENGGOSOK GIGI ---- sikat masuk ke mulut, digosok maju mundur kecil: depan, kiri, kanan; busa di bibir, gelas di tangan kiri */
 ALAT.sikat=()=>{const g=new T.Group(),q=new T.Group();q.add(taruh(benda(new T.CylinderGeometry(.015,.019,.3,10),'#22a7f0',.01),0,.07,0),taruh(benda(new T.BoxGeometry(.03,.085,.022),'#22a7f0',.009),0,.245,0));const b=new T.Group();b.add(taruh(benda(new T.BoxGeometry(.03,.075,.038),'#ffffff',.008),0,.245,.028),taruh(polos(new T.BoxGeometry(.032,.03,.04),'#7fe0b0'),0,.25,.029));b.rotation.y=-.93+PI;q.add(b);q.rotation.z=PI/2;q.position.set(0,-.11,.048);g.add(q);return g};
 {const pos=jejak([[0,[0,0]],[.3,[0,0]],[.38,[.035,.0]],[.6,[.035,.0]],[.68,[-.035,.0]],[.92,[-.035,.0]]]);
  const L=gen('L',[.2,-.3,.32],[0,1,0],[-.35,0,.94],{o:[.9,-1,-.2],c:.72});
  HT.gosokgigi={fn:u=>{const[a,b]=pos(u),s=sin(u*4.5*2*PI*3.2);return{R:jadi(gen('R',[-.255+a+s*.026,.255+b+cos(u*4.5*2*PI*1.6)*.008,.235],[1,.12,-.3],[.1,.8,-.6],{o:[-1,-.55,.1]})),L:jadi(L)}}}}
 G.gosokgigi=t=>{const p=G.berdiri(t*.7);return Object.assign(p,{u:t%4.5/4.5,toleh:sin(t*20)*.018,angguk:.02,muka:'gigi',lean:.05})};G.gosokgigi.T=4.5;H0.gosokgigi=.2;

 /* ---- 8. MENCUCI TANGAN ---- basahi di bawah keran, gosok telapak, gosok punggung tangan, bilas sampai bersih */
 {const wr=(x,y,z,f,n,c=.1)=>({p:[x-f[0]*.1,y-f[1]*.1,z-f[2]*.1],f,n,o:[x<0?-1:1,-.6,-.35],c,s:.12});
  const T8=(R,L)=>[wr(...R),wr(...L)];const f1=[.3,-.12,.94],f2=[-.3,-.12,.94];
  const k=jejak([[0,ang(...T8([-.06,-.36,.49,f1,[.55,.83,0]],[.06,-.36,.49,f2,[-.55,.83,0]]).map(pipih))],[.2,ang(...T8([-.06,-.36,.49,f1,[.55,.83,0]],[.06,-.36,.49,f2,[-.55,.83,0]]).map(pipih))],[.28,ang(...T8([-.012,-.31,.44,f1,[.45,-.89,0]],[.012,-.36,.44,f2,[-.45,.89,0]]).map(pipih))],[.48,ang(...T8([-.012,-.31,.44,f1,[.45,-.89,0]],[.012,-.36,.44,f2,[-.45,.89,0]]).map(pipih))],[.54,ang(...T8([.005,-.31,.44,f1,[.1,-1,0],.3],[.0,-.37,.44,f2,[.1,-1,0]]).map(pipih))],[.7,ang(...T8([.005,-.31,.44,f1,[.1,-1,0],.3],[.0,-.37,.44,f2,[.1,-1,0]]).map(pipih))],[.78,ang(...T8([-.03,-.33,.5,f1,[.6,-.8,0]],[.03,-.37,.5,f2,[-.6,.8,0]]).map(pipih))],[.93,ang(...T8([-.03,-.33,.5,f1,[.6,-.8,0]],[.03,-.37,.5,f2,[-.6,.8,0]]).map(pipih))]]);
  HT.cuci={fn:u=>{const a=k(u),R=urai9(a.slice(0,18)),L=urai9(a.slice(18)),w=.35+.65*(kel(u,.26,.7)+kel(u,.76,.93)),s=sin(u*7*2*PI*1.7)*.05*w,r=cos(u*7*2*PI*1.7)*.018*w;R.p[2]+=s;L.p[2]-=s*.7;R.p[0]+=r;R.j=L.j=undefined;return{R:jadi(R),L:jadi(L)}}}}
 G.cuci=t=>{const p=G.berdiri(t*.7);return Object.assign(p,{u:t%7/7,lean:.14,angguk:.1,muka:'senang'})};G.cuci.T=7;H0.cuci=1.08;

 /* ---- 9. SUIT ---- ayun kepalan dua kali, ayunan ketiga keluarkan batu, gunting, atau kertas bersamaan */
 {const BGK={b:{c:1,s:0,n:[1,0,0]},g:{c:.85,s:1,j:[.02,.02,.98,1],n:[.88,-.47,0]},k:{c:.04,s:.7,n:[.8,-.6,0]}},kir={p:[.23,-.62,-.02],f:[0,-1,.1],n:[-1,0,.1],o:[.4,-.3,-1],c:.25,s:.3};
  const buat=urut=>({fn:t=>{const r=Math.floor(t*3)%3,u=t*3%1,b=BGK[urut[r]],f=u<.62?.5-.5*cos(jepit(u/.6)*3*2*PI+PI):0,buka=hal((u-.5)/.08)*(1-hal((u-.93)/.06)),y=u<.6?mix(-.34,-.06,.5+.5*cos(jepit(u/.6)*3*2*PI+PI)):-.34,n=satu([mix(1,b.n[0],buka),mix(0,b.n[1],buka),0]);
   return{R:jadi({p:[-.09,mix(y,-.2,buka),mix(.36,.585,buka)],f:satu([0,mix(.1+(y+.34)*2.2,.03,buka),1]),n,o:[-.45,-1,-.1],c:mix(1,b.c,buka),s:mix(0,b.s,buka),j:b.j&&b.j.map(x=>mix(1,x,buka))}),L:jadi(kir)}}});
  HT.suit=buat('gbk');HT.suit2=buat('kkb');
  G.suit=t=>{const u=t%7.2/7.2,r=Math.floor(u*3)%3,q=u*3%1;return Object.assign(G.berdiri(t),{u,lean:.09,hy:.9+(q<.6?Math.abs(sin(q/.6*3*PI))*.022:0),fL:{y:0,z:.14},fR:{y:0,z:-.14},muka:q>.64&&q<.95?['senang','sedih','senang'][r]:'biasa'})};G.suit2=t=>{const p=G.suit(t),u=t%7.2/7.2,r=Math.floor(u*3)%3;if(p.muka!=='biasa')p.muka=['kaget','senang','kaget'][r];return p};G.suit.T=G.suit2.T=7.2;KN.suit=.27;
  /* hompimpa: tangan diayun ke tengah, lalu telapak atau punggung tangan */
  const hom=urut=>({fn:t=>{const r=Math.floor(t*3)%3,u=t*3%1,naik=u<.55?1:0,a=u<.55?u/.55*3*PI:0,tk2=urut[r],s=hal((u-.5)/.1)*(1-hal((u-.94)/.06)),th=naik?a*1:tk2*PI;const g=mix((naik?.5-.5*cos(a):.5)*PI,tk2*PI,s);return{R:jadi({p:[-.05,-.22+(1-s)*.05*sin(a*2),.5],f:satu([0,.05,1]),n:[sin(g),-cos(g),0],o:[-.5,-1,-.1],c:.05,s:.6}),L:jadi(kir)}}});
  HT.hompimpa=hom([0,1,0]);HT.hompimpa2=hom([1,1,0]);G.hompimpa=t=>Object.assign(G.berdiri(t),{u:t%6/6,lean:.1,fL:{y:0,z:.14},fR:{y:0,z:-.14},muka:'senang'});G.hompimpa.T=6}

 /* ---- 10. MENELEPON ---- ponsel menempel di telinga kanan, bagian bawah ke arah mulut */
 ALAT.hp=()=>{const g=new T.Group(),q=new T.Group();q.add(benda(bulat(.001,.001,.001,4),'#0f6fff',0),benda(new T.BoxGeometry(.13,.33,.03),'#0f6fff',.014),taruh(polos(new T.BoxGeometry(.105,.27,.032),'#cfefff'),0,.005,.004),taruh(polos(new T.CylinderGeometry(.013,.013,.036,12),'#ffffff'),0,-.148,.002,PI/2),taruh(polos(new T.BoxGeometry(.034,.05,.012),'#17233a'),.03,.12,-.014));q.position.set(0,-.15,.066);g.add(q);return g};
 {const L=[[0,{p:[.27,-.32,.34],f:[.25,.35,.9],n:[-.3,.93,0],o:[.8,-1,-.3],c:.15,s:.6}],[.3,{p:[.31,-.24,.38],f:[.35,.45,.82],n:[-.4,.85,0],o:[.8,-1,-.3],c:.1,s:.8}],[.6,{p:[.24,-.3,.36],f:[.1,.4,.9],n:[-.5,.85,0],o:[.8,-1,-.3],c:.2,s:.5}]];const R={p:[-.385,.205,.05],f:[.06,.97,-.2],n:[.98,-.06,.06],o:[-.75,-1,.25],c:.34,s:.12};HT.telepon=dua9(L.map(([u,l])=>[u,R,l]))}
 G.telepon=t=>Object.assign(G.berdiri(t*.8),{u:t%3.4/3.4,miring:.06,muka:sin(t*9)>-.1&&t%3.4<2.5?'bicara':'biasa'});G.telepon.T=3.4;H0.telepon=.62;

 /* ---- 11 & 14. ELEVASI dan TIDUR ---- di dalam ruangan, di atas ranjang; tidur berselimut, elevasi tanpa selimut dengan ganjal di bawah tungkai */
 HT.tidur=dua9([[0,{p:[-.1,-.36,.2],f:[.93,-.3,.1],n:[0,-.05,-1],o:[-1,-.3,.1],c:.12,s:.2},{p:[.13,-.29,.215],f:[-.93,-.25,.1],n:[0,-.05,-1],o:[1,-.3,.1],c:.12,s:.2}],[.5,{p:[-.1,-.36,.222],f:[.93,-.3,.1],n:[0,-.05,-1],o:[-1,-.3,.1],c:.12,s:.2},{p:[.13,-.29,.237],f:[-.93,-.25,.1],n:[0,-.05,-1],o:[1,-.3,.1],c:.12,s:.2}]]);HT.elevasi=HT.tidur;
 G.tidur=K(4,[[0,{X:-1.5708,Y:.585,h:.925,n:.0,kp:.2,lp:1.15,rp:1.15,lz:.0,rz:.0,ly:.05,ry:.05}],[.5,{h:.927}]],{p:{muka:'kedip'}});
 G.elevasi=K(4,[[0,{X:-1.5708,Y:.585,h:.925,n:.0,kp:.24,lp:0,rp:0,lz:.4,rz:.4,ly:.11,ry:.11,lx:.02,rx:-.02}],[.5,{lz:.405,rz:.405}]]);

 /* ---- 12. MERANGKAK ---- benar-benar berpindah: maju di matras, berputar, kembali. Tangan dan lutut bersilangan, telapak tidak bergeser saat menopang */
 const MR={T:1.2,L:.24,d:.6},vM=.24/(.6*1.2);
 G.merangkak=t=>{const u=t/1.2,a=kaki(u,.6,.12,-.12,.07),b=kaki(u+.5,.6,.12,-.12,.07),kk=z=>({y:-.115+z.y,z:z.z-.6,p:1.35});return{hy:.47,hz:-.1,lean:1.16,angguk:-.55,kp:.6,aL:0,aR:0,fL:kk(a),fR:kk(b),v:0,u:((u%1)+1)%1,putar:sin(u*2*PI)*.05,muka:'senang'}};G.merangkak.T=1.2;
 {const h=(u,x)=>{const z=kaki(u,.6,.12,-.12,.09);return{p:[x,.13+z.y,.36+z.z-.08],f:satu([0,-.12-z.y*3,1]),n:[0,-1,-.1],o:[x<0?-.5:.5,.1,-1],c:.05,s:.7}};HT.merangkak={fn:u=>({R:jadi(h(u,-.19),1),L:jadi(h(u+.5,.19),1)})}}
 {const L3=(a,b,s)=>a.map((v,i)=>v+(b[i]-v)*s),fr=u=>((u%1)+1)%1,kpk=(k,a)=>({y:0,z:sin(k)*.13*a,p:1.25+sin(k-.8)*.22});
  /* meluncur: lengan menjulur di samping telinga, telapak bertumpuk jelas di depan kepala */
  const lcr=s=>jadi({p:[s*.03,.96,s>0?.07:.02],o:[s,0,-.06],f:[-s*.03,1,0],n:[s*.05,0,1],c:.03,s:.06},0);HT.meluncur={ulur:1.66,fn:()=>({R:lcr(-1),L:lcr(1)})};
  /* gaya bebas: tarikan di bawah badan, pemulihan lewat atas air dengan siku tinggi */
  const bbs=(u,s)=>{u=fr(u);const t=u<.56,q=t?u/.56:(u-.56)/.44,h=q*PI+(t?0:PI),k=t?q*PI:PI-q*PI,m=sin(q*PI),r=.66-(t?.17:.2)*m;return{p:[s*(.13+(t?-.05:.12)*m),-.08+r*cos(h),.02+r*sin(h)*(t?1:.8)],o:[s*.7,.1,-1],f:[0,cos(k),sin(k)+.02],n:[0,-sin(k),cos(k)],c:.05,s:.1}};
  HT.gayabebas={fn:u=>({R:jadi(bbs(u,-1),0),L:jadi(bbs(u+.5,1),0)})};
  G.gayabebas=t=>{const T=1.9,u=fr(t/T),k=t*2*PI*3/T,b=u>.52&&u<.96?sin((u-.52)/.44*PI):0,g=sin((u-.03)*2*PI);return{hy:.93,lean:0,aL:PI,aR:PI,eL:.02,eR:.02,bL:0,bR:0,X:1.54,rootY:1.03+sin(t*3)*.012,kp:.02,fL:kpk(k,.9),fR:kpk(k+PI,.9),v:1,u,nafas:-.12-1.15*b,gel:b?0:1,percik:1,muka:b>.35?'bicara':b?undefined:'tiup',guling:g}};G.gayabebas.T=1.9;
  /* gaya punggung: lengan lurus naik lewat atas, menarik di samping badan */
  const pgg=(u,s)=>{u=fr(u);const t=u<.55,q=t?u/.55:(u-.55)/.45,h=q*PI,m=sin(h);return t?{p:[s*(.15+.36*m),-.08+.64*cos(h),-.1-.06*m],o:[s*.4,-.3,-1],f:[s*m*.8,cos(h),-.05],n:[s*cos(h)*.5,-m-.1,0],c:.05,s:.1}:{p:[s*.16,-.08-.66*cos(h),.02+.66*m],o:[s,0,-.2],f:[0,-cos(h),m],n:[-s,0,0],c:.04,s:.08}};
  HT.gayapunggung={fn:u=>({R:jadi(pgg(u,-1),0),L:jadi(pgg(u+.5,1),0)})};
  G.gayapunggung=t=>{const T=2,u=fr(t/T),k=t*2*PI*3/T;return{hy:.93,lean:0,aL:.1,aR:.1,eL:.02,eR:.02,bL:0,bR:0,X:-1.5,rootY:1.05+sin(t*3)*.012,kp:.02,fL:kpk(k,.9),fR:kpk(k+PI,.9),v:-1,u,nafas:-.3,percik:1}};G.gayapunggung.T=2;
  /* gaya dada: tarik, ambil napas, tendang, meluncur */
  const DD=[[0,[.045,.66,.05],[0,1,.05],[0,-.1,1]],[.16,[.045,.66,.05],[0,1,.05],[0,-.1,1]],[.32,[.42,.42,.1],[.5,.8,.3],[.35,-.75,.5]],[.44,[.3,.1,.3],[-.2,.35,.9],[-.6,-.7,.2]],[.53,[.07,.08,.34],[-.15,.85,.5],[-.6,-.1,.8]],[.72,[.045,.5,.18],[0,1,.1],[-.1,-.1,1]],[.8,[.045,.66,.05],[0,1,.05],[0,-.1,1]],[1,[.045,.66,.05],[0,1,.05],[0,-.1,1]]];
  const dda=(u,s)=>{u=fr(u);let i=0;while(DD[i+1][0]<u)i++;const a=DD[i],b=DD[i+1],q=hal((u-a[0])/(b[0]-a[0])),z=n=>L3(a[n],b[n],q).map((v,j)=>j?v:v*s);return{p:z(1),o:[s,.15,-.5],f:z(2),n:z(3),c:.05,s:.08}};
  HT.gayadada={fn:u=>({R:jadi(dda(u,-1),0),L:jadi(dda(u,1),0)})};
  /* kaki: tumit ditarik ke arah bokong, telapak dibuka keluar, tendang melingkar, lalu rapat */
  const KD=[[0,0,.0,0,1.25,0],[.44,0,.0,0,1.25,0],[.64,.44,.14,-.2,.1,.75],[.72,.3,.36,-.12,.05,.95],[.8,.05,.24,0,.6,.5],[.86,0,.02,0,1.25,0],[1,0,0,0,1.25,0]];
  G.gayadada=t=>{const T=2.6,u=fr(t/T);let i=0;while(KD[i+1][0]<u)i++;const a=KD[i],b=KD[i+1],q=hal((u-a[0])/(b[0]-a[0])),z=L3(a.slice(1),b.slice(1),q),n=u>.3&&u<.7?sin((u-.3)/.4*PI):0;return{hy:.93,lean:0,aL:PI,aR:PI,eL:.02,eR:.02,bL:0,bR:0,X:1.54-.19*n,rootY:1.02+.0*n,kp:.02,angguk:-.35*n,fL:{y:z[0],x:z[1],z:z[2],p:z[3],w:z[4]},fR:{y:z[0],x:-z[1],z:z[2],p:z[3],w:-z[4]},v:u>.74||u<.2?1.1:.55,u,nafas:-.45,gel:n?0:1,percik:u>.7&&u<.84?1:0,muka:n>.4?'bicara':n?undefined:'tiup'}};G.gayadada.T=2.6;
  /* injak air: badan tegak, kepala di atas air, kaki mengayuh, tangan menyapu mendatar */
  const ija=(u,s)=>{const a=u*2*PI,x=cos(a);return{p:[s*(.4+.16*x),-.16,.3-.05*x],o:[s,-.6,-.4],f:[s*(.45+.25*x),-.05,1],n:[s*.35*-sin(a),-1,0],c:.05,s:.1}};
  HT.injakair={fn:u=>({R:jadi(ija(u,-1),0),L:jadi(ija(u,1),0)})};
  G.injakair=t=>{const T=1.5,u=fr(t/T),k=u*2*PI,f=(a,s)=>({y:.34+.13*sin(a),z:.06+.17*cos(a),x:s*.08,p:.45+.3*sin(a)});return{hy:.8,rootY:-.06+sin(t*4)*.015,lean:.06,aL:1,aR:1,eL:.3,eR:.3,bL:.5,bR:.5,fL:f(k,1),fR:f(k+PI,-1),v:0,u,muka:'senang'}};G.injakair.T=1.5}
  G9.jalur=t=>{const P=.62,s=2*P/(vM*.96),b=.9,t1=t%(2*(s+b)),q=t1>=s+b,w=q?t1-s-b:t1,A=1.38,x=w<s?mix(-P,P,w/s):P,k=w<s?0:hal((w-s)/b),ar=q?mix(-A,A,k):mix(A,-A,k);return[q?-x:x,ar]};

 /* ---- 13. MENARIK TALI ---- tarik tambang berdua: tali di dalam genggaman, badan condong ke belakang, kaki depan menahan */
 {const g=(z,y)=>[gen('R',[-.0,y,.2+z],[0,.0,1],[1,-.1,0],{o:[-.6,-.8,-.6]}),gen('L',[.0,y+.01,.46+z],[0,.0,1],[-1,-.1,0],{o:[.6,-1,-.3]})],A=[[0,...g(.05,.98)],[.5,...g(-.06,.94)]],B=[[0,...g(-.06,.94)],[.5,...g(.05,.98)]];HT.tarik=dua9(A,1);HT.tarik2=dua9(B,1);
  const a={h:.8,n:-.2,lz:.36,rz:-.12,lp:-.12,x:.1,q:.12,kp:.0},b={h:.7,hz:-.14,n:-.42,x:-.1,kp:-.05};G.tarik=K(2.2,[[0,a],[.5,b]],{p:{muka:'fokus'}});G.tarik2=K(2.2,[[0,N(a,b)],[.5,N(a,{hz:0})]],{p:{muka:'fokus'}});H0.tarik=undefined}
 /* berayun: duduk di papan ayunan, dua tangan menggenggam tali */
 G.ayunan=t=>{const a=sin(t*2.05)*.36,v=cos(t*2.05);return{hy:.62,lean:.05-v*.12,X:a,geserX:-2.55*sin(a),rootY:2.55*(1-cos(a))+.0,aL:0,aR:0,fL:{y:.2+.2*Math.max(0,v),z:.42+.2*v,p:0},fR:{y:.2+.2*Math.max(0,v),z:.42+.2*v,p:0},v:0,u:.0,kp:.02,toleh:-.8,muka:'senang'}};G.ayunan.T=2*PI/2.05;
 {const R=gen('R',[-.27,1.22,.05],[0,1,0],[.5,0,.8],{o:[-.6,-1,-.4]});HT.ayunan={fn:()=>({R:jadi(R,1),L:jadi(cer(R),1)})}}

 Object.assign(H0,{merangkak:undefined,elevasi:PI/2,tidur:PI/2,ayunan:PI/2-.1});
 Object.assign(DB,{tidur:'kamar',elevasi:'uks',cuci:'mandi',gosokgigi:'mandi'});

 /* ===================== RUANGAN ===================== */
 Object.assign(D,{kamar:{l0:'#27306b',l1:'#4a55a0',tanah:'#7a5238',jalur:'#94643f',tepi:'#6b4530'},uks:{l0:'#dff5ee',l1:'#f4fffb',tanah:'#7faea2',jalur:'#9cc7ba',tepi:'#9fc9be'},mandi:{l0:'#bfeaf5',l1:'#e8fbff',tanah:'#6aa9c0',jalur:'#86bfd3',tepi:'#7fb9ca'}});
 Object.assign(CHY,{kamar:{k:['#ffd9a8',.92],h:['#a9b6ff','#54407e',.62],r:['#9fb4ff',.9],b:.42,s:1.12},uks:{k:['#ffeccb',.95],h:['#d8f3ff','#7c93b8',.56],r:['#bff0e4',.6],b:.1,s:1.2},mandi:{k:['#fff0d2',.95],h:['#cdeeff','#6f90b8',.56],r:['#bff2ff',.7],b:.1,s:1.2}});
 Object.assign(WS,{kamar:['#ffe2a8',.05,.5],uks:['#ffffff',.045,.35],mandi:['#ffffff',.05,.5]});
 const txR={kamar:kanvasTex(512,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#38438c');q.addColorStop(1,'#5a66b4');g.fillStyle=q;g.fillRect(0,0,512,512);for(let i=0;i<8;i++){g.fillStyle='rgba(255,255,255,.045)';g.fillRect(i*64,0,32,512)}g.fillStyle='rgba(255,230,150,.5)';for(let i=0;i<30;i++){const x=(i*131)%512,y=(i*83)%512,r=3+i%3;g.beginPath();for(let k=0;k<10;k++){const a=k/10*2*PI-PI/2,d=k%2?r*.45:r;g[k?'lineTo':'moveTo'](x+cos(a)*d,y+sin(a)*d)}g.fill()}}),
  uks:kanvasTex(512,512,g=>{g.fillStyle='#a9dccd';g.fillRect(0,0,512,512);for(let i=0;i<8;i++){g.fillStyle='rgba(60,170,140,.07)';g.fillRect(i*64,0,32,512)}}),
  mandi:kanvasTex(512,512,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#7cc9e2','#6bbfdb','#8ad3e9'][(i*3+j*5)%3];g.fillRect(i*64,j*64,64,64);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(i*64+6,j*64+6,22,6)}g.strokeStyle='#ffffff';g.lineWidth=5;for(let i=0;i<=8;i++){g.moveTo(i*64,0);g.lineTo(i*64,512);g.moveTo(0,i*64);g.lineTo(512,i*64)}g.stroke()})};
 const kotak=(w,h,d,c,x,y,z)=>taruh(benda(new T.BoxGeometry(w,h,d),c,.014),x,y,z),rata9=(w,h,m,x,y,z)=>taruh(new T.Mesh(new T.PlaneGeometry(w,h),m),x,y,z);
 function ruang(n,i){const g=new T.Group();g.add(polos(new T.BoxGeometry(6,4.6,.2),new T.MeshStandardMaterial({map:txR[n],roughness:.85,emissive:C('#ffffff'),emissiveMap:txR[n],emissiveIntensity:n==='kamar'?.12:.0}),0,2.3,0),polos(new T.BoxGeometry(6,.22,.26),n==='kamar'?'#e9dcc8':n==='uks'?'#4fbf9f':'#3aa6c4',0,.11,.02));if(i!==2)return g;
  if(n==='kamar'){const lg=kanvasTex(256,256,q=>{const a=q.createLinearGradient(0,0,0,256);a.addColorStop(0,'#0b1440');a.addColorStop(1,'#2c3f8f');q.fillStyle=a;q.fillRect(0,0,256,256);q.fillStyle='#fff6cf';q.beginPath();q.arc(170,80,34,0,7);q.fill();q.fillStyle='#13205a';q.beginPath();q.arc(154,72,30,0,7);q.fill();q.fillStyle='#fff';for(let k=0;k<26;k++){q.beginPath();q.arc((k*97)%256,(k*61)%190,1.4+k%3*.7,0,7);q.fill()}q.fillStyle='#0a1436';for(let k=0;k<7;k++){q.beginPath();q.arc(k*44,262,34+k%3*8,0,7);q.fill()}});
   g.add(kotak(1.32,1.22,.08,'#f4ead8',.35,2.12,.13),rata9(1.16,1.06,new T.MeshBasicMaterial({map:lg}),.35,2.12,.18),kotak(.05,1.06,.03,'#f4ead8',.35,2.12,.19),kotak(1.16,.05,.03,'#f4ead8',.35,2.12,.19),taruh(benda(new T.CylinderGeometry(.03,.03,2,10),'#c98d4e',.012),.35,2.84,.28,0,0,PI/2));[-.42,1.12].forEach(x=>g.add(kotak(.3,1.42,.1,'#ff8f6b',x,2.12,.24)));
   g.add(kotak(.55,.62,.45,'#b9794a',-1.62,.31,.55),kotak(.4,.03,.04,'#8a5a2c',-1.62,.36,.79),taruh(benda(new T.CylinderGeometry(.03,.07,.26,12),'#e8eef5',.012),-1.62,.76,.55),taruh(new T.Mesh(new T.CylinderGeometry(.1,.2,.24,18),new T.MeshBasicMaterial({color:C('#ffe3a0')})),-1.62,1.0,.55),taruh(new T.Mesh(new T.PlaneGeometry(2.4,2.4),tambah(pendar,'#ffc772',.55)),-1.62,1.05,.7))}
  if(n==='uks'){g.add(kotak(.9,.9,.05,'#ffffff',.55,2.2,.13),kotak(.2,.6,.04,'#e23b3b',.55,2.2,.17),kotak(.6,.2,.04,'#e23b3b',.55,2.2,.17),kotak(1.0,.7,.3,'#ffffff',-1.25,2.1,.2),kotak(.46,.6,.03,'#bfeadf',-1.49,2.1,.36),kotak(.46,.6,.03,'#bfeadf',-1.01,2.1,.36),kotak(.05,3,.06,'#cfd8e2',1.75,1.5,.6),kotak(.85,2.1,.04,'#9fdccb',1.35,1.5,.6))}
  if(n==='mandi'){g.add(taruh(benda(bulat(.62,.72,.03,30),'#ffffff',.02),.62,1.95,.14),taruh(new T.Mesh(bulat(.55,.65,.03,30),new T.MeshStandardMaterial({color:C('#bfe9ff'),roughness:.12,emissive:C('#9fd8f5'),emissiveIntensity:.35})),.62,1.95,.16),kotak(.03,.5,.01,'#ffffff',.42,2.05,.2),kotak(1.1,.05,.24,'#ffffff',-1.05,1.5,.24),taruh(benda(new T.CylinderGeometry(.07,.07,.24,14),'#ff8fb0',.012),-1.35,1.65,.26),taruh(benda(new T.CylinderGeometry(.05,.05,.18,14),'#ffd34d',.012),-1.12,1.62,.26),taruh(benda(new T.CylinderGeometry(.06,.06,.13,14),'#58c98c',.012),-.85,1.6,.26),kotak(.55,.75,.06,'#ff9d5c',-1.05,.98,.2),kotak(.8,.04,.06,'#c7d3df',-1.05,1.38,.2))}
  return g}
 ['kamar','uks','mandi'].forEach(n=>{for(let i=0;i<5;i++)pasang(ikut(ruang(n,i),n),i*6-12,-1.75,30)});

 /* ranjang: rangka, kasur, bantal cekung, selimut yang mengikuti bentuk badan dan menjuntai di tepi */
 const selimut=new T.Mesh(new T.PlaneGeometry(1.62,1.86,46,44),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.9,map:kanvasTex(256,256,g=>{g.fillStyle='#ff8a3c';g.fillRect(0,0,256,256);g.fillStyle='#ffd06a';for(let i=0;i<4;i++)for(let j=0;j<4;j++){if((i+j)%2)g.fillRect(i*64,j*64,64,64)}g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(i*64+32,j*64+32,9,0,7);g.fill()}g.fillStyle='#fff4dc';g.fillRect(0,0,26,256)})}));selimut.castShadow=selimut.receiveShadow=true;
 {const a=selimut.geometry.attributes.position,U=.44;for(let i=0;i<a.count;i++){const x=a.getX(i),v=a.getY(i),tepi=.62,z=jepit(v,-tepi,tepi),j=Math.abs(v)-tepi,kaki2=hal((x-.45)/.2),lb=mix(.5,.34,hal((x+.3)/.4)),h=mix(.41,.27,hal((x+.15)/.3))+kaki2*.12*(1-hal((x-.72)/.09)),b=Math.exp(-Math.pow(Math.abs(z)/lb,3.2)),u=hal((.81-x)/.08);
   const lip=(sin(x*17+z*3)*.006+sin(x*7+v*9)*.006);let y=U+.02+h*b*u+lip,zz=z;if(j>0){y=U+.0-j+.0;zz=Math.sign(v)*(tepi+.02+.03*sin(jepit(j/.3)*PI/2)+sin(x*13)*.014)}a.setXYZ(i,x,y,-zz)}selimut.geometry.computeVertexNormals()}
 prop('ranjang',g=>{g.add(kotak(2.62,.2,1.3,'#a5673a',0,.18,0),kotak(.1,1.05,1.36,'#8a5230',-1.34,.52,0),kotak(.1,.62,1.36,'#8a5230',1.34,.31,0),taruh(benda(bulat(1.27,.14,.63,30),'#fdf6e8',.018),0,.3,0),kotak(2.46,.17,1.2,'#fdf6e8',0,.345,0),taruh(benda(bulat(.27,.1,.46,20),'#ffffff',.018),-1.0,.47,0));g.position.z=.1});
 PR.ranjang.add(selimut);selimut.position.x=.33;
 const ganjal=new T.Group();[['#7fd0ff',.0,.42],['#ffffff',.13,.38],['#7fd0ff',.25,.34]].forEach(([c,y,w])=>ganjal.add(taruh(benda(bulat(w,.085,.4,20),c,.016),0,y,0)));ganjal.position.set(.62,.5,0);PR.ranjang.add(ganjal);
 const balut=new T.Group();balut.add(taruh(benda(new T.CylinderGeometry(.075,.082,.12,16),'#ffffff',.014),0,.19,-.03),taruh(polos(new T.BoxGeometry(.05,.016,.02),'#e23b3b'),0,.19,.05),taruh(polos(new T.BoxGeometry(.016,.05,.02),'#e23b3b'),0,.19,.05));
 /* huruf Z, hati, kilau, garis suara */
 const huruf=(t,c,f='900 96px Arial Black,Arial,sans-serif')=>new T.MeshBasicMaterial({map:kanvasTex(128,128,g=>{g.font=f;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=14;g.strokeStyle='#17233a';g.strokeText(t,64,68);g.fillStyle=c;g.fillText(t,64,68)}),transparent:true,depthWrite:false,fog:false});
 const matH=new T.MeshBasicMaterial({map:kanvasTex(128,128,g=>{g.beginPath();g.moveTo(64,112);g.bezierCurveTo(-8,60,14,8,64,40);g.bezierCurveTo(114,8,136,60,64,112);g.lineWidth=12;g.strokeStyle='#17233a';g.stroke();g.fillStyle='#ff3b5c';g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(40,46,10,7,-.6,0,7);g.fill()}),transparent:true,depthWrite:false,fog:false}),
  matK=new T.MeshBasicMaterial({map:kanvasTex(128,128,g=>{g.translate(64,64);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i/8*2*PI,d=i%2?11:58;g[i?'lineTo':'moveTo'](cos(a)*d,sin(a)*d)}g.fill()}),transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending}),
  matS=new T.MeshBasicMaterial({map:kanvasTex(128,128,g=>{g.lineCap='round';[[14,'#17233a'],[7,'#ffcb2e']].forEach(([w,c])=>{g.lineWidth=w;g.strokeStyle=c;[26,44,62].forEach(r=>{g.beginPath();g.arc(112,64,r,PI*.8,PI*1.2);g.stroke()})})}),transparent:true,depthWrite:false,fog:false});
 const lem=(m,n)=>Array.from({length:n},()=>{const q=new T.Mesh(new T.PlaneGeometry(1,1),m.clone());q.visible=false;q.renderOrder=9;sc.add(q);return q}),zz=lem(huruf('Z','#ffffff'),3),hatiN=lem(matH,1)[0],kil=lem(matK,4),suara=lem(matS,1)[0];
 /* butir air & busa */
 const nB=90,mkB=(c,e,o)=>{const m=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshStandardMaterial({color:C(c),emissive:C(e),emissiveIntensity:.5,roughness:.12,transparent:true,opacity:o}),nB);m.frustumCulled=false;sc.add(m);return{m,l:Array.from({length:nB},()=>({h:0})),i:0}},tetes=mkB('#7fd6ff','#3fb8ff',.92),busa=mkB('#ffffff','#e6f7ff',.95),oB=new T.Object3D(),garisB=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:C('#5b8fb8'),side:T.BackSide,transparent:true,opacity:.8}),nB);garisB.frustumCulled=false;sc.add(garisB);
 const lepas=(P,p,v,r,h,gr)=>{const q=P.l[P.i=(P.i+1)%nB];Object.assign(q,{x:p.x,y:p.y,z:p.z,vx:v[0],vy:v[1],vz:v[2],r,h,h0:h,gr})},ac=(a,b)=>a+Math.random()*(b-a);
 const gerakB=(P,d,g2)=>{P.l.forEach((q,i)=>{if(q.h>0){q.h-=d;q.vy-=q.gr*d;q.x+=q.vx*d;q.y+=q.vy*d;q.z+=q.vz*d}const r=q.h>0?q.r*Math.min(1,q.h/q.h0*3):1e-5;oB.position.set(q.x||0,q.h>0?q.y:-9,q.z||0);oB.scale.setScalar(r);oB.updateMatrix();P.m.setMatrixAt(i,oB.matrix);if(g2){oB.scale.setScalar(q.h>0?r+.006:1e-5);oB.updateMatrix();g2.setMatrixAt(i,oB.matrix)}});P.m.instanceMatrix.needsUpdate=true;if(g2)g2.instanceMatrix.needsUpdate=true};
 /* wastafel menghadap pemain: kran di seberang, air jatuh tepat di atas tangan */
 const alir=new T.Mesh(new T.CylinderGeometry(.021,.026,1,12),new T.MeshStandardMaterial({color:C('#8fdcff'),emissive:C('#46bdf5'),emissiveIntensity:.45,roughness:.06,transparent:true,opacity:.9})),alir2=alir.clone();
 prop('keran',g=>{const p='#ffffff',q='#b7c4d6';g.add(taruh(benda(new T.CylinderGeometry(.1,.15,.78,16),'#eef4fa',.016),0,.39,.58),taruh(benda(bulat(.36,.13,.27,26),p,.018),0,.83,.55),taruh(benda(new T.TorusGeometry(.31,.035,10,34),p,.014),0,.9,.55,PI/2),taruh(new T.Mesh(new T.CircleGeometry(.29,30),new T.MeshStandardMaterial({color:C('#a8dcf2'),roughness:.15})),0,.893,.55,-PI/2));g.children[2].scale.set(1,.78,1);g.children[3].scale.set(1,.78,1);
  g.add(taruh(benda(new T.CylinderGeometry(.026,.032,.42,12),q,.012),0,1.1,.82),taruh(benda(new T.TorusGeometry(.145,.025,10,20,PI),q,.012),0,1.31,.675,0,PI/2,0),taruh(benda(new T.CylinderGeometry(.028,.03,.06,12),q,.012),0,1.285,.53),taruh(benda(bulat(.045,.02,.045,12),'#2ec5ff',.01),0,1.0,.88),alir,alir2)});
 const gelas=k=>{if(k.gelas)return k.gelas;const g=new T.Group();g.add(taruh(benda(new T.CylinderGeometry(.055,.045,.15,16),'#ff8fb0',.013),0,-.11,.048,0,0,0),taruh(polos(new T.CylinderGeometry(.047,.047,.004,16),'#8fdcff'),0,-.11,.048));g.children[0].rotation.z=g.children[1].rotation.z=-PI/2;g.children[1].position.x=.074;k.L.t.add(g);return k.gelas=g};
 const busaM=k=>{if(k.busaM)return k.busaM;const g=new T.Group();[[-.045,-.128,.03],[.0,-.142,.034],[.045,-.128,.03],[-.07,-.108,.02],[.072,-.106,.022]].forEach(([x,y,r])=>g.add(taruh(benda(bulat(r,r*.8,r*.7,12),'#ffffff',.008),x,y,.14)));k.kep.add(g);return k.busaM=g};
 /* tali tambang & ayunan */
 const tb=new T.Group(),tbR=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.CylinderGeometry(1,1,1,10),M('#f0b04a')),o=new T.Mesh(new T.CylinderGeometry(1,1,1,10),new T.MeshBasicMaterial({color:C(HITAM),side:T.BackSide}));m.castShadow=true;tb.add(m,o);tbR.push([m,o])}const pita=taruh(benda(new T.BoxGeometry(.09,.2,.02),'#e23b3b',.012),0,0,0),simpul=benda(bulat(.045,.045,.045,12),'#e23b3b',.012);tb.add(pita,simpul);tb.visible=false;sc.add(tb);
 const ruasT=(i,a,b,r=.03)=>{tbR[i].forEach((m,j)=>{const dv=V().subVectors(b,a),l=dv.length();m.visible=l>.001;m.position.copy(a).addScaledVector(dv,.5);m.scale.set(r+j*.012,l,r+j*.012);m.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize())})};
 const ayunP=new T.Group();{const r=[-.27,.27].map(z=>taruh(benda(new T.CylinderGeometry(.013,.013,2.1,8),'#d9a35b',.009),0,-1.05,z));ayunP.add(...r,taruh(benda(new T.BoxGeometry(.3,.05,.66),'#e23b3b',.015),.1,-2.03,0));ayunP.position.set(0,2.55*.96,.1);ayunP.visible=false;sc.add(ayunP)}const ayunT=new T.Group();ayunT.add(taruh(benda(new T.CylinderGeometry(.045,.045,1.9,12),'#1273d6',.018),0,2.47,.1,PI/2),...[-.8,1].flatMap(z=>[-1,1].map(s=>taruh(benda(new T.CylinderGeometry(.045,.05,2.85,12),'#ffcb2e',.018),s*.7,1.25,z,0,0,s*.52))));ayunT.visible=false;sc.add(ayunT);

 /* sebelum adegan dipasang: lawan yang sesuai dengan teknik bertahannya */
 G9.siap=o=>{o=Object.assign({},o);if(o.g==='tangkisatas'&&/^pukul/.test(o.l||''))o.l='pukulatas';if(o.g==='elakbawah'&&o.l)o.l='sabitatas';if(o.g==='elakbawah'&&!o.l)o.l='sabitatas';if(o.g==='tarik'&&!o.l&&!o.h&&!o.p)o.l='tarik';if(/^(suit|hompimpa)$/.test(o.g)&&!o.l)o.l=o.g;if(o.g==='gosokgigi')o.a='sikat';if(o.g==='telepon')o.a='hp';return o};
 G9.atur=()=>{const g=st.g;selimut.visible=g==='tidur';ganjal.visible=g==='elevasi';tb.visible=g==='tarik';ayunP.visible=ayunT.visible=g==='ayunan';zz.concat(kil,[hatiN,suara]).forEach(m=>m.visible=false);tetes.l.concat(busa.l).forEach(q=>q.h=0);Object.values(ORG).forEach(k=>{if(k.gelas)k.gelas.visible=false;if(k.busaM)k.busaM.visible=false});if(g==='gosokgigi'){gelas(utama).visible=true;busaM(utama).visible=true}if(g==='elevasi'){utama.R.p.add(balut);balut.visible=true}else balut.visible=false;if(g==='cuci'){PR.keran.rotation.y=H0.cuci;PR.keran.position.set(0,0,.1);PR.keran.scale.setScalar(utama.skala)}};
 const sprit=(m,p,s,o)=>{m.visible=o>.01;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=o;m.quaternion.copy(cam.quaternion)},gg=k=>n=>k[n].t.localToWorld(V(0,-.11,.048));let aB=0,aT=0;
 G9.gerak=(d,p)=>{const g=st.g,k=utama,T0=(G[g]||{}).T||2,u=(st.t/T0)%1;k.g.updateMatrixWorld(true);if(lain)lain.g.updateMatrixWorld(true);
  if(g==='beban'){const a=gg(k)('R'),b=gg(k)('L');barbel.position.copy(a.add(b).multiplyScalar(.5))}
  if(g==='nadi'){const b=st.t*1.35%1,s=b<.12?b/.12:b<.24?1-(b-.12)/.12*.6:b<.34?.4+(b-.24)/.1*.4:Math.max(0,.8-(b-.34)*2);sprit(hatiN,k.g.localToWorld(k.L.tg.clone().add(V(.2,.2,.14))),.2+.08*s,1)}
  if(g==='tidur'){const h=k.kep.localToWorld(V(0,.1,.2));zz.forEach((z,i)=>{const q=(wT*.32+i/3)%1;sprit(z,V(h.x-.05+q*.42+sin(q*7)*.05,h.y+.18+q*.95,h.z+.1),.13+q*.2,q<.12?q/.12:1-hal((q-.7)/.3))})}
  if(g==='tidur')selimut.scale.y=1+.012*sin(st.t/T0*2*PI-PI/2);
  if(g==='telepon'){const h=k.kep.localToWorld(V(-.42,.1,.05)),q=wT*1.6%1;sprit(suara,V(h.x-.16,h.y+.12,h.z+.1),.26+.07*q,1-hal((q-.55)/.45))}
  if(g==='gosokgigi'){const m=k.kep.localToWorld(V(0,-.12,.17));busaM(k).children.forEach((b,i)=>b.scale.setScalar(.8+.28*sin(wT*7+i*1.9)));aB+=d*16;while(aB>1){aB--;lepas(busa,V(m.x+ac(-.08,.08),m.y+ac(-.03,.02),m.z+.03),[ac(-.16,.16),ac(-.05,.22),ac(.02,.12)],ac(.008,.022),ac(.5,1.1),.35)}kil.forEach((s,i)=>{const q=(wT*.55+i*.27)%1,a=i*1.9+Math.floor(wT*.55+i*.27)*2.3,o=sin(jepit(q*2)*PI);sprit(s,V(m.x+cos(a)*.25,m.y+.02+sin(a)*.15,m.z+.12),.09+.1*o,o);s.rotateZ(wT*.8)})}
  if(g==='cuci'){const inv=PR.keran,w=v=>inv.localToWorld(v),h=k.L.tg.clone().add(k.R.tg).multiplyScalar(.5),ya=Math.max(k.R.tg.y,k.L.tg.y)+.03,kena=Math.abs(h.z+.1-.53)<.09||1;alir.position.set(0,(1.26+ya)/2,.53);alir.scale.set(1+.1*sin(wT*23),1.26-ya,1);const yb=Math.min(k.R.tg.y,k.L.tg.y)-.05;alir2.position.set(.02+.01*sin(wT*9),(yb+.9)/2,.53);alir2.scale.set(1.35+.2*sin(wT*17),Math.max(.01,yb-.9),1.35);
   const basah=u<.24||u>.76?1:.35,sabun=kel(u,.24,.74,.06);aT+=d*95*basah;while(aT>1){aT--;const a=Math.random()*2*PI,s=ac(.15,.55);lepas(tetes,w(V(cos(a)*.03,ya+.01,.53+sin(a)*.03)),[cos(a)*s,ac(.35,1.15),sin(a)*s],ac(.009,.022),ac(.25,.5),4.6);if(Math.random()<.35)lepas(tetes,w(V(ac(-.05,.05),.92,.53+ac(-.05,.05))),[ac(-.3,.3),ac(.3,.7),ac(-.3,.3)],ac(.007,.014),.25,4.6)}
   aB+=d*46*sabun;while(aB>1){aB--;const c=k.g.localToWorld(h.clone().add(V(ac(-.09,.09),ac(-.05,.06),ac(.02,.2))));lepas(busa,c,[ac(-.06,.06),ac(-.03,.1),ac(-.06,.06)],ac(.016,.038),ac(.35,.9),.08)}
   if(u>.9||u<.03)kil.forEach((s,i)=>{const o=sin(jepit(((u+.1)%1)/.13)*PI);sprit(s,k.g.localToWorld(h.clone().add(V([-.16,.17,-.05,.1][i],[.14,.1,.2,-.08][i],.2))),.1+.1*o,o)});else kil.forEach(s=>s.visible=false)}
  if(g==='tarik'&&lain){const A=gg(k),B=gg(lain),a1=A('R'),a2=A('L'),b2=B('L'),b1=B('R');const ek=(p1,s)=>[V(p1.x-s*.26,p1.y-.1,p1.z),V(p1.x-s*.42,.42,p1.z+.02),V(p1.x-s*.5,.04,p1.z+.03),V(p1.x-s*.85,.025,p1.z+.12)],e=ek(a1,1),f=ek(b1,-1);ruasT(0,e[2],e[1]);ruasT(1,e[1],e[0]);ruasT(2,e[0],a1);ruasT(3,a1,a2);ruasT(4,a2,b2);ruasT(5,b2,b1);ruasT(6,b1,f[0]);ruasT(7,f[0],f[1]);ruasT(8,f[1],f[2]);const c=a2.clone().add(b2).multiplyScalar(.5);simpul.position.copy(c);pita.position.copy(c).add(V(0,-.12,.0));pita.rotation.z=sin(wT*5)*.18;if(Math.random()<d*2.5)semprot(k.g.position.x+.3,0,1)}
  if(g==='ayunan'){const a=p.X||0;ayunP.rotation.z=-a}
  gerakB(tetes,d,garisB);gerakB(busa,d)};
 }
 /* potret tokoh tanpa latar (untuk sprite game): nama tokoh, gerak, waktu, arah hadap, ukuran */
 function POTRET(nm,g,t,hadap,w,h,o){o=o||{};const k=ORG[nm],S=2,rt=new T.WebGLRenderTarget(w*S,h*S);rt.texture.encoding=T.sRGBEncoding;const lihat=sc.children.map(c=>[c,c.visible]),bg=sc.background,fg=sc.fog,pos=k.g.position.clone(),rot=k.g.rotation.clone(),ps=k.g.scale.x;
  sc.children.forEach(c=>{if(!c.isLight&&c!==k.g)c.visible=false});k.g.visible=true;k.pegang(null);sc.background=null;sc.fog=null;k.muka(o.muka||'biasa');const p=G[g](t);p.toleh=o.toleh||0;p.kamera=0;p.muka=o.muka||'biasa';p.tr=undefined;k.g.scale.setScalar(k.skala);letak(k,0,0,hadap,p);k.pose(p,0);k.g.updateMatrixWorld(true);
  const c2=new T.PerspectiveCamera(24,w/h,.1,60),lb=o.tinggi||2.5,dz=lb/2/Math.tan(12*PI/180);c2.position.set(0,(o.cy||1.15)+(o.atas||0),dz);c2.lookAt(0,o.cy||1.15,0);const ca=new T.Color(),al=R.getClearAlpha();R.getClearColor(ca);R.setClearColor(0,0);const th=R.shadowMap.enabled;R.setRenderTarget(rt);R.clear();R.render(sc,c2);const b=new Uint8Array(w*S*h*S*4);R.readRenderTargetPixels(rt,0,0,w*S,h*S,b);R.setRenderTarget(null);R.setClearColor(ca,al);rt.dispose();
  const a=document.createElement('canvas');a.width=w*S;a.height=h*S;const q=a.getContext('2d'),im=q.createImageData(w*S,h*S),br=w*S*4;for(let y=0;y<h*S;y++)im.data.set(b.subarray(y*br,(y+1)*br),(h*S-1-y)*br);q.putImageData(im,0,0);const z=document.createElement('canvas');z.width=w;z.height=h;const zc=z.getContext('2d');zc.imageSmoothingQuality='high';zc.drawImage(a,0,0,w,h);
  lihat.forEach(([c,v])=>c.visible=v);sc.background=bg;sc.fog=fg;k.g.position.copy(pos);k.g.rotation.copy(rot);k.g.scale.setScalar(ps);k.muka('biasa');return z}
 const API={dunia:()=>dun,salin(){const c=document.createElement('canvas');c.width=R.domElement.width;c.height=R.domElement.height;tampil();c.getContext('2d').drawImage(R.domElement,0,0);return c},baru:(n,o,u)=>{if(u)[n,'r'+n].forEach(k=>{const x=ORG[k];if(x){sc.remove(x.g);x.g.traverse(q=>{if(q.geometry)q.geometry.dispose()});delete ORG[k]}});if(!ORG[n]){ORG[n]=tokoh(o);siapkan(ORG[n]);RNG[n]={kulit:o.kulit,baju:o.baju,strip:o.strip,celana:o.celana,topi:o.hw||o.topi||o.sepatu,alis:o.alis,skala:o.skala}}},potret:POTRET,ukurGerak,atur,st,langkah,ukur,info:()=>infoR,muka:m=>utama.muka(m),mulai(){if(!jalan){jalan=true;requestAnimationFrame(putar)}},henti(){jalan=false},G,RALI,SOLO,ada:g=>!!(G[g]||RALI[g]||SOLO[g]),R,lompatKe(){st.awal=1;st.pz=0;st.px=st.py=undefined}};
 return API};
