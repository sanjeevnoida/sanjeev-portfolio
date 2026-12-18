import { Component } from '@angular/core';
import { ABOUT } from '../data/portfolio.data';

@Component({
  selector: 'app-about',
  template: `
    <section id="about">
      <div class="container">
        <div class="section-head"><span class="eyebrow">Get to know me</span><h2>About <span>Me</span></h2></div>
        <div class="grid">
          <div class="text">
            <span class="who">WHO I AM</span>
            <h3>{{ a.heading }}</h3>
            @for (p of a.paragraphs; track p) { <p>{{ p }}</p> }
          </div>
          <div class="stats">
            @for (s of a.stats; track s.label) {
              <div class="card stat"><strong>{{ s.value }}</strong><span>{{ s.label }}</span></div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem; align-items: center; }
    .who { font-size: .68rem; letter-spacing: .25em; color: var(--accent); font-weight: 600; }
    h3 { font-size: 1.6rem; font-weight: 800; letter-spacing: -.02em; line-height: 1.3; margin: .6rem 0 1.2rem; max-width: 22ch; }
    .text p { color: var(--muted); font-size: .88rem; margin-bottom: .9rem; max-width: 60ch; }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .stat { padding: 1.3rem 1.2rem; display: flex; flex-direction: column; gap: .2rem; }
    .stat strong { color: var(--accent); font-size: 1.25rem; font-weight: 700; }
    .stat span { font-size: .72rem; color: var(--muted); }
    @media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class About { protected readonly a = ABOUT; }
