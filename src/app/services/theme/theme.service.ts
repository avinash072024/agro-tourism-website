import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Constants } from '../../models/constants';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.applyInitialTheme();
  }

  setTheme(theme: 'light' | 'dark') {
    if (!this.isBrowser) return;
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem(Constants.THEME_KEY, theme);
  }

  getTheme(): 'light' | 'dark' {
    if (!this.isBrowser) return 'light';
    return (localStorage.getItem(Constants.THEME_KEY) as 'light' | 'dark') || 'light';
  }

  setSkin(color: string) {
    if (!this.isBrowser) return;
    document.documentElement.setAttribute('data-skin', color);
    localStorage.setItem(Constants.SKIN_KEY, color);
  }

  getSkin(): string {
    if (!this.isBrowser) return 'emerald-green';
    return localStorage.getItem(Constants.SKIN_KEY) || 'emerald-green';
  }

  private applyInitialTheme() {
    if (!this.isBrowser) return;
    this.setTheme(this.getTheme());
    this.setSkin(this.getSkin());
  }
}