import { Injectable } from '@angular/core';

// Interface qui définit la structure du projet
export interface Projet {
  id: number;
  nom: string;
  statut: string;
}

@Injectable({
  providedIn: 'root' 
})
export class ProjetService {
  // Liste privée des projets
  private projets: Projet[] = [
    { id: 1, nom: 'Site web e-commerce', statut: 'En cours' },
    { id: 2, nom: 'Application mobile', statut: 'Terminé' },
    { id: 3, nom: 'API REST', statut: 'Planifié' },
    { id: 4, nom: 'Refonte base de données', statut: 'En cours' }
  ];

  // Compteur pour générer IDs automatiquement
  private nextId = 5;

  constructor() { }

  //Retourne copie de tous les projets

  getAllProjets(): Projet[] {
    return [...this.projets];
  }

  // retourne projet par ID
  getProjetById(id: number): Projet | undefined {
    return this.projets.find(p => p.id === id);
  }

  // Ajoute nouveau projet
  ajouterProjet(projet: Omit<Projet, 'id'>): void {
    const nouveauProjet: Projet = {
      ...projet,
      id: this.nextId++
    };
    this.projets.push(nouveauProjet);
  }
}