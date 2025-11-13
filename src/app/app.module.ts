import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FooterComponent } from './components/footer/footer.component';
import { ContactusComponent } from './components/contactus/contactus.component';

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    FooterComponent,
    ContactusComponent,
    // Add other modules here
  ],
  providers: [],
  // No bootstrap needed for standalone app
})
export class AppModule {}
