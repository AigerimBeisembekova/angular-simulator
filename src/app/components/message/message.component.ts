import { Component } from '@angular/core';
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
  protected readonly MessageType = MessageType;

  constructor(protected readonly messageService: MessageService) {}
}
