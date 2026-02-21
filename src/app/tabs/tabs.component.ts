import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.css'
})
export class TabsComponent {
  tabs = [
    { id: 'security', name: 'Security' },
    { id: 'cleaning', name: 'Cleaning' },
  ];

  activeTab = 'security'; // Default active tab

  selectTab(tabId: string) {
    this.activeTab = tabId;
  }
}
