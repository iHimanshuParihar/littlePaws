import {
  Component,
  OnInit,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DatabaseService } from 'src/app/shared/database.service';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent } from '@angular/material/chips';
import { Observable } from 'rxjs';
import { finalize, map, startWith } from 'rxjs/operators';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { MatSnackBar } from '@angular/material/snack-bar';
import { petsInfo } from 'src/app/model/commonInterfaces';

@Component({
  selector: 'app-put-for-adoption',
  templateUrl: './put-for-adoption.component.html',
  styleUrls: ['./put-for-adoption.component.scss'],
})
export class PutForAdoptionComponent implements OnInit {
  date_: any;
  currDate?: any;
  currentUserUID?: any;
  dogOrCatObject = [
    { value: 'dog', checked: true },
    { value: 'cat', checked: false },
    { value: 'other', checked: false },
  ];
  checkedRadioButton = this.dogOrCatObject[0].value;
  isUploadingImageText: string = '';
  previewUrl: string | null = null;
  selectedFileName: string = '';
  allPetsData: any;
  fetchedPetsData: petsInfo[] = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  searchTags = new FormControl('');
  filteredTags: Observable<string[]>;
  tags: string[] = ['adorable'];
  allTags: string[] = [
    'adorable',
    'friendly',
    'disabled',
    'vaccinated',
    'kharadi',
    'white',
    'black',
    'indie',
    'spayed',
    'neutered',
    'viman-nagar',
    'kothrud',
  ];

  @ViewChild('tagInput') tagInput!: ElementRef<HTMLInputElement>;

  isSpinnerLoading: boolean = false;
  selectedFile?: File;
  updateDocumentID: any;
  fb: any;
  downloadURL?: Observable<string>;
  disable: boolean = false;
  updateButtonVisible: boolean = false;

