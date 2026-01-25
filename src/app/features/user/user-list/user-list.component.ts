import { Component } from '@angular/core';
import { User } from 'src/app/shared/models/user.model';
import { UserService } from '../user.service';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  users: User[] = [];

  constructor(
    private userService: UserService,
    private router: Router,
    private auth:AuthService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll().subscribe(res => {
      this.users = res;
    });
  }

  edit(id: number) {
    this.router.navigate(['/users/edit', id]);
  }

  add() {
    this.router.navigate(['/users/create']);
  }
  deleteUser(userid:any){
    this.userService.delete(userid).subscribe(
      (res)=>{
        this.loadUsers();
      },
      (error)=>{}
    );
  }
  hasPermission(data: string) {
    return this.auth.hasPermission(data);
  }
}
