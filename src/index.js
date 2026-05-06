import ReactDOM from 'react-dom/client';
import "./style.css"

import About from './components/about';
import Footer from './components/footer';
import Navbar from './components/navbar';
import Product from './components/product';
import Search from './components/search';


const root = ReactDOM.createRoot(document.getElementById('root'));



root.render(
  <div>
    <Navbar></Navbar>
    <Search></Search>
    <Product></Product>
    <About></About>
    <Footer></Footer>
    </div>
);




