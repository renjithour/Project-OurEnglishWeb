import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  showAIBot = signal(false);

  openAIBot() {
    this.showAIBot.set(true);
  }

  closeAIBot() {
    this.showAIBot.set(false);
  }

  openAIBotFromMobile() {
    this.openAIBot();
    this.closeMobileMenu();
  }
  private languageService = inject(LanguageService);

  language = this.languageService.language;
  isMobileMenuOpen = signal(false);

  toggleLanguage() {
    this.languageService.toggleLanguage();
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((isOpen) => !isOpen);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  getNextLanguageName(): string {
    return this.languageService.getNextLanguageName();
  }

  getCurrentLanguageName(): string {
    return this.languageService.getLanguageName(this.languageService.language());
  }

  getCurrentLanguageCode(): string {
    return this.languageService.language();
  }

  t(key: string): string {
    return this.languageService.t(key);
  }
}
