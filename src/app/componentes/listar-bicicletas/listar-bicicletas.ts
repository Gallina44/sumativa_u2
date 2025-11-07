import { Component, inject } from '@angular/core';
import { BicicletaModel } from '../../servicios/bicicleta';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ListarBicicletasService } from '../../servicios/listar';

@Component({
  selector: 'app-listar-bicicletas',
  templateUrl: './listar-bicicletas.html',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule]
})
export class ListarBicicletasComponent {
  listarBicicletasService = inject(ListarBicicletasService);
  bicicletas: BicicletaModel[] = [];
  cargando: boolean = true; // ✅ Esta línea soluciona el error
  mensaje: string = '';
  mensajeTipo: 'success' | 'danger' = 'success';

  ngOnInit(): void {
    this.obtenerBicicletas();
  }

  obtenerBicicletas(): void {
    this.cargando = true;
    this.listarBicicletasService.obtenerBicicletas().subscribe({
      next: (data: BicicletaModel[]) => {
        this.bicicletas = data;
        this.cargando = false;
      },
      error: () => {
        this.mensaje = '❌ Error al cargar bicicletas';
        this.mensajeTipo = 'danger';
        this.cargando = false;
      }
    });
  }

  confirmarEliminar(bicicleta: BicicletaModel): void {
    const confirmacion = window.confirm(`¿Estás seguro de que deseas eliminar la bicicleta ${bicicleta.marca} ${bicicleta.modelo}?`);
    if (confirmacion) {
      this.eliminarBicicleta(bicicleta.id!);
    }
  }

  eliminarBicicleta(id: number): void {
    this.listarBicicletasService.eliminarBicicleta(id).subscribe({
      next: () => {
        this.mensaje = '✅ Bicicleta eliminada correctamente';
        this.mensajeTipo = 'success';
        this.obtenerBicicletas();
      },
      error: () => {
        this.mensaje = '❌ Error al eliminar la bicicleta';
        this.mensajeTipo = 'danger';
      }
    });
  }
}
