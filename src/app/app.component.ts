import { Component } from '@angular/core';
import './training';
import { Color } from '../enums/color';
import { Collection } from './collection';

interface Tour {
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})

export class AppComponent {
  companyName = 'РУМТИБЕТ';

  isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Blue || color === Color.Green;
  }

  saveLastVisit(): void {
    localStorage.setItem('lastVisit', new Date().toISOString());
  }

  saveVisitCount(): void {
    const current = Number(localStorage.getItem('visitCount')) || 0;
    localStorage.setItem('visitCount', String(current + 1));
  }

  numbers = new Collection<number>([10, 20, 30]);

  tours = new Collection<Tour>([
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

  testCollections(): void {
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



