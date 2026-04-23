import { Component, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { PropertyImage } from '../../../domain/models/property-image.model';

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel implements OnInit, OnDestroy {
  private subscription: Subscription = new Subscription();
  currentIndex: WritableSignal<number> = signal(0);
  propertyImages: PropertyImage[] = [
    {
      id: '1',
      src: '/hero/car.jpg',
      alt: 'Fachada principal de la mansión',
      title: 'AltaGama',
      description: 'Soluciones de lujo',
    },
    {
      id: '2',
      src: '/hero/helicoptero.jpg',
      alt: 'Sala principal de la mansión',
      title: 'AltaGama',
      description: 'Soluciones de lujo',
    },
    {
      id: '3',
      src: '/hero/yate2.jpg',
      alt: 'Cocina gourmet equipada',
      title: 'AltaGama',
      description: 'Soluciones de lujo',
    },
  ];

  ngOnInit(): void {
    const carouselInterval$ = interval(10000);

    this.subscription = carouselInterval$.subscribe(() => {
      this.nextImage();
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  nextImage(): void {
    const nextIndex = (this.currentIndex() + 1) % this.propertyImages.length;
    this.currentIndex.set(nextIndex);
  }

  prevImage(): void {
    const prevIndex =
      (this.currentIndex() - 1 + this.propertyImages.length) % this.propertyImages.length;
    this.currentIndex.set(prevIndex);
  }

  goToImage(index: number): void {
    this.currentIndex.set(index);
  }
}
