import { useState, useEffect, useCallback, useRef } from 'react';

interface DashboardData {
  totalLeads: number;
  newLeads: number;
  convertedLeads: number;
  pendingLeads: number;
  averageScore: number;
  conversionRate: number;
  totalRevenue?: number;
  revenueGrowth?: number;
  avgResponseTime?: string;
  activeAgents?: number;
  leadsPerAgent?: number;
}

interface PipelineData {
  stage: string;
  count: number;
  value?: number;
  percentage?: number;
  trend?: 'up' | 'down' | 'stable';
}

interface FunnelData {
  stage: string;
  leads: number;
  conversion_rate?: number;
  drop_off_rate?: number;
  avg_duration?: string;
}

interface DropOffData {
  stage: string;
  drop_off_count?: number;
  drop_off_rate?: number;
  reasons?: Array<{
    reason: string;
    count: number;
    percentage: number;
  }>;
}

interface IPAnalytics {
  ip_address: string;
  count: number;
  location?: string;
  leads_count?: number;
  conversion_rate?: number;
  avg_score?: number;
  top_sources?: string[];
}

interface TrendData {
  date: string;
  value: number;
  stage?: string;
}

interface ScoreData {
  score_range: string;
  count: number;
  avg_score: number;
}

interface SourceScoreData {
  source: string;
  [key: string]: string | { count: number; avg_score: number };
}

interface Booking {
  id: string;
  customer_name: string;
  customer_email: string;
  service: string;
  start_time: string;
  status: string;
  amount: number;
  created_at: string;
}

interface DashboardCardConfig {
  card_id: string;
  title: string;
  data_source_url?: string;
  is_enabled?: boolean;
  empty_state_text?: string;
}

interface UseDashboardDataReturn {
  // Data
  metrics: DashboardData;
  pipelineData: PipelineData[];
  funnelData: FunnelData[];
  dropOffData: DropOffData[];
  ipAnalytics: IPAnalytics[];
  pipelineTrends: TrendData[];
  scoreData: ScoreData[];
  sourceScoreData: SourceScoreData[];
  recentBookings: Booking[]; // Added
  dashboardCards: DashboardCardConfig[];
  adminSetupCards: DashboardCardConfig[];

  // Loading states
  loading: boolean;
  metricsLoading: boolean;
  chartsLoading: boolean;
  dashboardConfigLoading: boolean;

  // Error states
  error: string | null;
  metricsError: string | null;
  chartsError: string | null;
  dashboardConfigError: string | null;

  // Actions
  refetch: () => void;
  refetchMetrics: () => void;
  refetchCharts: () => void;
  isCardEnabled: (cardId: string) => boolean;
}

// API Configuration - Use environment variables
const API_BASE = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
console.warn('🔧 API_BASE using:', API_BASE);

