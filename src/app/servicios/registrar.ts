import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BicicletaModel } from './bicicleta';

@Injectable({
  providedIn: 'root'
})
export class BicicletaRegistrar {
  private http = inject(HttpClient);
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta';

  registrarBicicleta(bicicleta: BicicletaModel): Observable<any> {
    return this.http.post(`${this.apiUrl}/registrar`, bicicleta);
  }
}
