# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development
pnpm dev                 # Start development server with Turbopack
pnpm test               # Start test environment
pnpm build              # Build for production
pnpm start              # Start production server

# Code Quality
pnpm lint               # Run ESLint
pnpm prettier           # Format code with Prettier

# Package Management
pnpm install            # Install dependencies (uses pnpm workspace)
```

**Important**: This project uses **pnpm** as the package manager, not npm or yarn. Always use pnpm commands.

## Project Architecture

### Technology Stack
- **Framework**: Next.js 15.1.4 with App Router
- **Language**: TypeScript
- **State Management**: Zustand with persistence middleware
- **GraphQL**: Apollo Client with real-time subscriptions
- **UI Components**: Radix UI primitives + custom components
- **Styling**: Tailwind CSS
- **Authentication**: JWT tokens with multi-tenant support
- **Real-time**: Agora SDK for live classes and WebRTC

### Application Structure

This is a multi-tenant educational platform supporting three user roles:

#### 1. **Admin Portal** (`/admin/*`)
- School administration dashboard
- Student/teacher management
- Academic settings (classes, subjects, timetables)
- Financial management (fees, payments)
- HR administration (staff records, attendance)
- Result management and analytics

#### 2. **Teacher Portal** (`/teacher/*`)
- Teaching dashboard with class management
- Assessment creation (assignments, quizzes, exams)
- Live virtual classes with Agora integration
- Student attendance tracking
- Result entry and grading
- Communication tools (announcements, messages)

#### 3. **Student Portal** (`/student/*`)
- Learning dashboard with assignments and grades
- Virtual class participation
- E-library access
- Assessment taking (timed quizzes, exams)
- Notifications and calendar

#### 4. **Parent Portal** (`/parent/*`) 
- Child's academic progress monitoring
- School communication access

### Key Directories

- `src/app/(users)/` - Role-based route groups with authentication layouts
- `src/components/` - Reusable UI components organized by role/feature
- `src/store/` - Zustand stores for state management
- `src/hooks/` - Custom React hooks including GraphQL operations
- `src/lib/` - Utilities, constants, and configurations
- `src/provider/` - React context providers (Apollo, themes, virtual classes)

### State Management Patterns

Uses **Zustand** with consistent patterns:
- File naming: `feature-name-store.ts`
- Role prefixes: `admin-`, `teacher-`, `student-`
- Persistence: SessionStorage for auth flows, LocalStorage for user data
- TypeScript interfaces for type safety

Key stores:
- `admin-auth-store.ts` - Admin authentication flow
- `teacher-live-class-store.ts` - Live class management with Agora SDK
- `quiz-store.ts` - Assessment submission handling
- `school-setup-store.ts` - Onboarding completion tracking

### GraphQL Integration

- **Apollo Client** with HTTP/WebSocket split link
- Authentication via JWT Bearer tokens
- Multi-tenant headers (`x-tenant-id`)
- Real-time subscriptions for notifications
- Error handling with automatic logout for 401 errors
- Cache policies optimized for educational data

### Authentication Flow

- JWT-based with refresh tokens
- Organization-specific login paths
- Multi-step registration for admins
- Password reset flows for all roles
- Automatic token refresh and logout handling

### Live Class Features

Powered by **Agora SDK**:
- Video/audio streaming with quality controls
- Interactive whiteboard integration
- Screen sharing capabilities
- Real-time chat messaging
- Attendance tracking during sessions
- Recording functionality

### Notification System

Comprehensive notification system supporting:
- Real-time GraphQL subscriptions
- Multi-channel delivery (Email, SMS, In-App)
- Template-based notifications
- Unread count tracking
- Browser push notifications

## Development Guidelines

### Component Organization
- Components are organized by role and feature
- Use TypeScript interfaces for all props
- Follow existing naming conventions (PascalCase for components)
- Reuse UI primitives from `src/components/ui/`

### State Management
- Create role-specific stores when needed
- Use persistence for data that should survive page reloads
- Follow existing TypeScript patterns for store interfaces
- Keep stores focused on single responsibilities

### Styling
- Use Tailwind CSS classes consistently
- Leverage existing design system in `src/components/ui/`
- Follow responsive design patterns used throughout
- Use CSS variables for theming support

### API Integration
- Use existing GraphQL hooks in `src/hooks/graphql/`
- Create new hooks following the existing pattern
- Handle loading and error states consistently
- Use Apollo Client cache policies appropriately

### Testing
- Environment variable: `NODE_ENV=test` for test runs
- Test framework not explicitly configured (check with team)

## Important Notes

- **Multi-tenant**: Always include organization context in API calls
- **Role-based access**: Respect authentication boundaries between roles
- **Real-time features**: Many features depend on WebSocket connections
- **File uploads**: Handle large files appropriately for assignments/documents
- **Performance**: Educational content can include videos and large documents
- **Notifications**: Integration guide available in `NOTIFICATION_INTEGRATION_GUIDE.md`
- **Agora SDK**: Complex integration for live classes, refer to existing implementations

## Environment Variables

Key environment variables used:
- `NEXT_PUBLIC_GRAPHQL_API_URL` - GraphQL endpoint
- `NEXT_PUBLIC_GRAPHQL_WS_URL` - WebSocket endpoint  
- `NEXT_PUBLIC_SCHOOL_ID` - Development organization ID

## Git Workflow

- Main branch: `develop` 
- Clean working directory with recent commits focused on lesson plan fixes
- Follow existing commit message patterns

## important-instruction-reminders
- Do what has been asked; nothing more, nothing less.
- NEVER create files unless they're absolutely necessary for achieving your goal.
- ALWAYS prefer editing an existing file to creating a new one.
- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.