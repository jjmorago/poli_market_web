import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService, Producto } from '../../services/productos.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  producto: Producto = {
    nombre: '',
    precio_unitario: 0,
    cantidad: 0,
    unidad_venta: 'unidad'
  };

  productos: Producto[] = [];
  mensaje: string = '';
  error: string = '';

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => {
        this.error = 'Error al cargar productos: ' + (err.error?.message || err.message);
      }
    });
  }

  crearProducto(): void {
    if (!this.producto.nombre || this.producto.precio_unitario <= 0 || this.producto.cantidad! <= 0) {
      this.error = 'Complete todos los campos correctamente';
      return;
    }

    this.productosService.crearProducto(this.producto).subscribe({
      next: (response) => {
        this.mensaje = 'Producto creado exitosamente';
        this.error = '';
        this.producto = {
          nombre: '',
          precio_unitario: 0,
          cantidad: 0,
          unidad_venta: 'unidad'
        };
        this.cargarProductos();
      },
      error: (err) => {
        this.error = 'Error al crear el producto: ' + (err.error?.message || err.message);
        this.mensaje = '';
      }
    });
  }
}
