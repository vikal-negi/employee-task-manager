export type ServiceRow = {
    id: string;
    name: string;
    description?: string;
    duration?: number;
    email?: string;
    role_id?: string;
    user_id?: string;
    role_name?: string;
    active?: boolean;
    counts: { total: number; today: number; confirmed: number; cancelled: number };
};

export type Role = {
    id: string;
    name: string;
    description?: string;
    role_name?: string;
};

export type AppointmentRow = {
    id: string;
    reference_id?: string;
    display_name?: string;
    source?: string;
    source_id?: string;
    service_name?: string;
    date: string;
    time: string;
    status: string;
    type?: string;
    customer_name?: string;
    customer_email?: string;
    lead_id?: string;
    redirect_url?: string;
    created_at?: string;
    updated_at?: string;
    user_name?: string;
    user_email?: string;
    reason?: string;
    booked_by?: string;
    source_name?: string;
    history?: Array<{
        action: string;
        timestamp: string;
        user: string;
        details?: string;
    }>;
};

export type Slot = {
    id: string;
    start_utc: string;
    end_utc: string;
    capacity: number;
    booked: number;
    service_id: string;
};
