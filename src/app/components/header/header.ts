import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { supabase } from '../../services/supabaseClient';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-header',
  imports: [MatIcon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  user = signal<{ email: string | null }>({ email: null });
  isMenuOpen = signal(false);

  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  ngOnInit(): void {
    supabase.auth.getUser().then(({ data }) => {
      this.user.set({ email: data.user?.email ?? null });
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      this.user.set({ email: session?.user?.email ?? null });
    });
  }

  toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  logout() {
    this.authService.logout();
    this.isMenuOpen.set(false);
  }

  goHome() {
    this.router.navigate(['/todo']);
  }
}
