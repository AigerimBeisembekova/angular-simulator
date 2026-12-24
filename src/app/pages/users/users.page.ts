import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { UserCardComponent } from '../../components/user-card/user-card.component';
import { UserCreateComponent } from '../../components/user-create/user-create.component';
import { IUser } from '../../interfaces/user.interface';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { UsersFilterComponent } from '../../components/users-filter/users-filter.component';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, UserCardComponent, UserCreateComponent, UsersFilterComponent],
  templateUrl: './users.page.html',
  styleUrl: './users.page.scss',
})
export class UsersComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly filterSubject = new BehaviorSubject<string>('');
  protected readonly filteredUsers$ = combineLatest([
    this.userService.getUsers(),
    this.filterSubject,
  ]).pipe(
    map(([users, filter]) => {
      const search = filter.trim().toLowerCase();
      return users.filter((user) => user.name.toLowerCase().includes(search));
    }),
  );

  public ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }

  protected onDeleteUser(id: number): void {
    this.userService.deleteUser(id);
  }

  protected onCreateUser(user: IUser): void {
    this.userService.addUser(user);
  }

  protected onFilterChange(value: string): void {
    this.filterSubject.next(value);
  }
}
