import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";

export function BuyNow() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [error, setError] = useState('')
    const [quantity, setQuantity] = useState(1)
    const [order, setOrder] = useState(null)

    useEffect(function () {
        const controller = new AbortController();
        async function fetchProduct() {
            setProduct(null)
            setError('')
            setQuantity(1)
            setOrder(null)
            try {
                const res = await fetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`, {
                    signal: controller.signal
                })
                if (res.status === 404) throw new Error('This product was not found.')
                if (!res.ok) throw new Error('Could not load this product. Please try again.')
                setProduct(await res.json())
            }
            catch (e) {
                if (controller.signal.aborted) return
                console.error(e)
                setError(e instanceof TypeError ? 'Could not load this product. Please try again.' : e.message)
            }
        }
        fetchProduct();
        return () => controller.abort()
    }, [id])

    function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        // Not sent to the server yet: there is no orders API in the backend
        setOrder({
            name: formData.get('name'),
            address: formData.get('address'),
            city: formData.get('city'),
            postcode: formData.get('postcode')
        })
    }

    if (error) {
        return <div className="dashboard">
            <h1>Buy now</h1>
            <p className="errors" role="alert">{error}</p>
            <Link to="/products">Back to products</Link>
        </div>
    }

    if (!product) {
        return <div className="dashboard"><p>Loading product...</p></div>
    }

    const total = (product.price * quantity).toFixed(2) // Derived State
    const inStock = product.stock > 0

    if (order) {
        return <div className="dashboard">
            <h1>Order confirmed</h1>
            <div className="add-user-form dashboard-form" role="status">
                <p>Thank you, {order.name}!</p>
                <p>{quantity} × {product.title}: <strong>${total}</strong>, cash on delivery.</p>
                <p className="buy-now-address">Delivering to: {order.address}, {order.city} {order.postcode}</p>
                <Link to="/products">Continue shopping</Link>
            </div>
        </div>
    }

    return <div className="dashboard">
        <h1>Buy now</h1>
        <form onSubmit={handleSubmit} className="add-user-form dashboard-form">
            <div className="cart-item">
                <img src={product.thumbnail} alt={product.title} />
                <div className="cart-item-info">
                    <span className="cart-item-title">{product.title}</span>
                    <span className="cart-item-price">${product.price} · {product.stock} in stock</span>
                </div>
            </div>

            <div className="add-user-grid buy-now-fields">
                <div className="field">
                    <label htmlFor="quantity">Quantity</label>
                    <input type="number" id="quantity" name="quantity" min="1" max={product.stock} required
                        autoComplete="off" disabled={!inStock} value={quantity}
                        onChange={(e) => setQuantity(e.target.value === '' ? '' : Number(e.target.value))} />
                </div>
                <div className="field">
                    <label htmlFor="name">Full name</label>
                    <input type="text" id="name" name="name" autoComplete="name" required />
                </div>
                <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" autoComplete="tel" required />
                </div>
                <div className="field">
                    <label htmlFor="city">City</label>
                    <input type="text" id="city" name="city" autoComplete="address-level2" required />
                </div>
                <div className="field">
                    <label htmlFor="address">Street address</label>
                    <textarea id="address" name="address" rows="3" autoComplete="street-address" required></textarea>
                </div>
                <div className="field">
                    <label htmlFor="postcode">Postal code</label>
                    <input type="text" id="postcode" name="postcode" autoComplete="postal-code" required />
                </div>
            </div>

            <div className="cart-total">
                <span>Total (cash on delivery)</span>
                <strong>${total}</strong>
            </div>

            <div className="add-user-actions">
                <Link to="/products" className="btn btn-secondary buy-now-link">Cancel</Link>
                <button type="submit" className="btn btn-primary" disabled={!inStock}>
                    {inStock ? 'Place order' : 'Out of stock'}
                </button>
            </div>
        </form>
    </div>
}
