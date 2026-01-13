# Full-Stack Task Management Module

A complete task management application built with Nuxt 3 (SSR) frontend and Laravel backend.

## Developer Information

- **Full Name:** Asad Rafique
- **Phone/WhatsApp:** +923039234045
- **Backend:** Laravel with JWT Authentication
- **GitHub Repository:** https://github.com/briskbase-projects/test-task
- **Time Consumed:** 1.5 hours

## Project Structure

```
task/
├── backend/          # Laravel API
└── frontend/         # Nuxt 3 SSR Application
```

## Features

### Backend (Laravel)
- RESTful API with JWT authentication
- SQLite database for simplicity
- Complete CRUD operations for tasks
- User authentication with protected routes
- Request validation
- CORS configuration for frontend access
- Consistent JSON response formatting

### Frontend (Nuxt 3)
- Server-Side Rendering (SSR) enabled
- TypeScript with strict mode
- Pinia state management
- JWT token persistence
- Protected routes with middleware
- Vue 3 Composition API
- Reactive state with computed properties
- Task filtering (All/Completed/Pending)
- Optimistic UI updates
- Clean, minimal UI without external frameworks

## Technology Stack

### Backend
- Laravel 12
- PHP 8.2+
- SQLite Database
- JWT Authentication (php-open-source-saver/jwt-auth)
- CORS Support

### Frontend
- Nuxt 3
- Vue 3 Composition API
- TypeScript
- Pinia (State Management)
- Native Fetch API

## Setup Instructions

### Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js 18 or higher
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
composer install
```

3. Configure environment:
```bash
cp .env.example .env
```

4. Update `.env` file:
```env
APP_NAME=TaskManager
APP_URL=http://localhost:8000

DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/backend/database/database.sqlite

FRONTEND_URL=http://localhost:3000

JWT_SECRET=(already generated)
```

5. Create database file:
```bash
touch database/database.sqlite
```

6. Run migrations and seed:
```bash
php artisan migrate:fresh --seed --seeder=UserSeeder
```

7. Start development server:
```bash
php artisan serve
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
```bash
echo "NUXT_PUBLIC_API_BASE=http://localhost:8000/api" > .env
```

4. Start development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

### Test Credentials

- **Email:** test@example.com
- **Password:** password123

## API Endpoints

### Public Routes
- `POST /api/login` - User login

### Protected Routes (Require JWT Token)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `POST /api/logout` - Logout user
- `GET /api/me` - Get authenticated user

## Architecture Decisions

### 1. State Management with Pinia
- **Why:** Composition API-friendly, lightweight, TypeScript support
- **Implementation:** Two stores (auth, task) following single responsibility principle
- No API calls in components; all handled through stores

### 2. API Composable Pattern
- **Why:** Centralized API logic, type-safe, reusable
- **Implementation:** useApi composable provides typed methods for all endpoints
- Automatic token injection and 401 handling

### 3. Token Persistence
- **Why:** Better UX - users stay logged in after refresh
- **Implementation:** localStorage + client-side plugin for hydration
- SSR-safe with import.meta.client checks

### 4. Middleware-Based Route Protection
- **Why:** Declarative, maintainable, follows Nuxt conventions
- **Implementation:** auth middleware checks authentication before route access

### 5. Optimistic UI Updates
- **Why:** Better perceived performance
- **Implementation:** Immediate UI updates with rollback on error

### 6. Request Validation
- **Why:** Data integrity and security
- **Implementation:** Laravel FormRequest classes with consistent error responses

### 7. JWT Authentication
- **Why:** Stateless, scalable, works well with SPA
- **Implementation:** php-open-source-saver/jwt-auth package

### 8. SQLite Database
- **Why:** Simple setup, no external dependencies, perfect for development
- **Implementation:** Single file database

## Vue 3 Composition API Features Demonstrated

### In login.vue:
- `ref` - email, password state
- `computed` - isFormValid validation
- `watch` - isAuthenticated watcher for navigation

### In tasks.vue:
- `ref` - newTaskTitle, currentFilter state
- `computed` - filteredTasks, filters with counts, taskSummary
- `watch` - currentFilter changes logger
- `watchEffect` - task count changes logger

## What Could Be Improved with More Time

1. **User Registration** - Add signup endpoint and page
2. **Task Editing** - Allow editing task titles after creation
3. **Task Categories** - Organize tasks by category/project
4. **Due Dates** - Add date picker for deadlines
5. **Task Priority** - High/Medium/Low priority levels
6. **Search Functionality** - Search tasks by title
7. **Sorting Options** - Sort by date, priority, status
8. **Pagination** - For users with many tasks
9. **Dark Mode** - Theme toggle with persistence
10. **Real-time Updates** - WebSocket for multi-device sync
11. **Email Notifications** - Reminders for due tasks
12. **Task Sharing** - Collaborate with other users
13. **Comprehensive Testing** - Unit tests, integration tests, E2E tests
14. **Docker Setup** - Containerization for easy deployment
15. **CI/CD Pipeline** - Automated testing and deployment
16. **Error Logging** - Better error tracking and monitoring
17. **API Rate Limiting** - Prevent abuse
18. **Password Reset** - Forgot password functionality
19. **Profile Management** - Edit user details
20. **Mobile Responsive** - Better mobile experience

## Testing the Application

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in browser
3. Login with test credentials
4. Test features:
   - Add new tasks
   - Toggle task completion
   - Delete tasks
   - Filter tasks (All/Completed/Pending)
   - Logout and verify token is cleared
   - Refresh page and verify login persists
   - Try accessing `/tasks` while logged out (should redirect)

## Production Deployment Notes

For production deployment:

1. **Backend:**
   - Use MySQL/PostgreSQL instead of SQLite
   - Set `APP_DEBUG=false`
   - Configure proper CORS origins
   - Set up SSL/TLS
   - Use production-grade web server (nginx + php-fpm)
   - Configure queue workers
   - Set up caching (Redis)

2. **Frontend:**
   - Run `npm run build`
   - Set proper API base URL
   - Configure server-side rendering properly
   - Set up CDN for static assets
   - Enable gzip compression

## License

This project is open-source and available for educational purposes.
