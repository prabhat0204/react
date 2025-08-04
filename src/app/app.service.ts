import { Injectable } from 'react';
import { fetchData } from '../network/handler';

@Injectable({ providedIn: 'root' })
export class AppService {
  fetchData() {
    return fetchData();
  }
}