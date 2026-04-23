import { Component } from '@angular/core';

interface Listing {
  title: string;
  description: string;
  price: string;
  type: 'En Venta' | 'Alquiler Privado';
  image: string;
}

@Component({
  selector: 'app-listings',
  imports: [],
  templateUrl: './listings.html',
  styleUrl: './listings.scss',
})
export class Listings {
  listings: Listing[] = [
    {
      title: 'Penthouse Meridian',
      description: 'Tres niveles con piscina privada y vistas panorámicas.',
      price: '$58,000,000',
      type: 'En Venta',
      image: 'main/penthouse.jpg',
    },
    {
      title: "Villa Étoile d'Azur",
      description: 'Retiro privado con servicio completo en Exuma.',
      price: '$220,000 / semana',
      type: 'Alquiler Privado',
      image: 'main/house.jpg',
    },
    {
      title: '1963 250 GT Lusso',
      description: 'Ejemplar certificado con números originales.',
      price: 'Consulta Privada',
      type: 'En Venta',
      image: 'main/ferrari.jpg',
    },
  ];
}
