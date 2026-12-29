import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonService } from 'src/app/shared/common.service';
import { DatabaseService } from 'src/app/shared/database.service';

@Component({
  selector: 'app-interested-info',
  templateUrl: './interested-info.component.html',
  styleUrls: ['./interested-info.component.scss'],
})
export class InterestedInfoComponent implements OnInit {
  date_: any;
  currDate: any;
  isLoading: boolean = false;
  submittedSuccess: boolean = false;
  interestedPetInfo: any = {};
  checkSameUserAdoption: boolean = false;

  phoneNumLen = 10;
  name = new FormControl('', [Validators.required]);
  phoneNumber = new FormControl('', [
    Validators.required,
    Validators.maxLength(this.phoneNumLen),
    Validators.minLength(this.phoneNumLen),
  ]);
  landmark = new FormControl('', [Validators.required]);
  city = new FormControl('', [Validators.required]);
  query = new FormControl('', [Validators.required]);

  userInfoFormGroup = new FormGroup({
    name: this.name,
    phoneNumber: this.phoneNumber,
    landmark: this.landmark,
    city: this.city,
    query: this.query,
  });

  constructor(
    private database: DatabaseService,
    private common: CommonService
  ) {}

  ngOnInit(): void {
    const raw = this.common.getInterestedPetsInfo();
    try {
      this.interestedPetInfo = raw ? JSON.parse(raw) : {};
    } catch {
      this.interestedPetInfo = {};
    }
    if (
      this.interestedPetInfo &&
      this.interestedPetInfo.uid &&
      this.interestedPetInfo.uid == localStorage.getItem('uid')
    ) {
      this.checkSameUserAdoption = true;
    }
  }

  clearForm() {
    this.userInfoFormGroup.patchValue({
      name: '',
      phoneNumber: '',
      landmark: '',
      city: '',
      query: '',
    });

    this.name.setErrors(null);
    this.phoneNumber.setErrors(null);
    this.city.setErrors(null);
    this.landmark.setErrors(null);
    this.query.setErrors(null);
  }

  submitUserInfo(data: any) {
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

    const payload = {
      ...data,
      petsInfoID: this.interestedPetInfo?.documentID || '',
      petsOwnerID: this.interestedPetInfo?.uid || '',
      petPictureURL: this.interestedPetInfo?.petPictureURL || '',
      date: this.currDate,
    };

    this.isLoading = true;
    this.submittedSuccess = false;
    this.database
      .addInterestedUserInfo(payload)
      .then((value) => {
        this.isLoading = Boolean(value);
        this.submittedSuccess = true;
        this.clearForm();
      })
      .catch(() => {
        this.isLoading = false;
      });
  }
}
