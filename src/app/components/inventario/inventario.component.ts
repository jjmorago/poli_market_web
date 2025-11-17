import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventarioService, MovimientoInventario } from '../../services/inventario.service';
import { ProductosService, Producto } from '../../services/productos.service';
import { PersonasService, Persona } from '../../services/personas.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario.component.html',
  styleUrls: ['./inventario.component.css']
})
export class InventarioComponent implements OnInit {
  movimiento: MovimientoInventario = {
    cantidad: 0,
    id_persona: '',
    id_producto: '',
    observaciones: '',
    tipo_movimiento: 'ENTRADA'
  };

  productos: Producto[] = [];
  personas: Persona[] = [];
  mensaje: string = '';
  error: string = '';

  constructor(
    private inventarioService: InventarioService,
    private productosService: ProductosService,
    private personasService: PersonasService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarPersonas();
  }

  cargarProductos(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos:', err)
    });
  }

  cargarPersonas(): void {
    this.personasService.obtenerPersonas().subscribe({
      next: (data) => this.personas = data,
      error: (err) => console.error('Error al cargar personas:', err)
    });
  }

  crearMovimiento(): void {
    if (!this.movimiento.id_producto || !this.movimiento.id_persona || this.movimiento.cantidad <= 0) {
      this.error = 'Complete todos los campos correctamente';
      return;
    }

    this.inventarioService.crearMovimiento(this.movimiento).subscribe({
      next: (response) => {
        this.mensaje = 'Movimiento de inventario creado exitosamente';
        this.error = '';
        this.movimiento = {
          cantidad: 0,
          id_persona: '',
          id_producto: '',
          observaciones: '',
          tipo_movimiento: 'ENTRADA'
        };
        this.cargarProductos();
      },
      error: (err) => {
        this.error = 'Error al crear el movimiento: ' + (err.error?.message || err.message);
        this.mensaje = '';
      }
    });
  }
}
