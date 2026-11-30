// =============================================================================
//  frontend/src/main.ts
//  Bootstrap dell'applicazione Angular standalone (senza NgModule).
// =============================================================================

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Le rivelazioni allo scorrimento nascondono i blocchi solo sotto html.js:
// se lo script non parte, la pagina resta visibile.
document.documentElement.classList.add('js');

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
