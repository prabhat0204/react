import { Injectable } from 'react';
import axios from 'axios';
import { API_URL } from '../app/app.config';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor() {}

  getResData() {
    return axios.get(`${API_URL}/res`);
  }
}