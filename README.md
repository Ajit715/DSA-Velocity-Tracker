# DSA Velocity Tracker 🚀

A premium, full-stack application to track your LeetCode and Data Structures & Algorithms consistency. 

![DSA Velocity Tracker Demo](./project_status.md) *(Imagine a nice screenshot here!)*

## ✨ Features
- **Log Problems:** Quickly log daily problems with their title and difficulty (Easy/Medium/Hard).
- **7-Day Velocity Chart:** Dynamic visualizations of your consistency over the last week.
- **Recent History:** A clean, color-coded list showcasing your recently solved problems.
- **Persistent Storage:** Fully backed by a PostgreSQL database to ensure your data is never lost.

## 🛠️ Tech Stack
- **Backend:** Java Spring Boot, Spring Data JPA
- **Frontend:** React.js (Vite), Tailwind CSS, Lucide React Icons
- **Database:** PostgreSQL

## 📂 Project Structure
- `/backend`: The Spring Boot API logic (runs on port 8080).
- `/frontend`: The React user interface (runs on port 5173).

## 🚀 How to Run Locally

### Prerequisites
1. Java 21 or later installed.
2. Node.js installed.
3. PostgreSQL running on `localhost:5432` with a database named `dsa_db` (username: `postgres`, password: `postgres`).

### Start the Backend
```bash
cd backend
./mvnw clean spring-boot:run
```

### Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

Then, open your browser and navigate to `http://localhost:5173`!
