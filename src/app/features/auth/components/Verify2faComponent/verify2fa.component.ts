import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-verify-2fa',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatFormFieldModule
  ],
  templateUrl: './verify-2fa.component.html',
  styleUrls: ['./verify-2fa.component.css']
})
export class Verify2faComponent implements OnInit {

  email = '';
  loading = false;
  errorMessage = '';

  form: any;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      code: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
    });
  }

  ngOnInit() {
    const email = sessionStorage.getItem('email');

    if (!email) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.email = email;
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    this.authService.verify2fa({
  email: this.email,
  code: this.form.value.code
}).subscribe({

  next: (res) => {

    console.log("VERIFY RESPONSE", res);

    if (res.user.role === 'admin' || res.user.role === 'rh') {

      this.router.navigate(['/dashboard']);

    } else {

      this.router.navigate(['/mes-conges']);

    }

  },

  error: () => {

    this.errorMessage = 'Code invalide';
    this.loading = false;

  }

});
}}