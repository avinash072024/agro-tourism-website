import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  trustBadges = ['Zero Additives', 'Bio-Audited Soil', 'Direct Farmer Pay'];

  pipelineSteps = [
    { num: '01', title: 'Regenerative Cultivation', desc: 'Partner farms utilize multi-crop rotations and strict low-till setups to protect underground biomes.' },
    { num: '02', title: 'Origin Tagging', desc: 'Products are batched, packed, and assigned clear transparent identifiers right at the field perimeter.' },
    { num: '03', title: 'Direct Logistics', desc: 'Bypass cold holding hubs. Freight routes move directly from rural boundaries straight to your urban neighborhood.' }
  ];

  telemetry = [
    { value: '42.8%', label: 'Avg Soil Moisture' },
    { value: '98.2', label: 'Ecosystem Index' },
    { value: '-4.2t', label: 'Carbon Offset/Wk' },
    { value: '18 mins', label: 'Avg Batch Lag' }
  ];

  coreProps = [
    { icon: 'bi-truck', title: 'Logistics Bypassed', desc: 'No wholesale staging centers means items arrive up to 4 days fresher than store-bought options.' },
    { icon: 'bi-cash-coin', title: 'Fair-Share Returns', desc: 'Over 82% of capital loops directly back to farm accounts to fund rural infrastructure.' },
    { icon: 'bi-qr-code-scan', title: 'Full Traceability', desc: 'Scan integrated tracking codes to view complete growth schedules and farm ownership records.' }
  ];
}
