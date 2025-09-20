import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('AgentMunicipalProject');

  constructor() {
    this.initLocalStorage();
  }

  private initLocalStorage() {
    // Agents
    if (!localStorage.getItem('agents')) {
      const agents = [
        {
          email: 'agent1@test.com',
          password: '123',
          prenom: 'Ahmed',
          nom: 'Ben Salah',
          matricule: 'AG001',
          zone: 'Centre',
          actif: true
        },
        {
          email: 'agent2@test.com',
          password: '123',
          prenom: 'Fatma',
          nom: 'Khedher',
          matricule: 'AG002',
          zone: 'Nord',
          actif: true
        },
        {
          email: 'agent3@test.com',
          password: '123',
          prenom: 'Ali',
          nom: 'Trabelsi',
          matricule: 'AG003',
          zone: 'Sud',
          actif: true
        },
        {
          email: 'agent4@test.com',
          password: '123',
          prenom: 'Sonia',
          nom: 'Mokni',
          matricule: 'AG004',
          zone: 'Est',
          actif: true
        },
        {
          email: 'agent5@test.com',
          password: '123',
          prenom: 'Mohamed',
          nom: 'Latrech',
          matricule: 'AG005',
          zone: 'Centre',
          actif: true
        }
      ];
      localStorage.setItem('agents', JSON.stringify(agents));
    }

    // Véhicules
    if (!localStorage.getItem('vehicules')) {
      const agents = JSON.parse(localStorage.getItem('agents')!);
      const vehicules = [];
      const marques = ['Toyota', 'Renault', 'Peugeot', 'Mercedes', 'BMW', 'Hyundai', 'Kia', 'Fiat'];
      const modeles = ['Corolla', 'Clio', '208', 'C180', 'X5', 'i20', 'Sportage', 'Punto'];
      const couleurs = ['Rouge', 'Bleu', 'Noir', 'Blanc', 'Gris', 'Vert', 'Jaune', 'Orange'];
      const statuts = ['en_attente', 'libere', 'detruit'];

      for (let i = 1; i <= 50; i++) {
        const immatriculation = `TN${100 + i}${String.fromCharCode(64 + (i % 26))}${String.fromCharCode(65 + (i % 26))}`;
        const marque = marques[Math.floor(Math.random() * marques.length)];
        const modele = modeles[Math.floor(Math.random() * modeles.length)];
        const couleur = couleurs[Math.floor(Math.random() * couleurs.length)];
        const statut = statuts[Math.floor(Math.random() * statuts.length)];
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        const date_entree = date.toISOString().split('T')[0];

        vehicules.push({
          immatriculation, marque, modele, couleur, date_entree, statut,
          pv: `PV${1000 + i}`,
          date_paiement: statut === 'libere' ? date_entree : null,
          proprietaire: `Proprietaire ${i}`,
          contact: `9988${1000 + i}`,
          lieu: ['Centre', 'Nord', 'Sud', 'Est'][i % 4],
          observations: ['Récupération en attente', 'Non réclamé', 'Accident'][i % 3],
          agent_responsable: agents[i % agents.length].nom
        });
      }

      localStorage.setItem('vehicules', JSON.stringify(vehicules));
    }
  }
}
