import { NgClass } from '@angular/common';
import { Component, Input as InputDecorator } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class Input {
  @InputDecorator() control!: FormControl;
  @InputDecorator() label!: string;

  showErrors() {
    const { dirty, touched, errors } = this.control;
    return dirty && touched && errors;
  }
}
