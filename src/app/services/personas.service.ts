import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Persona {
  id: string;
  documento: string;
  email: string;
  nombre: string;
  perfil: string;
  telefono: string;
}

@Injectable({
  providedIn: 'root'
})
export class PersonasService {
  private apiUrl = 'https://api-poligran.estandar.co/v1/personas';

  constructor(private http: HttpClient) { }

  obtenerPersonas(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}