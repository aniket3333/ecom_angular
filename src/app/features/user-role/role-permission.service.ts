import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class RolePermissionService {

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllPermissions() {
    return this.http.get<any[]>(`${this.baseUrl}/permissions`);
  }

  getPermissionsByRole(roleId: number) {
    return this.http.get<number[]>(
      `${this.baseUrl}/rolepermissions/${roleId}`
    );
  }

  assignPermissions(data: any) {
    return this.http.post(
      `${this.baseUrl}/rolepermissions`,
      data
    );
  }
}
