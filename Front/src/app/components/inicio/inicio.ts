import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  public clientesList: any[] = [];

  constructor(
    private _clienteService: ClienteService,
    private _cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.getClientes();
  }

  getClientes() {
    this._clienteService.listar().subscribe({
      next: (response) => {
        this.clientesList = response.data;
        this._cdr.markForCheck();
        console.log('clientes', this.clientesList);
      },
      error: (err) => console.error('Error al obtener clientes:', err),
    });
  }
}
