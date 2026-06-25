// import { Component, inject, OnInit, signal } from '@angular/core';
// import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { ValidationService } from '../../services/validations/validation.service';
// import { ToastService } from '../../services/toast/toast.service';
// import { ToastComponent } from "../../components/toast/toast.component";

// @Component({
//   selector: 'app-contact',
//   imports: [FormsModule, ReactiveFormsModule, ToastComponent],
//   templateUrl: './contact.component.html',
//   styleUrl: './contact.component.scss'
// })
// export class ContactComponent implements OnInit {
//   contactForm!: FormGroup;
//   fb = inject(FormBuilder);
//   isSending = signal(false);
//   isSuccess = signal(false);
//   validationService = inject(ValidationService);
//   toastService = inject(ToastService);

//   ngOnInit(): void {
//     this.contactForm = this.fb.group({
//       firstName: ['', Validators.required],
//       lastName: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       contact: [''],
//       message: ['', Validators.required]
//     });
//   }

//   onInputChange(event: any, field: string) {
//     let value = event.target.value;

//     switch (field) {
//       case 'firstName':
//       case 'lastName':
//         value = this.validationService.onlyCharacters(value);
//         value = this.validationService.capitalizeFirstLetter(value);
//         break;

//       case 'contact':
//         value = this.validationService.onlyNumbers(value);
//         break;

//       case 'message':
//         value = this.validationService.capitalizeSentence(value);
//         break;
//     }

//     event.target.value = value;
//   }

//   onSubmit() {
//     if (this.contactForm.valid) {
//       this.isSending.set(true);

//       const payload = {
//         firstname: this.contactForm.value.firstName,
//         lastname: this.contactForm.value.lastName,
//         email: this.contactForm.value.email,
//         contact: this.contactForm.value.contact,
//         message: this.contactForm.value.message
//       };

//       // Mocking an asynchronous API dispatch call
//       setTimeout(() => {
//         this.isSending.set(false);
//         this.toastService.show(
//           'success',
//           'Transmission Complete',
//           `Data successfully delivered from ${payload.firstname}.`
//         );
//         // this.contactForm.reset();
//       }, 1500);

//     } else {
//       this.contactForm.markAllAsTouched();
//       this.toastService.show(
//         'error',
//         'Transmission Refused',
//         'Please correct validation faults inside the Gateway.'
//       );
//     }
//   }
// }













import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidationService } from '../../services/validations/validation.service';
import { ToastService } from '../../services/toast/toast.service';
import { ToastComponent } from '../../components/toast/toast.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, ToastComponent], // Register standalone dependencies here
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  fb = inject(FormBuilder);
  isSending = signal(false);
  validationService = inject(ValidationService);
  toastService = inject(ToastService);

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contact: [''],
      message: ['', Validators.required]
    });
  }

  onInputChange(event: any, field: string) {
    let value = event.target.value;

    switch (field) {
      case 'firstName':
      case 'lastName':
        value = this.validationService.onlyCharacters(value);
        value = this.validationService.capitalizeFirstLetter(value);
        break;
      case 'contact':
        value = this.validationService.onlyNumbers(value);
        break;
      case 'message':
        value = this.validationService.capitalizeSentence(value);
        break;
    }

    this.contactForm.get(field)?.setValue(value, { emitEvent: false });
    event.target.value = value;
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSending.set(true);

      const payload = {
        firstname: this.contactForm.value.firstName,
        lastname: this.contactForm.value.lastName,
        email: this.contactForm.value.email,
        contact: this.contactForm.value.contact,
        message: this.contactForm.value.message
      };

      // Simulating a real asynchronous dispatch
      setTimeout(() => {
        this.isSending.set(false);
        this.toastService.show(
          'success',
          'Successful',
          `Message sent successfully. Message received from ${payload.firstname}.`
        );
        this.contactForm.reset();
      }, 2000);

    } else {
      this.contactForm.markAllAsTouched();
      this.toastService.show(
        'error',
        'Validation Fault',
        'Please correct flagged validation inputs inside the Gateway panel.'
      );
    }
  }
}