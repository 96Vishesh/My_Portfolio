# Angular Portfolio

A modern, visually stunning portfolio website built with **Angular 17+** featuring custom loaders, dynamic animations, scroll-triggered effects, and a sleek dark theme with glassmorphism design.

## ✨ Features

### 🎨 Design
- **Dark Theme** with vibrant gradient accents (Indigo, Purple, Pink)
- **Glassmorphism** effects on cards and navigation
- **Responsive Design** - Mobile-first approach
- Modern typography (Inter + Outfit fonts)

### 🎬 Animations & Transitions
- **Custom Loaders** - Pulse animation, shimmer text, progress bar
- **Scroll Animations** - IntersectionObserver-based reveal effects
- **Page Transitions** - Smooth route change animations
- **Micro-interactions** - Hover effects, button ripples, animated backgrounds
- Comprehensive animation library (fade, slide, scale, bounce, rotate, glow)

### 🧩 Components
- **Hero Section** - Typing animation, floating background shapes
- **About Section** - Profile image, bio, stats cards
- **Skills Section** - Category filters, animated progress bars
- **Projects Section** - Filterable gallery, hover overlays
- **Contact Section** - Form with validation, loading states, social links
- **Navigation** - Smooth scrolling, active section highlighting, mobile hamburger menu
- **Footer** - Quick links, social links, copyright

## 📁 Project Structure

```
Portfolio/
├── src/
│   ├── app/
│   │   ├── core/                    # Core components
│   │   │   ├── loader/              # Custom loader component
│   │   │   ├── navigation/          # Navigation bar
│   │   │   └── footer/              # Footer component
│   │   │
│   │   ├── pages/
│   │   │   └── home/                # Home page (combines all sections)
│   │   │
│   │   ├── sections/                # Page sections
│   │   │   ├── hero/                # Hero/landing section
│   │   │   ├── about/               # About section
│   │   │   ├── skills/              # Skills showcase
│   │   │   ├── projects/            # Projects gallery
│   │   │   └── contact/             # Contact form
│   │   │
│   │   ├── shared/                  # Shared resources
│   │   │   ├── animations/          # Animation library
│   │   │   ├── directives/          # Custom directives (scroll-animate)
│   │   │   └── services/            # Services (loader service)
│   │   │
│   │   ├── app.component.ts         # Root component
│   │   └── app.routes.ts            # Route configuration
│   │
│   ├── styles.scss                  # Global styles
│   ├── index.html                   # HTML entry point
│   └── main.ts                      # Application bootstrap
│
├── angular.json                     # Angular configuration
├── package.json                     # Dependencies
└── tsconfig.json                    # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm** or **yarn**

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm start
   ```

3. **Open browser:**
   Navigate to `http://localhost:4200/`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🎨 Customization

### Update Personal Information

Replace placeholders in the following files:

1. **src/app/sections/hero/hero.component.ts**
   - Line 98: Change `'Your Name Here'` to your name

2. **src/app/sections/about/about.component.ts**
   - Update bio text, years of experience, projects count, clients count
   - Add your hobbies

3. **src/app/sections/skills/skills.component.ts**
   - Modify the `skills` array with your actual skills

4. **src/app/sections/projects/projects.component.ts**
   - Update the `projects` array with your real projects
   - Add project images, demo links, and GitHub links

5. **src/app/sections/contact/contact.component.ts**
   - Update email, phone, location
   - Add your social media links

6. **src/index.html**
   - Line 4: Update page title

### Add Images

1. Place images in `src/assets/` directory
2. Update image paths in components:
   - Profile photo in `about.component.ts`
   - Project screenshots in `projects.component.ts`

### Color Scheme

Modify CSS variables in `src/styles.scss` (lines 1-25):
```scss
--color-accent-primary: #6366f1;  // Primary accent color
--color-accent-secondary: #8b5cf6; // Secondary accent color
--color-accent-tertiary: #ec4899;  // Tertiary accent color
```

## 📦 Key Dependencies

- `@angular/core` - Angular framework
- `@angular/animations` - Animation support
- `@angular/router` - Routing
- `@angular/forms` - Form handling

## 🎯 Animation Library

The project includes a comprehensive animation library (`src/app/shared/animations/animations.ts`):

- **Fade**: `fadeIn`, `fadeOut`
- **Slide**: `slideInLeft`, `slideInRight`, `slideInUp`, `slideInDown`
- **Scale**: `scaleIn`, `scaleOut`
- **Special**: `staggeredList`, `pulse`, `bounce`, `rotate`, `glow`
- **Routes**: `routeTransition`

### Usage Example

```typescript
import { fadeIn, slideInUp } from './shared/animations/animations';

@Component({
  animations: [fadeIn, slideInUp]
})
export class MyComponent {}
```

## 🔧 Scroll Animations

Use the `appScrollAnimate` directive for scroll-triggered animations:

```html
<div appScrollAnimate>This will animate on scroll</div>
```

Customize threshold:
```html
<div appScrollAnimate [threshold]="0.3">...</div>
```

## 📱 Responsive Breakpoints

- **Desktop**: > 968px
- **Tablet**: 768px - 968px
- **Mobile**: < 768px

## 🌟 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Built with Angular 17+ | Designed for modern browsers | Optimized for performance**
