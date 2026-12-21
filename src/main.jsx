import { createSignal, onCleanup } from "solid-js";
import { render } from "@solidjs/web";
import { createElement, ArrowUpRight, ArrowDown, ArrowUp, Cloud, Server, Workflow, Terminal, Boxes, Network, Activity, ShieldCheck, GitBranch, Database, Container, Cpu, Layers3, Menu, X, Play, Pause, Mail, Command, Check, ExternalLink } from "lucide";
import serversImage from "./media/servers.js";
import codeImage from "./media/code.js";
import networkImage from "./media/network.js";
import "./style.css";

const github = "https://github.com/kwang0923";
const modes = [
  {name:"Cloud", label:"AWS / ARCHITECTURE", icon:Cloud, title:"확장 가능한 클라우드", description:"네트워크와 컴퓨팅, 스토리지를 연결해 안전한 인프라를 설계합니다.", tags:["VPC","EC2","S3"], color:"#67f9ca"},
  {name:"Delivery", label:"CI/CD / AUTOMATION", icon:Workflow, title:"재현 가능한 배포", description:"코드에서 빌드, 검증, 배포까지 반복 가능한 흐름을 탐구합니다.", tags:["GitHub Actions","CI/CD","Docker"], color:"#ffc075"},
  {name:"Operations", label:"LINUX / OBSERVABILITY", icon:Activity, title:"안정적인 서비스 운영", description:"Linux의 기본부터 모니터링과 장애 분석까지 차근차근 학습합니다.", tags:["Linux","Monitoring","Networking"], color:"#a9e4e8"}
];
const stack = [
  {name:"AWS", detail:"Cloud services", category:"Cloud", icon:Cloud},
  {name:"Networking",detail:"DNS · VPC · TCP/IP",category:"Cloud",icon:Network},
  {name:"Infrastructure as Code",detail:"재현 가능한 인프라",category:"Cloud",icon:Layers3},
  {name:"Git / GitHub",detail:"Version control",category:"Delivery",icon:GitBranch},
  {name:"GitHub Actions",detail:"CI · CD",category:"Delivery",icon:Workflow},
  {name:"Docker",detail:"Container runtime",category:"Delivery",icon:Container},
  {name:"Linux",detail:"OS & shell",category:"Operations",icon:Terminal},
  {name:"Monitoring",detail:"Metrics · Logs",category:"Operations",icon:Activity},
  {name:"Backend",detail:"API & services",category:"Operations",icon:Database},
];
const projects = [
  {id:"01",category:"Cloud",title:"AWS Cloud Architecture",subtitle:"설계 실습",image:serversImage,photo:"Data Servers / Unsplash",photoUrl:"https://unsplash.com/photos/server-racks-in-data-center-klWUhr-wPJ8",icon:Cloud,description:"퍼블릭·프라이빗 서브넷으로 경계를 분리하고 컴퓨팅과 스토리지를 연결하는 AWS 아키텍처 설계 예제입니다.",steps:["Route 53 / DNS","VPC & subnets","EC2 / S3","IAM & security group"],tags:["AWS","VPC","EC2","IAM"]},
  {id:"02",category:"Delivery",title:"Automated Pages Pipeline",subtitle:"이 사이트의 배포 구성",image:codeImage,photo:"Jakub Żerdzicki / Unsplash",photoUrl:"https://unsplash.com/photos/computer-screen-displaying-lines-of-code-n3ba57RKVNs",icon:Workflow,description:"현재 포트폴리오 저장소의 SolidJS + Vite 빌드 결과를 GitHub Actions로 GitHub Pages에 배포하는 파이프라인입니다.",steps:["Git push","npm install / ci","Vite build","Pages artifact / deploy"],tags:["SolidJS","Vite","Actions","Pages"],url:"https://github.com/kwang0923/kwang0923.github.io"},
  {id:"03",category:"Operations",title:"Infrastructure Observability",subtitle:"운영 실습 아이디어",image:networkImage,photo:"Eric Stoynov / Unsplash",photoUrl:"https://unsplash.com/photos/two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo",icon:Activity,description:"서비스의 로그, 리소스 사용량, 네트워크 상태를 함께 관찰하고 문제 원인을 찾아보는 학습용 운영 시나리오입니다.",steps:["Linux metrics","Application logs","Dashboard","Incident review"],tags:["Linux","Metrics","Logs","Networking"]}
];
const principles = [
  {icon:ShieldCheck,title:"기본기부터 탄탄하게",text:"네트워크, 운영체제, Linux가 실제로 어떻게 동작하는지 이해합니다."},
  {icon:Workflow,title:"반복 작업은 자동화로",text:"작은 반복을 줄이고 일관되게 재현할 수 있는 환경을 지향합니다."},
  {icon:Terminal,title:"기록하고 개선하기",text:"잘된 결과보다 문제의 원인과 해결 과정을 기록하고 배웁니다."}
];
const nav = [["about","About"],["focus","Focus"],["work","Lab"],["skills","Stack"],["contact","Contact"]];
function Icon(props) {
  return createElement(props.node, {"aria-hidden":"true",width:props.size||20,height:props.size||20,"stroke-width":"1.7",class:"icon"});
}
function Label(props) {return <div class="section-label"><span></span>{props.children}</div>;}
function Scene(props){
  let host, cleanup, disposed=false;
  const [ready,setReady]=createSignal(false);
  onCleanup(()=>{disposed=true;cleanup?.();});
  function start(el){
    host=el;
    // An actual, independently loaded Three.js scene; static fallback stays visible if WebGL fails.
    import("./scene.js").then(({mountScene})=>{if(!disposed)cleanup=mountScene(host,props.mode,props.motion,setReady);}).catch(()=>setReady(false));
  }
  return <div class="scene-wrap" data-ready={ready() ? "true":"false"}>
    <div class="scene-grid"></div>
    <div class="scene-fallback" aria-hidden="true"><div class="fallback-core"><span></span><i></i><i></i><i></i></div><div class="fallback-rack rack-a"><b></b><b></b><b></b><b></b></div><div class="fallback-rack rack-b"><b></b><b></b><b></b><b></b></div><div class="fallback-rack rack-c"><b></b><b></b><b></b><b></b></div></div>
    <div class="scene-canvas" ref={start} aria-hidden="true"></div>
    <div class="scene-hud hud-top"><span><i class="dot"></i> INFRASTRUCTURE / LAB</span><span>{ready()?"3D LIVE":"STATIC VIEW"}</span></div>
    <div class="scene-hud hud-bottom"><span><Icon node={Cpu} size={15}/> Interactive topology</span><span>{props.motion()?"Pointer responsive":"Motion paused"}</span></div>
    <div class="hud-coord">X 08.00 / Y 06.40 / Z 09.60</div>
  </div>;
}
function App(){
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  const [motion,setMotion]=createSignal(!reduced.matches);
  const [mode,setMode]=createSignal(0);
  const [filter,setFilter]=createSignal("All");
  const [projectFilter,setProjectFilter]=createSignal("All");
  const [selected,setSelected]=createSignal(projects[0]);
  const [active,setActive]=createSignal("top");
  const [menu,setMenu]=createSignal(false);
  const [progress,setProgress]=createSignal(0);
  const [copied,setCopied]=createSignal(false);
  let dialog, copyTimer, observer, sectionObserver;
  const preference=event=>setMotion(!event.matches);
  reduced.addEventListener("change",preference);
  const scroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(1,window.scrollY/max):0);};
  window.addEventListener("scroll",scroll,{passive:true});
  const closeMenu=()=>setMenu(false);
  const key=e=>{if(e.key==="Escape")closeMenu();};
  window.addEventListener("keydown",key);
  queueMicrotask(()=>{
    const targets=[...document.querySelectorAll(".reveal")];
    if("IntersectionObserver" in window){
      observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-view");observer.unobserve(e.target);}}),{threshold:.12});
      targets.forEach(el=>observer.observe(el));
      sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id);}),{rootMargin:"-25% 0px -55% 0px"});
      document.querySelectorAll("main section[id]").forEach(el=>sectionObserver.observe(el));
      document.documentElement.classList.add("reveal-enabled");
    }
    scroll();
  });
  onCleanup(()=>{reduced.removeEventListener("change",preference);window.removeEventListener("scroll",scroll);window.removeEventListener("keydown",key);observer?.disconnect();sectionObserver?.disconnect();clearTimeout(copyTimer);document.documentElement.classList.remove("reveal-enabled");});
  const openProject=p=>{setSelected(p);dialog.showModal();};
  const copyEmail=async()=>{try{await navigator.clipboard.writeText("dev.kwangsoo@gmail.com");setCopied(true);clearTimeout(copyTimer);copyTimer=setTimeout(()=>setCopied(false),2200);}catch{window.location.href="mailto:dev.kwangsoo@gmail.com";}};
  return <div class="app" data-motion={motion()?"on":"off"}>
    <a class="skip-link" href="#main">본문 바로가기</a>
    <div class="scroll-progress" style={{width:(progress()*100)+"%"}}></div>
    <header class="header">
      <div class="shell header-inner">
        <a href="#top" class="brand" aria-label="김광수, 처음으로" onClick={closeMenu}><span class="brand-icon"><Icon node={Boxes} size={24}/></span><span>KWANG<span class="mint">.</span>SOO<small>ENGINEERING PORTFOLIO</small></span></a>
        <nav class="desktop-nav" aria-label="주요 메뉴">{nav.map(([id,label])=><a href={"#"+id} class={active()===id?"current":""} aria-current={active()===id?"location":undefined}>{label}</a>)}</nav>
        <div class="header-actions">
          <button class="icon-btn motion-btn" type="button" onClick={()=>setMotion(v=>!v)} title={motion()?"애니메이션 정지":"애니메이션 재생"} aria-label={motion()?"애니메이션 정지":"애니메이션 재생"} aria-pressed={!motion()}>{motion()?<Icon node={Pause} size={17}/>:<Icon node={Play} size={17}/>}<span>{motion()?"Motion":"Paused"}</span></button>
          <a class="icon-btn github-btn" href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub 프로필 새 창"><Icon node={GitBranch}/></a>
          <button type="button" class="icon-btn mobile-menu-btn" aria-label={menu()?"메뉴 닫기":"메뉴 열기"} aria-expanded={menu()} aria-controls="mobile-nav" onClick={()=>setMenu(v=>!v)}>{menu()?<Icon node={X}/>:<Icon node={Menu}/>}</button>
        </div>
      </div>
      {menu()&&<nav id="mobile-nav" class="mobile-nav shell" aria-label="모바일 메뉴">{nav.map(([id,label])=><a href={"#"+id} onClick={closeMenu}>{label}<Icon node={ArrowUpRight}/></a>)}</nav>}
    </header>

    <main id="main">
      <section class="hero shell" id="top" aria-labelledby="hero-title">
        <div class="hero-text">
          <div class="availability"><span class="dot"></span> JUNIOR ENGINEER <span class="mini-divider"></span> LEARNING IN PUBLIC</div>
          <h1 id="hero-title">BUILD<br/>BEYOND<span class="outline"> THE</span><br/><span class="gradient-text">CODE.</span></h1>
          <p class="hero-subtitle">서비스의 뒤편을 단단하게 만드는 엔지니어.</p>
          <p class="hero-description">안녕하세요, 김광수입니다. 개발 경험을 바탕으로 <strong>AWS Cloud · DevOps · Infrastructure</strong>를 탐구하며, 안정적으로 운영되는 시스템을 고민합니다.</p>
          <div class="hero-buttons"><a href="#work" class="button primary">Explore my lab <Icon node={ArrowUpRight}/></a><a href="#about" class="button ghost">About me <Icon node={ArrowDown}/></a></div>
          <div class="hero-foot"><span><Icon node={Cloud} size={16}/> CLOUD</span><span><Icon node={Workflow} size={16}/> DEVOPS</span><span><Icon node={Server} size={16}/> INFRA</span></div>
        </div>
        <div class="hero-visual" style={{"--scene-accent":modes[mode()].color}}>
          <Scene mode={mode} motion={motion}/>
          <div class="scene-panel">
            <div class="scene-tabs" role="group" aria-label="3D 토폴로지 모드">{modes.map((m,i)=><button type="button" class={mode()===i?"chosen":""} aria-pressed={mode()===i} onClick={()=>setMode(i)}><Icon node={m.icon} size={17}/>{m.name}</button>)}</div>
            <div class="scene-description"><span class="scene-index">0{mode()+1}</span><div><strong>{modes[mode()].title}</strong><p>{modes[mode()].description}</p></div></div>
          </div>
        </div>
      </section>

      <div class="tech-strip" aria-label="관심 기술"><div class="shell tech-strip-inner"><span>MY TOOLKIT</span><div>{[[Cloud,"AWS"],[Terminal,"LINUX"],[GitBranch,"GIT"],[Container,"DOCKER"],[Workflow,"CI/CD"],[Activity,"MONITORING"]].map(([icon,name])=><span><Icon node={icon} size={20}/>{name}</span>)}</div></div></div>
      <section class="section shell reveal" id="about" aria-labelledby="about-title">
        <div class="about-layout">
          <div><Label>ABOUT / WHOAMI</Label><h2 id="about-title">코드 너머의<br/><span class="gradient-text">시스템을 봅니다.</span></h2><p class="lead">“동작하는 서비스”에서 한 걸음 더 나아가, 안정적으로 운영되는 서비스를 고민합니다.</p><p class="muted">백엔드와 서비스 구조를 경험하며 배포 이후의 환경과 운영까지 관심을 넓히고 있습니다. 확실히 아는 것과 배우는 중인 것을 구분하며 하나씩 검증하고 기록합니다.</p><a class="text-link" href={github} target="_blank" rel="noopener noreferrer">View GitHub <Icon node={ArrowUpRight} size={17}/></a></div>
          <div class="terminal glass"><div class="terminal-title"><div class="traffic"><span></span><span></span><span></span></div><span>kwangsoo@portfolio:~</span><Icon node={Terminal} size={18}/></div><div class="terminal-body"><p><span class="prompt">~ $</span> whoami</p><strong>kwangsoo / junior engineer</strong><p><span class="prompt">~ $</span> cat interests.txt</p><div class="terminal-lines"><span>✓ AWS · Cloud Architecture</span><span>✓ Automation · CI/CD</span><span>✓ Linux · Observability</span></div><p><span class="prompt">~ $</span> echo $MINDSET</p><strong class="amber">Learn. Build. Improve.</strong><p class="terminal-cursor"><span class="prompt">~ $</span><span class="cursor"></span></p></div></div>
        </div>
        <div class="principles">{principles.map((p,i)=><article class="glass principle" style={{"--delay":(i*100)+"ms"}}><span class="mini-icon"><Icon node={p.icon}/></span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>
      </section>

      <section class="section section-lined" id="focus" aria-labelledby="focus-title">
        <div class="shell reveal"><div class="section-heading"><div><Label>FOCUS / 3 CORE AREAS</Label><h2 id="focus-title">지금 집중하는 <span class="gradient-text">세 가지.</span></h2></div><p class="muted">클라우드부터 배포, 운영까지.<br/>하나의 서비스를 끝까지 이해하는 여정입니다.</p></div>
        <div class="focus-grid">{modes.map((m,i)=><article class="focus-card glass" style={{"--card-accent":m.color}}><span class="focus-no">0{i+1}</span><span class="large-icon"><Icon node={m.icon} size={35}/></span><div class="focus-sub">{m.label}</div><h3>{m.title}</h3><p>{m.description}</p><div class="tags">{m.tags.map(t=><span>{t}</span>)}</div><button class="text-link" onClick={()=>{setMode(i);document.getElementById("top").scrollIntoView({behavior:motion()?"smooth":"auto"});}}>3D에서 살펴보기 <Icon node={ArrowUpRight} size={16}/></button></article>)}</div>
        </div>
      </section>

      <section class="section shell reveal" id="work" aria-labelledby="work-title">
        <div class="section-heading"><div><Label>SELECTED LAB / PROJECTS</Label><h2 id="work-title">Build. Test. <span class="gradient-text">Learn.</span></h2></div><p class="muted">학습 및 설계 예시, 그리고 이 사이트의 실제 배포 환경.<br/>카드를 선택해 구성과 흐름을 확인하세요.</p></div>
        <div class="filter-bar" role="group" aria-label="프로젝트 분야 필터">{["All","Cloud","Delivery","Operations"].map(t=><button type="button" class={projectFilter()===t?"selected":""} aria-pressed={projectFilter()===t} onClick={()=>setProjectFilter(t)}>{t}</button>)}</div>
        <div class="project-grid">{projects.filter(p=>projectFilter()==="All"||p.category===projectFilter()).map(p=><article class="project glass"><button type="button" class="project-button" onClick={()=>openProject(p)} aria-label={p.title+" 상세 보기"}><div class="project-image"><img src={p.image} alt="" loading="lazy" width="760" height="480"/><span class="project-label"><Icon node={p.icon} size={16}/>{p.category}</span><span class="project-arrow"><Icon node={ArrowUpRight} size={22}/></span></div><div class="project-body"><span class="project-type">{p.subtitle}</span><h3>{p.title}</h3><p>{p.description}</p><div class="tags">{p.tags.map(t=><span>{t}</span>)}</div></div></button></article>)}</div>
      </section>

      <section class="section section-lined" id="skills" aria-labelledby="skills-title">
        <div class="shell reveal"><div class="section-heading"><div><Label>TOOLKIT / ALWAYS LEARNING</Label><h2 id="skills-title">My tech <span class="gradient-text">stack.</span></h2></div><p class="muted">관심 분야와 학습 기술을 정리했습니다.<br/>숙련도나 자격을 인증하는 지표는 아닙니다.</p></div>
        <div class="filter-bar" role="group" aria-label="기술 분류 필터">{["All","Cloud","Delivery","Operations"].map(t=><button type="button" class={filter()===t?"selected":""} aria-pressed={filter()===t} onClick={()=>setFilter(t)}>{t}</button>)}</div>
        <div class="stack-grid">{stack.filter(s=>filter()==="All"||s.category===filter()).map(s=><article class="stack-card glass"><span class="stack-icon"><Icon node={s.icon} size={25}/></span><div><h3>{s.name}</h3><span>{s.detail}</span></div><span class="stack-category">{s.category}</span></article>)}</div>
        </div>
      </section>
      <section class="section shell reveal" id="contact" aria-labelledby="contact-title">
        <div class="contact-panel"><div class="contact-grid"></div><div class="contact-content"><Label>CONTACT / LET'S CONNECT</Label><h2 id="contact-title">Let's build<br/><span class="gradient-text">something better.</span></h2><p>클라우드, 인프라, 백엔드 그리고 더 나은 개발 경험에 관한 이야기를 환영합니다.</p><div class="hero-buttons"><a class="button primary" href="mailto:dev.kwangsoo@gmail.com"><Icon node={Mail}/> 이메일 보내기 <Icon node={ArrowUpRight}/></a><button type="button" class="button ghost" onClick={copyEmail}>{copied()?<Icon node={Check}/>:<Icon node={Command}/>}{copied()?"복사 완료":"이메일 복사"}</button><a class="button ghost" href={github} target="_blank" rel="noopener noreferrer"><Icon node={GitBranch}/> GitHub <Icon node={ArrowUpRight}/></a></div><span class="sr-only" role="status">{copied()?"이메일 주소를 복사했습니다.":""}</span></div><div class="contact-decoration" aria-hidden="true"><span></span><span></span><span></span><Icon node={Network} size={100}/></div></div>
      </section>
    </main>
    <footer class="footer"><div class="shell footer-inner"><span>© {new Date().getFullYear()} Kwangsoo Kim</span><span>Built with SolidJS · Vite · Three.js</span><a href="#top">Back to top <Icon node={ArrowUp} size={15}/></a></div></footer>
    <dialog ref={el=>dialog=el} class="project-dialog" aria-labelledby="dialog-title" onClick={e=>{if(e.target===dialog)dialog.close();}}><div class="dialog-inner"><button class="icon-btn dialog-close" aria-label="닫기" onClick={()=>dialog.close()}><Icon node={X}/></button><div class="dialog-media"><img src={selected().image} alt="" width="760" height="480"/></div><div class="dialog-content"><Label>{selected().category} / {selected().subtitle}</Label><h2 id="dialog-title">{selected().title}</h2><p>{selected().description}</p><h3>구성 흐름</h3><div class="pipeline">{selected().steps.map((step,i)=><div><b>0{i+1}</b><span>{step}</span></div>)}</div><div class="tags">{selected().tags.map(t=><span>{t}</span>)}</div>{selected().url&&<a class="button primary" href={selected().url} target="_blank" rel="noopener noreferrer">Source repository <Icon node={ArrowUpRight}/></a>}<a class="photo-credit" href={selected().photoUrl} target="_blank" rel="noopener noreferrer">Sample visual: {selected().photo} <Icon node={ExternalLink} size={13}/></a></div></div></dialog>
  </div>;
}
render(()=> <App/>,document.getElementById("root"));
