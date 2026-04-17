import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container">
                <Link href="/" className="logo">
                     Laundry<span>Admin</span>
                </Link>
                <ul className="nav-links">
                    <li>
                        <Link href="/">Dashboard</Link>
                    </li>
                    <li>
                        <Link href="/orders">All Orders</Link>
                    </li>
                    <li>
                        <Link href="/create" className="btn-primary">New Order</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
