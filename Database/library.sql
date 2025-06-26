-- Active: 1747447723202@@127.0.0.1@5432@railway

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
         book_img TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
DROP TABLE users;
INSERT INTO books (title, author, isbn, publisher, category, published_year, total_copies, available_copies,book_img)
VALUES
('The Alchemist', 'Paulo Coelho', '9780061122415', 'HarperOne', 'Fiction', 1993, 10, 10,'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1483412266i/865.jpg'),

('Clean Code', 'Robert C. Martin', '9780132350884', 'Prentice Hall', 'Programming', 2008, 5, 5,'https://stancalau.ro/wp-content/uploads/2020/04/CleanCode.jpg'),

('A Brief History of Time', 'Stephen Hawking', '9780553380163', 'Bantam', 'Science', 1988, 8, 8,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6G-lSiHbLuYCzea_TO_nPpDg0c-Fjs1MtWg&s'),

('Atomic Habits', 'James Clear', '9780735211292', 'Avery', 'Self-help', 2018, 7, 7,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHjGtRG_k9_DnqBt3imt_DtJICiDzjeq5gmQ&s'),

('To Kill a Mockingbird', 'Harper Lee', '9780060935467', 'Harper Perennial', 'Classic', 1960, 6, 6,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnQ472uYK5UOemhgGD7wk3xpWJr4oDbsuY-A&s'),

('The Pragmatic Programmer', 'Andy Hunt & Dave Thomas', '9780201616224', 'Addison-Wesley', 'Programming', 1999, 4, 4,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_6brdjmQQFd7Vupx6A_AvHd7Zi4epvWVp7A&s'),

('1984', 'George Orwell', '9780451524935', 'Signet Classics', 'Dystopian', 1949, 9, 9,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB1sWr4sn8YtSOh3imkYafuZgE4Z_QXQlfrg&s'),

('The Psychology of Money', 'Morgan Housel', '9789390166268', 'Harriman House', 'Finance', 2020, 5, 5,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvIgC4UntvorYjlQkIUw0OhAmnRukqoMOH6Q&s'),

('The Great Gatsby', 'F. Scott Fitzgerald', '9780743273565', 'Scribner', 'Classic', 1925, 5, 5,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ9_VkuGfH6k2BCTQ_vOEPNlCn9Xki5ZF2zA&s'),

('Rich Dad Poor Dad', 'Robert T. Kiyosaki', '9781612681139', 'Plata Publishing', 'Finance', 1997, 6, 6,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN5XaF4lK4rd3PWBFpxQo_XfGFhWTaTuF3BA&s');

SELECT * from users;

--create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  photo TEXT NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(10) NOT NULL check (role in ('admin','member')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * from books;
CREATE DATABASE railway;

DELETE FROM users WHERE id=1;
-- INSERT INTO users(name,photo,email,password,role) VALUES(
--   'Hamim','https://i.ibb.co/CpD7C3xM/Whats-App-Image-2025-04-27-at-9-18-52-AM.jpg','mdhamim5088@gmail.com','Hamim@742','admin'
-- );


-- create record table for tranction record
CREATE TABLE transactions (
  transaction_id SERIAL PRIMARY KEY,
  id INT REFERENCES users(id),
  book_id INT REFERENCES books(book_id),
  borrow_date DATE DEFAULT CURRENT_DATE,
  due_date DATE,
  return_date DATE,
  status VARCHAR(20) NOT NULL CHECK (status IN ('borrowed', 'returned', 'overdue')) DEFAULT 'borrowed'
);

SELECT * FROM books;
UPDATE books SET available_copies=10 WHERE book_id=2;

