import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './core/layout/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet , SidebarComponent],
  template: `
    <div class="flex">
      <div class="flex-1">
        <router-outlet></router-outlet> <!-- Affiche la page actuelle (Dashboard) -->
      </div>
    </div>
  `
})
export class AppComponent {}
