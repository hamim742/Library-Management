-- Active: 1747447723202@@127.0.0.1@5432@library

--create table for books
CREATE TABLE books (
    book_id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(13) UNIQUE NOT NULL,
    publisher VARCHAR(255),
    category VARCHAR(100),
    published_year INT,
    total_copies INT NOT NULL CHECK (total_copies >= 0),
    available_copies INT NOT NULL CHECK (available_copies >= 0),
    created_at TIMESTAMP DEFAULT NOW()
);
DROP TABLE books;
INSERT INTO books (title, author, isbn, publisher, category, published_year, total_copies, available_copies)
VALUES
('The Alchemist', 'Paulo Coelho', '9780061122415', 'HarperOne', 'Fiction', 1993, 10, 10),

('Clean Code', 'Robert C. Martin', '9780132350884', 'Prentice Hall', 'Programming', 2008, 5, 5),

('A Brief History of Time', 'Stephen Hawking', '9780553380163', 'Bantam', 'Science', 1988, 8, 8),

('Atomic Habits', 'James Clear', '9780735211292', 'Avery', 'Self-help', 2018, 7, 7),

('To Kill a Mockingbird', 'Harper Lee', '9780060935467', 'Harper Perennial', 'Classic', 1960, 6, 6),

('The Pragmatic Programmer', 'Andy Hunt & Dave Thomas', '9780201616224', 'Addison-Wesley', 'Programming', 1999, 4, 4),

('1984', 'George Orwell', '9780451524935', 'Signet Classics', 'Dystopian', 1949, 9, 9),

('The Psychology of Money', 'Morgan Housel', '9789390166268', 'Harriman House', 'Finance', 2020, 5, 5),

('The Great Gatsby', 'F. Scott Fitzgerald', '9780743273565', 'Scribner', 'Classic', 1925, 5, 5),

('Rich Dad Poor Dad', 'Robert T. Kiyosaki', '9781612681139', 'Plata Publishing', 'Finance', 1997, 6, 6);

SELECT * from books;

--create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
