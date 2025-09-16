import  "../assets/css/CartTable.css"
import {BookItem} from "../types";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import {faMinusCircle} from '@fortawesome/free-solid-svg-icons/faMinusCircle';
import {faPlusCircle} from '@fortawesome/free-solid-svg-icons/faPlusCircle';
import {Link, useLocation} from "react-router-dom";
import {useContext, useEffect, useState} from "react";
import {CartStore} from "../contexts/CartContext";
import { useNavigate } from 'react-router-dom';
import {CartTypes} from "../reducers/CartReducer";
import {Category} from "../contexts/CategoryContext";
import {faTrash} from "@fortawesome/free-solid-svg-icons/faTrash";


const bookImageFileName =  (book:BookItem) => {
    let name = book.title;
    name = name.replace(/ /g, " ");
    name = name.replace(/'/g, "");
    return `${name}.gif`;
};


function CartTable()
{
    const {cart, dispatch} = useContext(CartStore);
    const history = useNavigate();
    const { lastVisited } = useContext(Category)

    const handleContinueShopping = () =>{
        history(-1);
    }

    const handleClearCart = () => {
        dispatch({type : CartTypes.CLEAR})
    }

    const subtotal = cart.reduce(
        (total, item) => total + item.quantity * item.book.price,
        0
    );

    const handleIncrement = (id:number) => {
        dispatch({type:CartTypes.ADD, id:id})
    }

    const handleDecrement = (id:number) =>{
        dispatch({type:CartTypes.REMOVE, id:id})
    }
    let noOfItems = 0
    cart.forEach((element, index, array) => {
        noOfItems+=element.quantity
    });

    return (
        <div className={"cart-table-main"}>
            {cart.length > 0 ? (
                <div className={"cart-page-container"}>
                    <div className="cart-header">
                        <p>My Shopping Cart ({noOfItems} {noOfItems === 1 ? 'book' : 'books'})</p>
                    </div>
                    <div className="cart-table">
                        <ul className="cart2">
                            <li className="table-heading list">
                                <div className="heading-book">Book</div>
                                <div className="cart-book-title">Title</div>

                                <div className="heading-price">Price</div>
                                <div className={"heading-quantity"}> Quantity</div>
                                <div className="heading-subtotal">Amount</div>
                            </li>
                            {cart.map((item, index) => (
                                <li key={index} className="list">
                                    <div className="cart-book-image">
                                        <img className="cart2"
                                             src={require('../assets/images/books/' + bookImageFileName(item.book))}
                                             alt="Dune"/>
                                    </div>
                                    <div className="cart-book-title">{item.book.title}</div>
                                    <div className="cart-book-price">${item.book.price}</div>
                                    <div className="cart-book-quantity">

                                        {item.quantity == 1 ? <button className="icon-button dec-button"
                                                                      onClick={() => handleDecrement(item.id)}>
                                                <i className=""> <FontAwesomeIcon icon={faTrash}/></i>
                                            </button> :
                                            <button className="icon-button dec-button"
                                                    onClick={() => handleDecrement(item.id)}>
                                                <i className=""> <FontAwesomeIcon icon={faMinusCircle}/></i>
                                            </button>}

                                        <span className="quantity">{item.quantity}</span>&nbsp;
                                        <button className="icon-button inc-button"
                                                onClick={() => handleIncrement(item.id)}>
                                        <i className=""><FontAwesomeIcon icon={faPlusCircle}/></i>
                                        </button>

                                    </div>
                                    <div className="cart-book-subtotal">${(item.quantity * item.book.price)}</div>
                                </li>
                            ))}

                        </ul>
                        <p className="sub-total">Subtotal: ${subtotal}</p>
                    </div>
                    <div className="shopping-buttons">
                        <Link to={`/categories/${lastVisited}`}>
                            <button className="continue-shopping-button">
                                <FontAwesomeIcon icon={faArrowLeft} className="arrow-icon"/>
                                &nbsp; CONTINUE SHOPPING
                            </button>
                        </Link>
                        <Link to="/Checkout">
                            <button className="proceed-to-checkout-button">
                                PROCEED TO CHECKOUT&nbsp;
                                <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" />
                            </button>
                        </Link>
                    </div>
                    <div className="clear-cart-part">
                        <button className="clear-cart-button" onClick={handleClearCart}>
                            Clear Cart
                        </button>
                    </div>
                </div>
            ) : (
                <div className="empty-cart">
                    <p>Your  Cart is empty</p>

                        <button className="continue-shopping-button" onClick={handleContinueShopping}>
                            <FontAwesomeIcon icon={faArrowLeft} className="arrow-icon"/>
                            &nbsp; CONTINUE SHOPPING
                        </button>


                </div>
            )}
        </div>
    );
}

export default CartTable;

