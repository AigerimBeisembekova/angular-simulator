import { Component } from '@angular/core';
import './training';
import { Color } from '../enums/color.enum';
import { Collection } from './collection';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from './services/message.service';
import { MessageType } from '../enums/message.enum';
import { StorageService } from './services/storage.service';

interface Tour {
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly companyName = 'РУМТИБЕТ';

  protected readonly advantages = [
    {
      icon: 'images/programs-first-icon.svg',
      iconBg: 'images/programs-first-icon-bg.svg',
      title: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      icon: 'images/programs-second-icon.svg',
      iconBg: 'images/programs-second-icon-bg.svg',
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      icon: 'images/programs-third-icon.svg',
      iconBg: 'images/programs-third-icon-bg.svg',
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
  ];

  protected selectedLocation = '';
  protected selectedDate = '';
  protected selectedParticipants = '';

  protected currentDate = new Date();

  protected count = 0;

  protected showCounter = false;

  protected liveText = '';

  protected isLoading = true;

  protected readonly destinations = [
    {
      image: 'images/destinations-lake.png',
      title: 'Озеро возле гор',
      subtitle: 'романтическое приключение',
      price: 480,
      rating: '4.9',
    },
    {
      image: 'images/destinations-night.png',
      title: 'Ночь в горах',
      subtitle: 'в компании друзей',
      price: 500,
      rating: '4.5',
    },
    {
      image: 'images/destinations-rock.png',
      title: 'Растяжка в горах',
      subtitle: 'для тех, кто заботится о себе',
      price: 230,
      rating: '5.0',
    },
  ];

  protected readonly posts = [
    {
      image: 'images/blog-italy.png',
      title: 'Красивая Италия, какая она в реальности?',
      text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023',
    },
    {
      image: 'images/blog-plane.png',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
      date: '01/04/2023',
    },
    {
      image: 'images/blog-street.png',
      title: 'Как подготовиться к путешествию в одиночку?',
      text: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023',
    },
    {
      image: 'images/blog-india.png',
      title: 'Индия ... летим?',
      text: 'Для современного мира базовый.',
      date: '01/04/2023',
    },
  ];

  protected readonly MessageType = MessageType;

  private readonly numbers = new Collection<number>([10, 20, 30]);

  private readonly tours = new Collection<Tour>([
    { name: 'Tour Almaty', price: 100 },
    { name: 'Tour Baku', price: 200 },
    { name: 'Tour Istanbul', price: 300 },
  ]);

  constructor(
    protected readonly messageService: MessageService,
    private readonly storageService: StorageService,
  ) {
    console.log(this.isPrimaryColor(Color.Red));
    console.log(this.isPrimaryColor(Color.Yellow));
    this.saveLastVisit();
    this.saveVisitCount();
    this.testCollections();
    this.startTimer();
    this.startLoading();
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

  private startTimer(): void {
    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  private startLoading(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}
