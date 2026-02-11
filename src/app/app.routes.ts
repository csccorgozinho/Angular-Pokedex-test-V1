import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Recovery } from './pages/recovery/recovery';
import { Pokedex } from './pages/pokedex/pokedex';
import { Favorites } from './pages/favorites/favorites';
import { Profile} from './pages/profile/profile';
import { authGuard, publicGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' }, 
    
    // Rotas PÚBLICAS (Se já logou, não deixa entrar aqui, manda pra home)
    { 
        path: 'login', 
        component: Login,
        canActivate: [publicGuard] 
    },
    { 
        path: 'signup', 
        component: Signup,
        canActivate: [publicGuard]
    },
    { 
        path: 'recovery', 
        component: Recovery, 
        canActivate: [publicGuard]
    },

    // Rotas PROTEGIDAS (Só entra se estiver logado)
    { 
        path: 'pokedex', 
        component: Pokedex,
        canActivate: [authGuard] // <--- O Segurança está aqui!
    },
    { 
        path: 'favorites', 
        component: Favorites,
        canActivate: [authGuard]
    },
    { 
        path: 'profile', 
        component: Profile,
        canActivate: [authGuard] 
    },

    { path: '**', redirectTo: 'login' } 
];