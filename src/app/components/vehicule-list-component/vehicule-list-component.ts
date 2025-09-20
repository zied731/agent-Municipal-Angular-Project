import {Component, OnInit, Inject} from '@angular/core';
import {NgClass, NgForOf, NgIf, TitleCasePipe} from '@angular/common';
import {Router} from '@angular/router';
import {DataService} from '../../services/data.service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-vehicule-list-component',
  standalone: true,
  templateUrl: './vehicule-list-component.html',
  imports: [NgForOf, NgClass, TitleCasePipe, FormsModule, NgIf],
  styleUrls: ['./vehicule-list-component.css']
})
export class VehiculeListComponent implements OnInit {
  vehicules: any[] = [];
  filteredVehicules: any[] = [];
  modalVehicule: any = null;

  currentPage = 1;
  pageSize = 5;

  searchQuery = {
    immatriculation: '',
    statut: ''
  };

  constructor(
    private router: Router, private dataService: DataService) {}

  ngOnInit() {
    this.loadVehicules();
  }

  loadVehicules() {
    this.vehicules = this.dataService.getVehicules() || [];
    this.filteredVehicules = [...this.vehicules];
  }

  pagedVehicules() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredVehicules.slice(start, start + this.pageSize);
  }

  totalPages() {
    return Math.ceil(this.filteredVehicules.length / this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages()) this.currentPage++;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  retourDashboard() {
    this.router.navigate(['/dashboard']);
  }

  search() {
    this.filteredVehicules = this.dataService.searchVehicule(this.searchQuery);
    this.currentPage = 1;
  }

  resetSearch() {
    this.searchQuery = {immatriculation: '', statut: ''};
    this.filteredVehicules = [...this.vehicules];
    this.currentPage = 1;
  }

  deleteVehicule(v: any) {
    if (confirm(`Voulez-vous vraiment supprimer le véhicule ${v.immatriculation} ?`)) {
      this.vehicules = this.vehicules.filter(veh => veh.immatriculation !== v.immatriculation);
      this.dataService.deleteVehicule(this.vehicules);
      this.resetSearch();
    }
  }

  getContrastingColor(color: string): string {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return 'black';
    ctx.fillStyle = color;
    const rgb = ctx.fillStyle.match(/\d+/g)?.map(Number) || [255, 255, 255];
    const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
    return brightness > 125 ? 'black' : 'white';
  }

  openUpdateModal(v: any) {
    this.modalVehicule = {...v};
  }

  closeModal() {
    this.modalVehicule = null;
  }

  confirmUpdate() {
    if (this.modalVehicule) {
      if (confirm(`Confirmer le changement de statut vers "${this.modalVehicule.statut}" ?`)) {
        this.dataService.updateVehicule(this.modalVehicule.immatriculation, this.modalVehicule.statut);
        this.loadVehicules();
        this.closeModal();
      }
    }
  }
}
