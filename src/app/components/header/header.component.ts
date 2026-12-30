import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { ThemeName, ThemeService } from '../../services/theme.service';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { SelectButtonModule } from 'primeng/selectbutton';

@Component({
  selector: 'app-header',
  imports: [
    DatePipe,
    RouterLink,
    RouterLinkActive,
    ToggleSwitchModule,
    FormsModule,
    AsyncPipe,
    FontAwesomeModule,
    SelectButtonModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly themeService = inject(ThemeService);

  protected readonly companyName = 'РУМТИБЕТ';
  faSun = faSun;
  faMoon = faMoon;

  protected readonly themeOptions = [
    { label: 'Nora', value: 'nora' },
    { label: 'Aura', value: 'aura' },
    { label: 'Lara', value: 'lara' },
  ];

  protected readonly navObjects = [
    { title: 'Главная', path: '/' },
    { title: 'Пользователи', path: '/users' },
  ];

  protected currentDate = new Date();

  protected count = 0;

  protected showCounter = false;

  constructor() {
    this.startTimer();
  }

  protected increment(): void {
    this.count++;
  }

  protected decrement(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  protected toggleView(): void {
    this.showCounter = !this.showCounter;
  }

  private startTimer(): void {
    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  protected onColorModeChange(isDark: boolean): void {
    this.themeService.setColorMode(isDark ? 'dark' : 'light');
  }

  protected onThemeChange(theme: ThemeName): void {
    this.themeService.setTheme(theme);
  }
}
