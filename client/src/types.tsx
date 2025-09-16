
// Contains all the custom types we want to use for our application

export interface BookItem {
    bookId: number;
    title: string;
    author: string;
    price: number;
    isPublic: boolean;
    categoryId: number;
}

export interface CategoryItem {
    categoryId: number;
    name: string;
}

export interface SelectedCategory {
    categoryName: string | null;
}

//this interface represents the items(books) in our shopping cart
export class ShoppingCartItem {
    id:number;
    book: BookItem;
    quantity: number;

    constructor(theBook: BookItem) {
        this.id = theBook.bookId;
        this.book = theBook;
        this.quantity = 1;
    }
}
export interface CatProp {
    catList: CategoryItem[],
    categories?: CategoryItem[],
    bookId?: number,
    isPublic?: boolean,
    price?: number,
    title?: string,
    author?: string,
    category?: string | undefined
}
export const books = [
    {title: 'Atomic Habits', imgSrc: 'Atomic habits.jpg', alt: 'Atomic Habits'},
    {title: 'Rich Dad Poor Dad', imgSrc: 'Rich dad poor dad book.jpg', alt: 'Rich Dad Poor Dad'},
    {title: 'The Hunger Games', imgSrc: 'The hunger games book.jpg', alt: 'The Hunger Games'},
    {title: 'The Martian', imgSrc: 'TheMartian.jpg', alt: 'The Martian'}
];

// this is used by the reducer. You can define it on the CartReducer
export const initialCartState:ShoppingCartItem[] =  [];

export const months: string[] = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

export const years = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
export interface CustomerForm {
    name: string;
    address: string;
    phone: string;
    email: string;
    ccNumber: string;
    ccExpiryMonth: number;
    ccExpiryYear: number;
}

export interface Order {
    orderId: number;
    amount: number;
    dateCreated: number;
    confirmationNumber: number;
    customerId: number;
}


export interface ServerErrorResponse {
    reason: string;
    message: string;
    fieldName: string;
    error: boolean;
}
export interface Order {
    orderId: number;
    amount: number;
    dateCreated: number;
    confirmationNumber: number;
    customerId: number;
}

export interface LineItem {
    bookId: number;
    orderId: number;
    quantity: number;
}
export interface Customer {
    customerName: string;
    address: string;
    phone: string;
    email: string;
    ccNumber: string;
    ccExpDate: number;
}

export interface OrderDetails {
    order: Order;
    customer: Customer;
    books: BookItem[];
    lineItems: LineItem[];
}