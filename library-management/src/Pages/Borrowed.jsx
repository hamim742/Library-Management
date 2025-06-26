<<<<<<< HEAD
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { Helmet } from 'react-helmet'
import BorrowedBookCard from './BorrowedCard'
import useUser from '../hooks/useUser'

const Borrowed = () => {
  const [user]=useUser()
  const {data:borrowedBooks=[]}=useQuery({
=======
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Helmet } from 'react-helmet';
import BorrowedBookCard from './BorrowedCard';
import useUser from '../hooks/useUser';

const Borrowed = () => {
  const [user] = useUser();
  const { data: borrowedBooks = [], refetch } = useQuery({
>>>>>>> e1ac262 (fdsfgsdf)
    queryKey: ['borrowed'],
    queryFn: async () => {
      const res = await fetch('https://library-management-server-production.up.railway.app/borrowed');
      if (!res.ok) {
        throw new Error('Network response was not ok');
      }
<<<<<<< HEAD
      const bo=await res.json();
      console.log(bo)
      const borrow=bo.filter(b=>b.email===user?.email && b.status==='borrowed')
      return borrow
    }
  })
  console.log(borrowedBooks)
=======
      const bo = await res.json();
      console.log(bo);
      const borrow = bo.filter(
        (b) => b.email === user?.email && b.status === 'borrowed'
      );
      return borrow;
    },
  });
  console.log(borrowedBooks);
>>>>>>> e1ac262 (fdsfgsdf)
  return (
    <div className=' mx-10 mt-5'>
      <Helmet>
        <title>Home</title>
      </Helmet>
      <div className='grid grid-cols-3 gap-5'>
        {borrowedBooks.map((book, idx) => (
          <BorrowedBookCard refetch={refetch} book={book} key={idx} />
        ))}
      </div>
    </div>
  );
};

export default Borrowed;
