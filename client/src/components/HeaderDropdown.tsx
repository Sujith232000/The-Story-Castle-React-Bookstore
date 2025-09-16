import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/HeaderDropdown.css';
import { CategoryItem } from "../types";

interface HeaderDropdownProps {
    categories: CategoryItem[];
}

function HeaderDropdown({ categories }: HeaderDropdownProps) {
    return (
        <div className="header-dropdown">
            <a className="categories-button">Categories
                <i className="fa-solid fa-caret-down"></i>
            </a>
            <ul>
                {categories.map((item) => (
                    <li key={item.categoryId}>
                        <Link to={`/categories/${item.name}`}>{item.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default HeaderDropdown;




