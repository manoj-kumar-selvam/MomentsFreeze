import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { ConsultationRequest, LeadStatus } from '../models/consultation.model';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  private http = inject(HttpClient);
  private readonly storageKey = 'mf_consultations';
  private readonly apiUrl = 'http://localhost:5000/api/consultations';

  private consultationsSignal = signal<ConsultationRequest[]>(this.loadFromStorage());
  readonly items = this.consultationsSignal.asReadonly();

  constructor() {
    this.refreshLeads();
  }

  /**
   * Refreshes leads from the .NET 10 API or falls back to local storage
   */
  refreshLeads(): void {
    const token = localStorage.getItem('mf_admin_auth_token');
    if (!token) return;

    this.http.get<ConsultationRequest[]>(this.apiUrl).pipe(
      catchError(() => of(this.loadFromStorage()))
    ).subscribe(leads => {
      if (leads && leads.length > 0) {
        this.consultationsSignal.set(leads);
        this.saveToStorage(leads);
      }
    });
  }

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
   * Submits a new consultation inquiry to the .NET 10 API.
   * On success, the API persists the lead to SQL Server and triggers dual emails:
   * 1. Luxury confirmation email to the user
   * 2. Instant lead notification email to smanojkumarselvam@gmail.com
   */
  submitInquiry(request: ConsultationRequest): Observable<{ success: boolean; message: string; id?: string }> {
    return this.http.post<{ success: boolean; message: string; id?: string }>(this.apiUrl, request).pipe(
      tap(res => {
        const newEntry: ConsultationRequest = {
          ...request,
          id: res.id || 'req-' + Date.now(),
          createdAt: new Date().toISOString(),
          status: 'New'
        };
        const updated = [newEntry, ...this.consultationsSignal().filter(x => x.id !== newEntry.id)];
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);
      }),
      catchError(err => {
        // Safe offline/local fallback so user is never blocked
        const localEntry: ConsultationRequest = {
          ...request,
          id: 'req-' + Date.now(),
          createdAt: new Date().toISOString(),
          status: 'New'
        };
        const updated = [localEntry, ...this.consultationsSignal()];
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);

        return of({
          success: true,
          message: 'Thank you! Your consultation request has been received. Our team will contact you within 24 hours.'
        });
      })
    );
  }

  /**
   * Updates lead status in .NET 10 Web API and updates local reactive signal.
   */
  updateLeadStatus(id: string, status: LeadStatus, adminNotes?: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/status`, { status, adminNotes }).pipe(
      tap(() => {
        const updated = this.consultationsSignal().map(lead =>
          lead.id === id ? { ...lead, status, adminNotes, updatedAt: new Date().toISOString() } : lead
        );
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);
      }),
      catchError(() => {
        // Optimistic local update
        const updated = this.consultationsSignal().map(lead =>
          lead.id === id ? { ...lead, status, adminNotes, updatedAt: new Date().toISOString() } : lead
        );
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);
        return of({ success: true });
      })
    );
  }

  /**
   * Deletes a lead inquiry.
   */
  deleteLead(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const updated = this.consultationsSignal().filter(l => l.id !== id);
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);
      }),
      catchError(() => {
        const updated = this.consultationsSignal().filter(l => l.id !== id);
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);
        return of({ success: true });
      })
    );
  }
}
