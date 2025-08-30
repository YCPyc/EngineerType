# Engineering Personality Quiz Application

## Overview

This is a React-based web application that helps developers discover their engineering personality type through an interactive quiz. The application presents 10 scenario-based questions covering a typical day in the life of a software engineer, categorizing users into four main personality types: Builder, Designer, Debugger, or Collaborator. Built with modern web technologies including React, TypeScript, and Tailwind CSS, the app features a responsive design with smooth animations and social sharing capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application follows a modern React architecture with TypeScript:

- **Component Structure**: Built using functional components with React hooks for state management
- **Routing**: Uses Wouter for lightweight client-side routing
- **UI Framework**: Implements shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: Local React state with context providers for global state like quiz progress
- **Data Fetching**: TanStack Query for server state management and caching

The frontend is organized into logical directories:
- `/components` - Reusable UI components and quiz-specific components
- `/pages` - Route-level components
- `/lib` - Utilities, quiz data, and type definitions
- `/hooks` - Custom React hooks for shared logic

### Backend Architecture
Express.js server with TypeScript providing:

- **API Structure**: RESTful API endpoints with `/api` prefix
- **Middleware**: Custom request logging and error handling middleware
- **Development Setup**: Vite integration for hot module replacement in development
- **Storage Interface**: Abstracted storage pattern allowing for different implementations (currently in-memory)

The server architecture uses a modular approach with separate concerns:
- Route registration and HTTP server setup
- Storage abstraction layer for data persistence
- Development-specific Vite middleware integration

### Data Storage Solutions
The application uses a flexible storage architecture:

- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema Management**: Centralized schema definitions in `/shared/schema.ts` for type consistency
- **Development Storage**: In-memory storage implementation for rapid development
- **Production Ready**: PostgreSQL configuration via environment variables

The storage interface allows switching between implementations without changing business logic, supporting both development and production environments.

### Authentication and Authorization
Basic user management system with:

- **User Schema**: Simple username/password model with UUID primary keys
- **Session Management**: PostgreSQL session store integration ready for production use
- **Validation**: Zod schema validation for type-safe user input handling

### External Dependencies

- **Database**: Neon Database (PostgreSQL-compatible) for production data persistence
- **UI Components**: Radix UI primitives providing accessible, unstyled components
- **Development Tools**: Replit integration with custom error overlays and debugging tools
- **Styling**: Google Fonts integration for typography (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Build Tools**: Vite for fast development builds and hot module replacement
- **TypeScript**: Full type safety across frontend, backend, and shared schemas

The application is optimized for deployment on Replit with specific plugins and configurations for the development environment while maintaining production readiness through proper environment variable management and scalable architecture patterns.