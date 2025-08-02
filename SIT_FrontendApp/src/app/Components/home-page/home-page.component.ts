// src/app/Components/home-page/home-page.component.ts

import { Component, OnInit, OnDestroy, HostListener, Inject, PLATFORM_ID, ViewChildren, QueryList, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';
import AOS from 'aos';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnInit, OnDestroy, AfterViewInit {

  @ViewChildren('flipCardRef') serviceCardElements!: QueryList<ElementRef>;
  @ViewChildren('cardsWrapperRef') instructorCardsWrapper!: QueryList<ElementRef>;

  private serviceCardFlipInterval: any;
  private instructorSlideInterval: any;
  private companySlideshowInterval: any;
  private feedbackCarouselInterval: any;

  private currentServiceCardIndex: number = 0;
  private instructorCarouselCurrentIndex: number = 0;
  private companySlideshowIndex: number = 0;
  private feedbackSlideIndex: number = 0;

  public welcomeText: string = '';
  private fullWelcomeText: string = `Welcome to SIT, where learning knows no bounds. Whether you're a student, professional, or lifelong learner...`;
  public studentCount: number = 0;
  public instructorCount: number = 0;

  cardsToShow: number = 4;
  isSideNavActive: boolean = false;
  // This is the ONLY declaration for isScrollToTopVisible
  isScrollToTopVisible: boolean = false;
  cardPerSlide: number = 2;

  private feedbackCarouselTrack: HTMLElement | null = null;
  private feedbackCards: NodeListOf<HTMLElement> | null = null;
  private dotContainer: HTMLElement | null = null;


  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true,
      });

      setTimeout(() => {
        this.startWelcomeTextTyping();
        this.animateCount("studentCount", 1000, 2000);
        this.animateCount("instructorCount", 100, 2000);

        this.checkBoxes();
        this.checkScrollToTopVisibility();
      }, 0);
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.startServiceCardAutoFlip();
        this.updateCardsToShow();
        this.startInstructorCarousel();
        this.startCompanySlideshow();
        this.ngAfterViewInit_FeedbackCarousel();
      }, 0);
    }
  }

  ngOnDestroy(): void {
    if (this.serviceCardFlipInterval) {
      clearInterval(this.serviceCardFlipInterval);
    }
    if (this.instructorSlideInterval) {
      clearInterval(this.instructorSlideInterval);
    }
    if (this.companySlideshowInterval) {
      clearInterval(this.companySlideshowInterval);
    }
    if (this.feedbackCarouselInterval) {
      clearInterval(this.feedbackCarouselInterval);
    }
  }

  openNav(): void {
    this.isSideNavActive = true;
  }

  closeNav(): void {
    this.isSideNavActive = false;
  }

  toggleSubmenu(event: Event): void {
    event.preventDefault();
    const submenu = (event.target as HTMLElement).nextElementSibling;
    if (submenu && submenu.classList.contains("submenu")) {
      (submenu as HTMLElement).style.display = (submenu as HTMLElement).style.display === "flex" ? "none" : "flex";
    }
  }

 @HostListener('document:keydown.escape', ['$event'])
  handleEscapeKey(event: KeyboardEvent): void {
    if (isPlatformBrowser(this.platformId)) {
      this.closeNav();
    }
  }

  private startWelcomeTextTyping(): void {
    this.welcomeText = '';
    this.typeText(this.fullWelcomeText, 0, 50);
  }

  private typeText(text: string, index: number, interval: number): void {
    if (index < text.length) {
      this.welcomeText += text.charAt(index);
      index++;
      setTimeout(() => this.typeText(text, index, interval), interval);
    }
  }

  private animateCount(id: string, end: number, duration: number): void {
    if (!isPlatformBrowser(this.platformId)) return;

    let element = document.getElementById(id);
    if (!element) return;

    let start = 0;
    let increment = Math.ceil(end / (duration / 20));
    let currentCount = 0;

    const interval = setInterval(() => {
      currentCount += increment;
      if (currentCount >= end) {
        element!.innerText = end.toString();
        clearInterval(interval);
      } else {
        element!.innerText = currentCount.toString();
      }
    }, 20);
  }

  flipCard(cardElement: HTMLElement): void {
    cardElement.classList.toggle('flipped');
  }

  private startServiceCardAutoFlip(): void {
    if (!isPlatformBrowser(this.platformId) || !this.serviceCardElements || this.serviceCardElements.length === 0) return;

    clearInterval(this.serviceCardFlipInterval);

    const cardsArray = this.serviceCardElements.toArray().map(el => el.nativeElement);
    cardsArray.forEach(card => card.classList.remove('flipped'));

    this.serviceCardFlipInterval = setInterval(() => {
      cardsArray.forEach(card => card.classList.remove('flipped'));
      cardsArray[this.currentServiceCardIndex].classList.add('flipped');

      setTimeout(() => {
        cardsArray[this.currentServiceCardIndex].classList.remove('flipped');
        this.currentServiceCardIndex = (this.currentServiceCardIndex + 1) % cardsArray.length;
      }, 3000);
    }, 6000);
  }

  private updateCardsToShow(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (window.innerWidth < 576) {
      this.cardsToShow = 1;
    } else if (window.innerWidth < 992) {
      this.cardsToShow = 2;
    } else {
      this.cardsToShow = 4;
    }
    if (this.instructorCardsWrapper && this.instructorCardsWrapper.first) {
      this.showInstructorCards(this.instructorCarouselCurrentIndex);
    }
  }

  private getInstructorCardWidth(): number {
    if (!isPlatformBrowser(this.platformId) || !this.instructorCardsWrapper || !this.instructorCardsWrapper.first || this.instructorCardsWrapper.first.nativeElement.children.length === 0) return 0;

    const firstCard = this.instructorCardsWrapper.first.nativeElement.children[0] as HTMLElement;
    const style = getComputedStyle(firstCard);
    const width = firstCard.offsetWidth;
    const gap = parseInt(style.gap || '0') || parseInt(style.marginRight || '0');
    return width + gap;
  }

  showInstructorCards(index: number): void {
    if (!isPlatformBrowser(this.platformId) || !this.instructorCardsWrapper || !this.instructorCardsWrapper.first || this.instructorCardsWrapper.first.nativeElement.children.length === 0) return;

    const wrapperElement = this.instructorCardsWrapper.first.nativeElement;
    const totalCards = wrapperElement.children.length;
    let newIndex = index;

    if (newIndex < 0) {
      newIndex = totalCards - this.cardsToShow;
    } else if (newIndex > totalCards - this.cardsToShow) {
      newIndex = 0;
    }
    this.instructorCarouselCurrentIndex = newIndex;
    const cardWidth = this.getInstructorCardWidth();

    wrapperElement.scrollTo({
      left: cardWidth * newIndex,
      behavior: 'smooth',
    });
  }

  private startInstructorCarousel(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    clearInterval(this.instructorSlideInterval);
    this.instructorSlideInterval = setInterval(() => {
      this.showInstructorCards(this.instructorCarouselCurrentIndex + this.cardsToShow);
    }, 4000);
  }

  onPrevInstructorClick(): void {
    if (isPlatformBrowser(this.platformId)) {
      clearInterval(this.instructorSlideInterval);
      this.showInstructorCards(this.instructorCarouselCurrentIndex - this.cardsToShow);
      this.startInstructorCarousel();
    }
  }

  onNextInstructorClick(): void {
    if (isPlatformBrowser(this.platformId)) {
      clearInterval(this.instructorSlideInterval);
      this.showInstructorCards(this.instructorCarouselCurrentIndex + this.cardsToShow);
      this.startInstructorCarousel();
    }
  }

  toggleHeart(event: Event): void {
    const icon = event.target as HTMLElement;
    icon.classList.toggle('bi-heart');
    icon.classList.toggle('bi-heart-fill');
  }

  private startCompanySlideshow(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const track = document.getElementById('slideshowTrack');
    const groups = document.querySelectorAll('.slide-group');

    if (!track || groups.length === 0) return;

    clearInterval(this.companySlideshowInterval);
    this.companySlideshowInterval = setInterval(() => {
      this.companySlideshowIndex++;
      track.style.transform = `translateX(-${this.companySlideshowIndex * 100}%)`;

      if (this.companySlideshowIndex === groups.length) {
        setTimeout(() => {
          track.style.transition = 'none';
          track.style.transform = 'translateX(0)';
          this.companySlideshowIndex = 0;
          setTimeout(() => {
            track.style.transition = 'transform 2s ease-in-out';
          }, 50);
        }, 2000);
      }
    }, 3000);
  }

  private getFeedbackCarouselElements(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;

    this.feedbackCarouselTrack = document.getElementById('carouselTrack');
    this.feedbackCards = document.querySelectorAll('.feedback-card');
    this.dotContainer = document.getElementById('dotContainer');

    return !!this.feedbackCarouselTrack && !!this.feedbackCards && !!this.dotContainer;
  }

  private ngAfterViewInit_FeedbackCarousel(): void {
    if (!this.getFeedbackCarouselElements()) return;

    this.updateFeedbackCardsPerSlide();
    this.createFeedbackDots();
    this.updateFeedbackTrack();
    this.startFeedbackAutoSlide();
    this.addFeedbackEventListeners();
  }

  private updateFeedbackCardsPerSlide(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.cardPerSlide = window.innerWidth < 768 ? 1 : 2;
    if (this.dotContainer) {
      this.dotContainer.innerHTML = '';
      this.createFeedbackDots();
    }
    this.updateFeedbackTrack();
  }

  updateFeedbackTrack(): void {
    if (!isPlatformBrowser(this.platformId) || !this.feedbackCarouselTrack || !this.feedbackCards) return;

    const container = document.getElementById('carouselContainer');
    if (!container) return;

    const slideWidth = container.offsetWidth;
    this.feedbackCarouselTrack.style.transform = `translateX(-${this.feedbackSlideIndex * slideWidth}px)`;
    this.updateFeedbackDots();
  }

  nextFeedbackSlide(): void {
    if (!isPlatformBrowser(this.platformId) || !this.feedbackCards) return;
    const totalSlides = Math.ceil(this.feedbackCards.length / this.cardPerSlide);
    this.feedbackSlideIndex = (this.feedbackSlideIndex + 1) % totalSlides;
    this.updateFeedbackTrack();
  }

  prevFeedbackSlide(): void {
    if (!isPlatformBrowser(this.platformId) || !this.feedbackCards) return;
    const totalSlides = Math.ceil(this.feedbackCards.length / this.cardPerSlide);
    this.feedbackSlideIndex = (this.feedbackSlideIndex - 1 + totalSlides) % totalSlides;
    this.updateFeedbackTrack();
  }

  private createFeedbackDots(): void {
    if (!isPlatformBrowser(this.platformId) || !this.feedbackCards || !this.dotContainer) return;
    const totalSlides = Math.ceil(this.feedbackCards.length / this.cardPerSlide);
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        this.feedbackSlideIndex = i;
        this.updateFeedbackTrack();
        this.resetFeedbackInterval();
      });
      this.dotContainer.appendChild(dot);
    }
  }

  private updateFeedbackDots(): void {
    if (!isPlatformBrowser(this.platformId) || !this.dotContainer) return;
    this.dotContainer.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === this.feedbackSlideIndex);
    });
  }

  private startFeedbackAutoSlide(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.stopFeedbackAutoSlide();
    this.feedbackCarouselInterval = setInterval(() => this.nextFeedbackSlide(), 4000);
  }

  private stopFeedbackAutoSlide(): void {
    if (this.feedbackCarouselInterval) {
      clearInterval(this.feedbackCarouselInterval);
    }
  }

  private resetFeedbackInterval(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.stopFeedbackAutoSlide();
    this.startFeedbackAutoSlide();
  }

  private addFeedbackEventListeners(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const container = document.getElementById('carouselContainer');
    if (container) {
      container.addEventListener('mouseenter', this.stopFeedbackAutoSlide.bind(this));
      container.addEventListener('mouseleave', this.startFeedbackAutoSlide.bind(this));
    }
  }

  @HostListener('window:scroll', [])
  onWindowScrollCombined(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScrollToTopVisibility();
      this.checkBoxes();
    }
  }

  checkBoxes(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const allBoxes = document.querySelectorAll(".box, .box1, .box2");
    const triggerBottom = window.innerHeight * 0.85;
    allBoxes.forEach(box => {
      const boxTop = box.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        box.classList.add("visible");
      }
    });
  }

  checkScrollToTopVisibility(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.isScrollToTopVisible = window.scrollY > 200;
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  @HostListener('window:resize', [])
  onWindowResizeCombined(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateCardsToShow();
      this.startInstructorCarousel();
      this.updateFeedbackCardsPerSlide();
    }
  }
}