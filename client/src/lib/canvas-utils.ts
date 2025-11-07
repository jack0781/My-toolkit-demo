import { nanoid } from "nanoid";
import { CanvasElement, Page } from "@shared/schema";

export function createNewElement(
  type: CanvasElement['type'],
  x: number = 100,
  y: number = 100
): CanvasElement {
  const base: CanvasElement = {
    id: nanoid(),
    type,
    x,
    y,
    width: 200,
    height: 100,
    rotation: 0,
    opacity: 1,
    zIndex: 0,
  };

  switch (type) {
    case 'text':
      return {
        ...base,
        text: 'Double click to edit',
        fontSize: 24,
        fontFamily: 'Inter',
        fontWeight: '400',
        textAlign: 'left',
        color: '#000000',
      };
    case 'shape':
      return {
        ...base,
        shape: 'rectangle',
        fill: '#8B5CF6',
        stroke: '#7C3AED',
        strokeWidth: 2,
      };
    case 'image':
      return {
        ...base,
        width: 300,
        height: 300,
        src: '',
      };
    default:
      return base;
  }
}

export function createNewPage(): Page {
  return {
    id: nanoid(),
    elements: [],
    background: {
      type: 'color',
      value: '#FFFFFF',
    },
  };
}

export function duplicateElement(element: CanvasElement): CanvasElement {
  return {
    ...element,
    id: nanoid(),
    x: element.x + 20,
    y: element.y + 20,
  };
}

export const FONTS = [
  'Inter',
  'Poppins',
  'Roboto',
  'Montserrat',
  'Playfair Display',
  'Lora',
  'Merriweather',
  'Open Sans',
  'DM Sans',
  'Plus Jakarta Sans',
];

export const FONT_SIZES = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72, 96];

export const SHAPES = [
  { id: 'rectangle', name: 'Rectangle' },
  { id: 'circle', name: 'Circle' },
  { id: 'triangle', name: 'Triangle' },
  { id: 'line', name: 'Line' },
];
