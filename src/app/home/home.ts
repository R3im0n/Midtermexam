import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Weather } from '../service/weather';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ CommonModule, RouterModule, FormsModule ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  city: string = '';
  weatherData: any = null;
  errorMessage: string = '';

  constructor(private weatherService: Weather){}

  getWeather(){
    this.weatherData = null;
    this.errorMessage = '';

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
      },
      error: () => {
        this.errorMessage = 'City Not found or API Error';
      }
    });
  }

  saveCity() {
    if (!this.weatherData) return;

    const saved = localStorage.getItem('savedCities');
    let savedCities = saved ? JSON.parse(saved) : [];

    const exists = savedCities.some(
      (c: any) => c.location.name === this.weatherData.location.name
    );

    if (!exists) {
      savedCities.push(this.weatherData);
      localStorage.setItem('savedCities', JSON.stringify(savedCities));
      alert(`${this.weatherData.location.name} saved successfully!`);
    } else {
      alert(`${this.weatherData.location.name} is already saved.`);
    }
  }
}
