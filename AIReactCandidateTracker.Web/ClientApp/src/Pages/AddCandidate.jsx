import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useStatusCounts } from '../StatusCountsContext';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', notes: '' };

const AddCandidate = () => {
    const [form, setForm] = useState(initial);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const { loadStatusCounts } = useStatusCounts();
    const navigate = useNavigate();
    const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    const submit = async event => {
        event.preventDefault();
        setSaving(true);
        setError('');
        try {
            await axios.post('/api/candidates/add', form);
            await loadStatusCounts();
            navigate('/');
        } catch (err) {
            const errors = err.response?.data?.errors;
            setError(errors ? Object.values(errors).flat().join(' ') : 'Could not add the candidate. Please try again.');
        } finally {
            setSaving(false);
        }
    };
    return <>
        <div className="page-intro"><div><p className="eyebrow">Candidate workspace</p><h1>Add candidate</h1><p className="intro-copy">Create a candidate record for your course.</p></div></div>
        <form className="form-panel" onSubmit={submit}>
            <div className="form-heading"><p className="eyebrow">New record</p><h2>Candidate details</h2><p>Fields marked with an asterisk are required.</p></div>
            {error && <div className="alert alert-danger" role="alert">{error}</div>}
            <div className="form-grid">
                {[
                    ['firstName', 'First name', 'text', 100],
                    ['lastName', 'Last name', 'text', 100],
                    ['email', 'Email address', 'email', 254],
                    ['phoneNumber', 'Phone number', 'tel', 40]
                ].map(([name, label, type, maxLength]) => <label className="field" key={name}>
                    <span>{label} *</span><input className="form-control" name={name} type={type} maxLength={maxLength} value={form[name]} onChange={change} required />
                </label>)}
                <label className="field full-width"><span>Notes</span>
                    <textarea className="form-control" name="notes" rows="5" maxLength="2000" value={form.notes} onChange={change} placeholder="Add relevant course notes" />
                </label>
            </div>
            <div className="form-actions">
                <Link className="secondary-action" to="/">Cancel</Link>
                <button className="primary-action" disabled={saving} type="submit">{saving ? 'Saving…' : 'Save candidate'}</button>
            </div>
        </form>
    </>;
};

export default AddCandidate;
