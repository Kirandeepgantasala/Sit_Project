import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  Renderer2,
  ElementRef,
  ViewChild,
  ViewChildren,
  QueryList,
  HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { fromEvent, Subscription } from 'rxjs';
import { throttleTime, map } from 'rxjs/operators';

// Define interfaces for better type safety and readability
interface ServiceCard {
  image: string;
  title: string;
  frontText: string;
  backText: string;
}

interface Instructor {
  image: string;
  name: string;
  role: string;
  students: number;
}

@Component({
  selector: 'app-serviceapp',
  standalone: true,
  imports: [CommonModule], // CommonModule is essential for Angular directives
  templateUrl: './serviceapp.component.html',
  styleUrl: './serviceapp.component.css'
})
export class ServiceappComponent implements OnInit, AfterViewInit, OnDestroy {
  title = 'Satish IT Services';

  isSideNavOpen: boolean = false;

  @ViewChild('sideNavElement') sideNavElement!: ElementRef;
  @ViewChild('overlayElement') overlayElement!: ElementRef;
  @ViewChild('scrollToTopBtn') scrollToTopBtn!: ElementRef;
  @ViewChildren('serviceCardElement') serviceCardElements!: QueryList<ElementRef>;
  @ViewChild('instructorCardsWrapper') instructorCardsWrapper!: ElementRef;

  serviceCards: ServiceCard[] = [
    { image: 'offline-training.jpg', title: 'Offline Training', frontText: 'Classroom-based training with expert instructors.', backText: 'Hands-on learning in our centers with real-time practice, personalized guidance, and live mentor interaction.' },
    { image: 'online-training.jpg', title: 'Online Training', frontText: 'Live virtual classes with recorded sessions and support.', backText: 'Attend sessions from anywhere with expert trainers, downloadable resources, and flexible timing.' },
    { image: 'placement-support.jpg', title: 'Placement Support', frontText: 'Resume, referrals, and job interview help.', backText: 'Get hired faster with our placement services. We connect you to top companies with expert career coaching.' },
    { image: 'interview.jpg', title: 'Mock Interviews', frontText: 'Simulate real interviews with feedback.', backText: 'Practice with industry experts in technical and HR mock sessions to boost your confidence and skills.' },
    { image: 'corporate-training.jpg', title: 'Corporate Training', frontText: 'Customized programs for organizations.', backText: 'Empower your teams with tailored programs in technology, leadership, and productivity with ROI-driven outcomes.' },
    { image: 'content-delivery.jpg', title: 'Content Delivery', frontText: 'Engaging video, PDFs, quizzes & more.', backText: 'Deliver multimedia lessons, notes, and interactive assessments that adapt to student progress and pace.' },
    { image: 'progress-tracking.jpg', title: 'Progress Tracking', frontText: 'Monitor student activity & performance.', backText: 'Track student performance with real-time dashboards, completion stats, and insightful analytics.' },
    { image: 'certificate.jpg', title: 'Certificates', frontText: 'Auto-generate certificates on course completion.', backText: 'Motivate learners with customizable certificates and badges for each completed milestone or course.' }
  ];

  instructors: Instructor[] = [
    { image: 'instructor1.jpg', name: 'Shital Patil', role: 'Web Developer', students: 20 },
    { image: 'instructor5.jpg', name: 'Rohan Kumar', role: 'PHP Expert', students: 30 },
    { image: 'instructor2.jpg', name: 'Pratiksha Gawade', role: 'Web Developer', students: 50 },
    { image: 'instructor6.jpg', name: 'Vishwa Suryawanshi', role: 'Lead Designer', students: 50 },
    { image: 'instructor3.jpg', name: 'Sneha Tondare', role: 'Java Developer', students: 40 },
    { image: 'instructor7.jpg', name: 'Raj Kumar', role: 'Data Scientist', students: 45 },
    { image: 'instructor4.jpg', name: 'Tanushri Suryawanshi', role: 'UI/UX Designer', students: 25 },
    { image: 'instructor8.jpg', name: 'Ashok KulKarni', role: 'Marketing Expert', students: 55 }
  ];

