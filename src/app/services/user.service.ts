import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, of, tap, finalize, Observable, catchError } from 'rxjs';
import { IUser } from '../interfaces/user.interface';
import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly userApiService = inject(UserApiService);
  private readonly loaderService = inject(LoaderService);
  private readonly messageService = inject(MessageService);
  private readonly storageService = inject(StorageService);

  private readonly storageKey = 'users';

  private readonly userSubject = new BehaviorSubject<IUser[]>([]);
  public readonly users$ = this.userSubject.asObservable();

  public setUsers(users: IUser[]): void {
    this.userSubject.next(users);
    this.storageService.setItem(this.storageKey, users);
  }

  public addUser(user: IUser): void {
    const users = this.userSubject.value;
    this.setUsers([...users, user]);
  }

  public deleteUser(id: number): void {
    const users = this.userSubject.value.filter((user) => user.id !== id);
    this.setUsers(users);
  }

  public getUsers(): Observable<IUser[]> {
    return this.users$;
  }

  public loadUsers(): Observable<IUser[]> {
    const storedUsers = this.storageService.getItem<IUser[]>(this.storageKey);
    if (storedUsers !== null) {
      this.setUsers(storedUsers);
      return of(storedUsers);
    }

    this.loaderService.showLoader();

    return this.userApiService.getUsers().pipe(
      tap((users) => this.setUsers(users)),
      catchError(() => {
        this.messageService.showError('Не удалось загрузить пользователей');
        return of([]);
      }),
      finalize(() => this.loaderService.hideLoader()),
    );
  }
}
