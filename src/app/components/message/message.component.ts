import { Component, inject } from '@angular/core';
import { MessageType } from '../../../enums/message.enum';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet, AsyncPipe],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  protected readonly messageService = inject(MessageService);

  protected readonly MessageType = MessageType;
}
