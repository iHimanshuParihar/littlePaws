import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
})
export class AboutUsComponent implements OnInit {
  num = 580;
  image4 = 'assets/images/aboutus_images/about_banner.jpg';

  constructor() {}

  ngOnInit(): void {}
}
