import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ResilientImage } from '@/components/ResilientImage';
import { LandingPage } from '@/components/LandingPage';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import type { TransformationItem } from '@/data/landingContent';

const item: TransformationItem = {
  id: 'test', image: 'https://example.com/testimonial.png', alt: 'Antes e depois', caption: 'Depoimento', result: 'Resultado',
};

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ headers: new Headers() }));
  vi.stubGlobal('PointerEvent', class extends MouseEvent {
    pointerId: number;
    isPrimary: boolean;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 1;
      this.isPrimary = init.isPrimary ?? true;
    }
  });
  Object.defineProperty(HTMLElement.prototype, 'setPointerCapture', {
    configurable: true, value: vi.fn(),
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('Compra direta', () => {
  it('leva todos os quatro botões diretamente ao checkout em nova aba, sem formulário', async () => {
    await act(async () => { render(<LandingPage />); });
    const links = screen.getAllByRole('link', { name: /^(SIM, QUERO COMEÇAR AGORA|Começar Agora|Começar agora)$/ });
    expect(links).toHaveLength(4);
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'https://pay.cakto.com.br/3a48un8_1445326');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Pausa temporária dos depoimentos', () => {
  function cube() {
    const { container } = render(<TestimonialsCarousel items={[item]} />);
    const control = screen.getByRole('button');
    const animation = container.querySelector('.animate-cube-right');
    if (!animation) throw new Error('Cubo ausente');
    return { control, animation };
  }

  it('não pausa por hover, foco ou clique alternado', () => {
    const { control, animation } = cube();
    fireEvent.mouseEnter(control);
    fireEvent.focus(control);
    fireEvent.click(control);
    fireEvent.click(control);
    expect(animation).toHaveStyle({ animationPlayState: 'running' });
  });

  it.each(['mouse', 'touch'])('pausa durante pressão de %s e retoma ao soltar', (pointerType) => {
    const { control, animation } = cube();
    fireEvent.pointerDown(control, { pointerType, button: 0, isPrimary: true });
    expect(animation).toHaveStyle({ animationPlayState: 'paused' });
    fireEvent.pointerUp(control, { pointerType });
    expect(animation).toHaveStyle({ animationPlayState: 'running' });
  });

  it.each(['pointerCancel', 'lostPointerCapture', 'blur'])('retoma quando ocorre %s', (event) => {
    const { control, animation } = cube();
    fireEvent.pointerDown(control, { button: 0, isPrimary: true });
    expect(animation).toHaveStyle({ animationPlayState: 'paused' });
    if (event === 'pointerCancel') fireEvent.pointerCancel(control);
    else if (event === 'lostPointerCapture') fireEvent.lostPointerCapture(control);
    else fireEvent.blur(window);
    expect(animation).toHaveStyle({ animationPlayState: 'running' });
  });

  it('pausa enquanto tecla está pressionada e retoma ao soltá-la', () => {
    const { control, animation } = cube();
    fireEvent.keyDown(control, { key: ' ' });
    expect(animation).toHaveStyle({ animationPlayState: 'paused' });
    fireEvent.keyUp(control, { key: ' ' });
    expect(animation).toHaveStyle({ animationPlayState: 'running' });
  });
});


describe('Proteção de imagens ao segurar', () => {
  it('impede o menu de imagem e o arraste nativo', () => {
    render(<ResilientImage src="https://example.com/photo.png" alt="Foto do programa" protectInteractions />);
    const image = screen.getByRole('img', { name: 'Foto do programa' });
    expect(image).toHaveAttribute('draggable', 'false');
    expect(fireEvent.contextMenu(image)).toBe(false);
    expect(fireEvent.dragStart(image)).toBe(false);
  });
});
