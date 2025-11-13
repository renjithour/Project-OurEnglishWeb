import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DaxSupportService {
  // Signal to track if the support popup is open
  isPopupOpen = signal(false);

  // Method to toggle the popup
  togglePopup() {
    this.isPopupOpen.update((isOpen) => !isOpen);
  }

  // Method to open the popup
  openPopup() {
    this.isPopupOpen.set(true);
  }

  // Method to close the popup
  closePopup() {
    this.isPopupOpen.set(false);
  }
}
