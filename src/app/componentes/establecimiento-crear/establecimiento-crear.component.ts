import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { EstablecimientoService } from '../../servicios/establecimiento.service';

@Component({
  selector: 'app-establecimiento-crear',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './establecimiento-crear.component.html',
  styleUrls: ['./establecimiento-crear.component.css']
})
export class EstablecimientoCrearComponent {

  form!: FormGroup;
  ok = '';
  error = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private service: EstablecimientoService
  ) {
    this.form = this.fb.group({
      identificador: ['', Validators.required], // lo usaremos como RUT
      nombre: ['', Validators.required],        // nombre
      direccion: ['', Validators.required],     // lo usaremos como apellido
      capacidad: [null, [Validators.required, Validators.min(1)]] // no lo usa el backend
    });
  }

  guardar(): void {
    this.ok = '';
    this.error = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Completa correctamente todos los campos.';
      return;
    }

    // ✅ Adaptamos el payload a lo que pide el backend de ESTUDIANTE
    const payload = {
      nombre: this.form.value.nombre,
      apellido: this.form.value.direccion,
      rut: this.form.value.identificador,
      correo: `est${Date.now()}@ejemplo.cl` // correo único para que no choque
    };

    this.loading = true;

    this.service.crear(payload as any).subscribe({
      next: () => {
        this.ok = 'Registro creado correctamente ✅';
        this.form.reset();
        this.loading = false;
      },
      error: (e: any) => {
        this.error = e?.message || 'No se pudo crear el registro.';
        this.loading = false;
      }
    });
  }
}
