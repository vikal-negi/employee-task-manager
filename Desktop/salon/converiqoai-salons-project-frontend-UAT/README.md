# Converiqo Frontend - Next.js Application

## Overview

Converiqo is a comprehensive AI-powered business management platform built with Next.js 15, TypeScript, and modern React patterns. The application provides a full-featured dashboard for managing various business operations including HR, CRM, helpdesk, job listings, and AI-powered chatbot functionality.

## 🚀 Technology Stack

### Core Framework
- **Next.js 15.2.3** - React framework with App Router
- **React 19.1.0** - Latest React with concurrent features
- **TypeScript 5** - Type-safe development
- **Tailwind CSS 4.0.3** - Utility-first CSS framework

### Key Dependencies
- **Material-UI (MUI) 7.3.4** - Component library
- **Framer Motion 12.23.3** - Animation library
- **React Hook Form 7.60.0** - Form management
- **Axios 1.10.0** - HTTP client
- **ApexCharts 4.3.0** - Data visualization
- **React Hot Toast 2.5.2** - Notifications
- **SweetAlert2 11.22.2** - Alert dialogs

### Development Tools
- **ESLint 9** - Code linting
- **Prettier** - Code formatting
- **Cross-env** - Environment variable management
- **Env-cmd** - Environment configuration

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (admin)/                 # Admin dashboard routes
│   │   ├── (ui-elements)/       # UI component pages
│   │   │   ├── dashboard/       # Main dashboard
│   │   │   ├── employee/        # Employee management
│   │   │   ├── customer/        # Customer management
│   │   │   ├── helpdesk-*/      # Helpdesk modules
│   │   │   ├── job-listings/    # Job management
│   │   │   ├── crm-*/           # CRM modules
│   │   │   └── WhatsApp-*/       # WhatsApp integration
│   │   └── layout.tsx           # Admin layout wrapper
│   ├── (full-width-pages)/      # Full-width pages
│   │   ├── (auth)/              # Authentication pages
│   │   └── (error-pages)/       # Error pages
│   ├── globals.css              # Global styles
│   └── layout.tsx               # Root layout
├── components/                   # Reusable components
│   ├── auth/                    # Authentication components
│   ├── common/                  # Common UI components
│   ├── charts/                  # Chart components
│   ├── Chatbot/                 # Chatbot functionality
│   ├── form/                    # Form components
│   ├── header/                  # Header components
│   ├── tables/                  # Table components
│   └── ui/                      # Base UI components
├── context/                      # React Context providers
│   ├── AuthContext.tsx          # Authentication state
│   ├── SidebarContext.tsx       # Sidebar state
│   ├── ThemeContext.tsx         # Theme management
│   └── NotificationContext.tsx # Notifications
├── hooks/                       # Custom React hooks
├── services/                    # Business logic services
│   ├── AuthService.ts          # Authentication service
│   ├── NavigationService.ts    # Navigation management
│   ├── RouteGuard.ts           # Route protection
│   └── SessionManager.ts        # Session management
├── utils/                       # Utility functions
│   ├── api.ts                  # API utilities
│   └── cookieUtils.ts          # Cookie management
├── config/                      # Configuration files
│   ├── api.ts                  # API configuration
│   └── emailConfig.ts          # Email configuration
├── types/                       # TypeScript type definitions
└── middleware.ts                # Next.js middleware
```

## 🎯 Key Features

### 1. Authentication & Authorization
- **Multi-role authentication** (Admin, User, Manager)
- **Session management** with device tracking
- **Route protection** based on user roles
- **Token-based authentication** with refresh tokens
- **Inactivity tracking** and automatic logout

### 2. Dashboard & Analytics
- **Real-time dashboard** with key metrics
- **Interactive charts** using ApexCharts
- **Data visualization** with multiple chart types
- **Performance monitoring** and optimization
- **Responsive design** for all screen sizes

### 3. HR Management
- **Employee management** with detailed profiles
- **Job listings** and application tracking
- **Candidate management** with status tracking
- **Interview scheduling** and calendar integration
- **Recruitment analytics** and reporting

### 4. CRM & Customer Management
- **Contact management** with advanced filtering
- **Lead tracking** and conversion analytics
- **Customer support** with ticket system
- **Communication history** and notes
- **Bulk operations** for efficiency

### 5. Helpdesk System
- **Ticket management** with priority levels
- **Customer and employee** ticket systems
- **Knowledge base** with FAQ management
- **Email integration** for notifications
- **Status tracking** and resolution workflow

### 6. AI-Powered Chatbot
- **Customizable chatbot** with branding
- **Multi-domain support** for different use cases
- **Session management** and conversation history
- **WhatsApp integration** for external communication
- **AI insights** and analytics

### 7. Job Management
- **Job posting** to multiple job boards
- **Application tracking** and filtering
- **Resume parsing** and analysis
- **Interview scheduling** with calendar sync
- **Automated email** notifications

## 🔧 Configuration

### Environment Variables
```bash
NEXT_PUBLIC_API_URL=https://your-api-url.com
NEXT_PUBLIC_API_BASE_URL=https://your-api-url.com
```

### Build Scripts
```bash
# Development
npm run dev                 # Start development server
npm run dev:light          # Light development mode
npm run dev:basic          # Basic development mode

