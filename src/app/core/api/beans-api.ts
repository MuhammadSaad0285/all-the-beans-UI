import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { BeanResponse, BeanOfTheDayResponse } from '../../shared/models/bean.model';

type StoredBotd = { dayKey: string; data: BeanOfTheDayResponse };

@Injectable({ providedIn: 'root' })
export class BeansApiService {
  private baseUrl = environment.baseUrl;

  private beansCache$?: Observable<BeanResponse[]>;

  private beanOfDayCache$?: Observable<BeanOfTheDayResponse | null>;
  private beanOfDayDayKey?: string;

  private readonly botdStorageKey = 'atb_botd_cache_v1';
  private readonly isBrowser: boolean;

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);

    // Restore cached BOTD for today (so no refetch on refresh)
    if (this.isBrowser) {
      const raw = localStorage.getItem(this.botdStorageKey);
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as StoredBotd;
          if (parsed?.dayKey === this.todayKey()) {
            this.beanOfDayDayKey = parsed.dayKey;
            this.beanOfDayCache$ = of(parsed.data).pipe(shareReplay(1));
          }
        } catch {
          // ignore
        }
      }
    }
  }
    private todayKey(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
  // Get all beans, with in-memory cache
  getBeans(refresh = false): Observable<BeanResponse[]> {
    if (refresh || !this.beansCache$) {
      this.beansCache$ = this.http.get<BeanResponse[]>(`${this.baseUrl}/beans`)
        .pipe(shareReplay(1));
    }
    return this.beansCache$;
  }

  // Search/filter beans by query params (name, colour, country)
  searchBeans(name?: string, colour?: string, country?: string): Observable<BeanResponse[]> {
    return this.getBeans().pipe(
      map(beans => {
        let filteredBeans = beans;

        if (name) {
          filteredBeans = filteredBeans.filter(bean =>
            bean.name.toLowerCase().includes(name.toLowerCase())
          );
        }
        if (colour) {
          filteredBeans = filteredBeans.filter(bean =>
            bean.colour.toLowerCase() === colour.toLowerCase()
          );
        }
        if (country) {
          filteredBeans = filteredBeans.filter(bean =>
            bean.country.toLowerCase() === country.toLowerCase()
          );
        }
        return filteredBeans;
      })
    );
  }

  // Get details of a single bean by ID
  getBean(id: number): Observable<BeanResponse | undefined> {
    return this.getBeans().pipe(
      map(beans => {
        const foundBean = beans.find(bean => bean.id === id);
        if (!foundBean) {
          // If no bean is found, you might want to throw an error or handle it differently
          // For now, we'll return undefined, which will be handled by the component's template
          return undefined; // Or throw new Error('Bean not found');
        }
        return foundBean;
      })
    );
  }

  // Get the Bean of the Day, with cache
  getBeanOfDay(): Observable<BeanOfTheDayResponse | null> {
    const key = this.todayKey();

    // If already cached for today, return it
    if (this.beanOfDayCache$ && this.beanOfDayDayKey === key) {
      return this.beanOfDayCache$;
    }

    this.beanOfDayDayKey = key;

    this.beanOfDayCache$ = this.http.get<BeanOfTheDayResponse>(`${this.baseUrl}/bean-of-the-day`).pipe(
      tap((data) => {
        if (this.isBrowser && data) {
          const stored: StoredBotd = { dayKey: key, data };
          localStorage.setItem(this.botdStorageKey, JSON.stringify(stored));
        }
      }),
      catchError((err) => {
        console.error('Failed to load Bean of the Day', err);
        return of(null);
      }),
      shareReplay(1) // ✅ keep one cached value
    );

    return this.beanOfDayCache$;
  }
}
