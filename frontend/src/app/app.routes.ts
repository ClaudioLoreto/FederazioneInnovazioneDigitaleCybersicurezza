// =============================================================================
//  frontend/src/app/app.routes.ts
//  ROUTING. Architettura "Veil": ESISTE UNA SOLA pagina di contenuto pubblico
//  (LandingComponent). I temi (veli 1/2/3) NON sono rotte: sono skin applicate
//  da ThemeService. Il velo si sceglie SOLO dal Backoffice (Aspetto del sito).
// =============================================================================

import { Routes } from '@angular/router';
import { authGuard, backofficeGuard, permessoGuard, superUserGuard } from './services/auth.guard';
import { permessiArea } from './shared/permessi';
// Import EAGER del landing pubblico: è l'entry point del portale, nel bundle main.
import { LandingComponent } from './pages/landing/landing.component';

export const routes: Routes = [
  // -------------------------------------------------------------------------
  // ROOT = LANDING PAGE PUBBLICA (unica fonte di contenuto, tema come velo).
  // NESSUN AuthGuard, NESSUN redirect al login: il portale è pubblico.
  // -------------------------------------------------------------------------
  {
    path: '',
    component: LandingComponent,
    pathMatch: 'full',
    title: 'Federazione Innovazione, Digitale e Cybersicurezza'
  },

  // Pagine di dettaglio pubbliche: ogni card di news ed eventi porta qui.
  // Calendario di tutti gli eventi e archivio delle notizie.
  {
    path: 'eventi',
    pathMatch: 'full',
    title: 'Calendario degli eventi | FIDC',
    loadComponent: () => import('./pages/calendario-eventi/calendario-eventi.component').then((m) => m.CalendarioEventiComponent)
  },
  {
    path: 'news',
    pathMatch: 'full',
    title: 'Notizie | FIDC',
    loadComponent: () => import('./pages/archivio-news/archivio-news.component').then((m) => m.ArchivioNewsComponent)
  },
  // Pagine legali: un componente, quattro testi modificabili dal backoffice.
  {
    path: 'privacy',
    title: 'Informativa sulla privacy | FIDC',
    data: { chiave: 'privacy' },
    loadComponent: () => import('./pages/pagina-legale/pagina-legale.component').then((m) => m.PaginaLegaleComponent)
  },
  {
    path: 'cookie',
    title: 'Cookie | FIDC',
    data: { chiave: 'cookie' },
    loadComponent: () => import('./pages/pagina-legale/pagina-legale.component').then((m) => m.PaginaLegaleComponent)
  },
  {
    path: 'note-legali',
    title: 'Note legali | FIDC',
    data: { chiave: 'noteLegali' },
    loadComponent: () => import('./pages/pagina-legale/pagina-legale.component').then((m) => m.PaginaLegaleComponent)
  },
  {
    path: 'accessibilita',
    title: 'Accessibilità | FIDC',
    data: { chiave: 'accessibilita' },
    loadComponent: () => import('./pages/pagina-legale/pagina-legale.component').then((m) => m.PaginaLegaleComponent)
  },
  {
    path: 'eventi/:id',
    title: 'Evento | FIDC',
    loadComponent: () =>
      import('./pages/evento-dettaglio/evento-dettaglio.component').then((m) => m.EventoDettaglioComponent)
  },
  {
    path: 'news/:id',
    title: 'Notizia | FIDC',
    loadComponent: () =>
      import('./pages/news-dettaglio/news-dettaglio.component').then((m) => m.NewsDettaglioComponent)
  },

  // Registrazione utente pubblica (salva su SQLite via .NET API)
  {
    path: 'registrati',
    title: 'Registrazione | FIDC',
    loadComponent: () =>
      import('./pages/registrazione/registrazione.component').then((m) => m.RegistrazioneComponent)
  },

  // Conferma email (atterraggio dal link Resend)
  {
    path: 'conferma-email',
    title: 'Conferma dell’email | FIDC',
    loadComponent: () =>
      import('./pages/conferma-email/conferma-email.component').then((m) => m.ConfermaEmailComponent)
  },

  // Area riservata SOCI: biblioteca documentale in sola lettura.
  // Accessibile a QUALSIASI utente autenticato (authGuard) — non è backoffice.
  {
    path: 'area-documenti',
    canActivate: [authGuard],
    title: 'Area documenti | FIDC',
    loadComponent: () =>
      import('./pages/area-documenti/area-documenti.component').then((m) => m.AreaDocumentiComponent)
  },

  // Backoffice — gate di accesso (mai come prima pagina).
  // Area personale di chiunque abbia un account (anche senza permessi).
  {
    path: 'area-personale',
    canActivate: [authGuard],
    title: 'La mia area | FIDC',
    loadComponent: () => import('./pages/area-personale/area-personale.component').then((m) => m.AreaPersonaleComponent)
  },
  {
    path: 'password-dimenticata',
    title: 'Recupero della password | FIDC',
    loadComponent: () => import('./pages/password/password-dimenticata.component').then((m) => m.PasswordDimenticataComponent)
  },
  {
    path: 'reimposta-password',
    title: 'Nuova password | FIDC',
    loadComponent: () => import('./pages/password/password-dimenticata.component').then((m) => m.ReimpostaPasswordComponent)
  },
  {
    path: 'login',
    title: 'Accesso | FIDC',
    loadComponent: () =>
      import('./pages/admin-login/admin-login.component').then((m) => m.AdminLoginComponent)
  },
  {
    path: 'admin/login',
    title: 'Accesso al backoffice | FIDC',
    loadComponent: () =>
      import('./pages/admin-login/admin-login.component').then((m) => m.AdminLoginComponent)
  },

  // -------------------------------------------------------------------------
  // BACKOFFICE protetto (authGuard). Shell con sidebar + moduli CMS.
  // Ogni sezione chiede i permessi della matrice (permessoGuard, shared/permessi.ts);
  // la sezione Permessi è della sola Direzione (superUserGuard).
  // -------------------------------------------------------------------------
  {
    path: 'admin',
    canActivate: [backofficeGuard],
    loadComponent: () =>
      import('./pages/admin/admin-shell.component').then((m) => m.AdminShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Panoramica | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/dashboard-home.component').then((m) => m.DashboardHomeComponent)
      },
      {
        path: 'eventi',
        canActivate: [permessoGuard(...permessiArea('eventi'))],
        title: 'Eventi | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/eventi-admin.component').then((m) => m.EventiAdminComponent)
      },
      {
        path: 'news',
        canActivate: [permessoGuard(...permessiArea('news'))],
        title: 'News | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/news-admin.component').then((m) => m.NewsAdminComponent)
      },
      {
        path: 'documenti',
        canActivate: [permessoGuard(...permessiArea('documenti'))],
        title: 'Documenti | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/documenti-admin.component').then((m) => m.DocumentiAdminComponent)
      },
      // --- Amministrazione --------------------------------------------------
      {
        path: 'utenti',
        canActivate: [permessoGuard('utenti.gestire')],
        title: 'Account | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/utenti-admin.component').then((m) => m.UtentiAdminComponent)
      },
      {
        path: 'newsletter',
        canActivate: [permessoGuard('newsletter.gestire')],
        title: 'Newsletter | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/newsletter-admin.component').then((m) => m.NewsletterAdminComponent)
      },
      // Alias richiesto dalla specifica: stesso Theme Builder.
      { path: 'impostazioni-tema', pathMatch: 'full', redirectTo: 'impostazioni' },
      {
        path: 'impostazioni',
        canActivate: [permessoGuard('sito.aspetto')],
        title: 'Aspetto del sito | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/impostazioni-tema.component').then((m) => m.ImpostazioniTemaComponent)
      },
      {
        path: 'contenuti',
        canActivate: [permessoGuard('sito.contenuti')],
        title: 'Contenuti del sito | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/contenuti-admin.component').then((m) => m.ContenutiAdminComponent)
      },
      {
        path: 'permessi',
        canActivate: [superUserGuard],
        title: 'Permessi | Backoffice FIDC',
        loadComponent: () =>
          import('./pages/admin/permessi-admin.component').then((m) => m.PermessiAdminComponent)
      }
    ]
  },

  // Indirizzo sconosciuto: una pagina che lo dice e propone dove andare.
  {
    path: '**',
    title: 'Pagina non trovata | FIDC',
    loadComponent: () =>
      import('./pages/non-trovata/non-trovata.component').then((m) => m.NonTrovataComponent)
  }
];
