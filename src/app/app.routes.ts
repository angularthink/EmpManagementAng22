import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { EmployeeForm } from './pages/employee-form/employee-form';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Projects } from './pages/projects/projects';
import { ProjectsAssignment } from './pages/projects-assignment/projects-assignment';
import { Master } from './pages/master/master';


export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    {
        path: 'admin', component: Layout, children: [
            { path: 'dashboard', component: Dashboard },
            { path: 'employee-form', component: EmployeeForm },
            { path: 'employee-list', component: EmployeeList },
            { path: 'projects', component: Projects },
            { path: 'projects-assignment', component:ProjectsAssignment },
            { path: 'master', component: Master }
        ]
    }

];
