import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SavedCities } from './saved-cities/saved-cities';
import { Details } from './details/details';


export const routes: Routes = [
    {path: ''   , component: Home},
    {path: 'saved-cities'  , component: SavedCities},
    {path: 'details', component: Details }
    
];
