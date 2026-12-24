import { Injectable } from '@angular/core';
import { BehaviorSubject, of, tap, finalize, Observable, catchError } from 'rxjs';
import { IUser } from '../interfaces/user.interface';
import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly userSubject = new BehaviorSubject<IUser[]>([]);
  public readonly users$ = this.userSubject.asObservable();

  constructor(
    private readonly userApiService: UserApiService,
    private readonly loaderService: LoaderService,
    private readonly messageService: MessageService,
  ) {}

  public setUsers(users: IUser[]): void {
    this.userSubject.next(users);
  }

  public getUsers(): Observable<IUser[]> {
    return this.users$;
  }

  public loadUsers(): Observable<IUser[]> {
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
