import { TestBed } from '@angular/core/testing';
import { PortfolioService } from './portfolio.service';

describe('PortfolioService', () => {
  let service: PortfolioService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created and load initial seeded projects', () => {
    expect(service).toBeTruthy();
    expect(service.items().length).toBeGreaterThan(0);
  });

  it('should find item by slug', () => {
    const item = service.getItemBySlug('lumina-dining-lounge');
    expect(item).toBeTruthy();
    expect(item?.client).toBe('Lumina Hospitality Group');
  });

  it('should add a new project and update signals and storage', () => {
    const initialCount = service.items().length;
    const added = service.addItem({
      title: 'New Luxury Brand',
      client: 'Acme Co',
      industry: 'Retail',
      service: 'Branding',
      summary: 'A short summary',
      challenge: 'The challenge',
      solution: 'The solution',
      thumbnailUrl: 'https://example.com/thumb.jpg',
      featured: true,
      metrics: [{ label: 'Growth', value: '+150%' }],
      galleryUrls: [],
      completionDate: '2026-11-01'
    });

    expect(added.id).toBeTruthy();
    expect(added.slug).toBe('new-luxury-brand');
    expect(service.items().length).toBe(initialCount + 1);
  });

  it('should delete a project by id', () => {
    const items = service.items();
    const firstId = items[0].id;
    const countBefore = items.length;

    service.deleteItem(firstId);
    expect(service.items().length).toBe(countBefore - 1);
    expect(service.items().find(i => i.id === firstId)).toBeUndefined();
  });
});
