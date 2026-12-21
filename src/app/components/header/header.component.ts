import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [DatePipe, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly companyName = 'РУМТИБЕТ';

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
}
