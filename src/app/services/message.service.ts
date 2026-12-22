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

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }
  public showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }
  public showWarn(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }
  public showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter((message) => id !== message.id);
  }

  private addMessage(text: string, type: MessageType): void {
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
}
