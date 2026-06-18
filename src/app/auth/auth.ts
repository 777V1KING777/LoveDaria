import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.less']
})
export class AuthComponent {
  dateInput: string = '';
  errorMessage: string = '';
  isSubmitting: boolean = false;
  heartCount: number[] = Array(20).fill(0);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.dateInput || this.isSubmitting) return;
    
    this.isSubmitting = true;
    
    setTimeout(() => {
      if (this.authService.login(this.dateInput)) {
        this.router.navigate(['/main']);
      } else {
        this.errorMessage = 'Неверная дата... Попробуй еще раз, моя любовь ❤️';
        setTimeout(() => {
          this.errorMessage = '';
          this.isSubmitting = false;
        }, 3000);
      }
    }, 500);
  }

  onDateInput(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length > 6) value = value.slice(0, 6);
    
    if (value.length >= 2 && value.length < 4) {
      value = value.slice(0, 2) + '.' + value.slice(2);
    } else if (value.length >= 4) {
      value = value.slice(0, 2) + '.' + value.slice(2, 4) + '.' + value.slice(4);
    }
    
    this.dateInput = value;
  }
}