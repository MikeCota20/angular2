import { Component } from '@angular/core';
import { TarjetaComponent } from "../tarjeta/tarjeta.component";
import { Card } from '../../interfaces/card';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✔ Necesario para ngModel

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [TarjetaComponent, NgClass, FormsModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  pasteles: Card[] = [
    {
      imagen: 'assets/BM1.jpg',
      titulo: 'Pay de queso',
      description: 'chiki:Lorem ipsum dolor sit amet consectetur adipisicing elit...',
      ingredientes: ['Harina', 'Azúcar', 'Huevos']
    },
    {
      imagen: 'assets/BM2.jpeg',
      titulo: 'Pay de manzana',
      description: 'chiki: Lorem ipsum dolor sit amet consectetur adipisicing elit...',
      ingredientes: ['Harina', 'Azúcar', 'Huevos', 'Cacao']
    },
    {
      imagen: 'assets/BM3.jpg',
      titulo: 'Galletas',
      description: 'chiki:Lorem ipsum dolor sit amet consectetur adipisicing elit...',
      ingredientes: ['Harina', 'Azúcar', 'Huevos', 'Vainilla', 'Chispas de chocolate']
    },
  ];

  titulo: string = "";
  descripcion: string = "";
  imagen: string = "";
  ingredientes: string = "";

  formularioVisible: boolean = false;
  indiceSeleccionado: number = 0;

  flipformulario() {
    this.formularioVisible = !this.formularioVisible;
  }

  recibirValor(valoresRecibidos: number) {
    this.indiceSeleccionado = valoresRecibidos;
    console.log("Valor recibido en el padre: ", valoresRecibidos);
  }

  guardarProducto() {
    if (!this.imagen || !this.titulo || !this.descripcion) {
      console.log("❌ Debes llenar todos los campos antes de guardar");
      return;
    }

    const nuevoProducto: Card = {
      imagen: `assets/${this.imagen}`, // se asume que la imagen ya existe en assets
      titulo: this.titulo,
      description: this.descripcion,
      ingredientes: this.ingredientes ? this.ingredientes.split(",") : []
    };

    this.pasteles.push(nuevoProducto);
    console.log("✅ Producto guardado:", nuevoProducto);

    this.limpiarFormulario();
    this.formularioVisible = false;
  }

  cancelar() {
    this.limpiarFormulario();
    this.formularioVisible = false;
  }

  private limpiarFormulario() {
    this.titulo = "";
    this.descripcion = "";
    this.imagen = "";
    this.ingredientes = "";
  }
}
