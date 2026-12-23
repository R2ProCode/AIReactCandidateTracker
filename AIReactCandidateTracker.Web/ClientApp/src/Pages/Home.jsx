import { Link } from 'react-router-dom';
import { useStatusCounts } from '../StatusCountsContext';
import CandidateList from '../components/CandidateList';

const Home = () => {
    const { pendingCount, confirmedCount, refusedCount, countsError, loadStatusCounts } = useStatusCounts();
    const summaries = [
        { label: 'Pending', count: pendingCount, path: '/pending', detail: 'Awaiting a decision', style: 'pending' },
        { label: 'Confirmed', count: confirmedCount, path: '/confirmed', detail: 'Ready for the course', style: 'confirmed' },
        { label: 'Refused', count: refusedCount, path: '/refused', detail: 'Not moving forward', style: 'refused' }
    ];
    return <>
        <div className="page-intro">
            <div><p className="eyebrow">Course workspace</p><h1>Candidate overview</h1><p className="intro-copy">Track applicants and manage their course decisions in one place.</p></div>
            <Link className="primary-action" to="/add-candidate">＋ Add candidate</Link>
        </div>
        {countsError && <div className="alert alert-warning" role="alert">Status counts are unavailable. <button className="btn btn-sm btn-outline-dark ms-2" onClick={loadStatusCounts}>Retry</button></div>}
        <div className="summary-grid">
            {summaries.map(item => <Link to={item.path} key={item.label} className={`summary-card ${item.style}`}>
                <div className="summary-top"><span className="status-dot"/><span className="card-arrow" aria-hidden="true">↗</span></div>
                <div className="summary-number">{countsError ? '–' : item.count}</div>
                <strong>{item.label}</strong><small>{item.detail}</small>
            </Link>)}
        </div>
        <CandidateList />
    </>;
};

export default Home;
