import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recruitment',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Opportunités de Carrière</h1>
        <p class="text-gray-500">Basé sur vos compétences validées sur EduChain.</p>
      </div>

      <div class="space-y-4">
        <div *ngFor="let job of jobs()" class="bg-white border border-gray-200 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 card-hover">
          <div class="flex gap-4">
            <div class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
              <img [src]="job.logo" class="w-8 h-8 object-contain rounded" />
            </div>
            <div>
              <h3 class="text-lg font-bold text-gray-900">{{ job.title }}</h3>
              <p class="text-indigo-600 font-medium text-sm">{{ job.company }}</p>
              <div class="flex items-center gap-3 mt-2">
                <span class="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-medium">{{ job.type }}</span>
                <span class="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-medium">{{ job.location }}</span>
                <span class="text-xs bg-blue-50 px-2 py-1 rounded text-blue-600 font-bold">{{ job.salary }}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-4 border-t md:border-t-0 pt-4 md:pt-0">
            <div class="text-right hidden md:block">
              <p class="text-xs text-gray-400">Match Skill</p>
              <p class="text-sm font-bold text-green-600">{{ job.match }}%</p>
            </div>
            <button class="flex-1 md:flex-none px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition">
              Candidater
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RecruitmentComponent {
  jobs = signal([
    {
      title: 'Senior Angular Developer',
      company: 'TechCorp SA',
      logo: 'https://picsum.photos/seed/comp1/100/100',
      type: 'CDI',
      location: 'Paris (Hybride)',
      salary: '55k€ - 75k€',
      match: 94
    },
    {
      title: 'Lead Blockchain Engineer',
      company: 'CryptoFlow',
      logo: 'https://picsum.photos/seed/comp2/100/100',
      type: 'CDI / Remote',
      location: 'Full Remote',
      salary: '80k€ - 110k€',
      match: 87
    },
    {
      title: 'Product Designer (Contract)',
      company: 'StarDesign',
      logo: 'https://picsum.photos/seed/comp3/100/100',
      type: 'Freelance',
      location: 'Lyon',
      salary: '450€ - 600€ / J',
      match: 65
    }
  ]);
}
