import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar.component';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <div class="flex h-screen bg-gray-50 overflow-hidden">
      <app-sidebar [isCollapsed]="isSidebarCollapsed()"></app-sidebar>
      
      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <app-navbar (toggleSidebar)="onToggleSidebar()"></app-navbar>
        
        <main class="flex-1 overflow-y-auto p-4 md:p-8">
          <div class="mx-auto max-w-7xl">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `
})
export class LayoutComponent {
  isSidebarCollapsed = signal(false);

  onToggleSidebar() {
    this.isSidebarCollapsed.update(v => !v);
  }
}
