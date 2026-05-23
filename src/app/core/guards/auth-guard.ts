import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();

  //  Auth check
  if (!token) {
    router.navigate(['/auth/login']);
    return false;
  }

  //  Role check
  const expectedRoles = route.data?.['roles'];

  if (expectedRoles && expectedRoles.length > 0) {
    const user = authService.getCurrentUser();

    if (!user || !expectedRoles.includes(user.role)) {
      router.navigate(['/unauthorized']);
      return false;
    }
  }

  return true;
};