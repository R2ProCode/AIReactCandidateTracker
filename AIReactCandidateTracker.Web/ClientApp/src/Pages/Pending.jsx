import CandidateList from '../components/CandidateList';

const Pending = () => <><div className="page-intro"><div><p className="eyebrow">Status directory</p><h1>Pending</h1><p className="intro-copy">Review candidates awaiting a decision.</p></div></div><CandidateList status="pending" /></>;
export default Pending;
