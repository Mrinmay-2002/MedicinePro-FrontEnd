import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicineComponent } from './medicine/medicine.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    MedicineComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports:[MedicineComponent]
})
export class MedicinesModule { }
