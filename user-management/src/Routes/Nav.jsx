import { Link } from "react-router";

export default function Nav() {
    return <div className="sidebar">
            <ul className="nav">
            <li>
                <Link to="/"></Link>
            </li>
            <li>
                <Link to="/Users">Users</Link>
                <Link to="/Profile">Profile</Link>
            </li>
        </ul>
    </div>
}
