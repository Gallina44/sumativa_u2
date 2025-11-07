import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BicicletaModel } from './bicicleta';
import { catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ListarBicicletasService {
  private http = inject(HttpClient);
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta';

  obtenerBicicletas(): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/listar`).pipe(
      catchError(() => of([])) // Devuelve array vacío si hay error
    );
  }

  eliminarBicicleta(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/eliminar/${id}`).pipe(
      catchError(() => of({ message: 'Error al eliminar bicicleta' }))
    );
  } 
}