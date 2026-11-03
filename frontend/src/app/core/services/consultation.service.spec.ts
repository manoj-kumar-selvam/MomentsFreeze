import { TestBed } from '@angular/core/testing';
import { ConsultationService } from './consultation.service';

describe('ConsultationService', () => {
  let service: ConsultationService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsultationService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created and start with empty leads', () => {
    expect(service).toBeTruthy();
    expect(service.items().length).toBe(0);
  });

  it('should submit inquiry and store it', (done) => {
    service.submitInquiry({
      name: 'Jane Doe',
      phone: '+15551234567',
      email: 'jane@example.com',
      serviceInterested: 'Local SEO',
      message: 'Looking to grow our clinic presence.'
    }).subscribe(res => {
      expect(res.success).toBeTrue();
      expect(service.items().length).toBe(1);
      expect(service.items()[0].name).toBe('Jane Doe');
      done();
    });
  });
});
