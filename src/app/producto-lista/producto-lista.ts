import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto/producto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [],
  templateUrl: './producto-lista.html',
})
export class ProductoLista {

  productos!: Producto[];
  
  private productoServicio = inject(ProductoService);
  private enrutador = inject(Router);

  ngOnInit() {
    // Cargar los productos
    console.log('ngOnInit ejecutado');
    this.obtenerProductos();
  }

  private obtenerProductos(): void {
    console.log('Antes de llamar al servicio');
    this.productoServicio.obtenerProductosLista().subscribe(
      {
        next: (datos) => {
          console.log('Datos recibidos:', datos);
          this.productos = datos;
        },
        error: (error) => {
          console.log("Error al obtener los productos", error);
        }
      }
    );
  }

  editarProducto(id: number) {
    this.enrutador.navigate(['editar-producto', id]);
  }

  eliminarProducto(id: number) {
    this.productoServicio.eliminarProducto(id).subscribe({
      next: (datos) => this.obtenerProductos(),
      error: (errores) => console.log(errores)
    })
  }

}
