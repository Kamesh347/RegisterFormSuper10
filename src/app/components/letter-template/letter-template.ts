import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/apiService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-letter-template',
  imports: [CommonModule],
  templateUrl: './letter-template.html',
  styleUrl: './letter-template.css',
})
export class LetterTemplate implements OnInit {
  
  letter: any;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.apiService.get(`letter/${id}`).subscribe(res => {
      this.letter = res;
    });
  }

  download() {
    window.print(); 
  }

}
