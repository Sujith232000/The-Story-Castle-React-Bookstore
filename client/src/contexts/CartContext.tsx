
import {createContext, Dispatch, useEffect, useReducer} from "react";
import {AppActions, cartReducer,} from "../reducers/CartReducer";
import { ShoppingCartItem} from "../types";

export const StorageKey ="carts"

const initialCartState:ShoppingCartItem[] =  []
export const CartStore = createContext<{
    cart: ShoppingCartItem[];
    dispatch: Dispatch<any>;
}>({
    cart: initialCartState,
    dispatch: () => null
});

CartStore.displayName = 'CartContext';

function CartContext({children}:any){
    const [cart, dispatch] = useReducer(
        cartReducer as (state: ShoppingCartItem[], action: AppActions) => ShoppingCartItem[],
        initialCartState,
        (initialState) => {
            try {
                const storedCart = JSON.parse(localStorage.getItem(StorageKey) || '[]');
                return storedCart as ShoppingCartItem[] || initialState;
            } catch (error) {
                console.log('Error parsing cart', error);
                return initialState;
            }
        },
    );
    useEffect(()=>
        localStorage.setItem(StorageKey,JSON.stringify(cart)),[cart]);
    return (
        <CartStore.Provider value={{cart, dispatch}}>
            {children}
        </CartStore.Provider>
    );
}

export default CartContext;
