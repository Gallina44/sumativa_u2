import { Injectable, inject  } from '@angular/core';
//Nuevo agregado
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BicicletaModel {
  id?: number;
  marca: string;
  modelo: string;
  color: string;
  estacionamiento: string;
  rut: string;
  fechaRegistro?: string;

}

@Injectable({
  providedIn: 'root'
})
export class BicicletaService {
  
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta'; //Esta es la ruta del backend y /estudiante es el servicio disponible especialmente para estudiante. Ver documentación
  private http = inject(HttpClient);

  getBicicletaPorEstudianteRut(rut:string): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/estudiante/${rut}`);
  }
  crearBicicleta(bicicleta: BicicletaModel): Observable<BicicletaModel> {
    return this.http.post<BicicletaModel>(`${this.apiUrl}/registrar`, bicicleta);
  }
  buscarBicicleta(id: string): Observable<BicicletaModel> {
    return this.http.get<BicicletaModel>(`${this.apiUrl}/${id}`);
  }
}