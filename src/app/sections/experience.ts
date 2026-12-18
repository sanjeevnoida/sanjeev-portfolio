import { Component } from '@angular/core';
import { EXPERIENCE } from '../data/portfolio.data';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience">
      <div class="container">
        <div class="section-head"><span class="eyebrow">My journey</span><h2>Work <span>Experience</span></h2></div>
        <div class="timeline">
          @for (j of jobs; track j.company) {
            <div class="item">
              <span class="node"></span>
              <article class="card job">
                <h3>{{ j.company }}</h3>
                <p class="meta">{{ j.meta }}</p>
                @for (r of j.roles; track r.title) {
                  <div class="role">
                    <h4>{{ r.title }}</h4>
                    @if (r.period) { <span class="period">{{ r.period }}</span> }
                    @if (r.description) { <p>{{ r.description }}</p> }
                  </div>
                }
                @if (j.tags) { <div class="tags">@for (t of j.tags; track t) { <span class="tag">{{ t }}</span> }</div> }
              </article>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .timeline { position: relative; max-width: 720px; margin-inline: auto; padding-left: 2.2rem; }
    .timeline::before { content: ''; position: absolute; left: 5px; top: 8px; bottom: 8px; width: 2px; background: linear-gradient(var(--accent), var(--border)); }
    .item { position: relative; margin-bottom: 1.5rem; }
    .node { position: absolute; left: -2.2rem; top: 1.7rem; width: 12px; height: 12px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px rgba(56,189,248,.15); }
    .job { padding: 1.5rem 1.6rem; }
    h3 { font-size: 1.05rem; font-weight: 700; }
    .meta { font-size: .72rem; color: var(--muted); margin: .2rem 0 1.2rem; }
    .role { margin-bottom: 1.1rem; }
    h4 { font-size: .88rem; font-weight: 600; }
    .period { display: block; font-size: .72rem; color: var(--accent); margin: .15rem 0 .35rem; }
    .role p { font-size: .8rem; color: var(--muted); }
  `,
})
export class Experience { protected readonly jobs = EXPERIENCE; }
