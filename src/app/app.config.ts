// Importa o tipo ApplicationConfig
// Ele define a configuração principal da aplicação Angular
// usada em projetos standalone (sem AppModule)
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';

// Importa o provedor de rotas do Angular
// Substitui o RouterModule.forRoot() dos projetos antigos
import { provideRouter } from '@angular/router';

// Importa as rotas definidas no arquivo app.routes.ts
import { routes } from './app.routes';

// IMPORTANTE:
// Importa o provedor HTTP moderno do Angular
// Ele permite usar HttpClient em qualquer service
import { provideHttpClient, withFetch } from '@angular/common/http';

// Exporta a configuração principal da aplicação
// Esse objeto é usado no bootstrapApplication()
export const appConfig: ApplicationConfig = {

  // Lista de providers globais da aplicação
  providers: [

    // Configura o mecanismo de detecção de mudanças do Angular (Zone.js)
    //
    // eventCoalescing: true
    // - Agrupa múltiplos eventos
    // - Melhora performance
    // - Reduz chamadas desnecessárias de change detection
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Registra o sistema de rotas da aplicação
    // usando as rotas definidas em app.routes.ts
    provideRouter(routes),

    // Registra o HttpClient globalmente
    // Isso permite usar HttpClient em qualquer service
    //
    // withFetch():
    // - Usa a API Fetch do navegador
    // - Mais moderna que XMLHttpRequest
    // - Melhor compatibilidade com SSR
    provideHttpClient(withFetch())
  ]
};
