import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Establecimiento } from './establecimiento';

@Injectable({ providedIn: 'root' })
export class EstablecimientoService {

  // ✅ Backend REAL (NO localhost)
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba';

  constructor(private http: HttpClient) {}

  // 🔵 Usamos endpoint de ESTUDIANTE para que funcione
  crear(data: Establecimiento): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/estudiante/crear`, data)
      .pipe(catchError(this.handleError));
  }

  listar(): Observable<any[]> {
    return this.http
      .get<any[]>(`${this.apiUrl}/estudiante/listar`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let msg = 'No se pudo conectar con el servidor';

    if (error.status === 0) {
      msg = 'Servidor no disponible';
    } else if (error.error?.message) {
      msg = error.error.message;
    } else if (error.error?.mensaje) {
      msg = error.error.mensaje;
    }

    return throwError(() => new Error(msg));
  }
}
