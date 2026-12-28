import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { Projects } from './projects';

describe('Projects', () => {
  it('abre en grande la captura elegida y se cierra al pulsar fuera', async () => {
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const pagina = fixture.nativeElement as HTMLElement;
    const visor = pagina.querySelector('dialog')!;
    // El navegador simulado de las pruebas puede no traer estos métodos.
    visor.showModal = vi.fn();
    visor.close = vi.fn();

    pagina.querySelectorAll<HTMLButtonElement>('.miniatura')[1].click();
    await fixture.whenStable();
    const grande = visor.querySelector('img')!;
    expect(visor.showModal).toHaveBeenCalledOnce();
    expect(grande.src).toContain('cdc02.png');

    grande.click();
    expect(visor.close).not.toHaveBeenCalled();
    visor.click();
    expect(visor.close).toHaveBeenCalledOnce();
  });
});
