
# Online Library Management System

## 1. Project Overview

The Online Library Management System is a web-based application developed to simplify library operations.

It allows the librarian (Admin) to manage books, maintain student records, issue and return books, search for books, and monitor overdue books.

The application uses React for the frontend, Spring Boot with Spring JDBC for the backend, and MySQL for database storage.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript
- Lucide React (icons)

### Backend
- Java
- Spring Boot
- Spring JDBC
- REST APIs
- Maven

### Database
- MySQL
- MySQL Workbench

## 3. Main Features

1. **Admin Login:** Allows the librarian to access the dashboard.
2. **Dashboard:** Displays an overview of library activities.
3. **Book Management:** Add, view, search, and delete books.
4. **Member Management:** Add, view, and delete student records.
5. **Issue Books:** Issue books to registered students after checking availability.
6. **Return Books:** Record returned books and update their availability.
7. **Overdue Books:** View books that have crossed their due dates.
8. **Search:** Find books and students using relevant details.

## 4. Project Architecture

The project follows a layered architecture.

- **Frontend (React):** Provides the user interface and sends requests to the backend.
- **Controller Layer:** Receives API requests and sends responses.
- **Service Layer:** Handles the application's business logic.
- **DAO Layer:** Communicates with the MySQL database using JdbcTemplate.
- **Database (MySQL):** Stores books, members, and issue records.

## 5. Project Workflow

1. The Admin logs into the application.
2. The dashboard displays the available library operations.
3. The Admin can add books and register students.
4. When issuing a book, the Admin selects a student and a book.
5. The backend checks whether the book is available.
6. If available, an issue record is created and the available book quantity is reduced.
7. When the book is returned, the return date and status are updated.
8. The available book quantity is increased.
9. The Admin can view overdue books separately.

## 6. Database Structure

The project uses a MySQL database named `library_db`.

It contains three main tables:

### Books
Stores book details such as:
- Book ID
- ISBN
- Title
- Author
- Category
- Total Quantity
- Available Quantity

### Members
Stores registered student details such as:
- Member ID
- Name
- Email
- Phone

### Issue Records
Stores book transaction details such as:
- Issue ID
- Book ID
- Member ID
- Issue Date
- Due Date
- Return Date
- Status

The issue records table is connected to the books and members tables through foreign keys.

## 7. How to Download and Run the Project

### Prerequisites

Install the following software on your computer:

- Java JDK (17 or later)
- Apache Maven
- Node.js and npm
- MySQL Server
- MySQL Workbench
- VS Code or Eclipse

### Step 1: Download the Project

1. Open the GitHub repository.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the ZIP file.
5. Open the extracted `OnlineLibraryManagementSystem` folder.

### Step 2: Set Up the Database

1. Open MySQL Workbench.
2. Connect to your local MySQL server.
3. Open the `database/library_db.sql` file from the downloaded project.
4. Execute the SQL script.
5. Check that the `library_db` database and its three tables have been created.

### Step 3: Configure the Backend

1. Open the `backend` folder.
2. Navigate to:

   `src/main/resources/beans.xml`

3. Check the MySQL connection details.
4. Make sure the database username and password match your local MySQL installation.

### Step 4: Run the Backend

1. Open the `backend` folder in Eclipse or VS Code.
2. Open a terminal in the backend folder.
3. Run:

   `mvn spring-boot:run`

4. Wait for the Spring Boot application to start.

The backend runs at:

`http://localhost:8080`

### Step 5: Run the Frontend

1. Open the `frontend` folder in VS Code.
2. Open the terminal.
3. Run:

   `npm install`

4. After installation, run:

   `npm run dev`

5. Open the URL shown in the terminal.

Usually, it is:

`http://localhost:5173`

### Step 6: Admin Login

Use the demonstration login credentials:

- Username: `admin`
- Password: `admin123`

## 8. Important Notes

- Both the backend and frontend must be running at the same time.
- MySQL Server must be running before starting the backend.
- The backend uses port `8080`.
- The frontend uses port `5173`.
- The database connection details must match the local MySQL configuration.
- The login is a basic frontend demonstration and is not production-grade authentication.

## 9. API Endpoints

| Module | HTTP Method | Endpoint |
|---|---|---|
| Books | GET | `/api/books` |
| Books | GET | `/api/books/{id}` |
| Books | GET | `/api/books/search?keyword=value` |
| Books | POST | `/api/books` |
| Books | DELETE | `/api/books/{id}` |
| Members | GET | `/api/members` |
| Members | POST | `/api/members` |
| Members | DELETE | `/api/members/{id}` |
| Issues | GET | `/api/issues` |
| Issues | POST | `/api/issues` |
| Return | PUT | `/api/issues/{id}/return` |
| Overdue | GET | `/api/issues/overdue` |

## 10. Project Objective

The main objective of this project is to provide a simple and efficient digital solution for managing library operations, reducing manual record keeping, and maintaining accurate information about books, students, and book transactions.
