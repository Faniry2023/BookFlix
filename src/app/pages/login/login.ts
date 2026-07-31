import { Component, inject, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { UserStore } from '../../store/user.store';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfidentialityHelper } from '../../helper/confidentiality-helper';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login',
  imports: [MatIcon,ReactiveFormsModule,MatProgressSpinnerModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  showPassword = signal(false);
  userStore = inject(UserStore);
  router = inject(Router);
  togglePassword(){
      this.showPassword.update(value => !value);
  }

  fb = inject(FormBuilder);

  loginForm = this.fb.group({
    'email':['',[Validators.required,Validators.email]],
    'password':['',[Validators.required]],
    'remember':[false]
  });

  async submit(){
    if(this.loginForm.invalid) return
    const confidentialityHelper: ConfidentialityHelper = {
      id:'',
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!,
      remember : this.loginForm.value.remember!
    }
    await this.userStore.signup(confidentialityHelper);
    if(!this.userStore.isError() && this.userStore.isLogged()){
      this.router.navigate(['/'],{replaceUrl:true})
    }
  }
  goToSignin(){
    this.router.navigate(['/signin']);
  }
}
