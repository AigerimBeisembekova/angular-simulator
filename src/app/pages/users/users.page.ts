import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Observable } from 'rxjs';
import { IUser } from '../../interfaces/user.interface';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe],
  templateUrl: './users.page.html',
  styleUrl: './users.page.scss',
})
export class UsersComponent {
  protected readonly users$: Observable<IUser[]>;

  constructor(protected readonly userService: UserService) {
    this.users$ = this.userService.loadUsers();
  }
}
