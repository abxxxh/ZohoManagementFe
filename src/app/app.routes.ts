import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Employees } from './components/employees/employees';
import { Newemployee } from './components/newemployee/newemployee';
import { Notfound } from './components/notfound/notfound';
import { Features } from './components/features/features';

export const routes: Routes = [
    {path:'',component:Home},
     {path:'employees',component:Employees},
      {path:'newemployee',component:Newemployee},
       {path:'newemployee/:id',component:Newemployee},
       {path:'features',component:Features},
       {path:'notfound',component:Notfound},
       {path:'**',component:Notfound}
    
];
