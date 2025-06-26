import { useQuery } from '@tanstack/react-query';

import MyBookCard from './MyBooksCard';
import { Helmet } from 'react-helmet';
import useAxiosPublic from '../hooks/useAxiosPublic';
import toast from 'react-hot-toast';

const MyBooks = () => {
  const axiosPublic = useAxiosPublic();
<<<<<<< HEAD
  const { data: books = [] } = useQuery({
    queryKey: ['books'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5000/books');
=======
  const { data: books = [] ,refetch} = useQuery({
    queryKey: ['books'],
    queryFn: async () => {
      const res = await fetch('https://library-management-server-production.up.railway.app/books');
>>>>>>> e1ac262 (fdsfgsdf)
      if (!res.ok) {
        throw new Error('Network response was not ok');
      }
      return res.json();
    },
  });
  console.log(books);
<<<<<<< HEAD
  const handelDeleteBtn = async (id) => {
    console.log(id);
   try{
     const res = await axiosPublic.delete(`/my-book-admin/${id}`);
    if(res.data){
      toast.success("Book Delete Successful")
    }
   }catch(err){
    toast.error(err.message)
   }
=======
  const handleDeleteBtn = async (id) => {
    console.log(id);
    try {
      const res = await axiosPublic.delete(`/my-book-admin/${id}`);
      if (res.data) {
        refetch()
        toast.success('Book Delete Successful');
      }
    } catch (err) {
      toast.error(err.message);
    }
  };
  const handleUpdate = async (updateBook) => {
    console.log(updateBook);
    const res = await axiosPublic.put(
      `/my-book/admin/update/${updateBook.book_id}`,
      updateBook
    );
    console.log(res.data);
    if(res.data){
      toast.success('Book update successfully')
      refetch()
    }else{
      toast.error("Book update failed")
    }
>>>>>>> e1ac262 (fdsfgsdf)
  };
  return (
    <div className='mx-10 mt-5'>
      <Helmet>
        <title>My Books</title>
      </Helmet>
      <div className='grid grid-cols-3 gap-5'>
        {books.map((book, idx) => (
<<<<<<< HEAD
          <MyBookCard key={idx} book={book} handelDeleteBtn={handelDeleteBtn} />
=======
          <MyBookCard
            key={idx}
            handleUpdate={handleUpdate}
            book={book}
            handleDeleteBtn={handleDeleteBtn}
          />
>>>>>>> e1ac262 (fdsfgsdf)
        ))}
      </div>
    </div>
  );
};

export default MyBooks;
