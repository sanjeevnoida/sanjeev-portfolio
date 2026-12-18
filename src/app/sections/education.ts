import { Component } from '@angular/core';
import { EDUCATION } from '../data/portfolio.data';

@Component({
  selector: 'app-education',
  template: `
    <section id="education" class="alt">
      <div class="container">
        <div class="section-head"><span class="eyebrow">Academic background</span><h2>My <span>Education</span></h2></div>
        <div class="list">
          @for (e of edu; track e.school) {
            <article class="card">
              <span class="icon" aria-hidden="true">🎓</span>
              <div>
                <h3>{{ e.school }}</h3>
                <h4>{{ e.degree }}</h4>
                <p>{{ e.place }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .list { max-width: 640px; margin-inline: auto; display: grid; gap: 1rem; }
    article { display: flex; gap: 1.1rem; padding: 1.3rem 1.5rem; align-items: flex-start; }
    .icon { width: 40px; height: 40px; flex: none; display: grid; place-items: center; border-radius: 10px; background: rgba(56,189,248,.1); border: 1px solid rgba(56,189,248,.2); }
    h3 { font-size: .92rem; font-weight: 700; }
    h4 { font-size: .8rem; font-weight: 500; color: var(--accent); margin: .2rem 0; }
    p { font-size: .72rem; color: var(--muted); }
  `,
})
export class Education { protected readonly edu = EDUCATION; }
