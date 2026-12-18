import { Component } from '@angular/core';
import { SKILLS } from '../data/portfolio.data';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills" class="alt">
      <div class="container">
        <div class="section-head"><span class="eyebrow">My technical expertise</span><h2>Technical <span>Skills</span></h2></div>
        <div class="grid">
          @for (g of skills; track g.title) {
            <article class="card group">
              <h3>{{ g.title }}</h3>
              <div class="tags">@for (i of g.items; track i) { <span class="tag">{{ i }}</span> }</div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.2rem; max-width: 960px; margin-inline: auto; }
    .group { padding: 1.5rem; }
    h3 { font-size: .9rem; font-weight: 700; margin-bottom: 1rem; }
    @media (max-width: 760px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class Skills { protected readonly skills = SKILLS; }
