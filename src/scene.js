import * as THREE from "three";

export function mountScene(host, readMode, readMotion, onReady) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(43, 1, .1, 80);
  camera.position.set(8, 6.4, 9.6);
  camera.lookAt(0, .55, 0);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    onReady(false);
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.append(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");
  const root = new THREE.Group();
  scene.add(root, new THREE.AmbientLight(0xc4ffec, 1.2));
  const light = new THREE.DirectionalLight(0x6bffe0, 3.4);
  light.position.set(2, 7, 5);
  scene.add(light);
  const rim = new THREE.PointLight(0xffb448, 18, 15);
  rim.position.set(-3, 2, -4);
  scene.add(rim);

  const palette = [0x52ffcb, 0xffbc68, 0x9ae9e5];
  const accent = new THREE.MeshStandardMaterial({ color: palette[0], emissive: palette[0], emissiveIntensity: .72, metalness: .32, roughness: .28 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x102d31, metalness: .7, roughness: .33 });
  const black = new THREE.MeshStandardMaterial({ color: 0x051a20, metalness: .5, roughness: .45 });
  const edge = new THREE.LineBasicMaterial({ color: 0x46ac9c, transparent: true, opacity: .64 });
  const glow = new THREE.MeshBasicMaterial({ color: palette[0], transparent: true, opacity: .9 });
  function box(w,h,d,x,y,z,material=dark,wire=true,parent=root) {
    const geom = new THREE.BoxGeometry(w,h,d);
    const mesh = new THREE.Mesh(geom,material);
    mesh.position.set(x,y,z);
    if(wire) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geom),edge));
    parent.add(mesh);return mesh;
  }
  const grid = new THREE.GridHelper(12, 24, 0x256b64, 0x123a40);
  grid.position.y = -.74; scene.add(grid);
  box(6.2,.22,4.9,0,-.45,0,black);
  box(5.8,.12,4.5,0,-.25,0,dark);
  box(5.9,.04,4.6,0,-.15,0,glow,false);
  const stations = [
    {x:-1.85,z:0.15,h:1.63},{x:.1,z:-1.25,h:2.3},{x:1.8,z:.45,h:1.92}
  ];
  const pulseNodes = [];
  stations.forEach((p,idx)=>{
    const node = new THREE.Group();
    node.position.set(p.x,0,p.z);
    root.add(node);
    box(1.56,.16,1.44,0,0,0,dark,true,node);
    box(1.2,p.h,1,0,p.h/2+.12,0,black,true,node);
    for(let y=.34;y<p.h+.05;y+=.28){
      box(1.08,.16,.06,0,y,.53,dark,false,node);
      box(.17,.045,.012,-.32,y,.57,glow,false,node);
      box(.4,.03,.01,.16,y,.57,accent,false,node);
    }
    box(1.32,.07,1.12,0,p.h+.13,0,accent,true,node);
    const marker = new THREE.Mesh(new THREE.OctahedronGeometry(.2),accent);
    marker.position.set(0,p.h+.53,0); node.add(marker);
    pulseNodes.push({marker,height:p.h+.53,phase:idx*1.4});
  });
  const core = new THREE.Group();core.position.set(0,.58,1.18);root.add(core);
  const diamond = new THREE.Mesh(new THREE.IcosahedronGeometry(.56,1), new THREE.MeshStandardMaterial({ color:0x0a534f, emissive:0x0a7d6c, emissiveIntensity:.6, metalness:.6,roughness:.22, flatShading:true }));
  core.add(diamond);
  const diamondWire = new THREE.LineSegments(new THREE.EdgesGeometry(diamond.geometry),new THREE.LineBasicMaterial({color:palette[0],transparent:true,opacity:.9}));core.add(diamondWire);
  const rings = [0.78,1.05,1.35].map((r,i)=>{
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r,.012,8,100),new THREE.MeshBasicMaterial({color: i===1?0xffb85b:palette[0],transparent:true,opacity:i===2?.25:.72}));ring.rotation.x=Math.PI/2;ring.position.y=-.47+i*.11; core.add(ring);return ring;
  });

  const paths = stations.map(p=>{
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0,.16,1.18),new THREE.Vector3(p.x*.66,.17,.4),new THREE.Vector3(p.x,.18,p.z)]);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)),new THREE.LineBasicMaterial({color:palette[0],transparent:true,opacity:.75}));
    root.add(line);
    const packet = new THREE.Mesh(new THREE.SphereGeometry(.065,10,8),glow);root.add(packet);
    return {curve,packet,line};
  });
  // A subtle outer constellation makes the cluster read as a network.
  const positions = []; let seed = 19;
  const rand=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
  for(let i=0;i<175;i++){const a=rand()*Math.PI*2,r=3.65+rand()*2.5;positions.push(Math.cos(a)*r,(rand()-.3)*4,Math.sin(a)*r);}
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  const stars = new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0x7de9d6,size:.038,transparent:true,opacity:.5}));
  scene.add(stars);
  const target={x:0,y:0};let motionX=0,motionY=0,frame=0,visible=true,disposed=false,contextLost=false,last=0,elapsed=0,mode=-1,dirty=true,wasMoving=true;
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;}};
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;dirty=true;});io.observe(host);
  const pointer=e=>{const r=host.getBoundingClientRect();target.x=(e.clientX-r.left)/r.width-.5;target.y=(e.clientY-r.top)/r.height-.5;};
  const reset=()=>{target.x=0;target.y=0;};
  const lost=e=>{e.preventDefault();contextLost=true;onReady(false);};
  host.addEventListener("pointermove",pointer);host.addEventListener("pointerleave",reset);
  renderer.domElement.addEventListener("webglcontextlost",lost);
  function draw(now){
    if(disposed||contextLost)return;
    frame=requestAnimationFrame(draw);
    if(!visible||document.hidden){last=now;return;}
    const moving=readMotion();
    const nextMode=readMode();
    if(nextMode!==mode){dirty=true;mode=nextMode;accent.color.setHex(palette[mode]);accent.emissive.setHex(palette[mode]);glow.color.setHex(palette[mode]);diamondWire.material.color.setHex(palette[mode]);paths.forEach(p=>p.line.material.color.setHex(palette[mode]));}
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    if(!moving&&!wasMoving&&!dirty)return;wasMoving=moving;dirty=false;
    if(moving){elapsed+=dt;motionX+=(target.x-motionX)*.045;motionY+=(target.y-motionY)*.045;}
    else {motionX=0;motionY=0;}
    root.rotation.y=moving?Math.sin(elapsed*.24)*.14+motionX*.28:0;
    camera.position.set(8+motionX*1.6,6.4-motionY*1.2,9.6);camera.lookAt(0,.55,0);
    diamond.rotation.set(elapsed*.37,elapsed*.62,elapsed*.13);diamondWire.rotation.copy(diamond.rotation);
    pulseNodes.forEach((n,i)=>{n.marker.position.y=n.height+Math.sin(elapsed*2+n.phase)*.10;n.marker.rotation.y=elapsed*.75;n.marker.scale.setScalar(i===mode?1.4:1);});
    paths.forEach((p,i)=>p.packet.position.copy(p.curve.getPoint((elapsed*(.35+i*.05)+i*.29)%1)));
    stars.rotation.y=elapsed*.024;
    renderer.render(scene,camera);
  }
  frame=requestAnimationFrame(draw);onReady(true);
  return ()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();io.disconnect();host.removeEventListener("pointermove",pointer);host.removeEventListener("pointerleave",reset);renderer.domElement.removeEventListener("webglcontextlost",lost);const geometries=new Set(),materials=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material);});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();};
}
