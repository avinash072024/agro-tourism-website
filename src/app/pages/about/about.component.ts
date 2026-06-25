import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  metrics = [
    { value: '14,200+', label: 'Regenerated Acres' },
    { value: '180+', label: 'Independent Growers' },
    { value: '94%', label: 'Carbon Reduction' },
    { value: '$2.4M+', label: 'Farmer Returns' }
  ];

  pillars = [
    {
      icon: 'bi-shield-check',
      title: 'Decentralized Sourcing',
      description: 'We entirely skip wholesale sorting centers. Every crop pack, honey jar, or dairy block is tagged at origin and shipped directly from the farm boundary to minimize handling friction.'
    },
    {
      icon: 'bi-flower1',
      title: 'Regenerative Mandate',
      description: '100% of our partner growers deploy crop rotation, low-till practices, and zero chemical synthesis methodologies to naturally heal water catchments and subsoil biomes.'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'Radical Pricing Ledger',
      description: 'We publish full commodity cost breakdowns transparently. Consumers trace exactly what fraction pays for harvesting labor, green logistics, and field management.'
    }
  ];
}
