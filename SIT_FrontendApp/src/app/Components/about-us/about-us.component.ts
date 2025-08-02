// src/app/Components/about-us/about-us.component.ts

import { Component, OnInit, OnDestroy, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';  
import { isPlatformBrowser } from '@angular/common'; 

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule, RouterModule,RouterLink],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent implements OnInit, OnDestroy {
  isSideNavActive: boolean = false;
  isScrollToTopVisible: boolean = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {                                                                                                            
      this.checkScrollToTopVisibility();
      this.checkBoxes();
    }
  }

  ngOnDestroy(): void {
   
  }

  openNav(): void {
    this.isSideNavActive = true;
  }

  closeNav(): void {
    this.isSideNavActive = false;
  }

  toggleSubmenu(event: Event): void {
    event.preventDefault();
    const submenu = (event.target as HTMLElement).nextElementSibling as HTMLElement;
    if (submenu && submenu.classList.contains("submenu")) {
      submenu.style.display = submenu.style.display === "flex" ? "none" : "flex";
    }
  }

 
  @HostListener('window:keydown.escape', ['$event'])
  handleEscapeKey(event: KeyboardEvent): void {
    if (isPlatformBrowser(this.platformId)) { // <--- NEW GUARD
      this.closeNav();
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) { // <--- NEW GUARD
      this.checkScrollToTopVisibility();
      this.checkBoxes();
    }
  }


  checkScrollToTopVisibility(): void {
    if (isPlatformBrowser(this.platformId)) { 
      this.isScrollToTopVisible = window.scrollY > 200;
    }
  }

 
  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) { 
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }


  checkBoxes(): void {
    if (isPlatformBrowser(this.platformId)) { 
      const allBoxes = document.querySelectorAll(".box, .box1, .box2");
      const triggerBottom = window.innerHeight * 0.85; 
      allBoxes.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
          box.classList.add("visible");
        }
      });
    }
  }
}