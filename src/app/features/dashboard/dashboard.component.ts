import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../shared/components/card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardComponent],
  template: `
    <div class="space-y-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Bienvenue, Alex ! 👋</h1>
        <p class="text-gray-500">Voici un aperçu de votre progression cette semaine.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <app-card *ngFor="let stat of stats()" [title]="stat.label">
          <div class="flex items-center justify-between">
            <span class="text-3xl font-bold">{{ stat.value }}</span>
            <span [class]="stat.trendUp ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'" class="px-2 py-1 rounded-full text-xs font-medium">
              {{ stat.trendUp ? '↑' : '↓' }} {{ stat.trend }}
            </span>
          </div>
        </app-card>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-8">
          <app-card title="Formations en cours">
            <div class="space-y-6">
              <div *ngFor="let course of activeCourses()" class="flex items-center gap-4 group">
                <div class="w-16 h-16 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                  <span class="text-2xl">{{ course.icon }}</span>
                </div>
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-900 group-hover:text-indigo-600 cursor-pointer">{{ course.name }}</h4>
                  <div class="mt-2 w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-indigo-600 h-2 rounded-full" [style.width.%]="course.progress"></div>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-sm font-bold text-gray-700">{{ course.progress }}%</span>
                </div>
              </div>
            </div>
          </app-card>
        </div>

        <!-- Sidebar Content -->
        <div class="space-y-8">
          <app-card title="Badges récemment gagnés">
            <div class="grid grid-cols-3 gap-2">
              <div *ngFor="let badge of badges()" class="aspect-square rounded-full bg-yellow-50 flex items-center justify-center border border-yellow-200">
                <span class="text-2xl">{{ badge }}</span>
              </div>
            </div>
            <button class="mt-4 w-full text-indigo-600 text-sm font-semibold hover:underline">Voir tous les badges</button>
          </app-card>

          <app-card title="Hackathons à venir">
            <div class="space-y-4">
              <div *ngFor="let hack of hackathons()" class="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <p class="text-sm font-bold">{{ hack.name }}</p>
                <div class="flex items-center justify-between mt-1">
                   <span class="text-xs text-gray-500">{{ hack.date }}</span>
                   <span class="text-xs px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full font-medium">Live</span>
                </div>
              </div>
            </div>
          </app-card>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  stats = signal([
    { label: 'Heures apprises', value: '24.5', trend: '12%', trendUp: true },
    { label: 'Certificats', value: '4', trend: '2', trendUp: true },
    { label: 'Points RP', value: '1,250', trend: '5%', trendUp: true },
    { label: 'Position', value: '#12', trend: '3', trendUp: false },
  ]);

  activeCourses = signal([
    { name: 'Introduction à la Blockchain Eth', icon: '⛓️', progress: 75 },
    { name: 'Architecture Angular Avancée', icon: '🅰️', progress: 42 },
    { name: 'Web3 Security Principles', icon: '🛡️', progress: 15 },
  ]);

  badges = signal(['🥇', '🎯', '🔥', '💎', '🎨', '🚀']);

  hackathons = signal([
    { name: 'Eth Paris 2024', date: 'Dans 3 jours' },
    { name: 'AI Summer Hack', date: 'Le 15 Juillet' }
  ]);
}
