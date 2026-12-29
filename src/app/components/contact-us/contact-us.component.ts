import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DatabaseService } from 'src/app/shared/database.service';

interface ContactTopic {
  label: string;
  placeholder: string;
}

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
})
export class ContactUsComponent implements OnInit {
  isLoading: boolean = false;
  submittedSuccess: boolean = false;

  topics: ContactTopic[] = [
    {
      label: 'Adoption Help',
      placeholder: 'Tell us which pet or area you are interested in, and any questions you have about adopting...',
    },
    {
      label: 'Fostering',
      placeholder: 'Share your city, availability, and whether you have experience caring for dogs or cats...',
    },
    {
      label: 'Listing a Pet',
      placeholder: 'Let us know if you need help creating, editing, or updating an adoption listing...',
    },
    {
      label: 'Feedback',
      placeholder: 'Share ideas, suggestions, or anything we can improve on littlePaws...',
    },
  ];

  selectedTopic: string = 'Adoption Help';

  get activePlaceholder(): string {
    const found = this.topics.find((t) => t.label === this.selectedTopic);
    return found ? found.placeholder : 'Write your message here...';
  }

  email = new FormControl('', [Validators.required, Validators.email]);
  name = new FormControl('', [Validators.required]);
  query = new FormControl('', [Validators.required]);

  contactUsFormGroup = new FormGroup({
    name: this.name,
    email: this.email,
    query: this.query,
  });

  constructor(private database: DatabaseService) {}

  ngOnInit(): void {}

  selectTopic(label: string) {
    this.selectedTopic = label;
    this.submittedSuccess = false;
  }

  clearForm() {
    this.contactUsFormGroup.reset();
    this.email.setErrors(null);
    this.name.setErrors(null);
    this.query.setErrors(null);
  }

  addContactUsInfo(data: any) {
    this.isLoading = true;
    this.submittedSuccess = false;
    this.database
      .addContactUsInfo(data)
      .then((value) => {
        this.isLoading = Boolean(value);
        this.submittedSuccess = true;
        this.clearForm();
      })
      .catch(() => {
        this.isLoading = false;
      });
  }

  getErrorMessage() {
    if (this.email.hasError('required')) {
      return 'Email is required';
    }
    return this.email.hasError('email') ? 'Please enter a valid email address' : '';
  }
}
