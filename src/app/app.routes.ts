import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { Constants } from './models/constants';
import { AboutComponent } from './pages/about/about.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ToursComponent } from './pages/tours/tours.component';
import { MarketComponent } from './pages/market/market.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TermsOfServiceComponent } from './pages/terms-of-service/terms-of-service.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent,
        title: `${Constants.APP_NAME} - Home`
    },
    {
        path: 'about',
        component: AboutComponent,
        title: `${Constants.APP_NAME} - About`
    },
    {
        path: 'contact',
        component: ContactComponent,
        title: `${Constants.APP_NAME} - Contact`
    },
    {
        path: 'tours',
        component: ToursComponent,
        title: `${Constants.APP_NAME} - Tours`
    },
    {
        path: 'market',
        component: MarketComponent,
        title: `${Constants.APP_NAME} - Market`
    },
    {
        path: 'privacy-policy',
        component: PrivacyPolicyComponent,
        title: `${Constants.APP_NAME} - Privacy Policy`
    },
    {
        path: 'terms-of-service',
        component: TermsOfServiceComponent,
        title: `${Constants.APP_NAME} - Terms of Service`
    },
    {
        path: '**',
        component: NotFoundComponent,
        title: '404 - Page not found'
    }
];
