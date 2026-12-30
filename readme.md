# Auth Login Protect API

A secure, production-style authentication REST API built with **Node.js**, **Express**, and **Supabase Auth**, featuring reusable JWT verification middleware and interactive **Swagger UI** documentation.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** Supabase Auth (`@supabase/supabase-js`)
- **Documentation:** Swagger UI (`swagger-ui-express` + OpenAPI 3.0)
- **Environment Config:** `dotenv`

## Project Structure

```text
├── server.js           # Express server, auth middleware, and route handlers
├── supabaseClient.js   # Initialized Supabase client instance
├── openapi.json        # OpenAPI 3.0 specification with Bearer Auth security
├── swagger-ui.png      # Screenshot of Swagger UI with Bearer authorization
├── .env.example        # Environment variables template
├── .gitignore          # Excludes node_modules and .env
└── package.json        # Project dependencies and scripts