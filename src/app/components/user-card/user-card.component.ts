import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IUser } from '../../interfaces/user.interface';

@Component({
  selector: 'app-user-card',
  imports: [],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
})
export class UserCardComponent {
  @Input({ required: true }) public user!: IUser;
  @Output() public deleteUser = new EventEmitter<number>();

  protected onDelete(): void {
    this.deleteUser.emit(this.user.id);
  }
}
