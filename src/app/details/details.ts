import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Weather } from '../service/weather';

@Component({
  selector: 'app-details',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  weatherData: any = null;

  ngOnInit() {
    const saved = sessionStorage.getItem('selectedCity');
    if (saved) {
      this.weatherData = JSON.parse(saved);
    } else {
      alert('No city selected.');
    }
  }
}
