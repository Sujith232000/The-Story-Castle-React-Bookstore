import React, { useEffect, useState } from 'react';
import '../assets/css/CategoryBookList.css';
import CategoryBookListItem from './CategoryBookListItem';
import CategoryNav from './CategoryNav';
import { BookItem, CatProp } from '../types';
import { useParams } from 'react-router-dom';
import axios from 'axios';

interface CategoryBookListProps {
    catList: any[];
}

const CategoryBookList = ({ catList }: CategoryBookListProps) => {
    const [bookList, setBookList] = useState<BookItem[]>([]);
    const { id } = useParams();
    const idMain = id || 'Fiction'
    useEffect(() => {
        const baseUrl = 'http://webdev.cs.vt.edu:8080/ReddyBookstoreReactTransact/api/categories/name';
        axios
            .get(`${baseUrl}/${idMain}/books/`)
    .then((result) => {
            setBookList(result.data);
        })
            .catch(console.error);
    }, [id]);

    return (
        <>
            <CategoryNav catList={catList} selectedCategoryName={idMain || ''} />
            <ul className="book-lists">
                {bookList.map((book: BookItem) => (
                    <CategoryBookListItem
                        key={book.bookId}
                        bookId={book.bookId}
                        isPublic={book.isPublic}
                        price={book.price}
                        title={book.title}
                        author={book.author}
                        categoryId={book.categoryId}
                    />
                ))}
            </ul>
        </>
    );
};

export default CategoryBookList;
