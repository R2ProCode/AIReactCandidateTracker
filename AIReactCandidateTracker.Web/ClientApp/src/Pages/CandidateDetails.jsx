import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useStatusCounts } from '../StatusCountsContext';

const CandidateDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { loadStatusCounts } = useStatusCounts();
    const [candidate, setCandidate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');

    const loadCandidate = useCallback(async () => {
        setLoading(true);
        setError('');
        setCandidate(null);
        setSelectedStatus('');
        try {
            let result;
            try {
                const { data } = await axios.get(`/api/candidates/${id}`);
                result = data;
            } catch (err) {
                if (err.response?.status !== 404) throw err;
                const { data } = await axios.get('/api/candidates');
                result = data.find(item => String(item.id) === id);
            }
            if (!result) {
                setError('Candidate not found.');
                return;
            }
            setCandidate(result);
        } catch (err) {
            setError(err.response?.status === 404 ? 'Candidate not found.' : 'Could not load the candidate. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => { loadCandidate(); }, [loadCandidate]);

    const decide = async status => {
        setSaving(true);
        setError('');
        try {
            await axios.post(`/api/candidates/${id}/status`, { status });
            await loadStatusCounts();
            navigate(`/${status}`);
        } catch (err) {
            if (err.response?.status === 409) {
                await loadCandidate();
                await loadStatusCounts();
                setError('This candidate has already been reviewed.');
            } else {
                setError('Could not save the decision. Please try again.');
            }
        } finally {
            setSaving(false);
        }
    };

    return <>
        <div className="page-intro"><div>
            <p className="eyebrow">Candidate review</p>
            <h1>Candidate details</h1>
            <p className="intro-copy">Review the candidate before making a decision.</p>
        </div></div>
        <Link className="back-link" to="/pending">← Back to pending</Link>
        <section className="form-panel details-panel">
            {loading && <div className="empty-state" role="status"><span className="spinner-border spinner-border-sm me-2"/>Loading candidate</div>}
            {error && <div className="alert alert-danger" role="alert">{error} {!candidate && <button className="btn btn-sm btn-outline-danger ms-2" onClick={loadCandidate}>Retry</button>}</div>}
            {candidate && !loading && <>
                <div className="form-heading">
                    <p className="eyebrow">Candidate</p>
                    <h2>{candidate.firstName} {candidate.lastName}</h2>
                    <span className={`status-badge ${candidate.status}`}>{candidate.status[0].toUpperCase() + candidate.status.slice(1)}</span>
                </div>
                <dl className="details-grid">
                    <div><dt>First name</dt><dd>{candidate.firstName}</dd></div>
                    <div><dt>Last name</dt><dd>{candidate.lastName}</dd></div>
                    <div><dt>Phone number</dt><dd><a href={`tel:${candidate.phoneNumber}`}>{candidate.phoneNumber}</a></dd></div>
                    <div><dt>Email</dt><dd><a href={`mailto:${candidate.email}`}>{candidate.email}</a></dd></div>
                    <div className="full-width"><dt>Notes</dt><dd className="detail-notes">{candidate.notes || 'No notes added.'}</dd></div>
                </dl>
                {candidate.status === 'pending' ? <form className="status-review" onSubmit={event => {
                    event.preventDefault();
                    if (selectedStatus) decide(selectedStatus);
                }}>
                    <label className="field" htmlFor="review-status">Change status
                        <select id="review-status" className={`status-select ${selectedStatus || 'pending'}`} value={selectedStatus} onChange={event => setSelectedStatus(event.target.value)} disabled={saving} required>
                            <option value="" disabled>Select a decision</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="refused">Refused</option>
                        </select>
                    </label>
                    <p className="decision-note">Once saved, this decision is final.</p>
                    <div className="form-actions">
                        <button type="submit" className="primary-action" disabled={saving || !selectedStatus}>{saving ? 'Saving…' : 'Save status'}</button>
                    </div>
                </form> : <p className="decision-note">This decision is final.</p>}
            </>}
        </section>
    </>;
};

export default CandidateDetails;
