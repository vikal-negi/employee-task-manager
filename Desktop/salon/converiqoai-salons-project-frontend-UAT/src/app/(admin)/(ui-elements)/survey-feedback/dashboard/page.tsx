"use client";

import React, { useState, useEffect, useCallback } from "react";
import { 
  LayoutGrid, 
  TrendingUp, 
  Users, 
  FileText,
  ArrowUp,
  PieChart
} from "lucide-react";
import { getAllSurveyFeedback } from "@/utils/api";
import { useTenant } from "@/context/TenantContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { salonSurveyResponses, salonPulseHighlights } from "@/data/salonSurveySamples";

interface FeedbackData {
  feedback_id: string;
  email: string;
  rating: number;
  comment: string;
  submitted_date: string;
}

interface AnalyticsData {
  totalResponses: number;
  avgRating: number;
  npsScore: number;
  csatScore: number;
  sentimentBreakdown: {
    positive: number;
    neutral: number;
    negative: number;
  };
  trendData: Array<{ date: string; responses: number; avgRating: number }>;
  ratingDistribution: Array<{ rating: number; count: number }>;
}

const DashboardPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredSlice, setHoveredSlice] = useState<number | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [clickedDataPoint, setClickedDataPoint] = useState<number | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const tenant = useTenant();

  // Hydration guard
  useEffect(() => {
    setHydrated(true);
  }, []);

  const calculateAnalytics = (data: FeedbackData[]): AnalyticsData => {
    if (data.length === 0) {
      return {
        totalResponses: 0,
        avgRating: 0,
        npsScore: 0,
        csatScore: 0,
        sentimentBreakdown: { positive: 0, neutral: 0, negative: 0 },
        trendData: [],
        ratingDistribution: [],
      };
    }

    // Calculate average rating
    const avgRating = data.reduce((sum, item) => sum + item.rating, 0) / data.length;

    // Calculate NPS Score (ratings 9-10 are promoters, 7-8 are passives, 0-6 are detractors)
    const promoters = data.filter(item => item.rating >= 9).length;
    const detractors = data.filter(item => item.rating <= 6).length;
    const npsScore = ((promoters - detractors) / data.length) * 100;

    // Calculate CSAT (percentage of ratings 4-5 out of 5, scaled from 10)
    const satisfied = data.filter(item => item.rating >= 8).length;
    const csatScore = (satisfied / data.length) * 100;

    // Sentiment breakdown based on rating
    const positive = data.filter(item => item.rating >= 8).length;
    const neutral = data.filter(item => item.rating >= 5 && item.rating < 8).length;
    const negative = data.filter(item => item.rating < 5).length;

    // Trend data (group by date)
    const trendMap = new Map<string, { total: number; sum: number }>();
    data.forEach(item => {
      const date = new Date(item.submitted_date).toISOString().split('T')[0];
      const existing = trendMap.get(date) || { total: 0, sum: 0 };
      trendMap.set(date, {
        total: existing.total + 1,
        sum: existing.sum + item.rating,
      });
    });

    const trendData = Array.from(trendMap.entries())
      .map(([date, { total, sum }]) => ({
        date,
        responses: total,
        avgRating: Number((sum / total).toFixed(1)),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    // Rating distribution
    const ratingMap = new Map<number, number>();
    data.forEach(item => {
      const rating = Math.floor(item.rating);
      ratingMap.set(rating, (ratingMap.get(rating) || 0) + 1);
    });

    const ratingDistribution = Array.from(ratingMap.entries())
      .map(([rating, count]) => ({ rating, count }))
      .sort((a, b) => a.rating - b.rating);

    return {
      totalResponses: data.length,
      avgRating: Number(avgRating.toFixed(1)),
      npsScore: Number(npsScore.toFixed(1)),
      csatScore: Number(csatScore.toFixed(1)),
      sentimentBreakdown: { positive, neutral, negative },
      trendData,
      ratingDistribution,
    };
  };

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      console.log('📊 Fetching dashboard data...');
      const response = await getAllSurveyFeedback();
      console.log('📊 Dashboard data received:', response);
      
      const data = response.feedbacks && response.feedbacks.length > 0
        ? response.feedbacks
        : salonSurveyResponses;
      
      // Calculate analytics
      const analyticsData = calculateAnalytics(data);
      setAnalytics(analyticsData);
      setError(null);
    } catch (err: unknown) {
      console.error('Error fetching dashboard data:', err);
      setAnalytics(calculateAnalytics(salonSurveyResponses));
      setError(err instanceof Error ? `${err.message} — showing salon insights sample` : 'Failed to load dashboard data — showing salon insights sample');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Detect dark mode
  useEffect(() => {
    if (!hydrated) return;
    
    const checkDarkMode = () => {
      const darkMode = document.documentElement.classList.contains('dark');
      setIsDarkMode(darkMode);
    };
    
    checkDarkMode();
    
    // Observer for dark mode changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, [hydrated]);

  const kpiData = analytics ? [
    {
      title: "Total Responses",
      value: analytics.totalResponses.toString(),
      change: "+" + Math.floor(analytics.totalResponses * 0.1),
      changeType: "positive" as const,
      icon: LayoutGrid,
      color: "gold",
      bgColor: "bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20",
      iconColor: "text-[#D4AF37] dark:text-[#F5E6BE]",
    },
    {
      title: "Avg Rating",
      value: analytics.avgRating.toFixed(1),
      change: "+0.3",
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "green",
      bgColor: "bg-green-100 dark:bg-green-900/20",
      iconColor: "text-green-600 dark:text-green-400",
    },
    {
      title: "NPS Score",
      value: analytics.npsScore.toFixed(0) + "%",
      change: "+5%",
      changeType: "positive" as const,
      icon: Users,
      color: "purple",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
      iconColor: "text-purple-600 dark:text-purple-400",
    },
    {
      title: "CSAT Score",
      value: analytics.csatScore.toFixed(0) + "%",
      change: "+3%",
      changeType: "positive" as const,
      icon: FileText,
      color: "orange",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
      iconColor: "text-orange-600 dark:text-orange-400",
    },
  ] : [];

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
            Loading interface…
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-white dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 font-sans">
      {/* Page Wrapper - Enterprise spacing */}
      <div className="px-6 md:px-10 py-6 md:py-10 space-y-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <DashboardHeader
            title="Survey Dashboard"
            subtitle={`Welcome to ${tenant.tenant.name} Intelligent Dashboard - Overview of your survey performance and key metrics`}
            icon={PieChart}
            variant="hero"
            size="lg"
            breadcrumbs={[
              { label: 'Home', href: '/Home' },
              { label: 'Survey & Feedback', href: '/survey-feedback' },
              { label: 'Dashboard' }
            ]}
          />
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-amber-300/50 bg-amber-50/60 px-5 py-4 text-sm text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={fetchDashboardData} className="text-xs font-semibold underline underline-offset-4">Retry sync</button>
          </div>
        )}

        {/* KPI Cards - Enterprise design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => {
            const IconComponent = kpi.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 md:p-8 space-y-4"
                role="region"
                aria-label={`${kpi.title} metric card`}
              >
                <div className="flex items-start justify-between">
                  <div className={`${kpi.bgColor} p-3 rounded-lg`}>
                    <IconComponent 
                      className={`h-6 w-6 ${kpi.iconColor}`}
                      aria-hidden="true"
                    />
                  </div>
                  
                  <div className={`flex items-center gap-1 ${kpi.iconColor}`}>
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      {kpi.change}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {kpi.value}
                  </h3>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {kpi.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {salonPulseHighlights.map((highlight) => (
            <div key={highlight.id} className="rounded-2xl border border-indigo-200/60 dark:border-indigo-500/40 bg-gradient-to-br from-white via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950/50 p-5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white">{highlight.salon}</h4>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">{highlight.metric}</span>
              </div>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{highlight.detail}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{highlight.trend}</span>
                <span className="text-indigo-600 dark:text-indigo-300 font-semibold">{highlight.focusService}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Response Trend Chart - Full width */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 md:p-8">
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-6">
              Response Trend Over Time
            </h3>
            {analytics && analytics.trendData.length > 0 ? (
              (() => {
                const data = analytics.trendData;
                const W = 850;
                const H = 380;
                const PAD_L = 60;
                const PAD_R = 40;
                const PAD_T = 20;
                const PAD_B = 50;
                const innerW = W - PAD_L - PAD_R;
                const innerH = H - PAD_T - PAD_B;

                const maxResp = Math.max(...data.map(d => d.responses), 1);
                const maxRating = Math.max(...data.map(d => d.avgRating), 10);
                const minRating = Math.min(...data.map(d => d.avgRating), 0);
                const x = (i: number) => data.length === 1 ? PAD_L + innerW / 2 : PAD_L + (innerW * i) / (data.length - 1);
                const yResp = (v: number) => PAD_T + innerH - (v / maxResp) * innerH;
                const yRate = (v: number) => {
                  const range = maxRating - minRating || 1;
                  return PAD_T + innerH - ((v - minRating) / range) * innerH;
                };

                const areaPath = data.length === 1
                  ? `M ${x(0) - 30} ${yResp(data[0].responses)} L ${x(0) + 30} ${yResp(data[0].responses)} L ${x(0) + 30} ${PAD_T + innerH} L ${x(0) - 30} ${PAD_T + innerH} Z`
                  : data
                    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${yResp(d.responses)}`)
                    .join(' ')
                    + ` L ${PAD_L + innerW} ${PAD_T + innerH} L ${PAD_L} ${PAD_T + innerH} Z`;

                const linePath = data.length === 1
                  ? `M ${x(0) - 30} ${yRate(data[0].avgRating)} L ${x(0) + 30} ${yRate(data[0].avgRating)}`
                  : data
                    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${yRate(d.avgRating)}`)
                    .join(' ');

                const ticks = 4;
                const gridY = Array.from({ length: ticks + 1 }, (_, i) => i / ticks);

                return (
                  <div className="w-full flex justify-center overflow-x-auto">
                    <svg 
                      width={W} 
                      height={H} 
                      className="min-w-full"
                      onClick={(e) => {
                        if (e.target === e.currentTarget) {
                          setClickedDataPoint(null);
                        }
                      }}
                      style={{ cursor: 'default' }}
                      aria-label="Response trend chart"
                      role="img"
                    >
                      <defs>
                        <linearGradient id="respFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.06" />
                        </linearGradient>
                        <linearGradient id="respStroke" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#F5E6BE" />
                          <stop offset="100%" stopColor="#D4AF37" />
                        </linearGradient>
                      </defs>
                      {/* Vertical line indicator on click */}
                      {clickedDataPoint !== null && data[clickedDataPoint] && (
                        <g>
                          <line
                            x1={x(clickedDataPoint)}
                            x2={x(clickedDataPoint)}
                            y1={PAD_T}
                            y2={PAD_T + innerH}
                            stroke="#64748b"
                            strokeWidth="2"
                            strokeDasharray="6 4"
                            opacity="0.6"
                          />
                          <g>
                            <rect
                              x={x(clickedDataPoint) - 40}
                              y={yResp(data[clickedDataPoint].responses) - 45}
                              width="80"
                              height="32"
                              fill="#D4AF37"
                              rx="6"
                              opacity="0.95"
                            />
                            <text
                              x={x(clickedDataPoint)}
                              y={yResp(data[clickedDataPoint].responses) - 25}
                              textAnchor="middle"
                              fill="white"
                              fontSize="13"
                              fontWeight="600"
                            >
                              {data[clickedDataPoint].responses} resp
                            </text>
                          </g>
                          <g>
                            <rect
                              x={x(clickedDataPoint) + 50}
                              y={yRate(data[clickedDataPoint].avgRating) - 25}
                              width="70"
                              height="32"
                              fill="#16a34a"
                              rx="6"
                              opacity="0.95"
                            />
                            <text
                              x={x(clickedDataPoint) + 85}
                              y={yRate(data[clickedDataPoint].avgRating) - 8}
                              textAnchor="middle"
                              fill="white"
                              fontSize="13"
                              fontWeight="600"
                            >
                              {data[clickedDataPoint].avgRating.toFixed(1)} ⭐
                            </text>
                          </g>
                          <g>
                            <rect
                              x={x(clickedDataPoint) - 70}
                              y={PAD_T + innerH + 50}
                              width="140"
                              height="28"
                              fill="#334155"
                              rx="6"
                              opacity="0.95"
                            />
                            <text
                              x={x(clickedDataPoint)}
                              y={PAD_T + innerH + 68}
                              textAnchor="middle"
                              fill="white"
                              fontSize="13"
                              fontWeight="600"
                            >
                              {data[clickedDataPoint].date}
                            </text>
                          </g>
                        </g>
                      )}
                      {/* grid */}
                      {gridY.map((t, i) => (
                        <g key={i}>
                          <line 
                            x1={PAD_L} 
                            x2={PAD_L + innerW} 
                            y1={PAD_T + innerH - t * innerH} 
                            y2={PAD_T + innerH - t * innerH} 
                            stroke="#475569" 
                            strokeDasharray="4 4" 
                          />
                          <text 
                            x={PAD_L - 12} 
                            y={PAD_T + innerH - t * innerH} 
                            textAnchor="end" 
                            dominantBaseline="central" 
                            fill="#94a3b8" 
                            fontSize="12" 
                            fontWeight="500"
                          >
                            {Math.round(maxResp * t)}
                          </text>
                        </g>
                      ))}
                      {/* x labels */}
                      {data.map((d, i) => (
                        <text 
                          key={`x-${i}`} 
                          x={x(i)} 
                          y={PAD_T + innerH + 24} 
                          textAnchor="middle" 
                          fill="#94a3b8" 
                          fontSize="12" 
                          fontWeight="500"
                        >
                          {d.date}
                        </text>
                      ))}
                      {/* responses area + stroke */}
                      <path d={areaPath} fill="url(#respFill)" />
                      <path 
                        d={data.map((d,i)=>`${i===0?'M':'L'} ${x(i)} ${yResp(d.responses)}`).join(' ')} 
                        stroke="url(#respStroke)" 
                        strokeWidth={3} 
                        fill="none" 
                      />
                      {/* avg rating line */}
                      <path d={linePath} stroke="#22c55e" strokeWidth={2.5} fill="none" />
                      {/* points with hover and click effects */}
                      {data.map((d, i) => (
                        <g key={`pt-${i}`}>
                          <circle 
                            cx={x(i)} 
                            cy={yResp(d.responses)} 
                            r={hoveredPoint === i || clickedDataPoint === i ? 8 : 4} 
                            fill="#D4AF37"
                            onMouseEnter={() => setHoveredPoint(i)}
                            onMouseLeave={() => setHoveredPoint(null)}
                            onClick={(e) => {
                              e.stopPropagation();
                              setClickedDataPoint(clickedDataPoint === i ? null : i);
                            }}
                            style={{ 
                              cursor: 'pointer',
                              transition: 'all 0.2s ease-in-out',
                              filter: hoveredPoint === i || clickedDataPoint === i ? 'drop-shadow(0 4px 8px rgba(37, 99, 235, 0.4))' : 'none'
                            }}
                            aria-label={`Data point ${i + 1}: ${d.responses} responses on ${d.date}`}
                          />
                          <circle 
                            cx={x(i)} 
                            cy={yRate(d.avgRating)} 
                            r={hoveredPoint === i || clickedDataPoint === i ? 8 : 4} 
                            fill="#22c55e"
                            onMouseEnter={() => setHoveredPoint(i)}
                            onMouseLeave={() => setHoveredPoint(null)}
                            onClick={(e) => {
                              e.stopPropagation();
                              setClickedDataPoint(clickedDataPoint === i ? null : i);
                            }}
                            style={{ 
                              cursor: 'pointer',
                              transition: 'all 0.2s ease-in-out',
                              filter: hoveredPoint === i || clickedDataPoint === i ? 'drop-shadow(0 4px 8px rgba(34, 197, 94, 0.4))' : 'none'
                            }}
                            aria-label={`Data point ${i + 1}: ${d.avgRating} average rating on ${d.date}`}
                          />
                        </g>
                      ))}
                      {/* right axis labels for rating */}
                      {gridY.map((t, i) => (
                        <text 
                          key={`ry-${i}`} 
                          x={PAD_L + innerW + 10} 
                          y={PAD_T + innerH - t * innerH} 
                          fill="#94a3b8" 
                          fontSize="12" 
                          fontWeight="500"
                        >
                          {(minRating + (maxRating - minRating) * t).toFixed(1)}
                        </text>
                      ))}
                    </svg>
                  </div>
                );
              })()
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">No trend data available</p>
              </div>
            )}
          </div>

          {/* Sentiment Distribution (Donut) */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 md:p-8">
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-6">
              Sentiment Distribution
            </h3>
            {analytics ? (
              <div className="flex items-center justify-center">
                <div className="flex items-center justify-center">
                  {(() => {
                    const r = 120;
                    const innerR = r * 0.55;
                    const cx = r + 70;
                    const cy = r + 70;
                    const width = cx * 2;
                    const height = cy * 2;
                    const parts = [
                      { label: 'Positive', value: analytics.sentimentBreakdown.positive, color: '#10b981', gradient: ['#10b981', '#059669'] },
                      { label: 'Neutral', value: analytics.sentimentBreakdown.neutral, color: '#6b7280', gradient: ['#6b7280', '#4b5563'] },
                      { label: 'Negative', value: analytics.sentimentBreakdown.negative, color: '#ef4444', gradient: ['#ef4444', '#dc2626'] },
                    ];
                    const total = parts.reduce((s, p) => s + p.value, 0);
                    const toRad = (deg: number) => (deg * Math.PI) / 180;
                    const point = (angle: number, radius: number) => ({
                      x: cx + radius * Math.cos(toRad(angle)),
                      y: cy + radius * Math.sin(toRad(angle)),
                    });
                    const largeArc = (a1: number, a2: number) => (Math.abs(a2 - a1) % 360) > 180 ? 1 : 0;

                    let start = -90;
                    const slices = parts.map((p, i) => {
                      const angle = total ? (p.value / total) * 360 : 0;
                      const end = start + angle;
                      const mid = (start + end) / 2;
                      const p1Outer = point(start, r);
                      const p2Outer = point(end, r);
                      const p1Inner = point(start, innerR);
                      const p2Inner = point(end, innerR);
                      
                      const lineStartRadius = r + 17;
                      const lineStartPos = point(mid, lineStartRadius);
                      const labelRadius = r + 85;
                      const labelPos = point(mid, labelRadius);
                      const lineEndRadius = labelRadius - 17;
                      const lineEndPos = point(mid, lineEndRadius);
                      
                      const valueRadius = (r + innerR) / 2;
                      const valuePos = point(mid, valueRadius);
                      
                      const pathDonut = `M ${p1Outer.x} ${p1Outer.y} A ${r} ${r} 0 ${largeArc(start, end)} 1 ${p2Outer.x} ${p2Outer.y} L ${p2Inner.x} ${p2Inner.y} A ${innerR} ${innerR} 0 ${largeArc(end, start)} 0 ${p1Inner.x} ${p1Inner.y} Z`;
                      start = end;
                      return { ...p, pathDonut, pct: total ? Math.round((p.value / total) * 100) : 0, idx: i, mid, labelPos, lineStartPos, lineEndPos, valuePos };
                    });

                    return (
                      <svg width={width} height={height} viewBox={`-50 -50 ${width + 100} ${height + 100}`} className="drop-shadow-lg" aria-label="Sentiment distribution donut chart">
                        <defs>
                          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
                            <feOffset dx="0" dy="4" result="offsetblur"/>
                            <feComponentTransfer>
                              <feFuncA type="linear" slope="0.2"/>
                            </feComponentTransfer>
                            <feMerge>
                              <feMergeNode/>
                              <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                          </filter>
                          
                          {slices.map((s, i) => (
                            <linearGradient key={`gradient-${i}`} id={`gradient-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor={s.gradient[0]} />
                              <stop offset="100%" stopColor={s.gradient[1]} />
                            </linearGradient>
                          ))}
                          
                          {slices.map((s, i) => (
                            <linearGradient key={`gloss-${i}`} id={`gloss-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                              <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
                              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                            </linearGradient>
                          ))}
                        </defs>
                        
                        {slices.map((s, i) => (
                          <g 
                            key={`slice-${i}`} 
                            onMouseEnter={() => setHoveredSlice(i)}
                            onMouseLeave={() => setHoveredSlice(null)}
                            onClick={() => setHoveredSlice(i)}
                            style={{ 
                              cursor: 'pointer',
                              transform: hoveredSlice === i ? 'scale(1.08) translateZ(0)' : 'scale(1)',
                              transformOrigin: 'center',
                              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                              filter: hoveredSlice === i ? 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))' : 'none'
                            }}
                          >
                            <path 
                              d={s.pathDonut} 
                              fill={`url(#gradient-${i})`} 
                              filter="url(#shadow)"
                              opacity={hoveredSlice !== null && hoveredSlice !== i ? 0.35 : 1}
                              style={{ transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)' }}
                              aria-label={`${s.label}: ${s.pct}%`}
                            />
                            <path 
                              d={s.pathDonut} 
                              fill={`url(#gloss-${i})`}
                              opacity={hoveredSlice !== null && hoveredSlice !== i ? 0.35 : 1}
                              style={{ transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)' }}
                            />
                            
                            <text 
                              x={s.valuePos.x} 
                              y={s.valuePos.y} 
                              textAnchor="middle" 
                              dominantBaseline="central"
                              fill="white"
                              style={{ 
                                fontWeight: 800, 
                                fontSize: hoveredSlice === i ? 20 : 16,
                                letterSpacing: '-0.5px',
                                textShadow: hoveredSlice === i 
                                  ? '0 4px 12px rgba(0,0,0,0.7), 0 0 8px rgba(0,0,0,0.5)' 
                                  : '0 2px 8px rgba(0,0,0,0.5), 0 0 4px rgba(0,0,0,0.3)',
                                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                                transform: hoveredSlice === i ? 'scale(1.1)' : 'scale(1)'
                              }}
                            >
                              {s.pct}%
                            </text>
                          </g>
                        ))}
                        
                        {slices.map((s, i) => {
                          const angle = s.mid;
                          
                          let adjustX = 0;
                          let adjustY = 0;
                          let textAnchor: 'start' | 'middle' | 'end' = 'middle';
                          const labelOffsetY = -25;
                          
                          if (angle >= -90 && angle <= 30) {
                            adjustX = 32;
                            adjustY = -32;
                          } else if (angle > 30 && angle <= 90) {
                            adjustX = 38;
                            adjustY = 0;
                          } else if (angle > 90 && angle <= 150) {
                            adjustX = 32;
                            adjustY = 32;
                          } else if (angle > 150 || angle < -150) {
                            adjustX = -38;
                            adjustY = 0;
                            textAnchor = 'middle';
                          } else {
                            adjustX = -32;
                            adjustY = 32;
                          }
                          
                          const adjustedLabelPos = {
                            x: s.labelPos.x + adjustX,
                            y: s.labelPos.y + adjustY
                          };
                          
                          const labelTextPos = {
                            x: adjustedLabelPos.x,
                            y: adjustedLabelPos.y + labelOffsetY
                          };
                          
                          return (
                          <g key={`label-${i}`}>
                            <line
                              x1={s.lineStartPos.x}
                              y1={s.lineStartPos.y}
                              x2={adjustedLabelPos.x}
                              y2={adjustedLabelPos.y}
                              stroke={isDarkMode ? "#ffffff" : "#374151"}
                              strokeWidth="2"
                              opacity="0.6"
                              strokeDasharray="none"
                            />
                            <circle
                              cx={adjustedLabelPos.x}
                              cy={adjustedLabelPos.y}
                              r="4"
                              fill={isDarkMode ? "#ffffff" : "#374151"}
                              opacity="0.8"
                            />
                            <text
                              x={labelTextPos.x}
                              y={labelTextPos.y}
                              textAnchor={textAnchor}
                              dominantBaseline="central"
                              fill={isDarkMode ? "#ffffff" : "#1f2937"}
                              style={{
                                fontWeight: 600,
                                fontSize: 13,
                                letterSpacing: '0.2px',
                                fontFamily: 'system-ui, -apple-system, sans-serif'
                              }}
                            >
                              {s.label}
                            </text>
                          </g>
                        )})}
                        
                       <g>
                         <text 
                           x={cx} 
                           y={cy} 
                           textAnchor="middle" 
                           dominantBaseline="central" 
                           className="fill-gray-900 dark:fill-white" 
                           style={{ 
                             fontWeight: 800, 
                             fontSize: 32, 
                             letterSpacing: '-0.8px',
                             fontFamily: 'system-ui, -apple-system, sans-serif'
                           }}
                         >
                           {total}
                         </text>
                       </g>
                    </svg>
                  );
                  })()}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64">
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">No sentiment data available</p>
              </div>
            )}
          </div>
        </div>

        {/* Rating Distribution Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 md:p-8">
          <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-6">
            Rating Distribution
          </h3>
          {analytics && analytics.ratingDistribution.length > 0 ? (
            (() => {
              const data = analytics.ratingDistribution;
              const W = 1000;
              const H = 400;
              const PAD_L = 70;
              const PAD_R = 50;
              const PAD_T = 30;
              const PAD_B = 50;
              const innerW = W - PAD_L - PAD_R;
              const innerH = H - PAD_T - PAD_B;

              const maxCount = Math.max(...data.map(d => d.count), 1);
              
              const xScale = (rating: number) => PAD_L + (rating / 10) * innerW;
              const barWidth = innerW / 11 * 0.95;

              const yTicks = [0, 0.2, 0.4, 0.6, 0.8, 1];
              const xTicks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

              return (
                <div className="w-full flex justify-center overflow-x-auto">
                  <svg width={W} height={H} className="max-w-full" aria-label="Rating distribution bar chart" role="img">
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>

                    {yTicks.map((t, i) => (
                      <g key={`y-${i}`}>
                        <line 
                          x1={PAD_L} 
                          x2={PAD_L + innerW} 
                          y1={PAD_T + innerH - t * innerH} 
                          y2={PAD_T + innerH - t * innerH} 
                          stroke="#475569" 
                          strokeWidth="1.5"
                        />
                        <text 
                          x={PAD_L - 15} 
                          y={PAD_T + innerH - t * innerH} 
                          textAnchor="end" 
                          dominantBaseline="central" 
                          fill="#94a3b8"
                          fontSize="14"
                          fontWeight="600"
                        >
                          {t === 1 ? `${Math.round(maxCount)}` : `${Math.round(maxCount * t)}`}
                        </text>
                      </g>
                    ))}

                    {xTicks.map((t, i) => (
                      <text 
                        key={`x-${i}`}
                        x={xScale(t)} 
                        y={PAD_T + innerH + 25} 
                        textAnchor="middle" 
                        fill="#94a3b8"
                        fontSize="14"
                        fontWeight="600"
                      >
                        {t}
                      </text>
                    ))}

                    {data.map((d, i) => {
                      const barHeight = (d.count / maxCount) * innerH;
                      const barX = xScale(d.rating) - barWidth / 2;
                      const barY = PAD_T + innerH - barHeight;
                      const isHovered = hoveredBar === i;
                      
                      return (
                        <g key={`bar-${i}`}>
                          <rect 
                            x={barX}
                            y={barY}
                            width={barWidth}
                            height={barHeight}
                            fill="url(#barGradient)"
                            onMouseEnter={() => setHoveredBar(i)}
                            onMouseLeave={() => setHoveredBar(null)}
                            style={{
                              opacity: isHovered ? 1 : hoveredBar !== null ? 0.5 : 1,
                              cursor: 'pointer',
                              transition: 'all 0.3s ease-in-out',
                              filter: isHovered ? 'drop-shadow(0 8px 16px rgba(16, 185, 129, 0.4))' : 'none',
                              transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                              transformOrigin: 'bottom'
                            }}
                            aria-label={`Rating ${d.rating}: ${d.count} responses`}
                          />
                          {d.count > 0 && (
                            <text 
                              x={xScale(d.rating)} 
                              y={barY - 8} 
                              textAnchor="middle" 
                              fill="#94a3b8"
                              fontSize="14"
                              fontWeight="600"
                            >
                              {d.count}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <text 
                      x={PAD_L - 40} 
                      y={PAD_T + innerH / 2} 
                      textAnchor="middle" 
                      dominantBaseline="central" 
                      fill="#94a3b8"
                      fontSize="16"
                      fontWeight="700"
                      transform={`rotate(-90, ${PAD_L - 40}, ${PAD_T + innerH / 2})`}
                    >
                      Frequency
                    </text>

                    <text 
                      x={PAD_L + innerW / 2} 
                      y={PAD_T + innerH + 50} 
                      textAnchor="middle" 
                      fill="#94a3b8"
                      fontSize="16"
                      fontWeight="700"
                    >
                      Rating (0-10)
                    </text>
                  </svg>
                </div>
              );
            })()
          ) : (
            <div className="flex items-center justify-center h-64 w-full">
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">No rating data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
