# E-commerce Sales Analytics

## Technologies Used
- **Frontend:** Next.js, Tailwind CSS
- **Backend:** FastAPI, PostgreSQL

## Project Overview
This project is an application for e-commerce sales analytics. It provides insights and detailed analysis of sales data.

## Directory Structure
- **frontend/**: Contains the Next.js frontend application.
- **backend/**: Contains the FastAPI backend application.

## Setup Instructions

### Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

### Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Build the Docker image:
   ```bash
   docker build -t my-backend .
   ```
3. Run the Docker container:
   ```bash
   docker run -d -p 80:80 my-backend
   ```

## API Endpoints
- `GET /api/summary`
- `GET /api/products`
- `POST /api/login`
- `GET /api/user-settings`

## License
This project is licensed under the MIT License.
