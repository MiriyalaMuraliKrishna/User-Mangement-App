import { useState, useEffect, useActionState } from "react";
import { Link } from "react-router";
import SearchProducts from "./SearchProducts";

// returns the saved cart items, or [] if nothing valid is saved
function loadCart() {
    try {
        const items = JSON.parse(localStorage.getItem('cartItems'));
        return Array.isArray(items) ? items : [];
    }
    catch (e) {
        return [];
    }
}

function Products() {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState(loadCart)
    const [showCart, setShowCart] = useState(false)
    const [cartCount, setCartCount] = useState(() => loadCart().length);
    const [search, formAction] = useActionState(handleSubmit, {
        name: '',
        error: ''
    });


    useEffect(function () {
       async function test() {
        try {
            const res= await fetch('https://dummyjson.com/products', {
                 method: 'GET',
            })
            if (!res.ok) throw new Error('Network failed')
            const data = await res.json();
            setProducts(data.products)
        }
        catch (e) {
            console.error(e.message)
       }
    }
    test();
    }, [])


  
    function addToCart(product) {
       
        setCartCount((prev) => {
            const value = prev + 1;
            localStorage.setItem('cart', value);
            return value;
        })
        setCart((prev) => {
            const items = [...prev, product];
            localStorage.setItem('cartItems', JSON.stringify(items));
            return items;
        })
    }

    function removeFromCart(id) {
        setCartCount((prev) => {
            const value = prev - 1;
            localStorage.setItem('cart', value);
            return value;
        })
        setCart((prev) => {
            const items = prev.filter((item) => item.id !== id);
            localStorage.setItem('cartItems', JSON.stringify(items));
            return items;
        })
    }

    const cartTotal = cart.reduce((sum, item) => sum + item.price, 0)// Derived State

    // Derived State
    const visibleProducts = products.filter((item) =>
        item.title.toLowerCase().includes(search.name?.toLowerCase())
    )
    
        // returns the submitted text, which becomes `search` and filters the products
    function handleSubmit(prevSearch, formData) {
        // Reset button clicked: clear `search` so all products show again
        const searchValue = formData.get('search').trim();
        if (formData.get('intent') === 'reset') return { name: '', error: '' };
        if (!searchValue) {
            return { ...prevSearch, error: 'Please enter a product name' }
        }
        return { name: searchValue, error: '' };
    }

    return <>
        <div className="products">
            <div className="products-toolbar">
                <SearchProducts search={search} handleSubmit={ handleSubmit} formAction={formAction} />
                <button className="cart-btn" onClick={() => setShowCart(true)}>
                    View cart {cartCount}
                </button>
            </div>

            {showCart && (
                <div className="cart-overlay" onClick={() => setShowCart(false)}>
                    <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="cart-header">
                            <h2>Your cart</h2>
                            <button className="cart-close" onClick={() => setShowCart(false)}>×</button>
                        </div>
                        {cart.length === 0 ? (
                            <p className="cart-empty">Your cart is empty.</p>
                        ) : (
                            <>
                                <ul className="cart-list">
                                    {cart.map((item) => (
                                        <li key={item.id} className="cart-item">
                                            <img src={item.thumbnail} alt={item.title} />
                                            <div className="cart-item-info">
                                                <span className="cart-item-title">{item.title}</span>
                                                <span className="cart-item-price">${item.price}</span>
                                            </div>
                                            <button className="cart-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                                        </li>
                                    ))}
                                </ul>
                                <div className="cart-total">
                                    <span>Total</span>
                                    <strong>${cartTotal.toFixed(2)}</strong>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}

            <div className="product-grid">
                { visibleProducts.map((product)=>(
                    <div key={product.id} className="product-card">
                        <div className="product-media">
                            <img src={product.thumbnail} alt={product.title} />
                            <span className="product-badge">${product.price}</span>
                        </div>
                        <ul className="product-meta">
                            <li>{product.category}</li>
                            <li>{product.stock} in stock</li>
                        </ul>
                        <h2 className="product-title">{product.title}</h2>
                        <p className="product-desc">{product.description}</p>
                        {cart.some((item) => item.id === product.id) ? (
                            <button className="cart-btn add-to-cart" disabled>
                                Added to cart
                            </button>
                        ) : (
                            <button className="cart-btn add-to-cart" onClick={() => addToCart(product)}>
                                Add to cart
                            </button>
                        )}
                        <Link to={`/products/${product.id}`} className="cart-btn buy-now-btn">Buy now</Link>
                     </div>
               ) )}
            </div>
        </div>
    </>
}
export default Products