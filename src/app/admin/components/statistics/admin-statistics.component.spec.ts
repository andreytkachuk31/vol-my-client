import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonModule } from '@angular/material/button';
import { AdminStatisticsComponent } from './admin-statistics.component';

describe('AdminStatisticsComponent', () => {
  let fixture: ComponentFixture<AdminStatisticsComponent>;
  let http: HttpTestingController;
  const url = 'http://localhost:8080/statistics';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminStatisticsComponent],
      imports: [HttpClientTestingModule, MatButtonModule]
    }).compileComponents();
    fixture = TestBed.createComponent(AdminStatisticsComponent);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  it('displays the totals and all five ranked donors returned by the API', () => {
    expect(fixture.nativeElement.textContent).toContain('Loading statistics');
    const request = http.expectOne(url);
    expect(request.request.method).toBe('GET');
    request.flush({
      totalFundraisings: 12,
      totalDonors: 350,
      totalRaised: 125000.5,
      topDonors: [
        { id: 1, name: 'First', sum: 5000 },
        { id: 2, name: 'Second', sum: 4000 },
        { id: 3, name: 'Third', sum: 3000 },
        { id: 4, name: 'Fourth', sum: 2000 },
        { id: 5, name: 'Fifth', sum: 1000 }
      ]
    });
    fixture.detectChanges();

    const text: string = fixture.nativeElement.textContent;
    expect(text).toContain('12');
    expect(text).toContain('350');
    expect(text).toContain('125,000.5');
    const donors = fixture.nativeElement.querySelectorAll('li');
    expect(donors.length).toBe(5);
    expect(donors[0].textContent).toContain('First');
    expect(donors[4].textContent).toContain('Fifth');
  });

  it('displays empty statistics and unavailable totals', () => {
    http.expectOne(url).flush({
      totalFundraisings: 0, totalDonors: 0, totalRaised: null, topDonors: []
    });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Unavailable');
    expect(fixture.nativeElement.textContent).toContain('No donors to rank');
  });

  it('shows zero as a valid total', () => {
    http.expectOne(url).flush({
      totalFundraisings: 0, totalDonors: 0, totalRaised: 0, topDonors: []
    });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('0 ₴');
    expect(fixture.nativeElement.textContent).not.toContain('Unavailable');
  });

  it('shows an error and retries after a failed request', () => {
    http.expectOne(url).flush('Failed', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role=alert]').textContent).toContain('Unable to load');
    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Loading statistics');
    http.expectOne(url).flush({
      totalFundraisings: 1, totalDonors: 0, totalRaised: 25, topDonors: []
    });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('25 ₴');
    expect(fixture.nativeElement.querySelector('[role=alert]')).toBeNull();
  });

  it('shows an error rather than displaying a malformed response', () => {
    http.expectOne(url).flush({ totalFundraisings: 1, totalDonors: 0, topDonors: [] });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role=alert]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.summary')).toBeNull();
  });
});
