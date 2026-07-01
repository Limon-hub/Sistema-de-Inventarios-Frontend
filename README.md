# Sistema de Inventarios - Frontend

Aplicación web en Angular para la gestión de inventario de productos: listar, agregar, editar y eliminar productos, consumiendo la API REST del backend en Spring Boot.

Este frontend está diseñado para trabajar en conjunto con el backend: [Sistema-de-Inventarios](https://github.com/Limon-hub/Sistema-de-Inventarios).

## Tecnologías

- Angular 21
- TypeScript 5.9
- RxJS
- Angular CLI

## Funcionalidades

- Listado de productos registrados
- Registro de nuevos productos
- Edición de productos existentes
- Eliminación de productos
- Comunicación con el backend mediante `HttpClient` y `Observables`

## Estructura del proyecto

```
app/
├── producto-lista/       → Listado de productos
├── agregar-producto/      → Formulario para registrar un producto
├── editar-producto/       → Formulario para editar un producto existente
├── producto/
│   └── producto.service.ts   → Servicio que consume la API REST
└── producto.ts            → Modelo de datos del producto
```

## Requisitos previos

- Node.js (versión compatible con Angular 21)
- Angular CLI (`npm install -g @angular/cli`)
- El [backend](https://github.com/Limon-hub/Sistema-de-Inventarios) corriendo en `http://localhost:8080`

## Cómo ejecutar el proyecto

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Limon-hub/Sistema-de-Inventarios-Frontend.git
   cd Sistema-de-Inventarios-Frontend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Levanta el servidor de desarrollo:
   ```bash
   ng serve
   ```

4. Abre tu navegador en `http://localhost:4200`

> Nota: asegúrate de que el backend esté corriendo antes de usar la aplicación, ya que el frontend consume la API en `http://localhost:8080/inventario-app/productos`.

## Rutas de la aplicación

| Ruta                        | Componente        | Descripción                     |
|-----------------------------|--------------------|----------------------------------|
| `/productos`                | `ProductoLista`    | Vista principal con el listado   |
| `/agregar-producto`         | `AgregarProducto`  | Formulario para nuevo producto   |
| `/editar-producto/:id`      | `EditarProducto`   | Formulario para editar producto  |

## Autor

Jesús David Limón Hernández - [GitHub](https://github.com/Limon-hub)