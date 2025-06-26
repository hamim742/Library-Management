import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet';
import useUser from '../hooks/useUser';
import ReturnBookCard from './ReturnBookCard';

const Returned = () => {
  const [user] = useUser();
  const { data: returnBooks = [] } = useQuery({
    queryKey: ['borrowed'],
    queryFn: async () => {
<<<<<<< HEAD
      const res = await fetch('http://localhost:5000/borrowed');
=======
      const res = await fetch('https://library-management-server-production.up.railway.app/borrowed');
>>>>>>> e1ac262 (fdsfgsdf)
      if (!res.ok) {
        throw new Error('Network response was not ok');
      }
      const bo = await res.json();
      console.log(bo);
      const returned = bo.filter(
        (b) => b.email === user?.email && b.status === 'returned'
      );
      return returned;
    },
  });
  console.log(returnBooks);
  return (
    <div className=' mx-10 mt-5'>
      <Helmet>
        <title>Home</title>
      </Helmet>
      <div className='grid grid-cols-3 gap-5'>
        {returnBooks.map((book, idx) => (
          <ReturnBookCard book={book} key={idx} />
        ))}
      </div>
    </div>
  );
};

export default Returned;
