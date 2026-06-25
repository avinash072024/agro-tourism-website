import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Constants } from '../../models/constants';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [RouterModule, CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  appName1: string = Constants.APP_NAME1;
  appName2: string = Constants.APP_NAME2;
  currentYear: number = new Date().getFullYear();

  socials = [
    { name: 'X / Twitter', icon: 'bi-twitter-x', url: '#' },
    { name: 'Instagram', icon: 'bi-instagram', url: '#' },
    { name: 'LinkedIn', icon: 'bi-linkedin', url: '#' },
    { name: 'GitHub Architecture', icon: 'bi-github', url: '#' }
  ];

  linkGroups = [
    {
      title: 'Marketplace',
      links: [
        { label: 'Live Catalog', url: '#' },
        { label: 'B2B Procurement', url: '#' },
        { label: 'Regenerative Hubs', url: '#' },
        { label: 'Logistics Map', url: '#' }
      ]
    },
    {
      title: 'Ecosystem',
      links: [
        { label: 'Our Mandate', url: '#' },
        { label: 'Grower Ledger', url: '#' },
        { label: 'Soil Analytics', url: '#' },
        { label: 'Carbon Offsets', url: '#' }
      ]
    },
    {
      title: 'Governance',
      links: [
        { label: 'Privacy Protocol', url: '#' },
        { label: 'Ecosystem Covenant', url: '#' },
        { label: 'Node Status', url: '#' },
        { label: 'Contact Relay', url: '#' }
      ]
    }
  ];
}
