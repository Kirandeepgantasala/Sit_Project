import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // Import isPlatformBrowser
import { RouterLink, RouterModule } from '@angular/router';
import { fromEvent, Subscription } from 'rxjs';
import { throttleTime } from 'rxjs/operators';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent implements OnInit, AfterViewInit, OnDestroy {

  showScrollButton: boolean = false;
  typedText: string = '';
  fullText: string = 'Satish IT is ready to provide the right solution according to your needs';

  isSideNavActive: boolean = false;

  @ViewChild('sideNavElement') sideNavElement!: ElementRef;
  @ViewChild('overlayElement') overlayElement!: ElementRef;
  @ViewChild('textElement') textElement!: ElementRef;
  @ViewChild('scrollToTopButton') scrollToTopButton!: ElementRef;

  private scrollSubscription: Subscription | undefined;
  private keydownSubscription: Subscription | undefined;
  private isBrowser: boolean; // Declare a property to store platform info

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { // Inject PLATFORM_ID
    this.isBrowser = isPlatformBrowser(platformId); // Check if running in browser
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    // Only execute browser-specific code if running in the browser
    if (this.isBrowser) {
      if (this.textElement) {
        this.startTypingEffect();
      }

      this.scrollSubscription = fromEvent(window, 'scroll')
        .pipe(throttleTime(100))
        .subscribe(() => {
          this.showScrollButton = window.scrollY > 200;
        });

      this.keydownSubscription = fromEvent(document, 'keydown')
        .subscribe((e: Event) => {
          if ((e as KeyboardEvent).key === 'Escape') {
            this.closeNav();
          }
        });

      // Initial check for boxes visibility (animation on scroll)
      this.checkBoxes();
      fromEvent(window, 'scroll').subscribe(() => this.checkBoxes());
      fromEvent(window, 'load').subscribe(() => this.checkBoxes());
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) { // Only unsubscribe if subscriptions were made
      if (this.scrollSubscription) {
        this.scrollSubscription.unsubscribe();
      }
      if (this.keydownSubscription) {
        this.keydownSubscription.unsubscribe();
      }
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
    const target = event.target as HTMLElement;
    const submenu = target.nextElementSibling;
    if (submenu && submenu.classList.contains("submenu")) {
      (submenu as HTMLElement).style.display = (submenu as HTMLElement).style.display === "flex" ? "none" : "flex";
    }
  }

  scrollToTop(): void {
    if (this.isBrowser) { // Protect window access
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  private startTypingEffect(): void {
    if (!this.textElement || !this.isBrowser) return; // Protect window access (for setTimeout)

    this.textElement.nativeElement.classList.add('active');

    let index = 0;
    const interval = 50;

    const type = () => {
      if (index < this.fullText.length) {
        this.typedText += this.fullText.charAt(index);
        this.textElement.nativeElement.textContent = this.typedText;
        index++;
        if (this.isBrowser) { // Protect setTimeout
          setTimeout(type, interval);
        }
      }
    };

    if (this.isBrowser) { // Protect setTimeout
      setTimeout(type, 100);
    }
  }

  checkBoxes(): void {
    if (!this.isBrowser) return; // Protect window and document access

    const triggerBottom = window.innerHeight * 0.85;
    const allBoxes = document.querySelectorAll(".box, .box1, .box2");

    allBoxes.forEach(box => {
      const boxTop = box.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        box.classList.add("visible");
      } else {
        box.classList.remove("visible");
      }
    });
  }
}