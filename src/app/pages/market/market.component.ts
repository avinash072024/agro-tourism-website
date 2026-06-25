import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface CatalogItem {
  name: string;
  metric: string;
  cost: string;
  origin: string;
  category: string;
  img: string
}

@Component({
  selector: 'app-market',
  imports: [CommonModule],
  templateUrl: './market.component.html',
  styleUrl: './market.component.scss'
})
export class MarketComponent {
  catalog: CatalogItem[] = [
    {
      name: 'Cold-Pressed Tuscan Olive Oil',
      metric: '500ml Glass Decanter',
      cost: '$24.00',
      origin: 'Tuscany Hub',
      category: 'Pantry',
      img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=500'
    },
    {
      name: 'Raw Meadow Flower Honey',
      metric: '400g Hand-Sealed Jar',
      cost: '$14.50',
      origin: 'Alps Farm',
      category: 'Sweetener',
      img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=500'
    },
    {
      name: 'Sun-Dried Highland Saffron',
      metric: '2g Sealed Glass Tube',
      cost: '$32.00',
      origin: 'Kashmir Range',
      category: 'Spices',
      img: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=500'
    },
    {
      name: 'Artisan Smoked Goat Cheese',
      metric: '250g Wax Wrapped Block',
      cost: '$11.25',
      origin: 'Bavarian Outpost',
      category: 'Dairy',
      img: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=500'
    },
    {
      name: 'Handpicked Crimson Strawberries',
      metric: '1kg Biodegradable Basket',
      cost: '$8.90',
      origin: 'Wexford Valleys',
      category: 'Fruits',
      img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=500'
    },
    {
      name: 'Organic Heritage Baby Carrots',
      metric: '1.5kg Farm Bunch',
      cost: '$5.50',
      origin: 'Oregon Plains',
      category: 'Vegetables',
      img: 'https://images.unsplash.com/photo-1444312645910-ffa973656eba?q=80&w=500'
    },
    {
      name: 'Single-Origin Arabica Beans',
      metric: '500g Eco-Valve Pack',
      cost: '$19.00',
      origin: 'Medellín Terraces',
      category: 'Beverages',
      img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=500'
    },
    {
      name: 'Infused Pure Maple Syrup',
      metric: '350ml Traditional Jug',
      cost: '$16.75',
      origin: 'Vermont Woods',
      category: 'Pantry',
      img: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=500'
    }
  ];
}
