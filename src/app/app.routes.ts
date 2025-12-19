import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { LetterForm } from './components/letter-form/letter-form';
import { LetterTemplate } from './components/letter-template/letter-template';

export const routes: Routes = [
{
    path: '',
    component: Dashboard,
    pathMatch: 'full'
},

{
    path: 'form',
    component: LetterForm,
 
},
{
  path: 'letter/:id',
    component: LetterTemplate,
 
},
{ path: '**', redirectTo: '' },
];
