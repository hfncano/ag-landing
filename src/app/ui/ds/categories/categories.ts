import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
interface Category {
  name: string;
  image: string;
  count: number;
  size: 'large' | 'small';
}

@Component({
  selector: 'app-categories',
  imports: [NgClass],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {
  categories: Category[] = [
    {
      name: 'Propiedades',
      image: 'main/category_house.jpg',
      count: 24,
      size: 'large',
    },
    {
      name: 'Aviación',
      image: 'main/category_helicopter.jpg',
      count: 12,
      size: 'small',
    },
    {
      name: 'Náutica',
      image: 'main/category_yacht.jpg',
      count: 8,
      size: 'small',
    },
    {
      name: 'Automotriz',
      image: 'main/category_vehicle.jpg',
      count: 36,
      size: 'large',
    },
  ];
}
