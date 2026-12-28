import { Component, ElementRef, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  // Proyecto que se muestra en la tarjeta derecha.
  op = 'convergencia';

  // Captura que se muestra en grande.
  foto = signal<{ src: string; alt: string } | null>(null);
  private visor = viewChild.required<ElementRef<HTMLDialogElement>>('visor');

  ampliar(imagen: HTMLImageElement) {
    this.foto.set({ src: imagen.src, alt: imagen.alt });
    this.visor().nativeElement.showModal();
  }

  // El fondo oscuro pertenece al <dialog>; un clic en la imagen no cierra.
  cerrarSiEsFuera(evento: MouseEvent) {
    const visor = this.visor().nativeElement;
    if (evento.target === visor) visor.close();
  }
}
