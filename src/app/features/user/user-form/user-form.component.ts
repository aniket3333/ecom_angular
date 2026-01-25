import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../user.service';
import { RoleService } from '../../user-role/user-role.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {

  isEditMode = false;
  userId!: number;
  roles: any[] = [];


  userForm = this.fb.group({
    name: ['', Validators.required],
    roleId: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: [''],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService:UserService,
    private roleService:RoleService
  ) {}

  ngOnInit(): void {
this.loadRoles();
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.userId) {
      this.isEditMode = true;
      this.loadUser(this.userId);
    }
  }

  loadUser(id: number) {
    // 🔴 later call API
    this.userService.getById(id).subscribe(user => {
      this.userForm.patchValue(user);
    });

  }

  onSubmit() {
    if (this.userForm.invalid) return;

    if (this.isEditMode) {
      this.updateUser();
    } else {
      this.createUser();
    }
  }

  createUser() {
    console.log('Creating user',this.userForm. value);
    // POST API
    this.userService.create(this.userForm. value).subscribe(
      (res) => {
        this.naviGateToList();
      },
      (error) => {}
    );
  }

  updateUser() {
    console.log('Updating user', this.userId, this.userForm.value);
    // PUT API
    this.userService.update(this.userId, this.userForm. value).subscribe(
      (res) => {
        this.naviGateToList();
      },
      (error) => {}
    );
  }

  naviGateToList(){
    this.router.navigate(['/users']);
  }
  loadRoles() {
  this.roleService.getRoleDropdown().subscribe((res: any[]) => {
    this.roles = res;
  });
}
}
