# Architecture Documentation

## Current Architecture Overview

### Technology Stack
- **Framework**: Nuxt 4.2.1
- **Language**: TypeScript
- **UI Library**: Ant Design Vue 4.2.6
- **State Management**: Pinia 3.0.4
- **Styling**: Tailwind CSS 4.1.17
- **Authentication**: nuxt-auth-utils 0.5.25
- **Date Library**: dayjs 1.11.19
- **Excel Export**: xlsx 0.20.3
- **Runtime**: Bun (Nitro preset)
- **Build Tool**: Nuxt (Vite-based)

### Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                       │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│              Nuxt Application (SSR/SPA)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Pages      │  │  Components  │  │  Composables │  │
│  │  (Routing)   │  │   (UI)       │  │  (Logic)     │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
│         │                 │                 │          │
│         └─────────────────┴─────────────────┘          │
│                        │                                │
│                        ▼                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Services   │  │    Stores    │  │   Utils      │ │
│  │  (API Layer) │  │  (Pinia)     │  │  (Helpers)   │ │
│  └──────┬───────┘  └──────┬───────┘  └───────────────┘ │
└─────────┼─────────────────┼────────────────────────────┘
          │                 │
          ▼                 ▼
┌─────────────────────────────────────────────────────────┐
│              Nuxt Server (Nitro)                        │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │  API Proxy   │  │  Auth Handler│                    │
│  │  /api/[...]  │  │  /api/login  │                    │
│  └──────┬───────┘  └──────┬───────┘                    │
└─────────┼─────────────────┼────────────────────────────┘
          │                 │
          ▼                 ▼
┌─────────────────────────────────────────────────────────┐
│              Backend Services (Spring Boot)              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │   IAM    │  │   OCM    │  │  Media   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
```

### Module Structure

```
app/
├── components/         # Reusable Vue components
│   ├── MainLayout.vue  # Main application layout
│   ├── AppHeader.vue  # Top navigation header
│   ├── AppNavigation.vue # Sidebar navigation
│   ├── OaTable.vue    # Custom table component with filters
│   └── ...
├── composables/        # Vue composables (business logic)
│   ├── useAppAuth.ts  # Authentication utilities
│   ├── useOaFetch.ts  # Custom fetch wrapper
│   ├── useGetCompanies.ts # Business logic composables
│   └── ...
├── layouts/            # Layout templates
│   ├── default.vue    # Default layout with sidebar
│   └── blank.vue      # Blank layout (for login)
├── middleware/         # Route middleware
│   ├── authenticated.ts # Auth protection middleware
│   └── guest.ts       # Guest-only routes
├── pages/              # File-based routing
│   ├── index.vue      # Home page
│   ├── auth/          # Authentication pages
│   └── ocm/           # OCM module pages
├── plugins/           # Nuxt plugins
│   ├── antdv.ts       # Ant Design Vue setup
│   ├── dayjs.ts       # Dayjs configuration
│   └── ...
├── services/           # API service layer
│   ├── iamService.ts  # IAM API services
│   └── ocm/           # OCM module services
├── stores/             # Pinia stores
│   ├── appAuthStore.ts # Authentication state
│   └── appClientStore.ts # Client state
└── utils/              # Utility functions
    ├── export-excel.ts # Excel export utilities
    └── ...
```

### Data Flow Architecture

#### Request Flow
```
Page Component
  ↓
Composable (useGetCompanies)
  ↓
Service (companyService)
  ↓
useOaFetch (custom fetch wrapper)
  ↓
Server API Proxy (/api/[...])
  ↓
