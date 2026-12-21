import { render } from "solid-js/web";
import "./style.css";

function App() {
  return (
    <>
        <a class="skip-link" href="#main">본문으로 바로가기</a>
        <header class="site-header">
          <div class="container header-inner">
            <a class="brand" href="#top" aria-label="김광수 포트폴리오, 맨 위로">KWANG<span class="brand-mark">.</span>SOO</a>
            <nav class="site-nav" aria-label="주요 메뉴">
              <a href="#about">소개</a>
              <a href="#focus">관심 분야</a>
              <a href="#skills">기술</a>
              <a href="#contact">연락하기</a>
            </nav>
          </div>
        </header>
        <main id="main">
          <section class="hero" id="top" aria-labelledby="hero-title">
            <div class="container hero-grid">
              <div>
                <span class="eyebrow"><span class="status-dot" aria-hidden="true"></span> JUNIOR ENGINEER · LEARNING IN PUBLIC</span>
                <h1 id="hero-title">서비스의 뒤편을<br /><span class="accent">단단하게 만드는</span><br />엔지니어.</h1>
                <p class="hero-copy">안녕하세요, 김광수입니다. 개발 경험을 바탕으로 <strong>AWS 클라우드 · DevOps · 인프라 엔지니어</strong>를 목표로 성장하고 있습니다. 작은 자동화부터 안정적인 운영까지, 왜 이렇게 동작하는지 이해하고 개선하는 일을 좋아합니다.</p>
                <div class="actions">
                  <a class="action action-primary" href="#focus">관심 분야 살펴보기 <span aria-hidden="true"> ↗</span></a>
                  <a class="action" href="https://github.com/kwang0923" target="_blank" rel="noopener noreferrer" aria-label="김광수 GitHub 프로필, 새 탭에서 열기">GitHub 프로필 <span aria-hidden="true"> ↗</span></a>
                </div>
              </div>
              <div class="terminal" role="img" aria-label="클라우드 엔지니어를 지향하는 김광수의 관심 분야를 표현한 터미널 스타일 카드">
                <div class="terminal-top" aria-hidden="true"><i></i><i></i><i></i><span class="terminal-label">about-me.sh</span></div>
                <p><span class="prompt">$</span> whoami<br /><span class="value">kwangsoo / junior engineer</span></p>
                <p><span class="prompt">$</span> cat interests.txt<br /><span class="comment">AWS · Cloud Architecture</span><br /><span class="comment">Automation · CI/CD</span><br /><span class="comment">Linux · Observability</span></p>
                <p><span class="prompt">$</span> echo $MINDSET<br /><span class="value">Learn. Build. Improve.</span></p>
              </div>
            </div>
          </section>
          <section class="section section-muted" id="about" aria-labelledby="about-title">
            <div class="container">
              <div class="section-head"><p class="section-kicker">01 / About</p><h2 id="about-title">코드 너머의 시스템을 봅니다.</h2></div>
              <div class="about-grid">
                <div>
                  <p class="about-lead">“동작하는 서비스”에서 한 걸음 더 나아가, <span class="accent">안정적으로 운영되는 서비스</span>를 고민합니다.</p>
                  <p class="about-body">개발 초기 커리어에서 백엔드와 서비스 구조를 경험하며, 배포 이후의 환경과 운영에도 관심을 넓히고 있습니다. 확실히 아는 것과 배우는 중인 것을 구분하며 하나씩 검증하고 기록합니다.</p>
                </div>
                <div class="principles" aria-label="업무에 임하는 태도">
                  <div class="principle"><div><strong>기본기부터 탄탄하게</strong><p>네트워크, 운영체제, Linux의 원리를 이해하려고 합니다.</p></div></div>
                  <div class="principle"><div><strong>반복 작업은 자동화로</strong><p>재현 가능한 배포와 일관된 환경을 지향합니다.</p></div></div>
                  <div class="principle"><div><strong>기록하고 개선하기</strong><p>문제의 원인과 해결 과정을 남기고 다음에 반영합니다.</p></div></div>
                </div>
              </div>
            </div>
          </section>
          <section class="section" id="focus" aria-labelledby="focus-title">
            <div class="container">
              <div class="section-head"><p class="section-kicker">02 / Focus</p><h2 id="focus-title">지금 집중하는 세 가지.</h2><p class="section-description">실무에서 필요한 역량을 차근차근 쌓아가고 싶은 분야입니다. 아래 항목은 전문 경력이나 자격 보유를 뜻하지 않습니다.</p></div>
              <div class="cards">
                <article class="z-card focus-card"><p class="card-number">01 — CLOUD</p><h3 class="z-card-title">AWS & Architecture</h3><p>컴퓨팅, 네트워크, 스토리지, 권한 관리의 기본을 익히며 확장 가능하고 안전한 구조를 이해합니다.</p></article>
                <article class="z-card focus-card"><p class="card-number">02 — DEVOPS</p><h3 class="z-card-title">CI/CD & Automation</h3><p>빌드부터 테스트, 배포까지 반복 가능한 파이프라인과 자동화에 관심이 있습니다.</p></article>
                <article class="z-card focus-card"><p class="card-number">03 — INFRA</p><h3 class="z-card-title">Infrastructure & Operations</h3><p>Linux, 컨테이너, 모니터링을 바탕으로 장애에 대응하고 안정성을 높이는 방법을 배웁니다.</p></article>
              </div>
            </div>
          </section>
          <section class="section section-muted" id="skills" aria-labelledby="skills-title">
            <div class="container skills-layout">
              <div><p class="section-kicker">03 / Toolkit</p><h2 id="skills-title">배우고 탐구하는 기술.</h2><p class="section-description">사용 경험이나 숙련도를 과장하지 않고, 현재 관심 있는 기술 키워드를 정리했습니다.</p></div>
              <div>
                <div class="skill-box"><h3 class="z-card-title">Cloud & Infrastructure</h3><div class="tags" aria-label="클라우드 및 인프라 기술"><span class="tag">AWS</span><span class="tag">Linux</span><span class="tag">Networking</span><span class="tag">Docker</span><span class="tag">Infrastructure as Code</span></div></div>
                <div class="skill-box"><h3 class="z-card-title">Delivery & Engineering</h3><div class="tags" aria-label="개발 및 배포 기술"><span class="tag">Git / GitHub</span><span class="tag">CI/CD</span><span class="tag">Backend</span><span class="tag">Monitoring</span><span class="tag">Automation</span></div></div>
                <div class="note"><strong>성장 중인 엔지니어</strong><p>기술 목록은 자격증이나 숙련도 인증이 아닌 학습과 관심의 방향을 보여줍니다. 실제 코드는 GitHub에서 확인해 주세요.</p></div>
              </div>
            </div>
          </section>
          <section class="section contact" id="contact" aria-labelledby="contact-title">
            <div class="container">
              <p class="section-kicker">04 / Contact</p><h2 id="contact-title">함께 배우고, 만들어가고 싶습니다.</h2>
              <p class="section-description">클라우드, 인프라, 백엔드 그리고 더 나은 개발 경험에 관한 이야기를 환영합니다.</p>
              <div class="contact-links">
                <a class="action action-primary" href="mailto:dev.kwangsoo@gmail.com" aria-label="김광수에게 이메일 보내기">이메일 보내기 <span aria-hidden="true"> ↗</span></a>
                <a class="action" href="https://github.com/kwang0923" target="_blank" rel="noopener noreferrer" aria-label="김광수 GitHub 프로필, 새 탭에서 열기">GitHub 보기 <span aria-hidden="true"> ↗</span></a>
              </div>
            </div>
          </section>
        </main>
        <footer class="site-footer"><div class="container footer-inner"><span>© {new Date().getFullYear()} Kwangsoo Kim. Built with curiosity.</span><a href="#top">맨 위로 ↑</a></div></footer>
    </>
  );
}

render(() => <App />, document.getElementById("root"));
