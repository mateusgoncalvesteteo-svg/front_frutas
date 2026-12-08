import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Fruta } from '../models/fruta';

export interface FiltrosFrutas {
  name?: string;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FrutasService {
  private readonly API_URL = 'http://localhost:3000/frutas';

  constructor(private http: HttpClient) {}

  // GET /frutas?name_like=...&category_like=...
  list(filtros: FiltrosFrutas = {}): Observable<Fruta[]> {
    let params = new HttpParams();

    if (filtros.name?.trim()) {
      params = params.set('name_like', filtros.name.trim());
    }
    if (filtros.category?.trim()) {
      params = params.set('category_like', filtros.category.trim());
    }

    return this.http.get<Fruta[]>(this.API_URL, { params });
  }

  // GET /frutas/:id
  getOne(id: number): Observable<Fruta> {
    return this.http.get<Fruta>(`${this.API_URL}/${id}`);
  }

  // POST /frutas (o id é gerado pelo json-server)
  create(fruta: Omit<Fruta, 'id'>): Observable<Fruta> {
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