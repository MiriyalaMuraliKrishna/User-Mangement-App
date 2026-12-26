import { Link } from "react-router";

export default function Nav() {
    return <div className="sidebar">
            <ul className="nav">
            <li>
                <Link to="/"></Link>
            </li>
            <li>
                <Link to="/users">Users</Link>
                <Link to="/products">Products</Link>
                <Link to="/profile">Store Profile</Link>
                <Link to="/about">About Store</Link>
            </li>
        </ul>
    </div>
}
