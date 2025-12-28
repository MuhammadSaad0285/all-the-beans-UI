// features/beans/beans-list/beans-list.component.ts
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { BeansApiService } from '../../../core/api/beans-api';
import { BeanResponse } from '../../../shared/models/bean.model';
import { BeanOfTheDayComponent } from '../bean-of-the-day/bean-of-the-day';

type SearchVals = { name: string; colour: string; country: string };

@Component({
  selector: 'app-beans-list',
  templateUrl: 'beans-list.html',
  styleUrls: ['beans-list.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, BeanOfTheDayComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeansListComponent implements OnInit {
  beanOfDay?: BeanResponse;

  // filtered list
  beans: BeanResponse[] = [];

  // paged list used by UI
  pagedBeans: BeanResponse[] = [];

  colours: string[] = [];
  countries: string[] = [];
  searchForm: FormGroup;

  // pagination state
  pageSize = 9;
  pageIndex = 0;
  totalPages = 1;

  // for "1 2 3 …"
  visiblePages: Array<number | '…'> = [];

  constructor(
    private beansService: BeansApiService,
    private fb: FormBuilder,
    private destroyRef: DestroyRef,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.searchForm = this.fb.group({
      name: [''],
      colour: [''],
      country: ['']
    });
  }

  ngOnInit() {
    this.beansService.getBeanOfDay()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(res => {
        this.beanOfDay = res?.bean;
        this.cdr.markForCheck();
      });

    this.beansService.getBeans()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(list => {
        this.beans = list;

        this.colours = Array.from(new Set(list.map(b => b.colour))).filter(Boolean).sort();
        this.countries = Array.from(new Set(list.map(b => b.country))).filter(Boolean).sort();

        this.resetToFirstPage();
        this.cdr.markForCheck();
      });

    this.searchForm.valueChanges.pipe(
      debounceTime(250),
      distinctUntilChanged((a: SearchVals, b: SearchVals) =>
        (a?.name ?? '') === (b?.name ?? '') &&
        (a?.colour ?? '') === (b?.colour ?? '') &&
        (a?.country ?? '') === (b?.country ?? '')
      ),
      switchMap((vals: SearchVals) =>
        this.beansService.searchBeans(vals.name ?? '', vals.colour ?? '', vals.country ?? '')
      ),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(results => {
      this.beans = results;
      this.resetToFirstPage();
      this.cdr.markForCheck();
    });
  }

  // prevents DOM + image recreation
  trackByBeanId = (_: number, bean: BeanResponse) => bean.id;

  // track pages list (handles '…' too)
  trackByPage = (i: number, p: number | '…') => (typeof p === 'number' ? p : `dots-${i}`);

  // ---------- Pagination helpers ----------
  private computeTotalPages() {
    this.totalPages = Math.max(1, Math.ceil(this.beans.length / this.pageSize));
    if (this.pageIndex > this.totalPages - 1) this.pageIndex = this.totalPages - 1;
  }

  private applyPaging() {
    this.computeTotalPages();

    const start = this.pageIndex * this.pageSize;
    this.pagedBeans = this.beans.slice(start, start + this.pageSize);

    // Build "1 2 3 …"
    this.visiblePages = this.buildVisiblePages(this.totalPages, this.pageIndex, 7);

    // ✅ IMPORTANT for OnPush
    this.cdr.markForCheck();
  }

  private resetToFirstPage() {
    this.pageIndex = 0;
    this.applyPaging();
  }

  nextPage() {
    if (this.pageIndex + 1 < this.totalPages) {
      this.pageIndex++;
      this.applyPaging();
    }
  }

  prevPage() {
    if (this.pageIndex > 0) {
      this.pageIndex--;
      this.applyPaging();
    }
  }

  // ✅ accept number | '…'
  goToPage(p: number | '…') {
    if (p === '…') return;
    if (p < 0 || p >= this.totalPages) return;

    this.pageIndex = p;
    this.applyPaging();
  }

  setPageSize(value: string | number) {
    const n = typeof value === 'string' ? parseInt(value, 10) : value;
    if (!Number.isFinite(n) || n <= 0) return;

    this.pageSize = n;
    this.resetToFirstPage();
  }

  private buildVisiblePages(total: number, current: number, maxButtons = 7): Array<number | '…'> {
    if (total <= maxButtons) {
      return Array.from({ length: total }, (_, i) => i);
    }

    const pages: Array<number | '…'> = [];
    const first = 0;
    const last = total - 1;

    const windowSize = maxButtons - 2;
    let start = Math.max(1, current - Math.floor(windowSize / 2));
    let end = start + windowSize - 1;

    if (end >= last) {
      end = last - 1;
      start = end - windowSize + 1;
    }

    pages.push(first);

    if (start > 1) pages.push('…');

    for (let i = start; i <= end; i++) pages.push(i);

    if (end < last - 1) pages.push('…');

    pages.push(last);

    return pages;
  }
  // --------------------------------------

  refreshData() {
    this.beansService.getBeanOfDay()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(res => {
        this.beanOfDay = res?.bean;
        this.cdr.markForCheck();
      });

    const { name, colour, country } = this.searchForm.value as SearchVals;

    this.beansService.searchBeans(name ?? '', colour ?? '', country ?? '')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(list => {
        this.beans = list;
        this.resetToFirstPage();
        this.cdr.markForCheck();
      });
  }

  viewBeanDetail(bean: BeanResponse) {
    this.router.navigate(['/beans', bean.id]);
  }
}