  year: string[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  month: string[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

  spayedNeuter: string[] = ['none', 'spayed', 'neutered'];
  selectedYear: string = '0';
  selectedMonth: string = '0';
  selectedSpayedNeuter: string = 'none';
  ownerName = new FormControl('', [Validators.required]);
  phoneNumber = new FormControl('', [
    Validators.required,
    Validators.maxLength(10),
    Validators.minLength(10),
    Validators.pattern('[- +()0-9]+'),
  ]);

  petPicture = new FormControl('', [Validators.required]);
  putForAdoptionPetInfo = new FormGroup({
    ownerName: this.ownerName,
    phoneNumber: this.phoneNumber,
    catOrDog: new FormControl(this.checkedRadioButton, []),
    ageInYear: new FormControl(this.selectedYear, []),
    ageInMonth: new FormControl(this.selectedMonth, []),
    searchTags: new FormControl(this.tags, []),
    petPictureURL: this.petPicture,
  });

  constructor(
    private _snackBar: MatSnackBar,
    private database: DatabaseService,
    private storage: AngularFireStorage
  ) {
    this.filteredTags = this.searchTags.valueChanges.pipe(
      startWith(null),
      map((tag: string | null) =>
        tag ? this._filter(tag) : this.allTags.slice()
      )
    );
  }

  ngOnInit(): void {
    this.database.fetchAllPetsForUser();
    this.currentUserUID = localStorage.getItem('uid');
    this.date_ = new Date();
    this.currDate =
      this.date_.getFullYear() +
      '-' +
      this.date_.getMonth() +
      '-' +
      this.date_.getDate() +
      ' ' +
      this.date_.getHours() +
      ':' +
      this.date_.getMinutes() +
      ':' +
      this.date_.getSeconds();
    this.database.allPutForAdoptionPetsData.subscribe((value) => {
      this.allPetsData = value;
    });
  }

  updatePetsInfo(data: any) {
    this.date_ = new Date();
    this.currDate =
      this.date_.getFullYear() +
      '-' +
      this.date_.getMonth() +
      '-' +
      this.date_.getDate() +
      ' ' +
      this.date_.getHours() +
      ':' +
      this.date_.getMinutes() +
      ':' +
      this.date_.getSeconds();
    this.clearForm();
    this.updateDocumentID = data.documentID;
    this.updateButtonVisible = true;
    this.tags = [];
    for (let i = 0; i < data.searchTags.length; i++) {
      this.tags.push(data.searchTags[i]);
    }
    this.previewUrl = data.petPictureURL || null;
    this.selectedFileName = 'Re-upload photo to save changes';
    this.putForAdoptionPetInfo.patchValue({
      ageInYear: data.ageInYear,
      ageInMonth: data.ageInMonth,
      phoneNumber: data.phoneNumber,
      catOrDog: data.catOrDog,
      ownerName: data.ownerName,
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    this.selectedFileName = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result as string;
      if (this.database.isDemoMode()) {
        this.fb = this.previewUrl;
        this.downloadURL = new Observable((sub) => {
          sub.next(this.fb);
          sub.complete();
        });
        this.isSpinnerLoading = false;
        this.disable = true;
        this.isUploadingImageText = 'Ready (Demo preview)';
      }
    };
    reader.readAsDataURL(file);

    if (this.database.isDemoMode()) {
      return;
    }

    this.isUploadingImageText = 'Uploading image...';
    this.isSpinnerLoading = true;
    this.disable = false;
    const imageId = `${new Date().getDate()}${new Date().getHours()}${new Date().getSeconds()}${new Date().getMilliseconds()}`;

    const filePath = `petImages/${imageId}`;
    const fileRef = this.storage.ref(filePath);
    const task = this.storage.upload(filePath, file);
    task
      .snapshotChanges()
      .pipe(
        finalize(() => {
          this.downloadURL = fileRef.getDownloadURL();
          this.downloadURL.subscribe((url) => {
            if (url) {
              this.fb = url;
            }
            this.isSpinnerLoading = false;
            this.disable = true;
            this.isUploadingImageText = 'Ready to submit';
          });
        })
      )
      .subscribe();
  }

  isDisabled() {
    if (this.putForAdoptionPetInfo.valid && this.disable) {
      return false;
    }
    return true;
  }

  putForAdoption(petInfo: any) {
    this.isSpinnerLoading = true;
    this.downloadURL?.subscribe((value) => {
      if (value) {
        Object.assign(petInfo, { petPictureURL: this.fb });
        Object.assign(petInfo, { documentID: this.updateDocumentID });
        Object.assign(petInfo, { date: this.currDate });
        Object.assign(petInfo, { searchTags: this.tags });
        Object.assign(petInfo, { uid: localStorage.getItem('uid') });
        if (this.updateButtonVisible) {
          this.database.updatePetsInfo(petInfo, this.updateDocumentID);
          this.isSpinnerLoading = false;
          this.clearForm();
          this.tags = [];
          this.updateButtonVisible = false;
        } else {
          this.database.addPetForAdoption(petInfo);
          this.isSpinnerLoading = false;
          this.clearForm();
          this.tags = [];
        }
      }
    });
  }

  changeAdoptionStatus(data: any) {
    this.database.updateAdoptionStatus(data.id, data.adopted).then(() => {});
  }

  reset() {
    this.updateButtonVisible = false;
    this.tags = [];
    this.previewUrl = null;
    this.selectedFileName = '';
    this.isUploadingImageText = '';
    this.disable = false;
  }

  clearForm() {
    this.putForAdoptionPetInfo.reset();
    this.putForAdoptionPetInfo.patchValue({
      ownerName: '',
      phoneNumber: '',
      ageInYear: '0',
      ageInMonth: '0',
    });
    this.ownerName.setErrors(null);
    this.phoneNumber.setErrors(null);
    this.previewUrl = null;
    this.selectedFileName = '';
    this.isUploadingImageText = '';
    this.disable = false;
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (
      value.toLowerCase() !== 'cat' &&
      value.toLowerCase() !== 'dog' &&
      value !== ''
    ) {
      this.tags.push(value);
    }

    event.chipInput!.clear();
    this.searchTags.setValue(null);
  }

  remove(tag: string): void {
    const index = this.tags.indexOf(tag);

    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.tags.push(event.option.viewValue);
    this.tagInput.nativeElement.value = '';
    this.searchTags.setValue(null);
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.allTags.filter((tag) =>
      tag.toLowerCase().includes(filterValue)
    );
  }
}
