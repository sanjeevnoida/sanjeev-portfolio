import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-contact',
  template: `
    <section id="contact">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Let's connect</span>
          <h2>Get In <span>Touch</span></h2>
          <p>Have an opportunity or want to discuss technology? Feel free to connect with me.</p>
        </div>
        <div class="grid">
          @for (c of cards; track c.title) {
            <a class="card contact" [href]="c.href" [attr.target]="c.external ? '_blank' : null" rel="noopener">
              <span class="ico">{{ c.ico }}</span>
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
              <span class="go">{{ c.cta }} →</span>
            </a>
          }
        </div>
        <div class="card cta">
          <h3>Interested in my profile?</h3>
          <p>Download my resume to explore my experience and skills.</p>
          <a class="btn btn-primary" [href]="p.resume" download>Download Resume ↓</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem; max-width: 880px; margin: 0 auto 2.5rem; }
    .contact { padding: 1.6rem 1rem; text-align: center; transition: border-color .2s; display: block; }
    .contact:hover { border-color: var(--accent); }
    .ico { display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; font: 700 .8rem var(--mono); color: var(--accent); background: rgba(56,189,248,.1); border: 1px solid rgba(56,189,248,.2); margin-bottom: .8rem; }
    h3 { font-size: .95rem; font-weight: 700; }
    .contact p { font-size: .72rem; color: var(--muted); margin: .2rem 0 .8rem; }
    .go { font-size: .75rem; color: var(--accent); font-weight: 600; }
    .cta { max-width: 520px; margin-inline: auto; padding: 1.8rem; text-align: center; }
    .cta p { font-size: .78rem; color: var(--muted); margin: .3rem 0 1.2rem; }
    @media (max-width: 760px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class Contact {
  protected readonly p = PROFILE;
  protected readonly cards = [
    { ico: '✉', title: 'Email', text: "Let's discuss opportunities", cta: 'Send Email', href: PROFILE.email, external: false },
    { ico: 'in', title: 'LinkedIn', text: 'Connect with me professionally', cta: 'Visit LinkedIn', href: PROFILE.linkedin, external: true },
    { ico: 'GH', title: 'GitHub', text: 'Explore my development projects', cta: 'Visit GitHub', href: PROFILE.github, external: true },
  ];
}
