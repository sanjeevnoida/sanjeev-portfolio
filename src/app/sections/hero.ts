import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-hero',
  template: `
    <section id="home" class="hero">
      <div class="container panel">
        <div class="copy">
          <span class="hello">HELLO, I'M</span>
          <h1>{{ p.name }}<span class="dot">.</span></h1>
          <p class="role">{{ p.role }}</p>
          <span class="badge"><i></i> Open to New Opportunities</span>
          <p class="intro">{{ p.intro }}</p>
          <div class="actions">
            <a href="#projects" class="btn btn-primary">View My Work →</a>
            <a href="#contact" class="btn btn-ghost">Contact Me</a>
          </div>
          <div class="links">
            <a [href]="p.linkedin" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a [href]="p.github" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
          <div class="tags">
            @for (c of p.heroChips; track c) { <span class="tag">{{ c }}</span> }
          </div>
          <p class="focus">{{ p.focusLine }}</p>
        </div>

        <div class="code" aria-hidden="true">
          <div class="bar"><i></i><i></i><i></i><span>developer.cs</span></div>
<pre><span class="k">public class</span> <span class="t">Developer</span>
{{ '{' }}
    <span class="k">public string</span> Name = <span class="s">"Sanjeev Kumar"</span>;
    <span class="k">public string</span> Role = <span class="s">".NET Backend Developer"</span>;
    <span class="k">public int</span> Experience = <span class="n">7</span>;
{{ '}' }}</pre>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero { padding: 8rem 0 4rem; }
    .panel { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem; align-items: center; padding: 3rem; border-radius: 16px; background: linear-gradient(135deg, #0d1a33, #0a1325 70%); border: 1px solid rgba(27,44,77,.5); }
    .hello { font-size: .72rem; letter-spacing: .3em; color: var(--accent); font-weight: 600; }
    h1 { font-size: clamp(2.6rem, 6vw, 3.6rem); font-weight: 800; letter-spacing: -.03em; line-height: 1.1; margin: .5rem 0; }
    .dot { color: var(--accent); }
    .role { color: #c3cfe3; font-size: 1rem; font-weight: 500; margin-bottom: 1rem; }
    .badge { display: inline-flex; align-items: center; gap: .5rem; font-size: .72rem; padding: .3rem .8rem; border: 1px solid var(--border); border-radius: 999px; background: rgba(15,27,51,.8); color: #c3cfe3; margin-bottom: 1.2rem; }
    .badge i { width: 7px; height: 7px; border-radius: 50%; background: var(--green); box-shadow: 0 0 8px var(--green); }
    .intro { color: var(--muted); font-size: .92rem; max-width: 56ch; margin-bottom: 1.5rem; }
    .actions { display: flex; gap: .8rem; flex-wrap: wrap; margin-bottom: 1.4rem; }
    .links { display: flex; gap: 1.2rem; font-size: .8rem; color: #c3cfe3; margin-bottom: 1.4rem; }
    .links a:hover { color: var(--accent); }
    .tags { margin-bottom: 1.4rem; }
    .focus { font-size: .78rem; color: #5f7396; }
    .code { background: #0b1426; border: 1px solid var(--border); border-radius: 10px; box-shadow: 0 20px 50px rgba(0,0,0,.35); overflow: hidden; }
    .bar { display: flex; align-items: center; gap: .4rem; padding: .7rem 1rem; border-bottom: 1px solid var(--border); font: .72rem var(--mono); color: var(--muted); }
    .bar i { width: 9px; height: 9px; border-radius: 50%; background: #3a4d73; }
    .bar span { margin-left: .6rem; }
    pre { margin: 0; padding: 1.2rem; font: .78rem/1.8 var(--mono); color: #cdd9ee; overflow-x: auto; }
    .k { color: #c792ea; } .t { color: var(--accent); } .s { color: #a5d6a7; } .n { color: #f78c6c; }
    @media (max-width: 900px) { .panel { grid-template-columns: 1fr; padding: 2rem 1.4rem; } }
  `,
})
export class Hero { protected readonly p = PROFILE; }
