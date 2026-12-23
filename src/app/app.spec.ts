import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the portfolio without the Angular starter content', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.hero h1')?.textContent).toContain('Reabetswe Tamako');
    expect(compiled.querySelector('.projects-grid')?.children.length).toBe(3);
    expect(compiled.querySelector('.main')).toBeNull();
  });

  it('should submit the contact form and show a confirmation', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }));
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('.contact-form') as HTMLFormElement;
    const name = form.querySelector<HTMLInputElement>('#name')!;
    const email = form.querySelector<HTMLInputElement>('#email')!;
    const message = form.querySelector<HTMLTextAreaElement>('#message')!;

    name.value = 'Ada';
    email.value = 'ada@example.com';
    message.value = 'Hello!';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(fixture.nativeElement.querySelector('.form-status').textContent).toContain('Thanks, Ada!');
    expect(name.value).toBe('');
    fetchSpy.mockRestore();
  });
});
