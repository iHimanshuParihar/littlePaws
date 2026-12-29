import { Component, HostListener, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { faMagnifyingGlass, faList, faHouse, faPeopleRoof } from '@fortawesome/free-solid-svg-icons';
import { SAMPLE_PETS, SamplePet } from 'src/app/shared/sample-pets';
import { MoreInfoComponent } from '../all-pets/child/more-info/more-info.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  faMagnifyingGlass = faMagnifyingGlass;
  faList = faList;
  faHouse = faHouse;
  faPeopleRoof = faPeopleRoof;

  windowWidth = 1280;
  carouselWidth = 540;
  carouselHeight = 440;
  loop = true;

  image_1 = 'assets/images/home_images/hero_1.jpg';
  image_2 = 'assets/images/home_images/hero_2.jpg';
  image_3 = 'assets/images/home_images/hero_3.jpg';
  image_4 = 'assets/images/home_images/hero_4.jpg';

  heroSlides = [
    {
      image: 'assets/images/home_images/hero_1.jpg',
      eyebrow: 'Adopt, Don’t Shop',
      title: 'Give a rescued dog a loving, forever home.',
      fact: '6.2 Cr+ stray dogs live across India',
      icon: 'pets',
    },
    {
      image: 'assets/images/home_images/hero_2.jpg',
      eyebrow: 'Save Street Cats',
      title: 'Compassion turns a lonely stray into family.',
      fact: '91 Lakh+ street cats need safer shelter',
      icon: 'favorite',
    },
    {
      image: 'assets/images/home_images/hero_3.jpg',
      eyebrow: 'Help Strays Daily',
      title: 'Clean water, vaccination & kindness save lives.',
      fact: '85% of companion animals in India are homeless',
      icon: 'volunteer_activism',
    },
    {
      image: 'assets/images/home_images/hero_4.jpg',
      eyebrow: 'Foster & Rehome',
      title: 'Even a short foster bridges a pet to safety.',
      fact: '1,478 strays lost daily on Indian roads',
      icon: 'home',
    },
  ];

  selectedCategory: 'all' | 'dog' | 'cat' | 'other' = 'all';
  featuredTabs: { label: string; value: 'all' | 'dog' | 'cat' | 'other' }[] = [
    { label: 'All (9)', value: 'all' },
    { label: 'Dogs', value: 'dog' },
    { label: 'Cats', value: 'cat' },
    { label: 'Other', value: 'other' },
  ];

  get filteredFeaturedPets(): SamplePet[] {
    if (this.selectedCategory === 'all') {
      return SAMPLE_PETS;
    }
    return SAMPLE_PETS.filter((p) => p.catOrDog === this.selectedCategory);
  }

  constructor(private dialog: MatDialog) {
    this.getScreenSize();
  }

  ngOnInit(): void {}

  openPetDialog(pet: SamplePet): void {
    this.dialog.open(MoreInfoComponent, {
      data: { pets: pet },
      maxWidth: '680px',
      width: 'calc(100vw - 32px)',
      panelClass: 'lp-pet-dialog',
    });
  }

  formatAge(years: string, months: string): string {
    const y = Number(years) || 0;
    const m = Number(months) || 0;
    const parts: string[] = [];
    if (y > 0) parts.push(`${y} ${y === 1 ? 'yr' : 'yrs'}`);
    if (m > 0) parts.push(`${m} ${m === 1 ? 'mo' : 'mos'}`);
    return parts.length > 0 ? parts.join(' ') : '< 1 mo';
  }

  @HostListener('window:resize')
  getScreenSize(): void {
    this.windowWidth = window.innerWidth;
    if (this.windowWidth < 520) {
      this.carouselWidth = Math.max(280, this.windowWidth - 48);
      this.carouselHeight = Math.round(this.carouselWidth * 0.78);
    } else if (this.windowWidth < 960) {
      this.carouselWidth = Math.min(640, this.windowWidth - 64);
      this.carouselHeight = 380;
    } else {
      this.carouselWidth = 540;
      this.carouselHeight = 440;
    }
  }
}
