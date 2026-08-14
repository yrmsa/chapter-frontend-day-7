import { Routes } from '@angular/router';
import { NotFoundComponent } from './not-found/not-found.component';
import { HomeComponent } from './home/home.component';
import { EmployeeAddressComponent } from './employee-address/employee-address.component';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "/home",
        pathMatch: "full"
    },
    {
        path: "home",
        component: HomeComponent
    },
    {
        path: "employee/:id",
        // lazy load
        loadComponent: async () => {
            return import('./employee-header/employee-header.component')
                .then(c => c.EmployeeHeaderComponent);
        },
        children: [
            {
                path: "address", // /employee/:id/address
                component: EmployeeAddressComponent
            }
        ]
    },

    // wildcard for path not match
    // must be always at the end of the array
    {
        path: "**",
        component: NotFoundComponent
    }
];
