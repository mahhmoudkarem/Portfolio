import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { profile, skillGroups, experience, education, certifications, languages, projects, Project } from './data';

@Component({
  selector: 'mk-root', standalone: true, imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  readonly profile = profile; readonly skillGroups = skillGroups; readonly experience = experience;
  readonly education = education; readonly certifications = certifications; readonly languages = languages; readonly projects = projects;
  menuOpen = signal(false); dark = signal(true); active = signal('home'); selected = signal<Project | null>(null); sent = signal(false);
  contact = { name: '', email: '', subject: '', message: '' };
  private sectionIds = ['home','about','skills','experience','projects','education','contact'];

  constructor() {
    let saved: string | null = null;
    try { saved = localStorage.getItem('mk-theme'); } catch { /* storage unavailable */ }
    this.dark.set(saved !== 'light');
    document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light';
  }

  toggleMenu() { this.menuOpen.update(v => !v); }
  toggleTheme() { this.dark.update(v => !v); try { localStorage.setItem('mk-theme', this.dark() ? 'dark' : 'light'); } catch { /* storage unavailable */ } document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light'; }
  scrollTo(id: string) { this.menuOpen.set(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  openProject(p: Project) { this.selected.set(p); document.body.style.overflow = 'hidden'; }
  closeProject() { this.selected.set(null); document.body.style.overflow = ''; }
  submitContact() { this.sent.set(true); this.contact = { name: '', email: '', subject: '', message: '' }; setTimeout(() => this.sent.set(false), 4500); }
  @HostListener('window:scroll') onScroll() {
    const pos = window.scrollY + 180;
    for (const id of this.sectionIds) { const el = document.getElementById(id); if (el && el.offsetTop <= pos && el.offsetTop + el.offsetHeight > pos) { this.active.set(id); break; } }
  }
  @HostListener('document:keydown.escape') onEscape() { if (this.selected()) this.closeProject(); }
}
