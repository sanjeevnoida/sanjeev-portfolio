import { Component } from '@angular/core';
import { FOOTER_LINKS, PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="container top">
        <div class="brand">
          <a href="#home" class="logo">Sanjeev Kumar<span>.</span></a>
          <strong>{{ p.role }}</strong>
          <p>Building scalable backend systems, high-performance APIs and reliable enterprise applications.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div class="cols">
            <ul>@for (l of links.col1; track l.href) { <li><a [href]="l.href">{{ l.label }}</a></li> }</ul>
            <ul>@for (l of links.col2; track l.href) { <li><a [href]="l.href">{{ l.label }}</a></li> }</ul>
          </div>
        </div>
        <div>
          <h4>Connect With Me</h4>
          <ul>
            <li><a [href]="p.linkedin" target="_blank" rel="noopener">LinkedIn ↗</a></li>
            <li><a [href]="p.github" target="_blank" rel="noopener">GitHub ↗</a></li>
            <li><a [href]="p.email">Email ↗</a></li>
          </ul>
        </div>
      </div>
      <div class="container bottom">
        <span>© {{ year }} Sanjeev Kumar. All rights reserved.</span>
        <a href="#home">Back to Top ↑</a>
      </div>
    </footer>
  `,
  styles: `
    footer { border-top: 1px solid var(--border); background: #080e1b; padding: 3rem 0 1.5rem; }
    .top { display: grid; grid-template-columns: 1.6fr 1.2fr 1fr; gap: 2rem; padding-bottom: 2rem; border-bottom: 1px solid var(--border); }
    .logo { font-weight: 800; font-size: 1.25rem; display: block; margin-bottom: .4rem; }
    .logo span { color: var(--accent); }
    .brand strong { display: block; font-size: .8rem; color: var(--accent); margin-bottom: .5rem; }
    .brand p { font-size: .75rem; color: var(--muted); max-width: 32ch; }
    h4 { font-size: .85rem; margin-bottom: .8rem; }
    .cols { display: flex; gap: 2.5rem; }
    li { margin-bottom: .45rem; } li a { font-size: .76rem; color: var(--muted); transition: color .2s; }
    li a:hover { color: var(--accent); }
    .bottom { display: flex; justify-content: space-between; padding-top: 1.2rem; font-size: .7rem; color: #5f7396; }
    .bottom a:hover { color: var(--accent); }
    @media (max-width: 760px) { .top { grid-template-columns: 1fr; } .bottom { flex-direction: column; gap: .5rem; } }
  `,
})
export class Footer {
  protected readonly p = PROFILE;
  protected readonly links = FOOTER_LINKS;
  protected readonly year = new Date().getFullYear();
}
