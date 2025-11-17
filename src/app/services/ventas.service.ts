import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DetalleVenta {
  cantidad: number;
  id_producto: string;
}

export interface Venta {
  detalles: DetalleVenta[];
  id_cliente: string;
  sucursal: string;
}

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private apiUrl = 'https://api-poligran.estandar.co/v1/ventas';

  constructor(private http: HttpClient) { }

  crearVenta(venta: Venta): Observable<any>{
    return this.http.post(this.apiUrl, venta);
  }
}