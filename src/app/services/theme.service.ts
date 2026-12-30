import { inject, Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { BehaviorSubject } from 'rxjs';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import { usePreset } from '@primeuix/themes';

export type ThemeName = 'nora' | 'aura' | 'lara';
export type ColorMode = 'light' | 'dark';
const THEME_KEY = 'theme';
const PRESETS = { nora: Nora, aura: Aura, lara: Lara };
const COLOR_MODE_KEY = 'colorMode';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  protected readonly storageService = inject(StorageService);

  private readonly themeSubject = new BehaviorSubject<ThemeName>(
    this.storageService.getItem<ThemeName>(THEME_KEY) ?? 'aura',
  );

  readonly theme$ = this.themeSubject.asObservable();

  private readonly colorModeSubject = new BehaviorSubject<ColorMode>(
    this.storageService.getItem<ColorMode>(COLOR_MODE_KEY) ?? 'light',
  );

  readonly colorMode$ = this.colorModeSubject.asObservable();

  constructor() {
    this.colorMode$.subscribe((colorMode) => {
      document.documentElement.classList.toggle('my-app-dark', colorMode === 'dark');
    });

    this.theme$.subscribe((theme) => {
      usePreset(PRESETS[theme]);
    });
  }

  setTheme(theme: ThemeName): void {
    this.themeSubject.next(theme);
    this.storageService.setItem(THEME_KEY, theme);
  }

  setColorMode(colorMode: ColorMode): void {
    this.colorModeSubject.next(colorMode);
    this.storageService.setItem(COLOR_MODE_KEY, colorMode);
  }
}
