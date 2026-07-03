# Blog Admin Authentication System

## Overview

A simple login system for the blog admin page using JWT tokens and cookies.

## Default Credentials

- **Username**: `admin`
- **Password**: `admin123`

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.local.example` to `.env.local` and update the `JWT_SECRET`:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

JWT_SECRET=your-very-secure-random-string-here
NODE_ENV=development

``` bash

### 3. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:9002`

## Accessing the Admin Panel

1. Navigate to `http://localhost:9002/auth/login`
2. Enter credentials:
   - Username: `admin`
   - Password: `admin123`
3. You'll be redirected to `/admin` where you can manage blog posts

## File Structure

``` bash
src/
├── app/
│   ├── auth/
│   │   └── login/
│   │       └── page.tsx          # Login page
│   ├── admin/
│   │   └── page.tsx              # Protected admin dashboard
│   └── api/
│       └── auth/
│           ├── login/
│           │   └── route.ts       # Login API endpoint
│           └── logout/
│               └── route.ts       # Logout API endpoint
└── lib/
    └── auth.ts                    # Authentication utilities

data/
└── users.json                     # Simple user database

middleware.ts                       # Route protection
```

## Database

The system uses a simple JSON file (`data/users.json`) as the database. Each user object has:

- `id`: Unique identifier
- `username`: Login username
- `password`: Login password (in production, use hashed passwords!)
- `email`: User email
- `role`: User role (admin, editor, etc.)

### Adding New Users

Edit `data/users.json`:

```json
[
  {
    "id": "1",
    "username": "daniel",
    "password": "daniel123",
    "email": "admin@taxconsulting.com.ng",
    "role": "admin"
  },
  {
    "id": "2",
    "username": "editor",
    "password": "editor123",
    "email": "editor@taxconsulting.com,ng",
    "role": "editor"
  }
]
```

## How It Works

### Login Flow

1. User submits username/password to `/api/auth/login`
2. API validates credentials against `data/users.json`
3. If valid, a JWT token is created and stored in an HTTP-only cookie
4. User is redirected to `/admin`

### Protection

- Middleware (`middleware.ts`) protects the `/admin` route
- If user doesn't have a valid auth token, they're redirected to `/auth/login`
- Unauthenticated users trying to access `/admin` are redirected to login

### Logout

- User clicks "Logout" button on the admin page
- This calls `/api/auth/logout` which clears the auth cookie
- User is redirected to `/auth/login`

## Security Notes

⚠️ **This is a simple demo implementation. For production:**

1. **Hash Passwords**: Use bcrypt or argon2 to hash passwords

   ```bash
   npm install bcryptjs
   ```

2. **Use a Real Database**: Replace JSON with PostgreSQL, MongoDB, etc.

3. **Secure JWT Secret**: Use a strong random secret

   ```bash
   openssl rand -base64 32
   ```

4. **Enable HTTPS**: In production, ensure `secure: true` in cookie options

5. **Rate Limiting**: Add rate limiting to login endpoint

6. **Password Requirements**: Enforce strong password policies

7. **Session Management**: Implement refresh tokens and token expiration

## Customization

### Change Login Credentials

Edit `data/users.json` and restart the server.

### Customize Login Page

Edit `src/app/auth/login/page.tsx` to change styling and behavior.

### Add More Protected Routes

Update `middleware.ts` with additional protected paths:

```typescript
const protectedPaths = ['/admin', '/api/admin', '/dashboard'];
```

### Modify Token Expiration

Edit `src/lib/auth.ts`:

```typescript
const MAX_AGE = 60 * 60 * 24 * 7; // Change this (in seconds)
```

## Troubleshooting

### "Invalid username or password"

- Check credentials in `data/users.json`
- Verify spelling and case sensitivity
- Restart the dev server

### Not redirected to login on `/admin`

- Clear browser cookies
- Check that `middleware.ts` is in the project root
- Ensure `auth-token` cookie is being set

### JWT verification errors

- Check that `JWT_SECRET` in `.env.local` is set
- Verify node_modules is installed (`npm install`)
- Clear `.next` build folder and rebuild

## API Endpoints

### POST /api/auth/login

**Request:**

```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (Success):**

```json
{
  "success": true,
  "user": {
    "username": "admin",
    "role": "admin"
  }
}
```

**Response (Error):**

```json
{
  "error": "Invalid username or password"
}
```

### POST /api/auth/logout

**Response:**

```json
{
  "success": true
}
```
