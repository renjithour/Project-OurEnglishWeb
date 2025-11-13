import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WhyChooseComponent } from '../why-choose/why-choose.component';
import { AchievementComponent } from '../achievement/achievement.component';
import { LearnersSayComponent } from '../../learners-say/learners-say.component';

@Component({
  selector: 'app-remaining-sections',
  standalone: true,
  imports: [CommonModule, AchievementComponent, LearnersSayComponent],
  templateUrl: './remaining-sections.component.html',
  styleUrls: ['./remaining-sections.component.css'],
})
export class RemainingSectionsComponent {}
