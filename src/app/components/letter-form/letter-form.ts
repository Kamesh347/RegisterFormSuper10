import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/apiService';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-letter-form',

  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: './letter-form.html',
  styleUrl: './letter-form.css',
})
export class LetterForm implements OnInit {
  submitted = false;
  letterForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.letterForm = this.fb.group({
      /* Sender */
      senderName: ['', Validators.required],
      senderAddress: ['', Validators.required],
      senderCity: ['', Validators.required],
      senderState: ['', Validators.required],
      senderZip: ['', Validators.required],
      senderEmail: ['', [Validators.required, Validators.email]],
      senderDate: ['', Validators.required],

      /* Receiver */
      receiverName: ['', Validators.required],
      receiverDesignation: ['', Validators.required],
      organizationName: ['', Validators.required],
      organizationAddress: ['', Validators.required],

      /* Letter Content */
      subject: ['', Validators.required],
      salutation: ['Sir / Madam', Validators.required],
      openingParagraph: ['', Validators.required],
      bodyParagraph: [''],
      closingParagraph: [''],
      signOff: ['Yours sincerely', Validators.required],

      /* Signature */
      senderDesignation: ['', Validators.required],
      senderContactNumber: ['', Validators.required],
    });
  }

  onSubmit(): void {
    console.log(' Check letterForm value:', this.letterForm.value);
    if (this.letterForm.invalid) return;

    this.apiService.post('form/add', this.letterForm.value).subscribe({
      next: () => {
        alert('Letter submitted successfully');
        this.letterForm.reset();
      },
      error: () => {
        // alert('Failed to submit letter');
        console.log(' Failed to submit letter');
      },
    });
  }

  // onSubmit() {
  //   this.submitted = true;
  //   if (this.letterForm.invalid) return;

  //   this.apiService.post('form/add', this.letterForm.value).subscribe({
  //     next: (res) => {
  //       // res.id comes from backend
  //       // this.router.navigate(['/letter', res.id]);
  //     },
  //     // error: () => alert('Failed to submit letter')
  //   });
  // }
  // onSubmit() {
  //   console.log('Check letterForm work');
  //   this.submitted = true;

  //   this.apiService.getBlob('register-forms/download-pdf').subscribe({
  //     next: (blob: Blob) => {
  //       console.log('PDF blob received', blob);

  //       const url = window.URL.createObjectURL(blob);

  //       const a = document.createElement('a');
  //       a.href = url;
  //       a.download = 'register-form.pdf'; // filename
  //       a.click();

  //       window.URL.revokeObjectURL(url);
  //     },
  //     error: (err) => {
  //       console.error('PDF download failed', err);
  //     },
  //   });
  // }

  // navdashboard(){
  //   console.log(" Navigating to dashboard 1");
  //   this.router.navigate(['/form']);
  // }
  navdashboard() {
    console.log('clicked');
    setTimeout(() => {
      this.router.navigate(['/form']);
    }, 0);
  }

  isInvalid(controlName: string): boolean {
    const control = this.letterForm.get(controlName);
    return !!(control && control.invalid && (control.touched || this.submitted));
  }
}
