export enum Category {
  DESIGN = 'Design Assets',
  SOFTWARE = 'Software',
  AUDIO = 'Audio & Music',
  EBOOK = 'E-Books',
  AI = 'AI Models'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  rating: number;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}
