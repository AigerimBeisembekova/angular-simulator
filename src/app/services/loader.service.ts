import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private readonly spinnerSubject = new BehaviorSubject<boolean>(false);
  public readonly spinner$ = this.spinnerSubject.asObservable();

  public showLoader(): void {
    this.spinnerSubject.next(true);
  }

  public hideLoader(): void {
    this.spinnerSubject.next(false);
  }
}
