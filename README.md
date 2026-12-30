# Auth Login Protect API

A clean, modular, production-style authentication REST API built with **Node.js**, **Express**, and **Supabase Auth**.

Features:
- User signup & login (JWT)
- Protected routes with reusable auth middleware
- Public routes
- Interactive **Swagger UI** documentation
- Clean folder structure ready for scaling

---

## Tech Stack

| Layer            | Technology                  |
|------------------|-----------------------------|
| Runtime          | Node.js                     |
| Framework        | Express.js                  |
| Authentication   | Supabase Auth + JWT         |
| Documentation    | Swagger UI + OpenAPI 3.0    |
| Config           | dotenv                      |

---

## Project Structure

```text
Auth-Login-Protect/
├── docs/
│   └── openapi.json          # OpenAPI 3.0 specification
├── src/
│   ├── config/
│   │   └── supabase.js       # Supabase client initialization
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── publicController.js
│   │   └── protectedController.js
│   ├── middleware/
│   │   └── auth.js           # Reusable JWT verification middleware
│   ├── routes/
│   │   ├── auth.js
│   │   ├── public.js
│   │   └── protected.js
│   ├── app.js                # Express app setup & route mounting
│   └── server.js             # Entry point (starts the server)
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

### 1. Clone / Extract

```bash
cd Auth-Login-Protect
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your_supabase_anon_key
PORT=3000
```

> You can find these values in your [Supabase Dashboard](https://supabase.com/dashboard) → Project Settings → API.

### 4. Run the server

```bash
# Production
npm start

# Development (auto-restarts on file change)
npm run dev
```

Server will start at:  
**http://localhost:3000**

Swagger docs:  
**http://localhost:3000/docs**

---

## API Endpoints

| Method | Endpoint                 | Auth Required | Description                    |
|--------|--------------------------|---------------|--------------------------------|
| POST   | `/auth/signup`           | No            | Register a new user            |
| POST   | `/auth/login`            | No            | Login and receive JWT tokens   |
| POST   | `/auth/logout`           | Yes           | End the current session        |
| GET    | `/public/info`           | No            | Public information             |
| GET    | `/protected/profile`     | Yes           | Get current user profile       |
| GET    | `/protected/dashboard`   | Yes           | Protected dashboard message    |

---

## Authentication Flow

1. **Signup / Login** → receive `access_token` + `refresh_token`
2. For protected routes, send the header:
   ```
   Authorization: Bearer <access_token>
   ```
3. The reusable `authMiddleware` validates the token via Supabase and attaches `req.user`

---

## Example Requests

### Signup
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Protected Profile
```bash
curl http://localhost:3000/protected/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## License

ISC
