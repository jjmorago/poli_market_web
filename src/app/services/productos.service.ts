import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Producto {
  id?: string;
  nombre: string;
  precio_unitario: number;
  cantidad?: number;
  stock_actual?: number;
  unidad_venta: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private apiUrl = 'https://api-poligran.estandar.co/v1/productos';

  constructor(private http: HttpClient) { }

  crearProducto(producto: Producto): Observable<any> {
    return this.http.post(this.apiUrl, producto);
  }

  obtenerProductos(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}