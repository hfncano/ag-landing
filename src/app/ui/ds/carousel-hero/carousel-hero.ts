import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Subscription, interval } from 'rxjs';

interface Slide {
  image: string;
  alt: string;
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  cta: string;
}

@Component({
  selector: 'app-carousel-hero',
  imports: [],
  templateUrl: './carousel-hero.html',
  styleUrl: './carousel-hero.scss',
})
export class CarouselHero implements OnInit {
  private subscription: Subscription = new Subscription();
  currentIndex: WritableSignal<number> = signal(0);
  intervalId: any;

  ngOnInit(): void {
    const carouselInterval$ = interval(8000);

    this.subscription = carouselInterval$.subscribe(() => {
      this.next();
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  next(): void {
    const nextIndex = (this.currentIndex() + 1) % this.slides.length;
    this.currentIndex.set(nextIndex);
  }

  prev(): void {
    const prevIndex = (this.currentIndex() - 1 + this.slides.length) % this.slides.length;
    this.currentIndex.set(prevIndex);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }

  //currentIndex = 0;

  slides: Slide[] = [
    {
      image: '/images/terraza.jpg',
      alt: 'Finca de lujo',
      titleLine1: 'La Cúspide',
      titleHighlight: 'del Buen Vivir',
      subtitle: 'Un ecosistema curado para coleccionistas exigentes',
      cta: 'Explorar la Colección'
    },
    {
      image: '/hero/car2.jpg',
      alt: 'Jet privado',
      titleLine1: 'Horizontes',
      titleHighlight: 'Sin Límites',
      subtitle: 'Aviación privada para exploradores globales',
      cta: 'Explorar la Colección'
    }
  ];

  // next() {
  //   this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  // }

  // prev() {
  //   this.currentIndex =
  //     (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  // }

  // goTo(index: number) {
  //   this.currentIndex = index;
  // }
}
