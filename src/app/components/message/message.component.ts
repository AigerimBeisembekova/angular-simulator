import { Component, inject } from '@angular/core';
import { MessageType } from '../../../enums/message.enum';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from '../../services/message.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet, AsyncPipe, FontAwesomeModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  protected readonly messageService = inject(MessageService);

  protected readonly MessageType = MessageType;

  faXmark = faXmark;
  faEnvelope = faEnvelope;
}
