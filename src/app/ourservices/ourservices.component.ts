import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TabsComponent } from '../tabs/tabs.component';

@Component({
  selector: 'app-ourservices',
  standalone: true,
  imports: [RouterLink, TabsComponent],
  templateUrl: './ourservices.component.html',
  styleUrl: './ourservices.component.css'
})
export class OurservicesComponent {

}
