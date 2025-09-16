import '../assets/css/CategoryBookListItem.css';
import '../types'
import "../types";
import { BookItem } from "../types";
import { useContext } from "react";
import { CartStore } from "../contexts/CartContext";
import { CartTypes } from "../reducers/CartReducer";

const bookImageFileName =  (book:BookItem) => {
    let name = book.title;
    name = name.replace(/ /g, " ");
    name = name.replace(/'/g, "");
    return `${name}.gif`;
};

function CategoryBookListItem(props: BookItem) {
    const { dispatch } = useContext(CartStore);

    const addBookToCart = () => {
        dispatch({ type: CartTypes.ADD, item: props, id: props.bookId });
        console.log()
    };

    return (
        <section className="book-card">
            {props.isPublic && <button className="readnow--badge">Read now</button>}

            <img
                src={require('../assets/images/books/' + bookImageFileName(props))}
                alt={props.title}
            />

            <div className="book-title">
                <p>{props.title}</p>
            </div>

            <div className="author">
                <p>{props.author}</p>
            </div>

            <p>${props.price}</p>

            <button className="addtocartbutton" onClick={addBookToCart}>Add to Cart</button>
        </section>
    );
}

export default CategoryBookListItem;


