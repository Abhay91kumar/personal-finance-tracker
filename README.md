<<<<<<< HEAD
# Personal Finance Tracker

A full-stack personal finance dashboard built with React, Tailwind CSS, Spring Boot, MongoDB and JWT.

## Features
- Register/login with JWT authentication and protected APIs
- Add, edit, delete and filter income/expense transactions
- Dashboard totals, category pie chart and monthly bar chart
- Budget creation and budget progress
- CSV export, responsive layout and toast feedback

## Requirements
- Java 17+
- Node.js 20+
- MongoDB running locally or MongoDB Atlas

## Run the backend
```bash
cd server
# Set environment variables (see server/.env.example)
./mvnw spring-boot:run
```
If the Maven wrapper is not present, use `mvn spring-boot:run`.

## Run the frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Frontend: http://localhost:5173 | Backend: http://localhost:8080

## Environment
Backend variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRATION_MS`, `CORS_ORIGIN`.
Frontend: `VITE_API_URL` (defaults to http://localhost:8080/api).

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET|POST /api/transactions`, `PUT|DELETE /api/transactions/{id}`
- `GET|POST /api/budgets`, `DELETE /api/budgets/{id}`

All transaction and budget endpoints require `Authorization: Bearer <token>`. Data is scoped to the authenticated user.
# personal-finance-tracker
=======
# personal-finance-tracker
>>>>>>> f088aa7300b0e90d523675172ca797bb82510c3c
