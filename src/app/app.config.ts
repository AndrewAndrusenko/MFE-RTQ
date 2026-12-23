import { ApplicationConfig, inject, provideAppInitializer, provideZonelessChangeDetection } from "@angular/core";
import { ConfigService } from "./core/config.service";
import { provideIndexedDb } from "ngx-indexed-db";
import { provideRouter, withComponentInputBinding } from "@angular/router";
import { RTQRoutes } from "./app.routes";
import { IndexDBConfig } from "./core/index-db.config";

export const appConfig:ApplicationConfig = {
  providers:[
    provideZonelessChangeDetection(),
    provideAppInitializer(()=> {
      const configService = inject(ConfigService)
      return configService.loadConfigFile()
    }),
    provideIndexedDb(IndexDBConfig),
    provideRouter(
      RTQRoutes,
      withComponentInputBinding()
    )
  ]
}