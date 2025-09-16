import HomeCategoryList from './HomeCategoryList';
import '../assets/css/global.css';
import '../assets/css/Home.css'
import {Link} from "react-router-dom";



interface HomeProps {
    catList?: any[]
}

function Home({catList}: HomeProps) {
    return (
        <>
            <section className="hero">
                <h2>Enter The Fortress Where Stories Are Built To Stand The Test Of Time</h2>
                <Link to="/categories/Fiction">
                    <button className="cta-btn">Enter The Castle</button>
                </Link>
            </section>
            <HomeCategoryList/>

        </>
    )
}

export default Home;
