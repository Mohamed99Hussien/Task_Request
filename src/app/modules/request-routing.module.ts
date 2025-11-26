import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // { path: '', redirectTo: 'requests-home', pathMatch: 'full' },
  // { path: 'requests-home', component: RequestHomeComponent },
  // { path: '**', redirectTo: 'requests-home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
