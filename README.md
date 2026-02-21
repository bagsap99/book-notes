# Book Notes App

A web application to track books you've read, inspired by Derek Sivers' book notes.

## Technologies Used
- Node.js / Express
- PostgreSQL
- EJS
- Open Library Covers API

## Setup

1. Clone the repository
2. Install dependencies:
```
npm i
```
3. Create a PostgreSQL database called `book_notes`
4. Run the following SQL to create the table:
```sql
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 10),
  date_read DATE,
  notes TEXT,
  isbn VARCHAR(20)
);
```
5. Create a `.env` file with your database password:
```
DB_PASSWORD=your_password
```
6. Start the server:
```
nodemon index.js
```