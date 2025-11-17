import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentasService, Venta, DetalleVenta } from '../../services/ventas.service';
import { ProductosService, Producto } from '../../services/productos.service';
import { PersonasService, Persona } from '../../services/personas.service';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {
  venta: Venta = {
    detalles: [],
    id_cliente: '',
    sucursal: ''
  };

  nuevoDetalle: DetalleVenta = {
    cantidad: 1,
    id_producto: ''
  };

  productos: Producto[] = [];
  clientes: Persona[] = [];
  mensaje: string = '';
  error: string = '';

  constructor(
    private ventasService: VentasService,
    private productosService: ProductosService,
    private personasService: PersonasService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarClientes();
  }

  cargarProductos(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos:', err)
    });
  }

cargarClientes(): void {
    this.personasService.obtenerPersonas().subscribe({
      next: (data) => {
        this.clientes = (data || []);
      },
      error: (err) => {
        console.error('Error al cargar clientes:', err);
        this.clientes = [];
      }
    });
  }

  agregarDetalle(): void {
    if (this.nuevoDetalle.id_producto && this.nuevoDetalle.cantidad > 0) {
      this.venta.detalles.push({...this.nuevoDetalle});
      this.nuevoDetalle = { cantidad: 1, id_producto: '' };
    }
  }

  eliminarDetalle(index: number): void {
    this.venta.detalles.splice(index, 1);
  }

  obtenerNombreProducto(id: string): string {
    const producto = this.productos.find(p => p.id === id);
    return producto ? producto.nombre : 'Desconocido';
  }

  crearVenta(): void {
    if (!this.venta.id_cliente || !this.venta.sucursal || this.venta.detalles.length === 0) {
      this.error = 'Complete todos los campos y agregue al menos un producto';
      return;
    }

    this.ventasService.crearVenta(this.venta).subscribe({
      next: (response) => {
        this.mensaje = 'Venta creada exitosamente';
        this.error = '';
        this.venta = {
          detalles: [],
          id_cliente: '',
          sucursal: ''
        };
      },
      error: (err) => {
        this.error = 'Error al crear la venta: ' + (err.error?.message || err.message);
        this.mensaje = '';
      }
    });
  }
}
