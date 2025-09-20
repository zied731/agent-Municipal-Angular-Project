import {Injectable} from '@angular/core';

@Injectable({providedIn: 'root'})
export class DataService {

  login(email: string, password: string) {
    const agentsStr = localStorage.getItem('agents');
    if (!agentsStr) {
      console.log('Aucun agent trouvé dans le localStorage.');
      return null;
    }

    const agents = JSON.parse(agentsStr);

    const user = agents.find((a: any) =>
      a.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      a.password.trim() === password.trim()
    );

    if (user) {
      console.log('Utilisateur trouvé :', user);
      sessionStorage.setItem('agent', JSON.stringify(user));
      return {...user};
    } else {
      console.log('Aucun utilisateur correspondant. Email ou mot de passe incorrect.');
      return null;
    }
  }

  getAgentConnecte() {
    const agent = sessionStorage.getItem('agent');
    return agent ? JSON.parse(agent) : null;
  }


  getVehicules() {
    const data = localStorage.getItem('vehicules');
    return data ? JSON.parse(data) : [];
  }

  addVehicule(vehicule: any) {
    const vehicules = this.getVehicules();
    vehicules.push(vehicule);
    localStorage.setItem('vehicules', JSON.stringify(vehicules));
  }

  updateVehicule(immatriculation: string, statut: string) {
    const vehicules = this.getVehicules();
    const vehicule = vehicules.find((v: any) => v.immatriculation === immatriculation);
    if (vehicule) {
      vehicule.statut = statut;
      if (statut === 'libere') vehicule.date_paiement = new Date().toISOString().split('T')[0];
      localStorage.setItem('vehicules', JSON.stringify(vehicules));
    }
  }

  searchVehicule(query: any) {
    const vehicules = this.getVehicules();
    return vehicules.filter((v: any) =>
      (!query.immatriculation || v.immatriculation.includes(query.immatriculation)) &&
      (!query.statut || v.statut === query.statut)
    );
  }

  deleteVehicule(vehicules: any[]) {
    localStorage.setItem('vehicules', JSON.stringify(vehicules));
  }
  generateVehiculeReport(format: 'csv' | 'json' = 'csv'): string {
    const vehicules = this.getVehicules();

    if (format === 'json') {
      return JSON.stringify(vehicules, null, 2);
    }

    if (!vehicules || vehicules.length === 0) return '';

    const headers = Object.keys(vehicules[0]);
    const csvRows = [
      headers.join(','), // ligne des titres
      ...vehicules.map((v: { [x: string]: any; }) =>
        headers.map(h => `"${v[h] ?? ''}"`).join(',')
      )
    ];

    return csvRows.join('\n');
  }

}
