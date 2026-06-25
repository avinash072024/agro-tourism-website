import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface Experience {
  title: string;
  desc: string;
  price: string;
  tag: string;
  duration: string;
  group: string;
  img: string;
}

@Component({
  selector: 'app-tours',
  imports: [CommonModule],
  templateUrl: './tours.component.html',
  styleUrl: './tours.component.scss'
})
export class ToursComponent {
  experiences: Experience[] = [
    {
      title: 'High-Altitude Apiculture',
      desc: 'Step inside protective canvas gear with professional apiarists. Harvest pure honeycombs directly from active mountain wildflower fields.',
      price: '$65',
      tag: '🍯 Beekeeping',
      duration: '3 Hours',
      group: 'Max 6',
      img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=500'
    },
    {
      title: 'Artisan Vineyard Chemistry',
      desc: 'Uncover premium soil cultivation and fermentation secrets. Concludes with a private, sommelier-guided barrel tasting session.',
      price: '$120',
      tag: '🍇 Enology',
      duration: '4 Hours',
      group: 'Max 10',
      img: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=500'
    },
    {
      title: 'Volcanic Coffee Foraging',
      desc: 'Hike shaded, terraced elevations. Hand-select bright heirloom coffee cherries, wash them, and roast your own custom bag over open fires.',
      price: '$85',
      tag: '☕ Botany',
      duration: '5 Hours',
      group: 'Max 8',
      img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=500'
    },
    {
      title: 'Organic Lavender Distillation',
      desc: 'Stroll through aromatic lilac rows. Harvest fresh floral bundles and operate copper stills to formulate your own organic essential oils.',
      price: '$55',
      tag: '🪻 Wellness',
      duration: '2.5 Hours',
      group: 'Max 12',
      img: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=500'
    },
    {
      title: 'Truffle Hunting Expedition',
      desc: 'Accompany trained lagotto hounds through ancient oak woodlands. Unearth valuable black summer truffles and enjoy a rustic woodland pasta lunch.',
      price: '$140',
      tag: '🍄 Culinary',
      duration: '4 Hours',
      group: 'Max 4',
      img: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?q=80&w=500'
    },
    {
      title: 'Hydroponic Greenhouse Tech',
      desc: 'Explore futuristic automated closed-loop ecosystem designs. Learn nutrient matrix engineering balances and pick clean crisp greens.',
      price: '$45',
      tag: '🌱 Tech-Agri',
      duration: '2 Hours',
      group: 'Max 15',
      img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=500'
    },
    { 
      title: 'Pasture Dairy & Cheese Crafting', 
      desc: 'Interact with heritage dairy livestock. Learn traditional curd manipulation and wax aging styles inside historic masonry cellars.', 
      price: '$75', 
      tag: '🧀 Cheese Craft', 
      duration: '3.5 Hours', 
      group: 'Max 8',
      img: 'https://images.unsplash.com/photo-1552767059-ce182ead6c1b?q=80&w=500' 
    },
    { 
      title: 'Orchard Tree-Grafting Masterclass', 
      desc: 'Master botanical cloning and multi-variety citrus branch splicing with master arborists inside historic preservation groves.', 
      price: '$50', 
      tag: '🌳 Permaculture', 
      duration: '3 Hours', 
      group: 'Max 10',
      img: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=500' 
    }
  ];
}
