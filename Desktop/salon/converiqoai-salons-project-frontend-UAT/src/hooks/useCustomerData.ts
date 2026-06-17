import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { RBAC_CONFIG } from '@/utils/config';

export interface AppointmentDetail {
    id: string;
    service_name: string;
    stylist_name?: string;
    user_name?: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:MM
    status: string;
    service_description?: string;
    location?: string;
}

export function useCustomerData() {
    const { user, getToken } = useAuth();
    const [appointments, setAppointments] = useState<AppointmentDetail[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const userId = user?.user_id;

        if (!userId) {
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                // setLoading(true); // Prevent flashing if already loaded? Keep for now but beware of loops.
                const token = getToken();
                const backendUrl = RBAC_CONFIG.BACKEND_URL || '';
                const url = `${backendUrl}/appointment/appointments/${userId}/details`;

                // console.log('[useCustomerData] Fetching:', url);

                const res = await fetch(url, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (res.ok) {
                    const data = await res.json();
                    setAppointments(data);
                } else {
                    console.error('[useCustomerData] Failed:', res.status, res.statusText);
                    setError(`Failed to load data (${res.status})`);
                }
            } catch (err) {
                console.error("[useCustomerData] Error fetching customer data", err);
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.user_id]);

    return { appointments, loading, error };
}
