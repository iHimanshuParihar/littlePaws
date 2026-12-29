import { Component, OnInit } from '@angular/core';
import { MatChipInputEvent } from '@angular/material/chips';
import { DatabaseService } from 'src/app/shared/database.service';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatDialog } from '@angular/material/dialog';
import { MoreInfoComponent } from './child/more-info/more-info.component';
import { SAMPLE_PETS } from 'src/app/shared/sample-pets';

@Component({
  selector: 'app-all-pets',
  templateUrl: './all-pets.component.html',
  styleUrls: ['./all-pets.component.scss'],
})
export class AllPetsComponent implements OnInit {
  catOrDogRadioFilter: 'all' | 'dog' | 'cat' | 'other' = 'all';
  livePets: any[] = [];
  tagQuery: string[] = [];
  quickTags: string[] = ['vaccinated', 'friendly', 'indie', 'rabbit', 'kothrud', 'kharadi'];

  speciesTabs: { label: string; value: 'all' | 'dog' | 'cat' | 'other'; icon: string }[] = [
    { label: 'All', value: 'all', icon: 'apps' },
    { label: 'Dogs', value: 'dog', icon: 'pets' },
    { label: 'Cats', value: 'cat', icon: 'pets' },
    { label: 'Other', value: 'other', icon: 'cruelty_free' },
  ];

  addOnBlur = true;
  readonly separatorKeysCodes = [ENTER, COMMA] as const;

  constructor(
    private database: DatabaseService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getAllData([], 'dog');
    this.database.allPetsDataSubject.subscribe((value) => {
      this.livePets = Array.isArray(value) ? value : [];
    });
  }

  get displayedPets(): any[] {
    const filteredLive =
      this.catOrDogRadioFilter === 'all'
        ? this.livePets
        : this.livePets.filter((p) => p.catOrDog === this.catOrDogRadioFilter);

    const filteredSample = SAMPLE_PETS.filter((p) => {
      const speciesOk =
        this.catOrDogRadioFilter === 'all' || p.catOrDog === this.catOrDogRadioFilter;
      if (!speciesOk) {
        return false;
      }
      if (this.tagQuery.length === 0) {
        return true;
      }
      const haystack = [
        ...(p.searchTags || []),
        p.breed || '',
        p.name || '',
        p.location || '',
        p.catOrDog || '',
      ]
        .join(' ')
        .toLowerCase();
      return this.tagQuery.some((t) => haystack.includes(t.toLowerCase()));
    });

    return [...filteredLive, ...filteredSample];
  }

  openDialog(pets: any) {
    this.dialog.open(MoreInfoComponent, {
      data: { pets: pets },
      maxWidth: '680px',
      width: 'calc(100vw - 32px)',
      panelClass: 'lp-pet-dialog',
    });
  }

  setSpecies(species: 'all' | 'dog' | 'cat' | 'other') {
    if (this.catOrDogRadioFilter === species) {
      return;
    }
    this.catOrDogRadioFilter = species;
    this.clearTags();
    if (species === 'dog' || species === 'cat') {
      this.getAllData([], species);
    }
  }

  clearTags() {
    this.tagQuery = [];
  }

  resetFilters() {
    this.clearTags();
    if (this.catOrDogRadioFilter === 'dog' || this.catOrDogRadioFilter === 'cat') {
      this.getAllData([], this.catOrDogRadioFilter);
    }
  }

  isTagActive(tag: string): boolean {
    return this.tagQuery.some((t) => t.toLowerCase() === tag.toLowerCase());
  }

  toggleQuickTag(tag: string) {
    const existingIndex = this.tagQuery.findIndex(
      (t) => t.toLowerCase() === tag.toLowerCase()
    );
    if (existingIndex >= 0) {
      this.tagQuery.splice(existingIndex, 1);
    } else {
      this.tagQuery.push(tag);
    }
    if (this.catOrDogRadioFilter === 'dog' || this.catOrDogRadioFilter === 'cat') {
      this.getAllData(this.tagQuery, this.catOrDogRadioFilter);
    }
  }

  formatAge(years: any, months: any): string {
    const y = Number(years) || 0;
    const m = Number(months) || 0;
    const parts: string[] = [];
    if (y > 0) parts.push(`${y} ${y === 1 ? 'yr' : 'yrs'}`);
    if (m > 0) parts.push(`${m} ${m === 1 ? 'mo' : 'mos'}`);
    return parts.length > 0 ? parts.join(' · ') : 'Under 1 mo';
  }

  getAllData(tags: string[], catOrDogRadioFilter: string) {
    this.database.getAllData(tags, catOrDogRadioFilter);
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (value !== '' && !this.isTagActive(value)) {
      this.tagQuery.push(value);
      if (this.catOrDogRadioFilter === 'dog' || this.catOrDogRadioFilter === 'cat') {
        this.getAllData(this.tagQuery, this.catOrDogRadioFilter);
      }
    }

    event.chipInput!.clear();
  }

  remove(tag: any): void {
    const index = this.tagQuery.indexOf(tag);

    if (index >= 0) {
      this.tagQuery.splice(index, 1);
      if (this.catOrDogRadioFilter === 'dog' || this.catOrDogRadioFilter === 'cat') {
        this.getAllData(this.tagQuery, this.catOrDogRadioFilter);
      }
    }
  }
}
