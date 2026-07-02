import { Routes } from '@angular/router';
import { Profile } from './components/profile/profile';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';

export const routes: Routes = [

    { path : 'projects' , component : Projects } ,
    { path : 'about'   , component : About} ,
    
];

