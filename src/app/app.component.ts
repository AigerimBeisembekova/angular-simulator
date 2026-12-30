import { Component, inject } from '@angular/core';
import './training';
import { Color } from '../enums/color.enum';
import { Collection } from './collection';
import { StorageService } from './services/storage.service';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { MessageComponent } from './components/message/message.component';
import { FooterComponent } from './components/footer/footer.component';
import { MessageService } from './services/message.service';
import { LoaderComponent } from './components/loader/loader.component';
import { ThemeService } from './services/theme.service';

interface Tour {
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, MessageComponent, FooterComponent, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly messageService = inject(MessageService);
  private readonly storageService = inject(StorageService);
  private readonly themeService = inject(ThemeService);

  private readonly numbers = new Collection<number>([10, 20, 30]);

  private readonly tours = new Collection<Tour>([
    { name: 'Tour Almaty', price: 100 },
    { name: 'Tour Baku', price: 200 },
    { name: 'Tour Istanbul', price: 300 },
  ]);

  constructor() {
    console.log(this.isPrimaryColor(Color.Red));
    console.log(this.isPrimaryColor(Color.Yellow));
    this.saveLastVisit();
    this.saveVisitCount();
    this.testCollections();
  }

  private isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Blue || color === Color.Green;
  }

  private saveLastVisit(): void {
    this.storageService.setItem('lastVisit', new Date().toISOString());
  }

  private saveVisitCount(): void {
    const current = this.storageService.getItem<number>('visitCount') || 0;
    this.storageService.setItem('visitCount', current + 1);
  }

  private testCollections(): void {
    console.log(this.numbers.getAll());
    console.log(this.numbers.get(1));
    this.numbers.replace(1, 25);
    this.numbers.remove(0);
    this.numbers.clear();

    console.log(this.tours.getAll());
    console.log(this.tours.get(1));
    console.log(this.tours.replace(1, { name: 'Tour Tokyo', price: 400 }));
    console.log(this.tours.remove(0));
    console.log(this.tours.clear());
  }
}
