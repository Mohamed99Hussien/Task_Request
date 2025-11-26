import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './request-routing.module';
import { RequestHeaderComponent } from '../Requests/request-header/request-header.component';
import { RequestBodyComponent } from '../Requests/request-body/request-body.component';
import { RequestActionsComponent } from '../Requests/request-actions/request-actions.component';
import { RequestHistoryComponent } from '../Requests/request-history/request-history.component';
import { ButtonComponent } from '../shared/button/button.component';
import { RequestHomeComponent } from '../Requests/request-home/request-home.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RequestComponent } from '../Requests/request.component';
@NgModule({
  declarations: [
    RequestComponent,
    RequestHeaderComponent,
    RequestBodyComponent,
    RequestActionsComponent,
    RequestHistoryComponent,
    ButtonComponent,
    RequestHomeComponent,
    
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [RequestComponent]
})
export class RequestModule { }
