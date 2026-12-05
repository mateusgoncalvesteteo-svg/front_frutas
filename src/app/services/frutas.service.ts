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

  // POST /frutas
  create(fruta: Fruta): Observable<Fruta> {
    return this.http.post<Fruta>(this.API_URL, fruta);
  }

  // PUT /frutas/:id
  update(id: number, fruta: Fruta): Observable<Fruta> {
    return this.http.put<Fruta>(`${this.API_URL}/${id}`, fruta);
  }

  // DELETE /frutas/:id
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}