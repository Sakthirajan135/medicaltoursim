# Medical Tourism Frontend

A modern, responsive Next.js frontend for the Medical Tourism Discovery Platform, featuring beautiful UI components, animations, and seamless user experience.

## 🚀 Features

- **Modern Design**: Beautiful, responsive UI with Tailwind CSS
- **Interactive Components**: Smooth animations and micro-interactions
- **SEO Optimized**: Next.js App Router with metadata optimization
- **Performance**: Optimized images, lazy loading, and performance best practices
- **Accessibility**: WCAG 2.2 AA compliant components
- **Mobile First**: Responsive design for all devices
- **Analytics Ready**: Google Analytics 4 and AdSense integration
- **Chatbot Integration**: Chatbase integration for customer support

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **State Management**: Zustand
- **UI Components**: Custom component library
- **Deployment**: Vercel ready

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running (see backend README)

## 🔧 Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXX
   NEXT_PUBLIC_CHATBOT_ID=your-chatbot-id
   NEXT_PUBLIC_GOOGLE_VERIFICATION=your-verification-code
   NEXT_PUBLIC_YANDEX_VERIFICATION=your-verification-code
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── HeroSection.js     # Hero section
│   ├── TrustSection.js    # Trust & safety
│   ├── StatsSection.js    # Statistics
│   ├── FeaturesSection.js # Platform features
│   ├── ProceduresSection.js # Medical procedures
│   ├── DestinationsSection.js # Destinations
│   ├── CalculatorSection.js # Cost calculator
│   ├── TestimonialsSection.js # Patient stories
│   └── CTASection.js      # Call to action
├── public/                 # Static assets
├── tailwind.config.js      # Tailwind configuration
├── next.config.js          # Next.js configuration
└── package.json            # Dependencies
```

## 🎨 Component Library

### Core Components

- **HeroSection**: Landing hero with search and CTAs
- **TrustSection**: Trust indicators and safety information
- **StatsSection**: Platform statistics and metrics
- **FeaturesSection**: Platform features and benefits
- **ProceduresSection**: Medical procedures showcase
- **DestinationsSection**: Medical tourism destinations
- **CalculatorSection**: Cost estimation tool
- **TestimonialsSection**: Patient success stories
- **CTASection**: Final conversion section

### Styling System

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Reusable component classes
- **Color Palette**: Medical-themed color scheme
- **Typography**: Inter, Poppins, and Roboto fonts
- **Animations**: Smooth transitions and micro-interactions

## 🚀 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run export       # Export static site
```

### Component Development

1. **Create new component** in `components/` directory
2. **Follow naming convention**: PascalCase for components
3. **Use motion components** for animations
4. **Implement responsive design** with Tailwind breakpoints
5. **Add accessibility features** (ARIA labels, keyboard navigation)

### Styling Guidelines

- Use Tailwind utility classes when possible
- Create custom component classes for complex patterns
- Follow the established color palette
- Ensure responsive design for all screen sizes
- Maintain consistent spacing and typography

## 📱 Responsive Design

The platform is built with a mobile-first approach:

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+
- **Large Desktop**: 1280px+

## ♿ Accessibility

- **WCAG 2.2 AA** compliance
- **Semantic HTML** structure
- **ARIA labels** and roles
- **Keyboard navigation** support
- **Screen reader** compatibility
- **High contrast** mode support
- **Reduced motion** preferences

## 🔍 SEO Features

- **Meta tags** optimization
- **Open Graph** support
- **Twitter Cards** integration
- **Structured data** markup
- **Sitemap** generation
- **Robots.txt** configuration
- **Performance** optimization

## 📊 Analytics & Tracking

- **Google Analytics 4** integration
- **Custom event tracking**
- **Conversion tracking**
- **User behavior analysis**
- **Performance monitoring**

## 💰 Monetization

- **Google AdSense** integration
- **Affiliate marketing** ready
- **Sponsored content** support
- **Lead generation** forms
- **Conversion optimization**

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect repository** to Vercel
2. **Set environment variables**
3. **Deploy automatically** on push

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Export static files** (optional)
   ```bash
   npm run export
   ```

3. **Deploy to your hosting provider**

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | No |
| `NEXT_PUBLIC_ADSENSE_ID` | Google AdSense ID | No |
| `NEXT_PUBLIC_CHATBOT_ID` | Chatbot integration ID | No |

### Tailwind Configuration

- Custom color palette
- Extended spacing and typography
- Custom animations and keyframes
- Component-specific utilities

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📝 Contributing

1. **Fork the repository**
2. **Create feature branch**
3. **Make your changes**
4. **Add tests if applicable**
5. **Submit pull request**

## 🐛 Troubleshooting

### Common Issues

1. **Build errors**: Check Node.js version and dependencies
2. **Styling issues**: Verify Tailwind CSS configuration
3. **API errors**: Ensure backend is running and accessible
4. **Performance issues**: Check image optimization and bundle size

### Debug Mode

```bash
# Enable debug logging
DEBUG=* npm run dev
```

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

## 🔄 Updates

Stay updated with the latest changes:
- Check the changelog
- Follow the repository
- Monitor release notes

## 🎯 Roadmap

- [ ] Advanced search functionality
- [ ] User authentication system
- [ ] Booking and payment integration
- [ ] Mobile app development
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