Backend Service (Spring Boot)
```

#### Example: Company List Page
1. **Page**: `pages/ocm/company/index.vue` renders UI
2. **Composable**: `useGetCompanies()` provides business logic
3. **Service**: `companyService.getCompanies()` makes API call
4. **Fetch Wrapper**: `useOaFetch()` handles errors and auth
5. **Server Proxy**: `server/api/[...].ts` proxies to backend
6. **Backend**: Spring Boot OCM service returns data

### Authentication & Authorization

#### Authentication Flow
1. User submits login form → `pages/auth/login.vue`
2. Login request → `server/api/login.post.ts`
3. Backend IAM service validates credentials
4. Session created via `nuxt-auth-utils`
5. User redirected to dashboard

#### Authorization Flow
1. Route middleware `authenticated.ts` checks session
2. `useAppAuth().getUser()` fetches user info
3. `hasRole(path)` checks authorization
4. Access granted/denied based on permissions

#### Session Management
- **Library**: `nuxt-auth-utils`
- **Storage**: Server-side session (cookies)
- **State**: Pinia store (`appAuthStore`)
- **Middleware**: Route-level protection

### API Communication Pattern

#### Server-Side Proxy
All API calls go through Nuxt server proxy:
- **Pattern**: `/api/**` → Backend services
- **Proxy Handler**: `server/api/[...].ts`
- **Benefits**:
  - Hides backend URLs from client
  - Handles cookies/session forwarding
  - CORS management
  - Request/response transformation

#### Custom Fetch Wrapper
`useOaFetch` provides:
- Automatic error handling
- 401 redirect to login
- Error message notifications
- Request/response interceptors

### State Management

#### Pinia Stores
- **appAuthStore**: User authentication state
  - `user`: Current user data
  - `isLoggedIn`: Login status
  - `authorization`: User permissions
- **appClientStore**: Application client state

#### Composables Pattern
Business logic encapsulated in composables:
- Reusable across components
- Type-safe with TypeScript
- Separation of concerns
- Easy testing

### Navigation System

#### Dynamic Navigation
- **Config**: `app/config.ts` - Navigation tree by module
- **Dynamic**: Navigation items based on route path
- **Breadcrumbs**: Auto-generated from navigation config
- **Menu Items**: Context-aware sidebar menu

#### Layout System
- **MainLayout**: Sidebar + header + content area
- **Responsive**: Collapsible sidebar for mobile
- **Theme**: Dark/light theme support

### Module Organization

#### Current Modules
- **OCM** (Organization & Channel Management)
  - `/ocm` - Organization overview
  - `/ocm/company` - Company management
  - `/ocm/cm` - Channel management
  - `/ocm/org` - Organization unit management

#### Module Structure Pattern
Each module follows:
```
pages/ocm/[module]/
  ├── index.vue          # Main page
  ├── columns.ts         # Table column definitions
  ├── DrawerCreate*.vue  # Create/Edit drawers
  └── Table*.vue         # Table components

services/ocm/
  └── [module]Service.ts # API service layer

composables/
  └── useGet[Module].ts  # Business logic composable
```

## Architecture Strengths

1. ✅ **Layered Architecture**: Clear separation (Pages → Composables → Services → API)
2. ✅ **Type Safety**: Full TypeScript support
3. ✅ **Reusability**: Composables and services are reusable
4. ✅ **Server-Side Proxy**: Backend URL abstraction
5. ✅ **Error Handling**: Centralized in `useOaFetch`
6. ✅ **Authentication**: Middleware-based route protection
7. ✅ **Module Pattern**: Consistent module organization
8. ✅ **UI Components**: Ant Design Vue for consistent UI

## Architecture Considerations

### 1. API Proxy Pattern

**Current**: All API calls go through Nuxt server proxy

**Benefits**:
- Backend URL hidden from client
- Cookie/session forwarding handled automatically
- CORS issues avoided
- Request transformation possible

**Considerations**:
- Additional server hop (minimal impact)
- Server must be available for API calls
- Consider caching for static data

### 2. State Management Strategy

**Current**: Pinia for global state, composables for business logic

**Pattern**:
- **Global State**: Pinia stores (auth, client settings)
- **Component State**: Vue ref/reactive
- **Business Logic**: Composables

**Benefits**:
- Clear separation of concerns
- Easy to test composables
- Type-safe state management

### 3. Error Handling

**Current**: Centralized in `useOaFetch`

**Features**:
- Automatic error message display
- 401 redirect to login
- Error logging

**Future Considerations**:
- Error boundary components
- Retry mechanism for failed requests
- Offline handling

### 4. Code Splitting & Performance

**Current**: Nuxt automatic code splitting

**Features**:
- Route-based code splitting
- Component lazy loading
- Image optimization via `@nuxt/image`

**Future Considerations**:
- Bundle size monitoring
- Performance metrics
- Lazy loading for heavy components

### 5. Type Safety

**Current**: Full TypeScript support

**Implementation**:
- Type definitions in `shared/types/`
- Service layer typed
- Composable return types defined

**Future Considerations**:
- API response type generation from OpenAPI
- Stricter TypeScript config
- Runtime type validation (Zod)

### 6. Testing Strategy

**Current**: `@nuxt/test-utils` included

**Future Considerations**:
- Unit tests for composables
- Component tests
- E2E tests for critical flows
- API mocking strategy

## Deployment Architecture

### Current Setup
- **Runtime**: Bun (via Nitro preset)
- **Build**: Nuxt build process
- **Docker**: Dockerfile present
- **CI/CD**: GitLab CI configuration

### Recommendations
- Environment-based configuration
- Health check endpoints
- Error monitoring (Sentry, etc.)
- Performance monitoring
- CDN for static assets

## Security Considerations

### Current Implementation
- ✅ Server-side session management
- ✅ Route-level authentication middleware
- ✅ Authorization checks
- ✅ Cookie-based session (httpOnly)

### Recommendations
- CSRF protection
- XSS prevention (Vue auto-escaping)
- Content Security Policy (CSP)
- Rate limiting at proxy level
- Input validation and sanitization

## Future Architecture Improvements

### High Priority
1. **API Response Type Generation**: Generate TypeScript types from OpenAPI spec
2. **Error Boundary**: Global error boundary component
3. **Loading States**: Consistent loading state management
4. **Form Validation**: Standardized form validation pattern

### Medium Priority
5. **Caching Strategy**: Implement caching for static/reference data
6. **Offline Support**: Service worker for offline functionality
7. **Performance Monitoring**: Add performance metrics
8. **Testing**: Comprehensive test coverage

### Low Priority
9. **PWA Support**: Progressive Web App features
10. **Internationalization**: i18n support for multiple languages

