import React from 'react';
import ReactDOM from 'react-dom/client';
// import './index.css';
import App from './App';
import CategoryContext from './contexts/CategoryContext';
import reportWebVitals from './reportWebVitals';
import CartContext from "./contexts/CartContext";
import { BrowserRouter } from "react-router-dom";
import {OrderProvider} from "./contexts/OrderContext";

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <React.StrictMode>
        <CategoryContext>
            <CartContext>
                <OrderProvider>
                    <App />
                </OrderProvider>
            </CartContext>
        </CategoryContext>
    </React.StrictMode>
);


reportWebVitals();