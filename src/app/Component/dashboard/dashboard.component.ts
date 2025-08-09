import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { log } from 'console';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
 
  englishName: string = '';
  companyLogo: string = '';
  constructor(private router: Router) {}
  ngOnInit() {
    this.englishName = localStorage.getItem('englishName') || '';

    const storedLogo = localStorage.getItem('companyLogo');
    if (storedLogo) {
     
       
        this.companyLogo = `http://localhost:5078/${storedLogo}`;
        console.log(this.companyLogo);
    }
  }
  

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
