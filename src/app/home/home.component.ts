import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbCarouselModule, NgbModule, NgbCarouselConfig } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgbCarouselModule, NgbModule, NgFor],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  showNavigationArrows = false;
  showNavigationIndicators = false;
  images = [
    {name: 'carrousel-image-1.jpg', heading: 'Securing Your World, One Step at a Time', caption: "At AK Security and Cleaning, we understand that true security isn’t just about alarms and locks; it’s about creating peace of mind in every aspect of your life. Our approach goes beyond basic protection—it's about building layers of security that evolve with you, your business, and your lifestyle. With advanced technology, expert personnel, and customized solutions, we ensure that you have a solid security foundation to address threats proactively. Our commitment to safeguarding what matters most means that, step by step, we’re creating a secure world for you to live, work, and grow with confidence. Every detail is thoughtfully planned, every step meticulously executed, to protect you, your family, and your future.'"},
    {name: 'clean_slide.jpg', heading: 'Spotless Spaces, Secure Places!', caption: "AK Security and Cleaning Company offers comprehensive cleaning services tailored to meet the diverse needs of both residential and commercial clients. With a commitment to excellence, our services encompass regular maintenance cleaning, deep cleaning, carpet and upholstery cleaning, and specialized cleaning for events and post-construction sites. We prioritize quality and reliability, ensuring that every space we clean is left immaculate and sanitized. Trust AK Security and Cleaning Company to deliver exceptional service that exceeds expectations, making your environment clean, safe, and inviting."},
    {name: 'carrousel-image-3.jpg', heading: 'Empowering Security, Enabling Trust', caption: "Trust is the foundation of any effective security partnership, and at AK Security and Cleaning, we’re dedicated to earning and upholding that trust. Our services empower you to focus on what matters most, knowing that your security is in the hands of professionals who value integrity, transparency, and responsiveness. Whether it’s protecting your home, your assets, or your enterprise, we employ the latest technologies and industry best practices to deliver a seamless, worry-free security experience. We go beyond traditional solutions, offering education, risk assessments, and a personalized approach that ensures you feel both protected and informed. With AK Security and Cleaning, you can confidently face each day, trusting that your security needs are met by a partner as committed to your safety as you are."}
  ]
  constructor(config: NgbCarouselConfig) {
    config.showNavigationArrows = true;
    config.showNavigationIndicators = true;
  }
  
}

