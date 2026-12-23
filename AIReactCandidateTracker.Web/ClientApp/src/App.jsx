import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import StatusCountsContextComponent from './StatusCountsContext';
import Home from './Pages/Home';
import AddCandidate from './Pages/AddCandidate';
import Pending from './Pages/Pending';
import Confirmed from './Pages/Confirmed';
import Refused from './Pages/Refused';
import CandidateDetails from './Pages/CandidateDetails';

const App = () => (
    <StatusCountsContextComponent>
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-candidate" element={<AddCandidate />} />
                <Route path="/pending" element={<Pending />} />
                <Route path="/pending/:id" element={<CandidateDetails />} />
                <Route path="/confirmed" element={<Confirmed />} />
                <Route path="/refused" element={<Refused />} />
            </Routes>
        </Layout>
    </StatusCountsContextComponent>
);

export default App;
