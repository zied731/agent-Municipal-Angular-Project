import {Component, OnInit, Inject} from '@angular/core';
import {DataService} from '../../services/data.service';
import {Router} from '@angular/router';
import {NgClass, NgForOf} from '@angular/common';

@Component({
  selector: 'app-dashboard-component',
  standalone: true,
  imports: [
    NgClass,
    NgForOf
  ],
  templateUrl: './dashboard-component.html',
  styleUrls: ['./dashboard-component.css']
})
export class DashboardComponent implements OnInit {

  totalVehicules: number = 0;
  vehiculesEnAttente: number = 0;
  vehiculesLiberes: number = 0;
  vehiculesDetruits: number = 0;

  statistiquesParLieu: any[] = [];
  evolutionMensuelle: any[] = [];

  dernieresActivites: any[] = [];

  agentConnecte: any = null;
  nouveauVehicule: any = {
    immatriculation: '',
    marque: '',
    modele: '',
    couleur: '',
    statut: 'en_attente',
    lieu: 'Centre',
    observations: ''
  };

  constructor(
    @Inject(DataService) private dataService: DataService,
    @Inject(Router) private router: Router
  ) {
  }

  ngOnInit() {
    this.loadAgentConnecte();
    this.loadStatistiques();
    this.loadDernieresActivites();
  }

  loadAgentConnecte() {
    this.agentConnecte = this.dataService.getAgentConnecte();
  }

  loadStatistiques() {
    const vehicules = this.dataService.getVehicules();

    this.totalVehicules = vehicules.length;
    this.vehiculesEnAttente = vehicules.filter((v: { statut: string; }) => v.statut === 'en_attente').length;
    this.vehiculesLiberes = vehicules.filter((v: { statut: string; }) => v.statut === 'libere').length;
    this.vehiculesDetruits = vehicules.filter((v: { statut: string; }) => v.statut === 'detruit').length;

    this.calculerStatistiquesParLieu(vehicules);
    this.genererEvolutionMensuelle();
  }

  calculerStatistiquesParLieu(vehicules: any[]) {
    const lieux = ['Centre', 'Nord', 'Sud', 'Est'];
    this.statistiquesParLieu = lieux.map(lieu => ({
      lieu,
      total: vehicules.filter(v => v.lieu === lieu).length,
      enAttente: vehicules.filter(v => v.lieu === lieu && v.statut === 'en_attente').length,
      liberes: vehicules.filter(v => v.lieu === lieu && v.statut === 'libere').length
    }));
  }

  genererEvolutionMensuelle() {
    const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'];
    this.evolutionMensuelle = mois.map(mois => ({
      mois,
      nouveaux: Math.floor(Math.random() * 20) + 5,
      liberes: Math.floor(Math.random() * 15) + 3
    }));
  }

  loadDernieresActivites() {
    const vehicules = this.dataService.getVehicules();
    this.dernieresActivites = vehicules
      .sort((a: { date_entree: string | number | Date; }, b: {
        date_entree: string | number | Date;
      }) => new Date(b.date_entree).getTime() - new Date(a.date_entree).getTime())
      .slice(0, 5)
      .map((v: { statut: string; marque: any; modele: any; immatriculation: any; date_entree: any; lieu: any; }) => ({
        type: this.getTypeActivite(v.statut),
        description: `${v.marque} ${v.modele} (${v.immatriculation})`,
        date: v.date_entree,
        statut: v.statut,
        lieu: v.lieu
      }));
  }

  getTypeActivite(statut: string): string {
    switch (statut) {
      case 'en_attente':
        return 'Véhicule ajouté';
      case 'libere':
        return 'Véhicule libéré';
      case 'detruit':
        return 'Véhicule détruit';
      default:
        return 'Action inconnue';
    }
  }

  ajouterVehicule() {
    this.router.navigate(['/ajouter']);
  }

  voirTousVehicules() {
    this.router.navigate(['/vehicules']);
  }

  downloadReport(format: 'csv' | 'json' = 'csv') {
    const content = this.dataService.generateVehiculeReport(format);
    const blob = new Blob([content], {type: format === 'csv' ? 'text/csv' : 'application/json'});
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vehicules_report.${format}`;
    a.click();
    window.URL.revokeObjectURL(url);
  }


  deconnexion() {
    sessionStorage.removeItem('agent');
    this.router.navigate(['/login']);
  }

  get pourcentageEnAttente(): number {
    return this.totalVehicules > 0 ? Math.round((this.vehiculesEnAttente / this.totalVehicules) * 100) : 0;
  }

  get pourcentageLiberes(): number {
    return this.totalVehicules > 0 ? Math.round((this.vehiculesLiberes / this.totalVehicules) * 100) : 0;
  }

  get pourcentageDetruits(): number {
    return this.totalVehicules > 0 ? Math.round((this.vehiculesDetruits / this.totalVehicules) * 100) : 0;
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'en_attente':
        return 'status-warning';
      case 'libere':
        return 'status-success';
      case 'detruit':
        return 'status-danger';
      default:
        return 'status-default';
    }
  }
}
