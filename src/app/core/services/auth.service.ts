import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {jwtDecode} from 'jwt-decode';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private permissions: string[] = [];
  private role: string | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadFromToken();
  }

  // 🔐 LOGIN
  login(payload: any) {
    return this.http.post<any>(`${environment.apiUrl}/login`, payload);
  }

  // 💾 SAVE SESSION
  saveSession(data: any, rememberMe: boolean) {
    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem('token', data.token);
    storage.setItem('user', JSON.stringify(data));

    this.loadFromToken();
  }

  // 🔑 TOKEN
  getToken(): string | null {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // 🔓 LOGOUT
  logout() {
    localStorage.clear();
    sessionStorage.clear();
    this.permissions = [];
    this.role = null;
    this.router.navigate(['/login']);
  }

  // 🧠 DECODE TOKEN
  private loadFromToken() {
    const token = this.getToken();
    if (!token) return;

    const decoded: any = jwtDecode(token);

    this.role = decoded.role || null;
    this.permissions = decoded.permission || [];
  }

  // 🛂 PERMISSION CHECKS
  hasPermission(permission: string): boolean {
    if(permission == 'USER_CREATE'){
console.log(this.permissions,'asasas');
    console.log(this.permissions.includes(permission),'hghghgh');
    }
    
    return this.permissions.includes(permission);
  }

  hasAnyPermission(perms: string[]): boolean {
    return perms.some(p => this.permissions.includes(p));
  }

  getRole(): string | null {
    return this.role;
  }

  // 👤 REGISTER
  register(payload: any) {
    return this.http.post(
      `${environment.apiUrl}/users`,
      payload
    );
  }
}




