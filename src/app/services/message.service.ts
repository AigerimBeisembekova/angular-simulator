import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/message.interface';
import { MessageType } from '../../enums/message.enum';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private id: number = 1;
  private readonly messageSubject = new BehaviorSubject<IMessage[]>([]);
  public readonly message$ = this.messageSubject.asObservable();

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
    this.messageSubject.next(this.messageSubject.value.filter((message) => id !== message.id));
  }

  private addMessage(text: string, type: MessageType): void {
    const message: IMessage = {
      text: text,
      type: type,
      id: this.id++,
    };

    this.messageSubject.next([message, ...this.messageSubject.value]);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }
}
