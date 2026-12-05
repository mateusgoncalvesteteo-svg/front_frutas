import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Fruta } from '../models/fruta';

@Injectable({
  providedIn: 'root'
})
export class FrutasService {
  private readonly API_URL = 'http://localhost:3000/frutas';

  constructor(private http: HttpClient) {}

  // GET /frutas
  list(): Observable<Fruta[]> {
    return this.http.get<Fruta[]>(this.API_URL);
  }

  // GET /frutas/:id
  getOne(id: number): Observable<Fruta> {
    return this.http.get<Fruta>(`${this.API_URL}/${id}`);
  }
}