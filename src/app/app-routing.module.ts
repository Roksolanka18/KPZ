import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Вставте ваші маршрути лінивого завантаження тут
const routes: Routes = [
  {
    path: 'supervisor',
    loadChildren: () => import('./features/supervisor/supervisor-module').then(m => m.SupervisorModule)
  },
  {
    path: 'student',
    loadChildren: () => import('./features/student/student-module').then(m => m.StudentModule)
  },
  {
    path: 'secretary',
    loadChildren: () => import('./features/secretary/secretary-module').then(m => m.SecretaryModule)
  },
  {
    path: '',
    redirectTo: 'supervisor',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { } // Зверніть увагу на ім'я класу