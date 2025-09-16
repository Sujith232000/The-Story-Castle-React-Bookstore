import React from 'react';
import '../assets/css/HomeCategoryList.css';
import {books} from "../types";

const HomeCategoryList: React.FC = () => {
    return (
        <section className="best-sellers">
            <h3>Our Best Sellers</h3>
            <div className="book-grid">
                {books.map((book, index) => (
                    <div key={index} className="book-item">
                        <img src={require(`../assets/images/books/${book.imgSrc}`)} alt={book.alt} />
                        <p>
                            <a href="category story.html">{book.title}</a>
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HomeCategoryList;

