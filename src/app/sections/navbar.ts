import { Component, signal } from '@angular/core';
import { NAV_LINKS } from '../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  template: `
    <header class="nav">
      <div class="inner">
        <a href="#home" class="logo">Sanjeev Kumar<span>.</span></a>
        <button class="burger" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>
        <nav [class.open]="open()">
          <ul>
            @for (l of links; track l.href) {
              <li><a [href]="l.href" (click)="open.set(false)">{{ l.label }}</a></li>
            }
          </ul>
          <a href="#contact" class="btn btn-primary hire" (click)="open.set(false)">Hire Me</a>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .nav { position: fixed; inset: 0 0 auto 0; z-index: 50; background: rgba(10,17,32,.85); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border); }
    .inner { width: min(1200px, 100% - 3rem); margin-inline: auto; height: 56px; display: flex; align-items: center; justify-content: space-between; }
    .logo { font-weight: 800; font-size: 1.15rem; letter-spacing: -.02em; }
    .logo span { color: var(--accent); }
    nav { display: flex; align-items: center; gap: 2rem; }
    nav ul { display: flex; gap: 1.6rem; }
    nav li a { font-size: .78rem; color: #c3cfe3; transition: color .2s; }
    nav li a:hover { color: var(--accent); }
    .hire { padding: .45rem 1rem; font-size: .78rem; }
    .burger { display: none; background: none; border: 0; padding: .5rem; cursor: pointer; }
    .burger span { display: block; width: 22px; height: 2px; background: var(--text); margin: 5px 0; }
    @media (max-width: 900px) {
      .burger { display: block; }
      nav { position: absolute; top: 56px; left: 0; right: 0; flex-direction: column; align-items: flex-start; padding: 1.2rem 1.5rem 1.6rem; background: var(--bg); border-bottom: 1px solid var(--border); display: none; gap: 1.2rem; }
      nav.open { display: flex; }
      nav ul { flex-direction: column; gap: 1rem; }
      nav li a { font-size: .95rem; }
    }
  `,
})
export class Navbar {
  protected readonly links = NAV_LINKS;
  protected readonly open = signal(false);
}
