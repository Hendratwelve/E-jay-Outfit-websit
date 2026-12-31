export type ProductEngine = 'tailored' | 'yards';

export interface Product {
  id: string;
  name: string;
  collection: string;
  engine: ProductEngine;
  price: number;
  fabric: string;
  image: string;
  hoverImage: string;
  description: string;
  colors?: string[];
}

export interface TailoredSelection {
  size: string;
  sleeve: 'Long Sleeve' | 'Short Sleeve' | '3-Quarter';
  bespoke: boolean;
  measurements: Record<string, string>;
}

export interface YardSelection {
  yards: '3 Yards' | '6 Yards Full Piece' | '12 Yards Wholesale';
  quantity: number;
}
