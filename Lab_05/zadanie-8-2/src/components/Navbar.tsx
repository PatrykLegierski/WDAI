import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <NavLink to="/" className="brand">
                    DevBlog<span>.</span>
                </NavLink>
                <nav className="nav-links">
                    <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Start
                    </NavLink>
                    <NavLink to="/blog" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Blog
                    </NavLink>
                    <NavLink to="/dodaj" className="btn btn-primary btn-sm">
                        + Dodaj artykuł
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;