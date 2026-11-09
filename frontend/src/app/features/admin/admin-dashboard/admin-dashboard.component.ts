import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SlicePipe, DatePipe } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { TestimonialService } from '../../../core/services/testimonial.service';
import { ConsultationService } from '../../../core/services/consultation.service';
import { PortfolioItem } from '../../../core/models/portfolio.model';
import { TestimonialItem } from '../../../core/models/testimonial.model';
import { ConsultationRequest, LeadStatus } from '../../../core/models/consultation.model';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [FormsModule, RouterLink, SlicePipe, DatePipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {
  private authService = inject(AuthService);
  private portfolioService = inject(PortfolioService);
  private testimonialService = inject(TestimonialService);
  private consultationService = inject(ConsultationService);
  private seo = inject(SeoService);

  activeTab = signal<'portfolio' | 'testimonials' | 'leads'>('portfolio');

  portfolioItems = this.portfolioService.items;
  testimonials = this.testimonialService.items;
  consultationLeads = this.consultationService.items;

  // Selected Lead Modal state
  selectedLead = signal<ConsultationRequest | null>(null);
  currentLeadStatus = signal<LeadStatus>('New');
  leadAdminNotes = signal<string>('');
  isUpdatingLead = signal<boolean>(false);

  // New Project Form state
  showAddProject = signal(false);
  newProject = {
    title: '',
    client: '',
    industry: 'Retail' as 'Retail' | 'Hospitality' | 'Real Estate' | 'Healthcare' | 'Education' | 'Lifestyle',
    service: 'Visual Production & Social Media',
    summary: '',
    challenge: '',
    solution: '',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    metricLabel: 'Revenue Growth',
    metricValue: '+180%',
    galleryUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80'
  };

  // New Testimonial Form state
  showAddTestimonial = signal(false);
  newTestimonial = {
    clientName: '',
    role: '',
    company: '',
    industry: 'Retail',
    quote: '',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    featured: true
  };

  constructor() {
    this.seo.updateMeta('Staff Dashboard — Moments Freeze Admin');
  }

  logout(): void {
    this.authService.logout();
  }

  setTab(tab: 'portfolio' | 'testimonials' | 'leads'): void {
    this.activeTab.set(tab);
    if (tab === 'leads') {
      this.consultationService.refreshLeads();
    }
  }

  // Lead Modal Actions
  openLeadDetails(lead: ConsultationRequest): void {
    this.selectedLead.set(lead);
    this.currentLeadStatus.set(lead.status || 'New');
    this.leadAdminNotes.set(lead.adminNotes || '');
  }

  closeLeadDetails(): void {
    this.selectedLead.set(null);
  }

  saveLeadStatus(): void {
    const lead = this.selectedLead();
    if (!lead || !lead.id) return;

    this.isUpdatingLead.set(true);
    this.consultationService.updateLeadStatus(lead.id, this.currentLeadStatus(), this.leadAdminNotes()).subscribe({
      next: () => {
        this.isUpdatingLead.set(false);
        this.selectedLead.set({
          ...lead,
          status: this.currentLeadStatus(),
          adminNotes: this.leadAdminNotes(),
          updatedAt: new Date().toISOString()
        });
      },
      error: () => {
        this.isUpdatingLead.set(false);
      }
    });
  }

  deleteLead(id?: string): void {
    if (!id) return;
    if (confirm('Are you sure you want to permanently delete this lead?')) {
      this.consultationService.deleteLead(id).subscribe(() => {
        if (this.selectedLead()?.id === id) {
          this.closeLeadDetails();
        }
      });
    }
  }

  // Portfolio actions
  toggleFeatured(item: PortfolioItem): void {
    this.portfolioService.updateItem(item.id, { featured: !item.featured });
  }

  deleteProject(id: string): void {
    if (confirm('Are you sure you want to delete this case study?')) {
      this.portfolioService.deleteItem(id);
    }
  }

  submitNewProject(): void {
    if (!this.newProject.title || !this.newProject.client) {
      alert('Please fill out the project title and client name.');
      return;
    }

    this.portfolioService.addItem({
      title: this.newProject.title,
      client: this.newProject.client,
      industry: this.newProject.industry,
      service: this.newProject.service,
      summary: this.newProject.summary || 'Custom creative campaign executed by Moments Freeze.',
      challenge: this.newProject.challenge || 'Client required an elevated presence in their regional market.',
      solution: this.newProject.solution || 'We executed bespoke photo/video production and targeted distribution.',
      thumbnailUrl: this.newProject.thumbnailUrl,
      featured: this.newProject.featured,
      metrics: [
        { label: this.newProject.metricLabel, value: this.newProject.metricValue }
      ],
      galleryUrls: [this.newProject.galleryUrl],
      completionDate: new Date().toISOString().split('T')[0]
    });

    this.showAddProject.set(false);
    this.resetProjectForm();
  }

  resetProjectForm(): void {
    this.newProject = {
      title: '',
      client: '',
      industry: 'Retail',
      service: 'Visual Production & Social Media',
      summary: '',
      challenge: '',
      solution: '',
      thumbnailUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
      featured: true,
      metricLabel: 'Revenue Growth',
      metricValue: '+180%',
      galleryUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80'
    };
  }

  // Testimonials actions
  deleteTestimonial(id: string): void {
    if (confirm('Delete this client testimonial?')) {
      this.testimonialService.deleteTestimonial(id);
    }
  }

  submitNewTestimonial(): void {
    if (!this.newTestimonial.clientName || !this.newTestimonial.quote) {
      alert('Please provide the client name and review quote.');
      return;
    }

    this.testimonialService.addTestimonial({
      clientName: this.newTestimonial.clientName,
      role: this.newTestimonial.role || 'Managing Director',
      company: this.newTestimonial.company || 'Regional Partner',
      industry: this.newTestimonial.industry,
      quote: this.newTestimonial.quote,
      rating: Number(this.newTestimonial.rating),
      avatarUrl: this.newTestimonial.avatarUrl,
      featured: this.newTestimonial.featured
    });

    this.showAddTestimonial.set(false);
    this.resetTestimonialForm();
  }

  resetTestimonialForm(): void {
    this.newTestimonial = {
      clientName: '',
      role: '',
      company: '',
      industry: 'Retail',
      quote: '',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      featured: true
    };
  }
}
