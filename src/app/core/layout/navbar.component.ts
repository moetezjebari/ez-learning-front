import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div class="flex items-center gap-4">
        <button 
          (click)="toggleSidebar.emit()"
          class="p-2 hover:bg-gray-100 rounded-md lg:block">
          <span class="text-xl">☰</span>
        </button>
        
        <div class="relative hidden md:block">
          <span class="absolute inset-y-0 left-3 flex items-center text-gray-400">🔍</span>
          <input 
            type="text" 
            placeholder="Rechercher une formation..." 
            class="pl-10 pr-4 py-2 border border-gray-300 rounded-full bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 lg:w-96"
          />
        </div>
      </div>

      <div class="flex items-center gap-4">
        <button class="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full">
          <span>🔔</span>
          <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          Passer au Premium
        </button>
      </div>
    </header>
  `
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
}
