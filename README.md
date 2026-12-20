# History Learning Website

A web app for preparing for Lithuania's history exam. The included 2020 exam features multiple-choice and open-ended questions with historical texts and images.

## Features

- **Practice mode.** Filter questions by exam, period, or question type. Submit answers individually and request hints based on your current answer.
- **Exam mode.** Submit a full exam, see your total score, and review the results question by question.
- **Answer evaluation.** Multiple-choice answers are checked against the answer key. OpenAI provides scores and written feedback on open-ended answers.

## Tech stack

The frontend uses React and Vite. The Spring Boot API stores questions and attempts in PostgreSQL, and Flyway manages the database schema and seed data.

## Run locally

You need Java 21, Node.js 22.12 or later, PostgreSQL, and an OpenAI API key.

Create a PostgreSQL database named `istorija` and set these values in `backend/.env`.

```dotenv
DB_URL=jdbc:postgresql://localhost:5432/istorija
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
OPENAI_API_KEY=your_openai_api_key
```

Start the backend from the project root. Flyway applies the database migrations on startup.

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

In a second terminal, start the React frontend from the project root.

```powershell
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on port `8080`.
