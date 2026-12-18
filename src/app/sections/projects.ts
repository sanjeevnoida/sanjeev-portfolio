import { Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio.data';

@Component({
  selector: 'app-projects',
  template: `
    <section id="projects" class="alt">
      <div class="container">
        <div class="section-head"><span class="eyebrow">What I've worked on</span><h2>Featured <span>Projects</span></h2></div>
        <div class="grid">
          @for (p of projects; track p.no) {
            <article class="card project">
              <span class="no">{{ p.no }}</span>
              <h3>{{ p.title }}</h3>
              <p class="sub">{{ p.subtitle }}</p>
              <span class="badge">{{ p.badge }}</span>
              <p class="desc">{{ p.description }}</p>
              <h4>{{ p.listTitle }}</h4>
              <ul>@for (i of p.items; track i) { <li>{{ i }}</li> }</ul>
              <div class="tags">@for (t of p.tags; track t) { <span class="tag">{{ t }}</span> }</div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.4rem; max-width: 960px; margin-inline: auto; }
    .project { padding: 1.6rem; display: flex; flex-direction: column; background: linear-gradient(160deg, var(--card-2), var(--card)); }
    .no { font: .72rem var(--mono); color: var(--accent); margin-bottom: .4rem; }
    h3 { font-size: 1.05rem; font-weight: 700; }
    .sub { font-size: .72rem; color: var(--muted); margin: .15rem 0 .9rem; }
    .badge { align-self: flex-start; font-size: .6rem; letter-spacing: .12em; text-transform: uppercase; font-weight: 600; color: var(--accent); background: rgba(56,189,248,.1); border: 1px solid rgba(56,189,248,.25); padding: .2rem .6rem; border-radius: 4px; margin-bottom: .9rem; }
    .desc { font-size: .8rem; color: #b3c2da; margin-bottom: 1rem; }
    h4 { font-size: .78rem; font-weight: 700; margin-bottom: .5rem; }
    ul { margin-bottom: 1.2rem; flex: 1; }
    li { position: relative; padding-left: 1rem; font-size: .76rem; color: var(--muted); margin-bottom: .3rem; }
    li::before { content: '•'; position: absolute; left: 0; color: var(--accent); }
    .tag { font-size: .65rem; }
    @media (max-width: 760px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class Projects { protected readonly projects = PROJECTS; }
