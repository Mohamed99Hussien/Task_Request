import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { RequestComponent } from './request.component';

describe('RequestComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [RouterTestingModule],
    declarations: [RequestComponent]
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(RequestComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'MyRequest'`, () => {
    const fixture = TestBed.createComponent(RequestComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('MyRequest');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(RequestComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.content span')?.textContent).toContain('MyRequest app is running!');
  });
});
