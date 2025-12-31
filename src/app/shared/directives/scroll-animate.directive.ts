import { Directive, ElementRef, OnInit, OnDestroy, Input } from '@angular/core';

@Directive({
    selector: '[appScrollAnimate]',
    standalone: true
})
export class ScrollAnimateDirective implements OnInit, OnDestroy {
    @Input() animationClass: string = 'animate-in';
    @Input() threshold: number = 0.1;

    private observer!: IntersectionObserver;

    constructor(private el: ElementRef) { }

    ngOnInit() {
        // Initially hide element
        this.el.nativeElement.style.opacity = '0';
        this.el.nativeElement.style.transform = 'translateY(30px)';
        this.el.nativeElement.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';

        // Set up Intersection Observer
        const options = {
            threshold: this.threshold,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateIn();
                }
            });
        }, options);

        this.observer.observe(this.el.nativeElement);
    }

    private animateIn() {
        this.el.nativeElement.style.opacity = '1';
        this.el.nativeElement.style.transform = 'translateY(0)';
        this.el.nativeElement.classList.add(this.animationClass);

        // Optionally unobserve after animation to prevent re-triggering
        // this.observer.unobserve(this.el.nativeElement);
    }

    ngOnDestroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}
