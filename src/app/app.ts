import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CardForm } from './card-form/card-form';


@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CardForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('creditcard');
}
