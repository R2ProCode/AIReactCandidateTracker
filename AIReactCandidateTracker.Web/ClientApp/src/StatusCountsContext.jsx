import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const StatusCountsContext = createContext();

const StatusCountsContextComponent = ({ children }) => {
    const [counts, setCounts] = useState({ pendingCount: 0, confirmedCount: 0, refusedCount: 0 });
    const [countsError, setCountsError] = useState(false);

    const loadStatusCounts = useCallback(async () => {
        try {
            const { data } = await axios.get('/api/candidates/getcounts');
            setCounts(data);
            setCountsError(false);
        } catch {
            setCountsError(true);
        }
    }, []);

    useEffect(() => {
        loadStatusCounts();
        const interval = window.setInterval(loadStatusCounts, 15000);
        const onFocus = () => loadStatusCounts();
        window.addEventListener('focus', onFocus);
        return () => {
            window.clearInterval(interval);
            window.removeEventListener('focus', onFocus);
        };
    }, [loadStatusCounts]);

    return (
        <StatusCountsContext.Provider value={{ ...counts, countsError, loadStatusCounts }}>
            {children}
        </StatusCountsContext.Provider>
    );
};

export const useStatusCounts = () => useContext(StatusCountsContext);
export default StatusCountsContextComponent;
