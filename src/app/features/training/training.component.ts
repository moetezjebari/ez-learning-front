import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-training',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Catalogue de formations</h1>
          <p class="text-gray-500">Explorez de nouveaux horizons techniques.</p>
        </div>
        <div class="flex gap-2">
          <button class="bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium">Filtres</button>
          <select class="bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium">
            <option>Trier par plus récent</option>
            <option>Trier par popularité</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let course of courses()" class="bg-white rounded-2xl overflow-hidden border border-gray-200 flex flex-col group card-hover">
          <div class="h-48 bg-indigo-100 relative overflow-hidden">
            <img [src]="course.image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute top-4 left-4">
              <span class="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-indigo-600 uppercase">{{ course.category }}</span>
            </div>
          </div>
          <div class="p-6 flex-1 flex flex-col">
            <h3 class="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{{ course.title }}</h3>
            <p class="mt-2 text-gray-500 text-sm line-clamp-2">{{ course.description }}</p>
            
            <div class="mt-4 flex items-center gap-2">
              <img [src]="course.instructorImage" class="w-6 h-6 rounded-full" />
              <span class="text-xs text-gray-600">{{ course.instructor }}</span>
            </div>

            <div class="mt-6 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="text-xs text-gray-500 uppercase font-semibold">Durée</span>
                <span class="text-sm font-bold">{{ course.duration }}</span>
              </div>
              <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TrainingComponent {
  courses = signal([
    {
      title: 'Fullstack Next.js & TypeScript',
      description: 'Maîtrisez le framework web le plus populaire pour créer des applications scalables.',
      category: 'Développement Web',
      image: 'https://picsum.photos/seed/web/800/600',
      instructor: 'Jean dev',
      instructorImage: 'https://picsum.photos/seed/p1/50/50',
      duration: '45 heures',
    },
    {
      title: 'UI/UX Design Masterclass',
      description: 'Apprenez les principes fondamentaux du design pour créer des interfaces sublimes.',
      category: 'Design',
      image: 'https://picsum.photos/seed/design/800/600',
      instructor: 'Sarah Graphic',
      instructorImage: 'https://picsum.photos/seed/p2/50/50',
      duration: '20 heures',
    },
    {
      title: 'Cybersecurity Fundamentals',
      description: 'Protégez vos applications contre les attaques les plus courantes.',
      category: 'Sécurité',
      image: 'https://picsum.photos/seed/security/800/600',
      instructor: 'Max Hack',
      instructorImage: 'https://picsum.photos/seed/p3/50/50',
      duration: '32 heures',
    }
  ]);
}
