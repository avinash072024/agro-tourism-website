import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Constants } from '../../models/constants';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast/toast.service';
import { FormsModule } from '@angular/forms';
import { ToastComponent } from '../toast/toast.component';

@Component({
  selector: 'app-footer',
  imports: [RouterModule, CommonModule, FormsModule, ToastComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  appName: string = Constants.APP_NAME;
  appName1: string = Constants.APP_NAME1;
  appName2: string = Constants.APP_NAME2;
  currentYear: number = new Date().getFullYear();
  toastService = inject(ToastService);
  enteredEmail!: string;

  subscribe(): void {
    const email = this.enteredEmail?.trim();

    if (email && this.isValidEmail(email)) {
      this.toastService.show(
        'success',
        'Successful',
        `You have successfully subscribed to ${this.appName} with ${email}.`
      );

      this.enteredEmail = '';
    } else {
      this.toastService.show(
        'error',
        'Validation Fault',
        'Please enter a valid email address.'
      );
    }
  }

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  // subscribe(): void {
  //   if (this.enteredEmail) {
  //     this.toastService.show(
  //       'success',
  //       'Successful',
  //       `You have successfully subscribed to ${this.appName} with ${this.enteredEmail}.`
  //     );
  //   } else {
  //     this.toastService.show(
  //       'error',
  //       'Validation Fault',
  //       'Please enter correct email address'
  //     );
  //   }
  //   this.enteredEmail = '';
  // }

  // containsEmail(value: string): boolean {
  //   const emailRegex = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
  //   return emailRegex.test(value);
  // }
}
