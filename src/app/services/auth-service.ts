import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { supabase } from './supabaseClient';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isLoggedIn = signal(false);

  constructor(private router: Router) {
    supabase.auth.getSession().then(({ data }) => {
      this.isLoggedIn.set(!!data.session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      this.isLoggedIn.set(!!session);
    });
  }

  public getIsLoggedIn() {
    return this.isLoggedIn();
  }

  async login(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      throw error.message;
    } else {
      console.log(data);
    }
    this.isLoggedIn.set(true);
    this.router.navigate(['/home']);
  }

  async signup(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      throw error.message;
    } else {
      console.log(data);
    }
  }

  async logout() {
    await supabase.auth.signOut();
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }
}