export const useDashboardData = (): UseDashboardDataReturn => {
  console.warn('🎯 useDashboardData hook initialized');

  // Data states
  const [metrics, setMetrics] = useState<DashboardData>({
    totalLeads: 0,
    newLeads: 0,
    convertedLeads: 0,
    pendingLeads: 0,
    averageScore: 0,
    conversionRate: 0,
    totalRevenue: 0,
    revenueGrowth: 0,
    avgResponseTime: 'N/A',
    activeAgents: 0,
    leadsPerAgent: 0,
  });

  const [pipelineData, setPipelineData] = useState<PipelineData[]>([]);
  const [funnelData, setFunnelData] = useState<FunnelData[]>([]);
  const [dropOffData, setDropOffData] = useState<DropOffData[]>([]);
  const [ipAnalytics, setIpAnalytics] = useState<IPAnalytics[]>([]);
  const [pipelineTrends, setPipelineTrends] = useState<TrendData[]>([]);
  const [scoreData, setScoreData] = useState<ScoreData[]>([]);
  const [sourceScoreData, setSourceScoreData] = useState<SourceScoreData[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]); // Added
  const [dashboardCards, setDashboardCards] = useState<DashboardCardConfig[]>([]);
  const [adminSetupCards, setAdminSetupCards] = useState<DashboardCardConfig[]>([]);
  const dashboardCardsRef = useRef<DashboardCardConfig[]>([]);

  // Loading states
  const [loading, setLoading] = useState(true);
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [chartsLoading, setChartsLoading] = useState(true);
  const [dashboardConfigLoading, setDashboardConfigLoading] = useState(true);

  // Error states
  const [error, setError] = useState<string | null>(null);
  const [metricsError, setMetricsError] = useState<string | null>(null);
  const [chartsError, setChartsError] = useState<string | null>(null);
  const [dashboardConfigError, setDashboardConfigError] = useState<string | null>(null);

  const fetchDashboardConfig = useCallback(async () => {
    try {
      setDashboardConfigLoading(true);
      setDashboardConfigError(null);
      const response = await fetch(`${API_BASE}/api/v1/dashboard-config/default`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const payload = await response.json();
      const cards: DashboardCardConfig[] = payload?.config?.cards || [];
      const setupCards: DashboardCardConfig[] = payload?.config?.admin_setup_cards || [];
      setDashboardCards(cards);
      dashboardCardsRef.current = cards;
      setAdminSetupCards(setupCards);
    } catch (err) {
      console.error('Error fetching dashboard config:', err);
      setDashboardConfigError(err instanceof Error ? err.message : 'Failed to fetch dashboard config');
      // Safe fallback: keep existing dashboards functional if config endpoint fails.
      setDashboardCards([
        { card_id: 'lead_volume', title: 'Lead Volume', is_enabled: true, data_source_url: '/api/v1/leads-integration/dashboard/trends' },
        { card_id: 'conversion_funnel', title: 'Conversion Funnel', is_enabled: true, data_source_url: '/api/v1/leads-integration/dashboard/funnel' },
      ]);
      dashboardCardsRef.current = [
        { card_id: 'lead_volume', title: 'Lead Volume', is_enabled: true, data_source_url: '/api/v1/leads-integration/dashboard/trends' },
        { card_id: 'conversion_funnel', title: 'Conversion Funnel', is_enabled: true, data_source_url: '/api/v1/leads-integration/dashboard/funnel' },
      ];
      setAdminSetupCards([]);
    } finally {
      setDashboardConfigLoading(false);
    }
  }, []);

  const isCardEnabled = useCallback((cardId: string): boolean => {
    const cards = dashboardCardsRef.current;
    if (cards.length === 0) return true;
    return cards.some((card) => card.card_id === cardId && card.is_enabled !== false && Boolean(card.data_source_url));
  }, []);

  // Fetch metrics data
  const fetchMetrics = useCallback(async () => {
    try {
      setMetricsLoading(true);
      setMetricsError(null);

      const url = `${API_BASE}/api/v1/leads-integration/dashboard/kpis`;
      console.warn('🔗 Calling KPIs API:', url);
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.warn('📊 Dashboard KPIs API Response:', data);

      const metricsData = {
        totalLeads: data.total_leads || 0,
        newLeads: data.new_leads || 0,
        convertedLeads: data.converted || data.converted_leads || 0,
        pendingLeads: data.pending || data.pending_leads || 0,
        averageScore: data.avg_score || 0,
        conversionRate: data.conversion_rate || 0,
        totalRevenue: data.total_revenue || 0,
        revenueGrowth: data.revenue_growth || 0,
        avgResponseTime: data.avg_response_time || 'N/A',
        activeAgents: data.active_agents || 0,
        leadsPerAgent: data.leads_per_agent || 0,
      };
      console.warn('📊 Setting metrics state:', metricsData);
      setMetrics(metricsData);
      console.warn('📊 Metrics state set successfully');
    } catch (err) {
      console.error('Error fetching metrics:', err);
      setMetricsError(err instanceof Error ? err.message : 'Failed to fetch metrics');
    } finally {
      setMetricsLoading(false);
    }
  }, []);

  // Fetch charts data
  const fetchCharts = useCallback(async () => {
    try {
      setChartsLoading(true);
      setChartsError(null);

      const shouldLoadLeadVolume = isCardEnabled('lead_volume');
      const shouldLoadFunnel = isCardEnabled('conversion_funnel');
      const shouldLoadIpAnalytics = isCardEnabled('ip_analytics');
      const shouldLoadScoreCards = isCardEnabled('leads_by_score') || isCardEnabled('lead_score_distribution');

      const requests: Array<{ key: string; url: string; enabled: boolean }> = [
        { key: 'pipeline', url: `${API_BASE}/api/v1/leads-integration/dashboard/pipeline`, enabled: shouldLoadFunnel },
        { key: 'funnel', url: `${API_BASE}/api/v1/leads-integration/dashboard/funnel`, enabled: shouldLoadFunnel },
        { key: 'dropoff', url: `${API_BASE}/api/v1/leads-integration/dashboard/drop-off`, enabled: shouldLoadFunnel },
        { key: 'ip', url: `${API_BASE}/api/v1/leads-integration/dashboard/ip-analytics`, enabled: shouldLoadIpAnalytics },
        { key: 'trends', url: `${API_BASE}/api/v1/leads-integration/dashboard/trends`, enabled: shouldLoadLeadVolume },
        { key: 'score', url: `${API_BASE}/api/v1/leads-integration/dashboard/leads-by-score`, enabled: shouldLoadScoreCards },
        { key: 'sourceScore', url: `${API_BASE}/api/v1/leads-integration/dashboard/leads-by-source-score`, enabled: shouldLoadScoreCards },
        { key: 'bookings', url: `${API_BASE}/api/v1/calendly/all?limit=5`, enabled: true },
      ];
      const activeRequests = requests.filter((request) => request.enabled);
      console.warn('🔗 Calling Charts APIs:', activeRequests.map((request) => request.url));
      const responses = await Promise.all(activeRequests.map((request) => fetch(request.url)));
      const responseMap = new Map(activeRequests.map((request, index) => [request.key, responses[index]]));

      // Process pipeline data
      const pipelineResponse = responseMap.get('pipeline');
      if (pipelineResponse?.ok) {
        const pipelineData = await pipelineResponse.json();
        console.warn('📈 Pipeline API Response:', pipelineData);
        setPipelineData(pipelineData || []);
        console.warn('📈 Pipeline data set successfully');
      } else {
        setPipelineData([]);
      }

      // Process funnel data
      const funnelResponse = responseMap.get('funnel');
      if (funnelResponse?.ok) {
        const funnelData = await funnelResponse.json();
        console.warn('🔄 Funnel API Response:', funnelData);
        console.warn('🔄 Funnel data structure:', funnelData.map((item: FunnelData) => ({ stage: item.stage, leads: item.leads })));
        setFunnelData(funnelData || []);
        console.warn('🔄 Funnel data set successfully');
      } else if (funnelResponse) {
        console.error('🔄 Funnel API failed:', funnelResponse.status, funnelResponse.statusText);
        setFunnelData([]);
      } else {
        setFunnelData([]);
      }

      // Process drop-off data
      const dropOffResponse = responseMap.get('dropoff');
      if (dropOffResponse?.ok) {
        const dropOffData = await dropOffResponse.json();
        console.warn('📉 Drop-off API Response:', dropOffData);
        setDropOffData(dropOffData || []);
      } else {
        setDropOffData([]);
      }

      // Process IP analytics
      const ipResponse = responseMap.get('ip');
      if (ipResponse?.ok) {
        const ipData = await ipResponse.json();
        console.warn('🌐 IP Analytics API Response:', ipData);
        setIpAnalytics(ipData || []);
      } else {
        setIpAnalytics([]);
      }

      // Process trends data
      const trendsResponse = responseMap.get('trends');
      if (trendsResponse?.ok) {
        const trendsData = await trendsResponse.json();
        console.warn('📊 Trends API Response:', trendsData);
        setPipelineTrends(trendsData || []);
      } else {
        setPipelineTrends([]);
      }

      // Process score data
      const scoreResponse = responseMap.get('score');
      if (scoreResponse?.ok) {
        const scoreData = await scoreResponse.json();
        console.warn('📊 Score API Response:', scoreData);
        setScoreData(scoreData || []);
      } else {
        setScoreData([]);
      }

      // Process source-score data
      const sourceScoreResponse = responseMap.get('sourceScore');
      if (sourceScoreResponse?.ok) {
        const sourceScoreData = await sourceScoreResponse.json();
        console.warn('📊 Source-Score API Response:', sourceScoreData);
        setSourceScoreData(sourceScoreData || []);
      } else {
        setSourceScoreData([]);
      }

      // Process recent bookings
      const bookingsResponse = responseMap.get('bookings');
      if (bookingsResponse?.ok) {
        const bookingsData = await bookingsResponse.json();
        console.warn('📅 Bookings API Response:', bookingsData);
        if (bookingsData.success && bookingsData.bookings) {
          setRecentBookings(bookingsData.bookings);
        }
      }

    } catch (err) {
      console.error('Error fetching charts:', err);
      setChartsError(err instanceof Error ? err.message : 'Failed to fetch charts data');
    } finally {
      setChartsLoading(false);
    }
  }, [isCardEnabled]);

  // Fetch all data
  const fetchAllData = useCallback(async () => {
    console.warn('🎯 fetchAllData called');
    try {
      setLoading(true);
      setError(null);

      console.warn('🎯 Fetching dashboard config before metrics/charts');
      await fetchDashboardConfig();
      console.warn('🎯 Calling fetchMetrics and fetchCharts in parallel');
      await Promise.all([
        fetchMetrics(),
        fetchCharts(),
      ]);
      console.warn('🎯 fetchAllData completed successfully');
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  }, [fetchDashboardConfig, fetchMetrics, fetchCharts]);

  // Refetch functions
  const refetch = useCallback(() => {
    fetchAllData();
  }, [fetchAllData]);

  const refetchMetrics = useCallback(() => {
    fetchMetrics();
  }, [fetchMetrics]);

  const refetchCharts = useCallback(() => {
    fetchCharts();
  }, [fetchCharts]);

  // Initial data fetch
  useEffect(() => {
    console.warn('🎯 useDashboardData useEffect triggered - calling fetchAllData');
    fetchAllData();
  }, [fetchAllData]);

  // Auto-refresh so latest chatbot bookings appear on dashboard during active sessions
  useEffect(() => {
    const refreshInterval = setInterval(() => {
      fetchAllData();
    }, 20000);

    return () => clearInterval(refreshInterval);
  }, [fetchAllData]);

  return {
    // Data
    metrics,
    pipelineData,
    funnelData,
    dropOffData,
    ipAnalytics,
    pipelineTrends,
    scoreData,
    sourceScoreData,
    recentBookings, // Added
    dashboardCards,
    adminSetupCards,

    // Loading states
    loading,
    metricsLoading,
    chartsLoading,
    dashboardConfigLoading,

    // Error states
    error,
    metricsError,
    chartsError,
    dashboardConfigError,

    // Actions
    refetch,
    refetchMetrics,
    refetchCharts,
    isCardEnabled,
  };
};
