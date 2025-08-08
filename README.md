# Dimension Landing Page

A modern, responsive landing page built with Next.js, TypeScript, and Tailwind CSS, inspired by the design and animations of dimension.dev.

## 🚀 Features

- **Modern Design**: Clean, professional design with glass morphism effects
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Scroll-triggered animations using Framer Motion
- **Interactive Elements**: Hover effects, parallax scrolling, and interactive globe
- **Performance Optimized**: Built with Next.js for optimal performance
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid development

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dimension-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Project Structure

```
dimension-landing-page/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Header.tsx           # Navigation header with sticky behavior
│   ├── HeroSection.tsx      # Hero section with parallax effects
│   ├── FeatureCard.tsx      # Reusable feature card component
│   ├── FeaturesSection.tsx  # Features showcase section
│   ├── HowItWorksSection.tsx # Step-by-step process section
│   └── Footer.tsx           # Footer with links and social media
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

## 🎨 Key Components

### Header
- Sticky navigation with scroll-based background changes
- Responsive mobile menu
- Smooth hover animations
- Logo with gradient text effect

### Hero Section
- Large, animated title with gradient text
- Parallax background effects
- Interactive 3D globe placeholder
- Call-to-action buttons with hover effects
- Scroll indicator animation

### Features Section
- Grid layout with animated cards
- Glass morphism effects
- Hover animations and transitions
- Responsive design for all screen sizes

### How It Works Section
- Step-by-step process visualization
- Numbered badges with animations
- Connection lines between steps
- Interactive hover effects

### Footer
- Organized link sections
- Social media icons with hover effects
- Responsive grid layout
- Copyright information

## 🎭 Animation Features

- **Scroll-triggered animations**: Elements animate into view as you scroll
- **Parallax effects**: Background elements move at different speeds
- **Hover interactions**: Cards and buttons respond to user interaction
- **Smooth transitions**: All animations use easing functions for natural movement
- **Performance optimized**: Animations are GPU-accelerated and optimized

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#38bdf8 to #0284c7)
- **Dark**: Slate gray palette (#0f172a to #64748b)
- **Accent**: Various opacity levels for depth

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800, 900
- **Responsive**: Scales appropriately across devices

### Spacing
- **Consistent**: Uses Tailwind's spacing scale
- **Responsive**: Adapts to different screen sizes
- **Hierarchical**: Different spacing for different content types

## 📱 Responsive Design

The landing page is fully responsive and includes:
- Mobile-first design approach
- Breakpoints for tablet and desktop
- Adaptive typography and spacing
- Touch-friendly interactive elements
- Optimized navigation for mobile devices

## 🚀 Performance Optimizations

- **Next.js App Router**: Latest Next.js features for optimal performance
- **Image optimization**: Automatic image optimization with Next.js
- **Code splitting**: Automatic code splitting for faster loading
- **CSS optimization**: Tailwind CSS purging for minimal CSS bundle
- **Animation optimization**: GPU-accelerated animations with Framer Motion

## 🔧 Customization

### Adding New Sections
1. Create a new component in the `components/` directory
2. Import and add it to `app/page.tsx`
3. Follow the existing animation patterns

### Modifying Colors
1. Update the color palette in `tailwind.config.js`
2. Modify gradient classes in components
3. Update CSS custom properties in `globals.css`

### Changing Animations
1. Modify Framer Motion variants in components
2. Adjust timing and easing functions
3. Update scroll trigger settings

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
