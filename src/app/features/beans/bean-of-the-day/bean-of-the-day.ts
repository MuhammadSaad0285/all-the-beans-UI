import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BeansApiService } from '../../../core/api/beans-api';
import { Observable } from 'rxjs';
import { BeanOfTheDayResponse } from '../../../shared/models/bean.model';

@Component({
  selector: 'app-bean-of-the-day',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: 'bean-of-the-day.html',
  styleUrls: ['bean-of-the-day.scss'],
})
export class BeanOfTheDayComponent {
  bean$: Observable<BeanOfTheDayResponse | null>; 

  constructor(private beansApi: BeansApiService) {
    this.bean$ = this.beansApi.getBeanOfDay(); 
  }
}
