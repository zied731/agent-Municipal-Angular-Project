import { Component, Inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-vehicule-form-component',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './vehicule-add.component.html',
  styleUrls: ['./vehicule-add.component.css']
})
export class VehiculeAddComponent {

  vehicule: any = {
    immatriculation: '',
    marque: '',
    modele: '',
    couleur: '',
    statut: 'en_attente',
    lieu: 'Centre',
    observations: '',
    agent_responsable: ''
  };

  successMessage = '';
  errorMessage = '';

  constructor(
    @Inject(DataService) private dataService: DataService,
    @Inject(Router) private router: Router
  ) {}

  addVehicule() {
    if (!this.vehicule.immatriculation || !this.vehicule.marque || !this.vehicule.modele) {
      this.errorMessage = 'Veuillez remplir les champs obligatoires';
      return;
    }

    const agent = JSON.parse(sessionStorage.getItem('agent')!);
    this.vehicule.agent_responsable = agent ? agent.nom : 'Inconnu';

    this.vehicule.date_entree = new Date().toLocaleString();
    this.dataService.addVehicule(this.vehicule);
    this.successMessage = 'Véhicule ajouté avec succès !';
    this.errorMessage = '';

    this.router.navigate(['/dashboard']);
  }
  retourDashboard() {
    this.router.navigate(['/dashboard']);
  }

}
