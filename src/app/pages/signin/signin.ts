import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { UserModel } from '../../models/user-model';
import { ConfidentialityHelper } from '../../helper/confidentiality-helper';
import { UserConfidentialityHelper } from '../../helper/user-confidentiality-helper';
import { UserStore } from '../../store/user.store';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule,MatIcon,MatProgressSpinnerModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {
    private fb = inject(FormBuilder);
    userStore = inject(UserStore);
    router = inject(Router);

    // =====================================================
    // PASSWORD VISIBILITY
    // =====================================================

    showPassword = signal(false);
    showConfirm = signal(false);

    togglePassword(){

        this.showPassword.update(value => !value);

    }

    toggleConfirm(){

        this.showConfirm.update(value => !value);

    }

    // =====================================================
    // FORM
    // =====================================================

    signinForm = this.fb.group({
        lastname:['',Validators.required],
        firstname:['',Validators.required],
        address:['',Validators.required],
        birthday:['',Validators.required],
        email:['',[Validators.required, Validators.email]],
        password:['',Validators.required],
        confirmPassword:['',Validators.required]
    });

    // =====================================================
    // PASSWORD SIGNAL
    // =====================================================

    passwordValue = signal('');
    confirmPasswordValue = signal('');

    constructor(){

        this.signinForm.controls.password
        .valueChanges
        .subscribe(value => {
            this.passwordValue.set(value ?? '');
        });

        this.signinForm.controls.confirmPassword
        .valueChanges
        .subscribe(value => {
            this.confirmPasswordValue.set(value ?? '');
        });

    }

    // =====================================================
    // PASSWORD CONDITIONS
    // =====================================================
    hasMinLength = computed(()=>{
        return this.passwordValue().length >= 6;
    });

    hasUppercase = computed(()=>{
        return /[A-Z]/.test(
            this.passwordValue()
        );
    });

    hasNumber = computed(()=>{
        return /\d/.test(
            this.passwordValue()
        );
    });

    hasSpecial = computed(()=>{
        return /[!@#$%^&*]/.test(
            this.passwordValue()
        );
    });

    // =====================================================
    // PASSWORD BAR
    // =====================================================


    passwordStrength = computed(()=>{
        let score = 0;
        if(this.hasMinLength())
            score++;
        if(this.hasUppercase())
            score++;
        if(this.hasNumber())
            score++;
        if(this.hasSpecial())
            score++;
        return score * 25;
    });
    // =====================================================
    // PASSWORD MATCH
    // =====================================================

    passwordMatch = computed(()=>{
        return this.passwordValue() === this.confirmPasswordValue();
    });
    // =====================================================
    // SUBMIT
    // =====================================================


    async submit(){
        if(this.signinForm.invalid) return;
        if(!this.passwordMatch()) return;
        console.log(
            this.signinForm.getRawValue()
        );

        const user: UserModel = {
            id:'',
            id_confidentiality:'',
            firstname : this.signinForm.value.firstname!,
            lastname : this.signinForm.value.lastname!,
            adress: this.signinForm.value.address!,
            birthday : this.signinForm.value.birthday!,
            level: 1,
            isAdmin: false
        }
        const confidentiality: ConfidentialityHelper = {
            id: '',
            email: this.signinForm.value.email!,
            password: this.signinForm.value.password!,
            remember: false
        }

        const userAndCOnfidentiality: UserConfidentialityHelper = {
            user_helper: user,
            confidentiality_helper : confidentiality
        }

        await this.userStore.Signin(userAndCOnfidentiality);
        if(!this.userStore.isError()){
            this.router.navigate(['/login']);
        
        }
    }
    goToLogin(){
        this.router.navigate(['/login']);
    }
}
