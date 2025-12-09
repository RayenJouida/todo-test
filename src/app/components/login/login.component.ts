import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { login } from '../../store/auth/auth.actions';
import { User } from '../../models/user';
import { selectUser } from '../../store/auth/auth.selectors';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  user$!: Observable<User | null>;

constructor(private fb: FormBuilder, private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });

    this.user$ = this.store.select(selectUser);
    this.user$.subscribe(user => console.log('Current user:', user));
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.store.dispatch(login({ user: { email: this.loginForm.value.email } }));
      this.router.navigate(['/tasks']);
    }
  }
}