  private flipCardAutoInterval: any;
  private currentFlipCardIndex = 0;
  private carouselAutoSlideInterval: any;
  private subscriptions: Subscription[] = [];

  constructor(private renderer: Renderer2) {}

  ngOnInit(): void {
    this.setupScrollAnimations();
  }

  ngAfterViewInit(): void {
    this.setupScrollToTop();
    this.startCardAutoFlip();
    this.setupInstructorCarousel();
    this.setupHeartIcons();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.stopCardAutoFlip();
    this.stopCarouselAutoSlide();
  }

  // --- Side Navigation Logic ---
  openNav(): void {
    if (this.sideNavElement && this.overlayElement) {
      this.renderer.addClass(this.sideNavElement.nativeElement, 'active');
      this.renderer.setStyle(this.overlayElement.nativeElement, 'display', 'block');
      this.isSideNavOpen = true;
    }
  }

  closeNav(): void {
    if (this.sideNavElement && this.overlayElement) {
      this.renderer.removeClass(this.sideNavElement.nativeElement, 'active');
      this.renderer.setStyle(this.overlayElement.nativeElement, 'display', 'none');
      this.isSideNavOpen = false;
    }
  }

  toggleSubmenu(event: Event): void {
    event.preventDefault();
    const submenu = (event.target as HTMLElement).nextElementSibling as HTMLElement;
    if (submenu && submenu.classList.contains('submenu')) {
      if (submenu.style.display === 'flex') {
        this.renderer.setStyle(submenu, 'display', 'none');
      } else {
        this.renderer.setStyle(submenu, 'display', 'flex');
      }
    }
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeNav();
    }
  }

  // --- Scroll to Top Button Logic ---
  setupScrollToTop(): void {
    if (this.scrollToTopBtn) {
      const btn = this.scrollToTopBtn.nativeElement;
      const scrollSub = fromEvent(window, 'scroll')
        .pipe(
          throttleTime(100),
          map(() => window.scrollY > 200)
        )
        .subscribe(visible => {
          if (visible) {
            this.renderer.addClass(btn, 'show');
          } else {
            this.renderer.removeClass(btn, 'show');
          }
        });
      this.subscriptions.push(scrollSub);

      this.renderer.listen(btn, 'click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // --- Service Card Flip Logic ---
  // Change signature to accept Event, then cast safely inside
  flipCard(event: Event): void {
    const cardElement = event.currentTarget as HTMLElement; // Safe casting inside TS
    if (cardElement) { // Ensure element exists
      if (cardElement.classList.contains('flipped')) {
        this.renderer.removeClass(cardElement, 'flipped');
      } else {
        this.renderer.addClass(cardElement, 'flipped');
      }
    }
  }

  private startCardAutoFlip(): void {
    if (this.serviceCardElements && this.serviceCardElements.length > 0) {
      const cards = this.serviceCardElements.toArray().map(el => el.nativeElement);
      const flipDelay = 3000;

      this.flipCardAutoInterval = setInterval(() => {
        cards.forEach(card => this.renderer.removeClass(card, 'flipped'));
        this.renderer.addClass(cards[this.currentFlipCardIndex], 'flipped');

        setTimeout(() => {
          this.renderer.removeClass(cards[this.currentFlipCardIndex], 'flipped');
          this.currentFlipCardIndex = (this.currentFlipCardIndex + 1) % cards.length;
        }, 1000);
      }, flipDelay);
    }
  }

  private stopCardAutoFlip(): void {
    if (this.flipCardAutoInterval) {
      clearInterval(this.flipCardAutoInterval);
    }
  }

  // --- Instructor Carousel Logic ---
  setupInstructorCarousel(): void {
    const wrapper = this.instructorCardsWrapper?.nativeElement;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!wrapper || !prevBtn || !nextBtn) return;

    let cards = Array.from(wrapper.children) as HTMLElement[];
    const totalCards = cards.length;
    let currentIndex = 0;
    let cardsToShow = this.getInstructorCardsToShow(wrapper);

    const resizeSub = fromEvent(window, 'resize').subscribe(() => {
      cardsToShow = this.getInstructorCardsToShow(wrapper);
      this.showInstructorCards(wrapper, currentIndex, cardsToShow, cards);
    });
    this.subscriptions.push(resizeSub);

    const slide = () => {
      currentIndex = (currentIndex + cardsToShow >= totalCards) ? 0 : currentIndex + cardsToShow;
      this.showInstructorCards(wrapper, currentIndex, cardsToShow, cards);
    };

    this.carouselAutoSlideInterval = setInterval(slide, 4000);

    this.renderer.listen(prevBtn, 'click', () => {
      this.stopCarouselAutoSlide();
      currentIndex = (currentIndex - cardsToShow < 0) ? totalCards - cardsToShow : currentIndex - cardsToShow;
      this.showInstructorCards(wrapper, currentIndex, cardsToShow, cards);
      this.startCarouselAutoSlide(slide, 4000);
    });

    this.renderer.listen(nextBtn, 'click', () => {
      this.stopCarouselAutoSlide();
      currentIndex = (currentIndex + cardsToShow >= totalCards) ? 0 : currentIndex + cardsToShow;
      this.showInstructorCards(wrapper, currentIndex, cardsToShow, cards);
      this.startCarouselAutoSlide(slide, 4000);
    });

    this.showInstructorCards(wrapper, 0, cardsToShow, cards);
  }

  private getInstructorCardsToShow(wrapper: HTMLElement): number {
    if (wrapper.offsetWidth < 576) {
      return 1;
    } else if (wrapper.offsetWidth < 992) {
      return 2;
    } else {
      return 4;
    }
  }

  private showInstructorCards(wrapper: HTMLElement, index: number, cardsToShow: number, cards: HTMLElement[]): void {
    const cardWidth = cards.length > 0 ? this.getCardWidth(cards[0]) : 0;
    this.renderer.setProperty(wrapper, 'scrollLeft', cardWidth * index);
  }

  private getCardWidth(card: HTMLElement): number {
    const style = getComputedStyle(card);
    const width = card.offsetWidth;
    const marginRight = parseInt(style.marginRight || '0');
    return width + marginRight;
  }

  private startCarouselAutoSlide(slideFunction: () => void, interval: number): void {
    this.carouselAutoSlideInterval = setInterval(slideFunction, interval);
  }

  private stopCarouselAutoSlide(): void {
    if (this.carouselAutoSlideInterval) {
      clearInterval(this.carouselAutoSlideInterval);
    }
  }

  // --- Heart Icon Toggle Logic ---
  setupHeartIcons(): void {
    document.querySelectorAll('.heart-icon').forEach(icon => {
      this.renderer.listen(icon, 'click', () => {
        if (icon.classList.contains('bi-heart')) {
          this.renderer.removeClass(icon, 'bi-heart');
          this.renderer.addClass(icon, 'bi-heart-fill');
          this.renderer.addClass(icon, 'text-danger');
        } else {
          this.renderer.removeClass(icon, 'bi-heart-fill');
          this.renderer.removeClass(icon, 'text-danger');
          this.renderer.addClass(icon, 'bi-heart');
        }
      });
    });
  }

  // --- AOS-like Scroll Animation Logic ---
  setupScrollAnimations(): void {
    const allBoxes = document.querySelectorAll(".box, .box1, .box2");

    const checkBoxes = () => {
      const triggerBottom = window.innerHeight * 0.85;
      allBoxes.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
          this.renderer.addClass(box, 'visible');
        }
      });
    };

    this.renderer.listen('window', 'scroll', checkBoxes);
    this.renderer.listen('window', 'load', checkBoxes);
    checkBoxes();
  }
}