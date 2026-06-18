import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly RELATIONSHIP_DATE = '2025-07-08';
  private isAuthenticated = false;

  constructor(private router: Router) {}

  checkDate(date: string): boolean {
    const parts = date.split('.');
    if (parts.length !== 3) return false;
    
    const day = parts[0].padStart(2, '0');
    const month = parts[1].padStart(2, '0');
    let year = parts[2];
    
    if (year.length === 2) {
      year = '20' + year;
    }
    
    const userDate = `${year}-${month}-${day}`;
    return userDate === this.RELATIONSHIP_DATE;
  }

  login(date: string): boolean {
    if (this.checkDate(date)) {
      this.isAuthenticated = true;
      localStorage.setItem('loveDariaAuth', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticated = false;
    localStorage.removeItem('loveDariaAuth');
    this.router.navigate(['/auth']);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || localStorage.getItem('loveDariaAuth') === 'true';
  }
}