import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/message.interface';
import { MessageType } from '../../enums/message.enum';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messages: IMessage[] = [];
  private id: number = 1;

  public get messageArray(): readonly IMessage[] {
    return this.messages;
  }

  public addMessage(text: string, type: MessageType): void {
    const message: IMessage = {
      text: text,
      type: type,
      id: this.id++,
    };

    this.messages.unshift(message);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter((message) => id !== message.id);
  }
}
