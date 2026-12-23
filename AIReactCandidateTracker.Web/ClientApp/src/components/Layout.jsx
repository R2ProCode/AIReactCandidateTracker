import { NavLink, Link } from 'react-router-dom';
import { useStatusCounts } from '../StatusCountsContext';
import '../Styles/site.css';

const Layout = ({ children }) => {
    const { pendingCount, confirmedCount, refusedCount, countsError } = useStatusCounts();
    const links = [
        { path: '/', label: 'Home' },
        { path: '/pending', label: 'Pending', count: pendingCount },
        { path: '/confirmed', label: 'Confirmed', count: confirmedCount },
        { path: '/refused', label: 'Refused', count: refusedCount }
    ];
    return (
        <>
            <header className="site-header">
                <div className="header-inner">
                    <Link className="brand" to="/">
                        <span className="brand-mark" aria-hidden="true">
                            <svg viewBox="0 0 32 32" fill="none"><rect x="7" y="6" width="18" height="21" rx="3" stroke="currentColor" strokeWidth="2"/><circle cx="16" cy="13" r="3" stroke="currentColor" strokeWidth="2"/><path d="M11 22c0-3 2-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                        </span>
                        <span>CourseTrack <small>Candidate workspace</small></span>
                    </Link>
                    <nav className="main-nav" aria-label="Main navigation">
                        {links.map(({ path, label, count }) => (
                            <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                                {label}{count !== undefined && <span className="nav-count"> ({countsError ? '–' : count})</span>}
                            </NavLink>
                        ))}
                    </nav>
                    <NavLink className="add-nav" to="/add-candidate"><span aria-hidden="true">＋</span> Add candidate</NavLink>
                </div>
            </header>
            <main className="workspace">{children}</main>
            <footer className="site-footer">CourseTrack <span>·</span> Course candidate management</footer>
        </>
    );
};

export default Layout;
