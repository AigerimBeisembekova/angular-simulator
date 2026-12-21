import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomeComponent {
  protected selectedLocation = '';
  protected selectedDate = '';
  protected selectedParticipants = '';
  protected liveText = '';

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
}
