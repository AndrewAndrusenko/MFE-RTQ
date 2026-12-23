import { Routes } from '@angular/router';
import { ConfigService } from './core/config.service';
import { provideIndexedDb } from 'ngx-indexed-db';
import { IndexDBConfig } from './core/index-db.config';
import { inject, provideEnvironmentInitializer } from '@angular/core';
import { StorageService } from './core/storage.service';
export const RTQRoutes: Routes = [
  {
    path:'',
    providers: [
      ConfigService,
      StorageService,
      provideIndexedDb(IndexDBConfig),
      provideEnvironmentInitializer(() => {
        const configService = inject(ConfigService)
        return configService.loadConfigFile()
      })
    ],
    children: [{
      path:'',
      loadComponent: () => 
        import('./features/realtime-quotes-dashboard/rt-quotes-stream.component').then(c=>c.RealTimeQuotesStreamComponent)
    }]
  }
]