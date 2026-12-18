import { Component } from '@angular/core';
import { ACHIEVEMENTS, ACHIEVEMENT_FEATURED } from '../data/portfolio.data';

@Component({
  selector: 'app-achievements',
  template: `
    <section id="achievements">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Measurable impact</span>
          <h2>Performance <span>Achievements</span></h2>
          <p>Real-world backend optimization, scalable processing and architecture improvements.</p>
        </div>
        <div class="wrap">
          <article class="card featured">
            <h3><b>{{ f.from }}</b> → <em>{{ f.to }}</em></h3>
            <h4>{{ f.title }}</h4>
            <p>{{ f.description }}</p>
            <div class="tags">@for (t of f.tags; track t) { <span class="tag">{{ t }}</span> }</div>
          </article>
          <div class="grid">
            @for (a of items; track a.title) {
              <article class="card">
                <h3><b>{{ a.from }}</b> → <em>{{ a.to }}</em></h3>
                <h4>{{ a.title }}</h4>
                <p>{{ a.description }}</p>
                <div class="tags">@for (t of a.tags; track t) { <span class="tag">{{ t }}</span> }</div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .wrap { max-width: 960px; margin-inline: auto; display: grid; gap: 1.2rem; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.2rem; }
    article { padding: 1.5rem 1.6rem; }
    .featured { border-color: rgba(56,189,248,.35); background: linear-gradient(160deg, #0f2342, var(--card)); }
    h3 { font-size: 1.35rem; font-weight: 800; letter-spacing: -.01em; margin-bottom: .3rem; }
    h3 b { font-weight: 800; } h3 em { font-style: normal; color: var(--accent); }
    h4 { font-size: .85rem; font-weight: 600; margin-bottom: .6rem; }
    p { font-size: .78rem; color: var(--muted); margin-bottom: 1rem; }
    .tag { font-size: .65rem; }
    @media (max-width: 760px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class Achievements {
  protected readonly f = ACHIEVEMENT_FEATURED;
  protected readonly items = ACHIEVEMENTS;
}
