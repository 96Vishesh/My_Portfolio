import { trigger, state, style, transition, animate, query, stagger, keyframes } from '@angular/animations';

// Fade Animations
export const fadeIn = trigger('fadeIn', [
    transition(':enter', [
        style({ opacity: 0 }),
        animate('600ms ease-out', style({ opacity: 1 }))
    ])
]);

export const fadeOut = trigger('fadeOut', [
    transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0 }))
    ])
]);

// Slide Animations
export const slideInLeft = trigger('slideInLeft', [
    transition(':enter', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('600ms cubic-bezier(0.4, 0, 0.2, 1)',
            style({ transform: 'translateX(0)', opacity: 1 }))
    ])
]);

export const slideInRight = trigger('slideInRight', [
    transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('600ms cubic-bezier(0.4, 0, 0.2, 1)',
            style({ transform: 'translateX(0)', opacity: 1 }))
    ])
]);

export const slideInUp = trigger('slideInUp', [
    transition(':enter', [
        style({ transform: 'translateY(30px)', opacity: 0 }),
        animate('600ms cubic-bezier(0.4, 0, 0.2, 1)',
            style({ transform: 'translateY(0)', opacity: 1 }))
    ])
]);

export const slideInDown = trigger('slideInDown', [
    transition(':enter', [
        style({ transform: 'translateY(-30px)', opacity: 0 }),
        animate('600ms cubic-bezier(0.4, 0, 0.2, 1)',
            style({ transform: 'translateY(0)', opacity: 1 }))
    ])
]);

// Scale Animations
export const scaleIn = trigger('scaleIn', [
    transition(':enter', [
        style({ transform: 'scale(0.8)', opacity: 0 }),
        animate('500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            style({ transform: 'scale(1)', opacity: 1 }))
    ])
]);

export const scaleOut = trigger('scaleOut', [
    transition(':leave', [
        animate('300ms ease-in',
            style({ transform: 'scale(0.8)', opacity: 0 }))
    ])
]);

// Staggered List Animation
export const staggeredList = trigger('staggeredList', [
    transition('* => *', [
        query(':enter', [
            style({ transform: 'translateY(20px)', opacity: 0 }),
            stagger('100ms', [
                animate('600ms cubic-bezier(0.4, 0, 0.2, 1)',
                    style({ transform: 'translateY(0)', opacity: 1 }))
            ])
        ], { optional: true })
    ])
]);

// Route Transition Animation
export const routeTransition = trigger('routeTransition', [
    transition('* <=> *', [
        query(':enter, :leave', [
            style({
                position: 'absolute',
                width: '100%',
                opacity: 0
            })
        ], { optional: true }),
        query(':enter', [
            animate('600ms ease-out', style({ opacity: 1 }))
        ], { optional: true })
    ])
]);

// Pulse Animation
export const pulse = trigger('pulse', [
    state('idle', style({ transform: 'scale(1)' })),
    state('pulsing', style({ transform: 'scale(1)' })),
    transition('idle <=> pulsing', [
        animate('1s ease-in-out', keyframes([
            style({ transform: 'scale(1)', offset: 0 }),
            style({ transform: 'scale(1.05)', offset: 0.5 }),
            style({ transform: 'scale(1)', offset: 1 })
        ]))
    ])
]);

// Bounce Animation
export const bounce = trigger('bounce', [
    transition(':enter', [
        animate('1s ease-out', keyframes([
            style({ transform: 'translateY(0)', offset: 0 }),
            style({ transform: 'translateY(-30px)', offset: 0.3 }),
            style({ transform: 'translateY(0)', offset: 0.5 }),
            style({ transform: 'translateY(-15px)', offset: 0.7 }),
            style({ transform: 'translateY(0)', offset: 1 })
        ]))
    ])
]);

// Rotate Animation
export const rotate = trigger('rotate', [
    transition(':enter', [
        style({ transform: 'rotate(-180deg)', opacity: 0 }),
        animate('800ms cubic-bezier(0.4, 0, 0.2, 1)',
            style({ transform: 'rotate(0)', opacity: 1 }))
    ])
]);

// Glow Animation
export const glow = trigger('glow', [
    state('off', style({
        boxShadow: '0 0 0 rgba(99, 102, 241, 0)'
    })),
    state('on', style({
        boxShadow: '0 0 30px rgba(99, 102, 241, 0.6)'
    })),
    transition('off <=> on', animate('300ms ease-in-out'))
]);
