import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../shared/components/card.component';

@Component({
  selector: 'app-certification',
  standalone: true,
  imports: [CommonModule, CardComponent],
  template: `
    <div class="space-y-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Mes Certifications</h1>
        <p class="text-gray-500">Validez vos compétences et partagez votre succès.</p>
      </div>

      <div class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 class="text-2xl font-bold text-white mb-2">Prêt pour votre prochain défi ?</h2>
          <p class="text-indigo-100 max-w-md">L'examen final pour la certification "Architecte Blockchain" est maintenant disponible pour vous.</p>
        </div>
        <button class="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition whitespace-nowrap">
          Passer l'examen
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div *ngFor="let cert of certifications()" class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col md:flex-row gap-6">
          <div class="w-24 h-24 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0 border border-indigo-100">
            <span class="text-4xl">📜</span>
          </div>
          <div class="flex-1">
            <div class="flex items-center justify-between">
              <h3 class="text-xl font-bold">{{ cert.name }}</h3>
              <span class="text-xs font-bold uppercase text-green-600 px-2 py-1 bg-green-50 rounded">Délivré</span>
            </div>
            <p class="text-sm text-gray-500 mt-1">Délivré le {{ cert.date }} • ID: {{ cert.id }}</p>
            <div class="mt-4 flex gap-3">
              <button class="text-sm font-semibold text-indigo-600 px-4 py-2 bg-indigo-50 rounded-lg hover:bg-indigo-100">Voir PDF</button>
              <button class="text-sm font-semibold text-gray-600 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">Partager sur LinkedIn</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CertificationComponent {
  certifications = signal([
    { name: 'Expert Frontend Angular', date: '12 Janv 2024', id: 'CRT-9823-A' },
    { name: 'Solidity Developer', date: '05 Nov 2023', id: 'CRT-4512-S' }
  ]);
}
