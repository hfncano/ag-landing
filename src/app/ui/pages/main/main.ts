import { AfterViewInit, Component, ElementRef, HostListener, Input, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { CarouselHero } from '../../ds/carousel-hero/carousel-hero';
import { Categories } from '../../ds/categories/categories';
import { Listings } from '../../ds/listings/listings';
import { RentalForm } from '../../ds/rental-form/rental-form';

@Component({
  selector: 'app-main',
  imports: [CarouselHero, Categories, Listings, MatButtonModule, MatCardModule, MatInputModule, RentalForm],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  @Input() title: string = 'Vehículos';
  @Input() image: string = '/hero/car.jpg';
  @Input() countText: string = '100 anuncios';

  // private targetX = 0;
  // private targetY = 0;
  // private currentX = 0;
  // private currentY = 0;

  // private animationFrame!: number;

  // constructor(private el: ElementRef) {}

  // ngAfterViewInit() {
  //   const card = this.el.nativeElement;

  //   card.addEventListener('mousemove', (e: MouseEvent) => {
  //     const rect = card.getBoundingClientRect();

  //     const x = (e.clientX - rect.left) / rect.width - 0.5;
  //     const y = (e.clientY - rect.top) / rect.height - 0.5;

  //     // suavidad (ajusta intensidad aquí)
  //     this.targetX = x * 15;
  //     this.targetY = y * 15;
  //   });

  //   card.addEventListener('mouseleave', () => {
  //     this.targetX = 0;
  //     this.targetY = 0;
  //   });

  //   this.animate();
  // }

  // animate() {
  //   // interpolación (clave del efecto premium)
  //   this.currentX += (this.targetX - this.currentX) * 0.08;
  //   this.currentY += (this.targetY - this.currentY) * 0.08;

  //   const image = this.el.nativeElement.querySelector('.image');

  //   if (image) {
  //     image.style.transform = `
  //       scale(1.05)
  //       translate(${this.currentX}px, ${this.currentY}px)
  //     `;
  //   }

  //   this.animationFrame = requestAnimationFrame(() => this.animate());
  // }

  // ngOnDestroy(): void {
  //   cancelAnimationFrame(this.animationFrame);
  // }
}
