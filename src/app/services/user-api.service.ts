import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserApiService {
  private readonly http = inject(HttpClient);

  private readonly url = 'https://jsonplaceholder.typicode.com/users';

  public getUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>(this.url);
  }
}
