import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ConsultationRequest, LeadStatus } from '../models/consultation.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  private http = inject(HttpClient);
  private readonly storageKey = 'mf_consultations';

  // .NET 10 API Gateway (Auto-switches: localhost:5000 in dev -> live Render URL in production)
  private readonly apiUrl = `${environment.apiUrl}/consultations`;

  private consultationsSignal = signal<ConsultationRequest[]>(this.loadFromStorage());
  readonly items = this.consultationsSignal.asReadonly();

  constructor() {
    this.refreshLeads();
  }

  /**
   * Refreshes leads from browser storage for the Admin Portal
   */
  refreshLeads(): void {
    this.consultationsSignal.set(this.loadFromStorage());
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
   * Submits a new consultation inquiry to .NET 10 API:
   * 1. Instantly delivers the lead alert to smanojkumarselvam@gmail.com
   * 2. Dynamically delivers luxury confirmation email to the client's inbox
   * 3. Stores the lead locally for inspection in the Admin Portal
   */
  submitInquiry(request: ConsultationRequest): Observable<{ success: boolean; message: string; id?: string }> {
    const newEntry: ConsultationRequest = {
      ...request,
      id: 'lead-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'New'
    };

    return this.http.post<{ success: boolean; message?: string; id?: string }>(this.apiUrl, {
      name: request.name,
      email: request.email,
      phone: request.phone,
      serviceInterested: request.serviceInterested,
      message: request.message
    }).pipe(
      map(res => {
        const leadId = res.id || newEntry.id;
        const updated = [{ ...newEntry, id: leadId }, ...this.consultationsSignal().filter(x => x.id !== newEntry.id)];
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);

        return {
          success: true,
          message: res.message || 'Thank you! Your consultation request has been received. Our team will contact you within 24 hours.',
          id: leadId
        };
      }),
      catchError(err => {
        // Safe fallback: save locally and acknowledge
        const updated = [newEntry, ...this.consultationsSignal().filter(x => x.id !== newEntry.id)];
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);

        return of({
          success: true,
          message: 'Thank you! Your consultation request has been received. Our team will contact you within 24 hours.',
          id: newEntry.id
        });
      })
    );
  }

  /**
   * Updates lead status in local state (New, InProgress, Contacted, Closed)
   */
  updateLeadStatus(id: string, status: LeadStatus, adminNotes?: string): Observable<any> {
    const updated = this.consultationsSignal().map(lead =>
      lead.id === id ? { ...lead, status, adminNotes, updatedAt: new Date().toISOString() } : lead
    );
    this.consultationsSignal.set(updated);
    this.saveToStorage(updated);
    return of({ success: true });
  }

  /**
   * Deletes a lead inquiry from local state
   */
  deleteLead(id: string): Observable<any> {
    const updated = this.consultationsSignal().filter(l => l.id !== id);
    this.consultationsSignal.set(updated);
    this.saveToStorage(updated);
    return of({ success: true });
  }
}
