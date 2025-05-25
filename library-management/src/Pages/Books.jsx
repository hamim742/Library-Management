import { useQuery } from '@tanstack/react-query'
import React from 'react'
import BookCard from './BookCard'

const Books = () => {
  const {data:books=[]}=useQuery({
    queryKey: ['books'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5000/books')
      if (!res.ok) {
        throw new Error('Network response was not ok')
      }
      return res.json()
    }
  })
  console.log(books)
  return (
    <div>
      {
    books.map((book,idx)=><BookCard key={idx} book={book}/>)}
    </div>
  )
}

export default Books
