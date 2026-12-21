import { MessageType } from '../../enums/message.enum';

export interface IMessage {
  text: string;
  type: MessageType;
  id: number;
}
