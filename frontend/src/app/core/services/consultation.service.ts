import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { ConsultationRequest } from '../models/consultation.model';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  private readonly storageKey = 'mf_consultations';

  private consultationsSignal = signal<ConsultationRequest[]>(this.loadFromStorage());
  readonly items = this.consultationsSignal.asReadonly();

  private loadFromStorage(): ConsultationRequest[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // Fallback
    }
    return [];
  }

  private saveToStorage(items: ConsultationRequest[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {
      // Storage unavailable
    }
  }

  /**
   * Submits a new consultation inquiry.
   * Simulates a 1000ms network delay to replicate the future ASP.NET Core API response.
   */
  submitInquiry(request: ConsultationRequest): Observable<{ success: boolean; message: string }> {
    const newEntry: ConsultationRequest = {
      ...request,
      id: 'req-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'New'
    };

    return of({
      success: true,
      message: 'Thank you! Your consultation request has been received. Our team will contact you within 24 hours.'
    }).pipe(
      delay(900),
      tap(() => {
        const updated = [newEntry, ...this.consultationsSignal()];
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);
      })
    );
  }
}
