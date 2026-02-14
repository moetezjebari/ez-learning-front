import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside 
      class="bg-indigo-900 text-white transition-all duration-300 ease-in-out flex flex-col h-full"
      [class.w-64]="!isCollapsed"
      [class.w-20]="isCollapsed">
      
      <div class="h-16 flex items-center px-6 bg-indigo-950">
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center shrink-0">
             <span class="text-indigo-900 font-bold">E</span>
          </div>
          <span class="text-xl font-bold tracking-tight" *ngIf="!isCollapsed">EduChain</span>
        </div>
      </div>

      <nav class="flex-1 px-3 mt-6 space-y-1">
        <a *ngFor="let item of menuItems"
           [routerLink]="item.path"
           routerLinkActive="bg-indigo-800 text-white"
           class="flex items-center p-3 rounded-lg hover:bg-indigo-800/50 transition-colors group">
          <span class="text-xl" [attr.aria-label]="item.label">{{ item.icon }}</span>
          <span class="ml-3 font-medium whitespace-nowrap" *ngIf="!isCollapsed">{{ item.label }}</span>
        </a>
      </nav>

      <div class="p-4 border-t border-indigo-800">
        <div class="flex items-center gap-3">
          <img src="https://picsum.photos/seed/user/100/100" class="w-10 h-10 rounded-full border-2 border-indigo-500" />
          <div class="overflow-hidden" *ngIf="!isCollapsed">
            <p class="text-sm font-semibold truncate">Alex Dupont</p>
            <p class="text-xs text-indigo-300 truncate">Étudiant Pro</p>
          </div>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  @Input() isCollapsed = false;

  menuItems = [
    { label: 'Tableau de bord', path: '/dashboard', icon: '📊' },
    { label: 'Formations', path: '/training', icon: '📚' },
    { label: 'Certifications', path: '/certification', icon: '🛡️' },
    { label: 'Recrutement', path: '/recruitment', icon: '💼' },
    { label: 'Hackathons', path: '/hackathons', icon: '🚀' },
  ];
}
