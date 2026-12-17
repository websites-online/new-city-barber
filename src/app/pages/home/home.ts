import { AfterViewInit, Component, ElementRef, OnDestroy, signal } from '@angular/core';
@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  readonly whatsappUrl =
    'https://wa.me/491639692733?text=Hallo%20New%20City%20Barber%2C%20ich%20m%C3%B6chte%20gerne%20einen%20Termin%20anfragen.';

  readonly services = [
    { number: '01', name: 'Haarschnitt', detail: 'Präziser Schnitt mit sauberem Finish', price: '15 €' },
    { number: '02', name: 'Haarschnitt nur Schere', detail: 'Komplett mit der Schere geschnitten', price: '18 €' },
    { number: '03', name: 'Kinderschnitt', detail: 'Für Kinder bis einschließlich 10 Jahre', price: '12 €' },
    { number: '04', name: 'Bart', detail: 'Bart kürzen und Konturen pflegen', price: '10 €' },
    { number: '05', name: 'Augenbrauen zupfen', detail: 'Saubere Form und gepflegte Konturen', price: '6 €' },
    { number: '06', name: 'Gesicht mit Heißwachs', detail: 'Entfernung feiner Gesichtshaare', price: '8 €' },
    { number: '07', name: 'Gesichtsmaske', detail: 'Pflegende Maske für das Gesicht', price: '5 €' },
    { number: '08', name: 'Haare & Bart schwarz färben', detail: 'Schwarze Farbe für Haare und Bart', price: '20 €' },
    { number: '09', name: 'Waschen', detail: 'Gründliche Haarwäsche', price: '3 €' },
    { number: '10', name: 'Komplettpaket', detail: 'Das komplette New-City-Paket', price: '35 €' },
  ];

  readonly rating = '4,8';
  readonly reviewCount = 60;
  // Kundenstimmen aus den vom Betreiber bereitgestellten Screenshots.
  readonly reviews = [
    { initials: 'MB', name: 'Marco-Alexander Baier', note: 'Sinngemäß aus der angezeigten Übersetzung', text: 'Der Inhaber hat mir die Haare geschnitten und gestylt. Er ist sehr freundlich und ich bin mit dem Ergebnis sehr zufrieden. Ich denke, er wird mein neuer Stammfriseur.' },
    { initials: 'FR', name: 'Florian Ruf', note: 'Sinngemäß aus der angezeigten Übersetzung', text: 'Heute zum ersten Mal hier. Rundum zufrieden, gutes Preis-Leistungs-Verhältnis. Ich komme gerne wieder.' },
    { initials: 'ZF', name: 'Zenci Franky', note: 'Google Rezension', text: 'Einer der sein Handwerk definitiv beherrscht STARK !!!' },
    { initials: 'SR', name: 'Stefan Reindl', note: 'Google Rezension', text: 'Schnell, unkompliziert, freundlich und einwandfreie Arbeit. Jederzeit wieder' },
    { initials: 'VG', name: 'Valentina Grad', note: 'Google Rezension · Auszug', text: 'Mega Arbeit. Sehr höflich 👍🏻👍🏻👍🏻…' },
    { initials: 'TM', name: 'Tobias Merkl', note: 'Google Rezension', text: 'Top, sehr zu empfehlen!' },
    { initials: 'LG', name: 'LG', note: 'Google Rezension · Auszug', text: 'Danke für gute Haarschnitt…' },
  ];
  readonly activeReview = signal(0);
  paused = false;
  private reviewTimer?: ReturnType<typeof setInterval>;

  selectReview(index: number): void {
    this.activeReview.set((index + this.reviews.length) % this.reviews.length);
  }

  toggleReviews(): void { this.paused = !this.paused; }
  constructor(private readonly element: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    this.paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.reviewTimer = setInterval(() => {
      if (!this.paused && !document.hidden) this.selectReview(this.activeReview() + 1);
    }, 3000);
    if (!('IntersectionObserver' in window)) {
      this.element.nativeElement.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    this.element.nativeElement.querySelectorAll('.reveal').forEach((item) => this.observer?.observe(item));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.reviewTimer) clearInterval(this.reviewTimer);
  }
}
