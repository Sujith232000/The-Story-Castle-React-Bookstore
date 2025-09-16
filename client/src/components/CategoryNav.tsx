import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/CategoryNav.css';
import { CategoryItem } from '../types';
import {Category} from "../contexts/CategoryContext";


interface CategoryNavProps {
    catList: any[];
    selectedCategoryName: string;
}

function CategoryNav({ catList, selectedCategoryName }: CategoryNavProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>(selectedCategoryName);
    const {categories, updateVisited} = useContext(Category);

    useEffect(() => {
        if (catList.length > 0 && catList.some(cat => cat.name === selectedCategoryName)) {
            setSelectedCategory(selectedCategoryName);
        }
    }, [catList, selectedCategoryName]);

    const handleCategoryClick = (category: string) => {
        setSelectedCategory(category);
        updateVisited(category);


    };

    // @ts-ignore
    return (
        <section className="category-menu">
            <ul>
                {catList.map((category) => (
                    <li
                        key={category.categoryId}
                        className={category.name === selectedCategory ? "selected-category" : ""}
                        onClick={() => handleCategoryClick(category.name)}
                    >
                        <Link to={`/categories/${category.name}`}>
                            {category.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default CategoryNav;
