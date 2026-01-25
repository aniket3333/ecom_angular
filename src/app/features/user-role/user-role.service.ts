import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Role } from 'src/app/shared/models/role.model';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class RoleService {

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Role[]>(`${environment.apiUrl}/roles`);
  }
  getRoleDropdown() {
    return this.http.get<Role[]>(`${environment.apiUrl}/roles/dropdown`);
  }

  getById(id: number) {
    return this.http.get<Role>(`${environment.apiUrl}/roles/${id}`);
  }

  create(data: any) {
    return this.http.post(`${environment.apiUrl}/roles`, data);
  }

  update(id: number, data: any) {
    return this.http.put(`${environment.apiUrl}/roles/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/roles/${id}`);
  }
}
