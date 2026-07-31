import { Component, inject, OnInit, signal } from '@angular/core';
import { PageStore } from '../../store/page.store';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ContactStore } from '../../store/contact.store';
import { ContactModel } from '../../models/contact-model';

@Component({
  selector: 'app-contact',
  imports: [Header,Footer,ReactiveFormsModule,MatProgressSpinnerModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit{
  pageStore = inject(PageStore);
  fb = inject(FormBuilder);
  contactStore = inject(ContactStore);
  isMessage = signal(false);

  contactForm = this.fb.group({
    firstname:['',Validators.required],
    lastname:['',Validators.required],
    country:['',Validators.required],
    email:['',Validators.required],
    title:['',Validators.required],
    category:['',Validators.required],
    abstract:['',Validators.required],
  });

  ngOnInit(){
    this.pageStore.setPageState('contact');
  }

  async submit(){
    if(this.contactForm.invalid){
      alert('remplir tout les champ');
      return;
    }
    const newContact:ContactModel = {
      id:'',
      firstname: this.contactForm.value.firstname!,
      lastname: this.contactForm.value.lastname!,
      country: this.contactForm.value.country!,
      email: this.contactForm.value.email!,
      title: this.contactForm.value.title!,
      category: this.contactForm.value.category!,
      abstract: this.contactForm.value.abstract!,
      is_read: false,
      is_validate: false
    }
    await this.contactStore.addContact(newContact);
    if(!this.contactStore.isError()){
      this.isMessage.set(true);
    }

  }
}
