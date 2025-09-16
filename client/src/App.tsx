import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import Home from './components/Home'
import CategoryBookList from './components/CategoryBookList';

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom"
import {useEffect, useState} from "react";
import Cart from "./components/Cart";
import axios from "axios";
import CheckoutPage from "./components/CheckoutPage";
import Confirmation from "./components/Confirmation";
import ConfirmationPage from "./components/ConfirmationPage";


function App() {
    const [categories, setCategories]  = useState([]);


    useEffect(() => {
        axios.get('http://webdev.cs.vt.edu:8080/ReddyBookstoreReactTransact/api/categories')
            .then((result) => setCategories(result.data ))
            .catch(console.error);
    }, []);
    return (
        <Router basename={"ReddyBookstoreReactTransact"} future={{ v7_startTransition: true,  v7_relativeSplatPath: true,}}>
            <AppHeader catList= {categories } />
            <Routes>Home
                <Route path="/" element={<Home catList= {categories } />} />
                <Route path="/categories" element={<CategoryBookList catList= {categories} />} >
                    <Route path=":id" element={<CategoryBookList catList= {categories}  />} />
                </Route>
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<CheckoutPage/>} />
                <Route path="/confirmation" element={<ConfirmationPage/>}/>
                <Route path="*" element={<div>Page Not Found</div>} />
            </Routes>
            <AppFooter/>
        </Router>
    );

}


export default App;

