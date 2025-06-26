// BookCard.jsx
import React from 'react';
import { useState } from 'react';

<<<<<<< HEAD
const MyBookCard = ({ book, handelDeleteBtn }) => {
  return (
    <div className='max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-shadow duration-300'>
      <img
        className='w-full h-60 object-cover'
        src={book.book_img}
        alt={book.title}
      />
      <div className='px-4 py-4'>
        <h3 className='text-xl font-bold mb-1 text-gray-800'>{book.title}</h3>
        <p className='text-gray-600 text-sm'>by {book.author}</p>
        <p className='mt-2 text-gray-700 text-sm'>Category: {book.category}</p>
        <p className='text-gray-700 text-sm'>Publisher: {book.publisher}</p>
        <p className='text-gray-700 text-sm'>
          Published: {book.published_year}
        </p>
        <p className='text-gray-700 text-sm'>
          Available: {book.available_copies}
        </p>
      </div>
      <div className='p-3 flex justify-between items-center'>
        <button onClick={()=>handelDeleteBtn(book?.book_id)} className='btn btn-accent'>
          Delete
        </button>
        <button className='btn btn-info'>Update</button>
      </div>
    </div>
=======
const MyBookCard = ({ book, handleUpdate, handleDeleteBtn }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updatedBook, setUpdatedBook] = useState(book);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUpdatedBook({ ...updatedBook, [name]: value });
  };

  const handleUpdateSubmit = () => {
    handleUpdate(updatedBook);
    //  // You define this in your parent component
    setIsModalOpen(false);
  };
  return (
    <>
      <div className='max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-shadow duration-300'>
        <img
          className='w-full h-60 object-cover'
          src={book.book_img}
          alt={book.title}
        />
        <div className='px-4 py-4'>
          <h3 className='text-xl font-bold mb-1 text-gray-800'>{book.title}</h3>
          <p className='text-gray-600 text-sm'>by {book.author}</p>
          <p className='mt-2 text-gray-700 text-sm'>
            Category: {book.category}
          </p>
          <p className='text-gray-700 text-sm'>Publisher: {book.publisher}</p>
          <p className='text-gray-700 text-sm'>
            Published: {book.published_year}
          </p>
          <p className='text-gray-700 text-sm'>
            Available: {book.available_copies}
          </p>
        </div>
        <div className='p-3 flex justify-between items-center'>
          <button
            onClick={() => handleDeleteBtn(book?.book_id)}
            className='btn btn-accent'
          >
            Delete
          </button>
          <button onClick={() => setIsModalOpen(true)} className='btn btn-info'>
            Update
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className='fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50'>
          <div className='bg-white p-6 rounded-xl  shadow-lg'>
            <h2 className='text-xl font-bold mb-4'>Update Book</h2>
            <div className='grid grid-cols-2 gap-5'>
              {/* Title */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Title
                </label>
                <input
                  type='text'
                  name='title'
                  value={updatedBook.title}
                  onChange={handleInputChange}
                  className='w-full mb-3 p-2 border rounded'
                  placeholder='Title'
                />
              </div>

              {/* Author */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Author
                </label>
                <input
                  type='text'
                  name='author'
                  value={updatedBook.author}
                  onChange={handleInputChange}
                  className='w-full mb-3 p-2 border rounded'
                  placeholder='Author'
                />
              </div>

              {/* Category */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Category
                </label>
                <input
                  type='text'
                  name='category'
                  value={updatedBook.category}
                  onChange={handleInputChange}
                  className='w-full mb-3 p-2 border rounded'
                  placeholder='Category'
                />
              </div>

              {/* Publisher */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Publisher
                </label>
                <input
                  type='text'
                  name='publisher'
                  value={updatedBook.publisher}
                  onChange={handleInputChange}
                  className='w-full mb-3 p-2 border rounded'
                  placeholder='Publisher'
                />
              </div>

              {/* Published Year */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Published Year
                </label>
                <input
                  type='number'
                  name='published_year'
                  value={updatedBook.published_year}
                  onChange={handleInputChange}
                  className='w-full mb-3 p-2 border rounded'
                  placeholder='Published Year'
                />
              </div>

              {/* Available Copies */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Available Copies
                </label>
                <input
                  type='number'
                  name='available_copies'
                  value={updatedBook.available_copies}
                  onChange={handleInputChange}
                  className='w-full mb-3 p-2 border rounded'
                  placeholder='Available Copies'
                />
              </div>

              <div className='flex justify-between mt-4 col-span-2'>
                <button
                  onClick={handleUpdateSubmit}
                  className='btn btn-success'
                >
                  Save
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className='btn btn-error'
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
>>>>>>> e1ac262 (fdsfgsdf)
  );
};

export default MyBookCard;
