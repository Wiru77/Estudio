import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private http = inject(HttpClient);
  private url = 'http://localhost:4201/api';

  listar() {
    return this.http.get<{ data: any[] }>(`${this.url}/clientes`);
  }
}