# Production
npm run build              # Build for production
npm run start              # Start production server
npm run start:stage        # Start staging server
npm run start:prod         # Start production server

# Utilities
npm run lint               # Run ESLint
npm run test:performance   # Performance testing
```

## 🎨 UI/UX Features

### Design System
- **Material-UI components** for consistent design
- **Custom theme** with dark/light mode support
- **Responsive design** for mobile and desktop
- **Accessibility** features and ARIA support
- **Loading states** and error handling

### Component Architecture
- **Reusable components** with TypeScript interfaces
- **Context-based state management**
- **Custom hooks** for business logic
- **Form validation** with React Hook Form
- **Error boundaries** for graceful error handling

## 🔐 Security Features

### Authentication Security
- **JWT token** authentication
- **CSRF protection** with token validation
- **Session management** with device tracking
- **Role-based access control** (RBAC)
- **Route protection** middleware

### Data Security
- **Input validation** and sanitization
- **XSS protection** with Content Security Policy
- **Secure headers** configuration
- **Cookie security** with HttpOnly flags
- **API rate limiting** and timeout handling

## 📊 Performance Optimizations

### Next.js Optimizations
- **Image optimization** with Next.js Image component
- **Code splitting** and lazy loading
- **Static generation** where possible
- **Bundle analysis** and optimization
- **Caching strategies** for better performance

### React Optimizations
- **React.memo** for component memoization
- **useMemo** and **useCallback** for expensive operations
- **Virtual scrolling** for large lists
- **Debounced search** and filtering
- **Optimistic updates** for better UX

## 🚀 Deployment

### Docker Support
- **Dockerfile** for containerized deployment
- **Docker Compose** for multi-service setup
- **Environment-specific** configurations
- **Health checks** and monitoring

### CI/CD Pipeline
- **Jenkins** pipeline configuration
- **Automated testing** and deployment
- **Environment promotion** (dev → stage → prod)
- **Performance monitoring** and alerts

## 📱 Mobile Support

### Responsive Design
- **Mobile-first** approach
- **Touch-friendly** interfaces
- **Progressive Web App** features
- **Offline support** where applicable
- **Cross-platform** compatibility

## 🔄 State Management

### Context Providers
- **AuthContext** - Authentication state
- **SidebarContext** - UI state management
- **ThemeContext** - Theme and appearance
- **NotificationContext** - User notifications
- **AlertContext** - System alerts

### Services Architecture
- **AuthService** - Authentication logic
- **NavigationService** - Route management
- **RouteGuard** - Access control
- **SessionManager** - Session handling
- **InactivityService** - User activity tracking

## 📈 Monitoring & Analytics

### Performance Monitoring
- **Web Vitals** tracking
- **Performance metrics** collection
- **Error tracking** and reporting
- **User activity** monitoring
- **API response** time tracking

### Business Analytics
- **Dashboard metrics** and KPIs
- **User engagement** tracking
- **Feature usage** analytics
- **Conversion tracking** for leads
- **Custom reporting** capabilities

## 🛠️ Development Guidelines

### Code Standards
- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for code formatting
- **Component documentation** with JSDoc
- **Testing** with Jest and React Testing Library

### Git Workflow
- **Feature branches** for development
- **Pull request** reviews required
- **Automated testing** on commits
- **Code quality** checks in CI/CD
- **Semantic versioning** for releases

## 📚 Documentation

### API Documentation
- **OpenAPI/Swagger** integration
- **Endpoint documentation** with examples
- **Authentication** requirements
- **Error handling** guidelines
- **Rate limiting** information

### Component Documentation
- **Storybook** integration (planned)
- **Component props** documentation
- **Usage examples** and demos
- **Accessibility** guidelines
- **Performance** considerations

## 🔧 Troubleshooting

### Common Issues
- **CORS errors** - Check API configuration
- **Authentication failures** - Verify token validity
- **Performance issues** - Check bundle size and optimization
- **Build errors** - Verify environment variables
- **Deployment issues** - Check Docker configuration

### Debug Tools
- **React DevTools** for component debugging
- **Network tab** for API debugging
- **Console logging** for development
- **Performance profiler** for optimization
- **Error boundaries** for error handling

## 📞 Support

For technical support and questions:
- **Documentation** - Check this README and inline comments
- **Issues** - Report bugs and feature requests
- **Development** - Follow the coding guidelines
- **Testing** - Run tests before deployment
- **Monitoring** - Check logs and metrics

---

**Built with ❤️ using Next.js, React, and TypeScript**