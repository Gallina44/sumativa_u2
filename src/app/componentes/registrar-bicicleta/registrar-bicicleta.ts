import { Component, inject  } from '@angular/core';
import { BicicletaModel, BicicletaService } from '../../servicios/bicicleta';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BicicletaRegistrar} from '../../servicios/registrar';
@Component({
  selector: 'app-bicicleta-crear',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './registrar-bicicleta.html',
  styleUrl: './registrar-bicicleta.css'
})
export class RegistrarBicicleta {
  bicicletaService = inject(BicicletaService);
  bicicletaRegistrar = inject(BicicletaRegistrar);

  mensaje = '';
  bicicletaForm = new FormGroup({
    marca: new FormControl<string>('', Validators.required),
    modelo: new FormControl<string>('', Validators.required),
    rut: new FormControl<string>(''),
    color: new FormControl<string>('', Validators.required),
    estacionamiento: new FormControl<string>('', Validators.required)
  });
  Registrar: any;
  registrarbicicleta() {
    if (this.bicicletaForm.invalid) {
      this.mensaje = '❌ Por favor completa los campos obligatorios';
      return;
    }
    const bicicleta: BicicletaModel = {
      marca: this.bicicletaForm.get('marca')!.value || '',
      modelo: this.bicicletaForm.get('modelo')!.value || '',
      rut: this.bicicletaForm.get('rut')!.value || '',
      color: this.bicicletaForm.get('color')!.value || '',
      estacionamiento: this.bicicletaForm.get('estacionamiento')!.value || '',
    };
    this.bicicletaRegistrar.registrarBicicleta(bicicleta).subscribe({
      next: () => {
        this.mensaje = '✅ bicicleta registrada correctamente';
        this.bicicletaForm.reset();
      },
      error: () => (this.mensaje = '❌ Error al registrar bicicleta')
    });
  }

}
