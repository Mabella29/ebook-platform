# eBook Platform

A full-stack online bookstore where users can browse, purchase, and manage books. Built with a reactive Spring Boot backend and a React frontend.

## Tech Stack

**Backend**
- Java Spring Boot (WebFlux - Reactive)
- R2DBC + PostgreSQL
- Spring Security + JWT Authentication
- Paystack Payment Integration
- Cloudinary (Book cover image uploads)

**Frontend**
- React + Vite
- Tailwind CSS
- Axios
- React Router

## Features

**Customer**
- Browse and search books by category
- Add books to cart and manage quantities
- Place orders with delivery address
- Pay securely via Paystack
- View order history and status

**Admin**
- Add, list, and delete books
- Manage and update order statuses  
- View all customer orders

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL

### Backend Setup
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Admin Setup
```bash
cd admin
npm install
npm run dev
```

