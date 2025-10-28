import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Weather } from '../service/weather';
import { Home } from '../home/home';

@Component({
  selector: 'app-saved-cities',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './saved-cities.html',
  styleUrl: './saved-cities.css',
})
export class SavedCities implements OnInit {
  savedCities: any[] = [];

  
  ngOnInit() {
    const saved = localStorage.getItem('savedCities');
    if (saved) {
      this.savedCities = JSON.parse(saved);
    }
  }

  removeCity(index: number) {
    const cityName = this.savedCities[index].location.name;
    this.savedCities.splice(index, 1);
    localStorage.setItem('savedCities', JSON.stringify(this.savedCities));
    alert(`${cityName} has been removed!`);
  }
}
