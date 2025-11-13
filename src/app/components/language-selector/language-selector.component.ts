import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService, Language } from '../../services/language.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './language-selector.component.html',
  styleUrls: [],
})
export class LanguageSelectorComponent {
  private languageService = inject(LanguageService);

  currentLanguage = this.languageService.language;
  isDropdownOpen = signal(false);

  languages = [
    { code: 'en' as Language, name: 'English', native: 'EN' },
    { code: 'ar' as Language, name: 'العربية', native: 'عربي' },
    { code: 'hi' as Language, name: 'हिंदी', native: 'हिं' },
  ];

  toggleDropdown() {
    this.isDropdownOpen.update((isOpen) => !isOpen);
  }

  closeDropdown() {
    this.isDropdownOpen.set(false);
  }

  selectLanguage(lang: Language) {
    this.languageService.setLanguage(lang);
    this.closeDropdown();
  }

  getCurrentLanguageName(): string {
    const current = this.languages.find(
      (lang) => lang.code === this.currentLanguage()
    );
    return current?.native || 'EN';
  }
}
