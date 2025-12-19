import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LetterForm } from './components/letter-form/letter-form';

@Component({
  selector: 'app-root',
  imports: [LetterForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('NamoSirProject');
}
