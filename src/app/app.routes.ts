import { Routes } from '@angular/router';
import { ContactusComponent } from './components/contactus/contactus.component';
import { HeroComponent } from './components/hero/hero.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: '', component: HeroComponent },
  { path: 'home', component: HeroComponent },
  { path: 'education', component: HeroComponent }, // Placeholder - redirect to home for now
  { path: 'ai', component: HeroComponent }, // Placeholder - redirect to home for now
  { path: 'about', component: HeroComponent }, // Placeholder - redirect to home for now
  { path: 'contactus', component: ContactusComponent },
  { path: '**', redirectTo: '/' },
];
