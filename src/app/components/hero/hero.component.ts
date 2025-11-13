import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DaxSupportService } from '../../services/dax-support.service';
import { FooterComponent } from '../footer/footer.component';
import { ContactusComponent } from '../contactus/contactus.component';
import { HeroBannerComponent } from './hero-banner/hero-banner.component';
import { HomeImageComponent } from './home-image/home-image.component';
import { WhyChooseComponent } from './why-choose/why-choose.component';
import { RiseToWorldComponent } from './rise-to-world/rise-to-world.component';
import { AwakeningLearningComponent } from './awakening-learning/awakening-learning.component';
import { AchievementComponent } from './achievement/achievement.component';
import { JourneyComponent } from './journey/journey.component';
import { RemainingSectionsComponent } from './remaining-sections/remaining-sections.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    CommonModule,
    HeroBannerComponent,
    HomeImageComponent,
    WhyChooseComponent,
    RiseToWorldComponent,
    AwakeningLearningComponent,
    AchievementComponent,
    JourneyComponent,
    RemainingSectionsComponent,
    FooterComponent,
    ContactusComponent,
  ],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
})
export class HeroComponent {}
