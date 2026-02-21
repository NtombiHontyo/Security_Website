import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { OurservicesComponent } from './ourservices/ourservices.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '\home',
        pathMatch: 'full'
    },
    {
        component: HomeComponent,
        path: 'home'
    },
    {
        component: AboutComponent,
        path: 'about'
    },
    {
        component: ContactComponent,
        path: 'contact'
    },
    {
        component: OurservicesComponent,
        path: 'services'
    }
];
