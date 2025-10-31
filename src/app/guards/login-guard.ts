import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { supabase } from '../services/supabaseClient';

export const loginGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const { data } = await supabase.auth.getSession();
  const isLoggedIn = !!data.session || auth.getIsLoggedIn();

  if (isLoggedIn) {
    router.navigate(['/todo']);
    return false;
  }

  return true;
};
