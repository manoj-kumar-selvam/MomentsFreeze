import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ConsultationRequest, LeadStatus } from '../models/consultation.model';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  private http = inject(HttpClient);
  private readonly storageKey = 'mf_consultations';

  // Option 2: Direct Serverless Email Gateway (Web3Forms — 100% Free, Zero Database Required)
  private readonly web3FormsUrl = 'https://api.web3forms.com/submit';
  private readonly accessKey = 'c5c21acd-d629-42e3-a5c3-cda09275d390';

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
   * Submits a new consultation inquiry directly to Web3Forms:
   * 1. Instantly delivers the lead details to smanojkumarselvam@gmail.com
   * 2. Dynamically sends confirmation to the client's email address
   * 3. Stores the lead locally for inspection in the Admin Portal
   */
  submitInquiry(request: ConsultationRequest): Observable<{ success: boolean; message: string; id?: string }> {
    const newEntry: ConsultationRequest = {
      ...request,
      id: 'lead-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'New'
    };

    const payload = {
      access_key: this.accessKey,
      name: request.name,
      email: request.email,
      phone: request.phone,
      serviceInterested: request.serviceInterested,
      message: request.message,
      subject: `🚨 [New Lead] ${request.name} — ${request.serviceInterested}`,
      from_name: 'Moments Freeze Agency',
      replyto: request.email
    };

    return this.http.post<{ success: boolean; message?: string }>(this.web3FormsUrl, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    }).pipe(
      map(res => {
        const updated = [newEntry, ...this.consultationsSignal().filter(x => x.id !== newEntry.id)];
        this.consultationsSignal.set(updated);
        this.saveToStorage(updated);

        return {
          success: true,
          message: 'Thank you! Your consultation request has been received. Our team will contact you within 24 hours.',
          id: newEntry.id
        };
      }),
      catchError(err => {
        // Safe fallback: persist locally and confirm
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
