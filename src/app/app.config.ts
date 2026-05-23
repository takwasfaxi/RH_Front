import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { authInterceptor } from './core/interceptors/auth-interceptor';
import { AuthService } from './core/services/auth.service';

// 🔥 FACTORY
export function initAuthFactory(authService: AuthService) {
  return () => authService.initAuth();
}

export const appConfig: ApplicationConfig = {
  providers: [

    // ✅ ROUTER (MANQUANT)
    provideRouter(routes),

    // HTTP
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    // INIT AUTH
    {
      provide: APP_INITIALIZER,
      useFactory: initAuthFactory,
      deps: [AuthService],
      multi: true
    }

  ]
};