import { Injectable } from '@angular/core';
import { fetchData } from '../network/handler';

@Injectable({ providedIn: 'root' })
export class AppService {
  fetchData() {
    return fetchData();
  }
}