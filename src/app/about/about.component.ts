import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbCarouselModule, NgbModule, NgbCarouselConfig } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, NgFor, NgbCarouselModule, NgbModule,],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  showNavigationArrows = false;
  showNavigationIndicators = false;
  visionAndMission = [
    {headingName: 'Vision', desc: "Our Vision is to be the up-liftsters of the previously disadvantaged communities and provide excellent Service to our clients"},
    { headingName: 'Mission', desc: "To render cost effective Electrical work with honesty and integrity, ensuring customer satisfaction throughout."}
  ];

  values = [
    {value: 'Integrity', desc: 'We operate with honesty and transparency in every interaction and decision.'},
    {value: 'Reliability', desc: 'Our clients can count on us to be there, providing dependable security solutions every time.'},
    {value: 'Innovation', desc: 'We embrace cutting-edge technology to stay ahead of evolving security threats.'},
    {value: 'Client-Centricity', desc: 'We put our clients’ safety and satisfaction at the heart of everything we do.'},
    {value: 'Professionalism', desc: 'We uphold the highest standards of conduct, skill, and excellence in all our services.'}
  ]

  constructor(config: NgbCarouselConfig) {
    config.showNavigationArrows = true;
    config.showNavigationIndicators = true;
  }
}
