import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MovimientoInventario {
  cantidad: number;
  id_persona: string;
  id_producto: string;
  observaciones: string;
  tipo_movimiento: 'ENTRADA' | 'SALIDA';
}

@Injectable({
  providedIn: 'root'
})
export class InventarioService {
  private apiUrl = 'https://api-poligran.estandar.co/v1/movimientos-inventario';

  constructor(private http: HttpClient) { }

  crearMovimiento(movimiento: MovimientoInventario): Observable <any>{
    return this.http.post(this.apiUrl, movimiento);
  }
}