import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const titleCase = value => value[0].toUpperCase() + value.slice(1);

const CandidateList = ({ status }) => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [showNotes, setShowNotes] = useState(false);
    const canToggleNotes = status === 'confirmed' || status === 'refused';

    const loadCandidates = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await axios.get('/api/candidates', { params: status ? { status } : {} });
            setCandidates(data);
        } catch {
            setError('Could not load candidates. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [status]);

    useEffect(() => {
        setSearch('');
        setShowNotes(false);
        loadCandidates();
    }, [loadCandidates]);

    const filtered = candidates.filter(candidate =>
        [candidate.firstName, candidate.lastName, candidate.email, candidate.phoneNumber, candidate.notes]
            .join(' ').toLowerCase().includes(search.trim().toLowerCase()));

    return (
        <section className="list-panel" aria-label="Candidate list">
            <div className="panel-heading">
                <div><p className="eyebrow">Directory</p><h2>{status ? `${titleCase(status)} candidates` : 'All candidates'}</h2></div>
                <div className="list-tools">
                    {canToggleNotes && <button type="button" className="notes-toggle" aria-expanded={showNotes} aria-controls="candidate-table" onClick={() => setShowNotes(value => !value)}>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3.5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z M8 8h8 M8 12h8 M8 16h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                        {showNotes ? 'Hide notes' : 'Show notes'}
                    </button>}
                    <label className="search-box">
                        <span className="visually-hidden">Search candidates</span>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                        <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search candidates" />
                    </label>
                </div>
            </div>
            {error && <div className="alert alert-danger mx-4" role="alert">{error} <button className="btn btn-sm btn-outline-danger ms-2" onClick={loadCandidates}>Reload</button></div>}
            {loading ? <div className="empty-state" role="status"><span className="spinner-border spinner-border-sm me-2"/>Loading candidates</div>
                : error ? null : !filtered.length ? <div className="empty-state">{search ? 'No candidates match your search.' : 'No candidates to show yet.'}</div>
                : <div className="table-responsive">
                    <table className="candidate-table" id="candidate-table">
                        <thead><tr>
                            <th scope="col">First name</th><th scope="col">Last name</th><th scope="col">Phone</th><th scope="col">Email</th>
                            {canToggleNotes && showNotes && <th scope="col" id="candidate-notes-column">Notes</th>}
                            {!status && <th scope="col">Status</th>}
                            {(!status || status === 'pending') && <th scope="col">View details</th>}
                        </tr></thead>
                        <tbody>{filtered.map(candidate => (
                            <tr key={candidate.id}>
                                <td><strong>{candidate.firstName}</strong></td><td>{candidate.lastName}</td>
                                <td>{candidate.phoneNumber}</td><td><a href={`mailto:${candidate.email}`}>{candidate.email}</a></td>
                                {canToggleNotes && showNotes && <td className="notes-cell">{candidate.notes || '—'}</td>}
                                {!status && <td><span className={`status-badge ${candidate.status}`}>{titleCase(candidate.status)}</span></td>}
                                {(!status || status === 'pending') && <td>{candidate.status === 'pending' &&
                                    <Link className="details-link" to={`/pending/${candidate.id}`} aria-label={`View details for ${candidate.firstName} ${candidate.lastName}`}>View details</Link>}</td>}
                            </tr>
                        ))}</tbody>
                    </table>
                </div>}
            {!loading && !error && <div className="panel-footer">{filtered.length} {filtered.length === 1 ? 'candidate' : 'candidates'} shown</div>}
        </section>
    );
};

export default CandidateList;
