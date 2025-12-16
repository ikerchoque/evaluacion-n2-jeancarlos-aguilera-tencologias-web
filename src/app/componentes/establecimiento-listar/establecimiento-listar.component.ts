import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstablecimientoService } from '../../servicios/establecimiento.service';
import { Establecimiento } from '../../servicios/establecimiento';

@Component({
  selector: 'app-establecimiento-listar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './establecimiento-listar.component.html',
  styleUrls: ['./establecimiento-listar.component.css']
})
export class EstablecimientoListarComponent implements OnInit {
  data: Establecimiento[] = [];
  loading = false;
  error = '';

  constructor(private service: EstablecimientoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.loading = true;
    this.error = '';

    this.service.listar().subscribe({
      next: (res) => {
        this.data = Array.isArray(res) ? res : [];
        this.loading = false;
      },
      error: (e: Error) => {
        this.error = e.message || 'No se pudo listar.';
        this.loading = false;
      }
    });
  }
}
