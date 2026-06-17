"use client";

import React, { useState, useEffect, useCallback } from "react";
import { SurveyIcons } from "@/components/icons/SurveyIcons";
import { getAllSurveyFeedback, deleteSurveyFeedback } from "@/utils/api";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Table } from "lucide-react";
import { salonSurveyResponses } from "@/data/salonSurveySamples";

interface Response {
  feedback_id?: string;
  email: string;
  survey_id?: string;
  rating: number;
  comment: string;
  submitted_date: string;
  department?: string;
  service?: string;
  location?: string;
  visitType?: string;
  stylist?: string;
  loyaltyStage?: string;
}

const ResponsesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [scoreFilter, setScoreFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [locationFilter, setLocationFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [responses, setResponses] = useState<Response[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(null);
  const [visibleRows, setVisibleRows] = useState(10);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const salonLocations = Array.from(new Set(responses.map(r => r.location).filter(Boolean))) as string[];
  const salonServices = Array.from(new Set(responses.map(r => r.service).filter(Boolean))) as string[];

  const avgSalonScore = responses.length
    ? responses.reduce((sum, item) => sum + item.rating, 0) / responses.length
    : 0;
  const promoterCount = responses.filter(r => r.rating >= 9).length;
  const atRiskGuests = responses.filter(r => r.rating <= 6).length;
  const topService = responses.reduce((acc, item) => {
    if (!item.service) return acc;
    acc[item.service] = (acc[item.service] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const topServiceName = Object.keys(topService).length
    ? Object.entries(topService).sort((a, b) => b[1] - a[1])[0][0]
    : "Express Manicure";
  const topLocation = responses.reduce((acc, item) => {
    if (!item.location) return acc;
    acc[item.location] = (acc[item.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const heroLocation = Object.keys(topLocation).length
    ? Object.entries(topLocation).sort((a, b) => b[1] - a[1])[0][0]
    : "Bandra Flagship";

  const salonSnapshots = [
    {
      title: "Salon-wide CSAT",
      value: `${avgSalonScore.toFixed(1)}/10`,
      change: `${Math.round((promoterCount / Math.max(responses.length, 1)) * 100)}% promoters`,
      subtext: "Based on the latest guest journeys",
    },
    {
      title: "Hot Service Lane",
      value: topServiceName,
      change: "+18% attach on spa upsells",
      subtext: "Make it part of every color ritual recap",
    },
    {
      title: "At-risk Guests",
      value: atRiskGuests.toString(),
      change: "Trigger concierge rescue calls",
      subtext: `Focus on ${heroLocation}`
    },
  ];

  // Handle delete feedback
  const handleDelete = async (feedbackId: string) => {
    try {
      setDeleteLoading(feedbackId);
      console.log('🗑️ Deleting feedback:', feedbackId);
      await deleteSurveyFeedback(feedbackId);
      
      // Remove from local state after successful deletion
      setResponses(prev => prev.filter(r => r.feedback_id !== feedbackId));
      setDeleteConfirm(null);
      console.log('✅ Feedback deleted successfully');
    } catch (err) {
      console.error('❌ Error deleting feedback:', err);
      alert('Failed to delete feedback. Please try again.');
    } finally {
      setDeleteLoading(null);
    }
  };

  // Fetch data from API
  useEffect(() => {
    const fetchResponses = async () => {
      try {
        setLoading(true);
        console.log('📋 Fetching survey responses...');
        const response = await getAllSurveyFeedback();
        console.log('📋 Responses data received:', response);
        
        const data = response.feedbacks && response.feedbacks.length > 0
          ? response.feedbacks
          : salonSurveyResponses;
        console.log('📋 Processed data:', data);
        console.log('📋 Data length:', data.length);
        
        setResponses(data);
        setError(null);
      } catch (err: unknown) {
        console.error('Error fetching survey responses:', err);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setResponses(salonSurveyResponses);
        setError(`Failed to fetch responses: ${errorMessage}. Showing salon sample data.`);
      } finally {
        setLoading(false);
      }
    };

    fetchResponses();
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 9) return "text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400";
    if (score >= 7) return "text-[#D4AF37] bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE]";
    if (score >= 5) return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400";
    return "text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 9) return "NPS";
    if (score >= 7) return "CSAT";
    if (score >= 5) return "CES";
    return "CSAT";
  };

  const getDepartment = (response: Response) => {
    // If department field exists, use it
    if (response.department) {
      return response.department.charAt(0).toUpperCase() + response.department.slice(1);
    }
    
    // Check email patterns for department identification
    const email = response.email.toLowerCase();
    
    if (email.includes('employee') || email.includes('@employee') || 
        email.includes('staff') || email.includes('@staff') ||
        email.includes('hr') || email.includes('@hr') ||
        email.includes('admin') || email.includes('@admin')) {
      return 'Employee';
    }
    
    if (email.includes('customer') || email.includes('@customer') ||
        email.includes('client') || email.includes('@client')) {
      return 'Customer';
    }
    
    // Default to Customer if no clear indicators
    return 'Customer';
  };

  const getDepartmentColor = (department: string) => {
    switch (department.toLowerCase()) {
      case 'employee':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'customer':
        return 'bg-[#F5E6BE]/30 text-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE]';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const filteredResponses = responses.filter(response => {
    const department = getDepartment(response);
    const matchesSearch = response.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         response.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesScore = !scoreFilter || 
                        (scoreFilter === "high" && response.rating >= 8) ||
                        (scoreFilter === "medium" && response.rating >= 5 && response.rating < 8) ||
                        (scoreFilter === "low" && response.rating < 5);
    
    const matchesDate = !dateFilter || response.submitted_date >= dateFilter;
    const matchesLocation = !locationFilter || response.location === locationFilter;
    const matchesService = !serviceFilter || response.service === serviceFilter;
    
    return matchesSearch && matchesScore && matchesDate && matchesLocation && matchesService;
  });

  // Handle scroll events
  const handleScroll = useCallback(() => {
    if (scrollContainer) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      setShowScrollTop(scrollTop > 100);
      
      // Load more when near bottom
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        setVisibleRows(prev => Math.min(prev + 10, filteredResponses.length));
      }
    }
  }, [scrollContainer, filteredResponses.length]);

  // Scroll to top function
  const scrollToTop = useCallback(() => {
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, [scrollContainer]);

  // Load more function
  const loadMore = useCallback(() => {
    setVisibleRows(prev => Math.min(prev + 10, filteredResponses.length));
  }, [filteredResponses.length]);

  // Add scroll event listener
  useEffect(() => {
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, [scrollContainer, handleScroll]);

  // Reset visible rows when filters change
  useEffect(() => {
    setVisibleRows(10);
  }, [searchTerm, scoreFilter, dateFilter]);

  const displayedResponses = filteredResponses.slice(0, visibleRows);

  return (
    <>
      <style jsx>{`
        /* Custom Scrollbar Styles */
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 3px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 3px;
          transition: background 0.2s ease;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
        
        .dark .scrollbar-thin::-webkit-scrollbar-track {
          background: #374151;
        }
        
        .dark .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #6b7280;
        }
        
        .dark .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
        
        /* Smooth scrolling */
        .scrollbar-thin {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className={`space-y-8 ${deleteConfirm ? 'blur-sm' : ''}`}>
      {/* Dashboard Header */}
      <div className="mb-8">
        <DashboardHeader
          title="Survey Responses"
          subtitle="View and analyze survey responses from your audience"
          icon={Table}
          variant="hero"
          size="lg"
          breadcrumbs={[
            { label: 'Home', href: '/Home' },
            { label: 'Survey & Feedback', href: '/survey-feedback' },
            { label: 'Responses' }
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {salonSnapshots.map((snapshot, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/80 backdrop-blur px-5 py-4 shadow-sm">
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{snapshot.title}</p>
            <div className="mt-2 flex items-end justify-between">
              <span className="text-2xl font-semibold text-gray-900 dark:text-white">{snapshot.value}</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{snapshot.change}</span>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{snapshot.subtext}</p>
          </div>
        ))}
      </div>

      {/* Export Button */}
      <div className="flex justify-end mb-4">
        <button className="flex items-center space-x-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-lg transition-all ease-in-out">
          <SurveyIcons.DownloadIcon />
          <span>Export Data</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Filters & Search
          </h2>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <SurveyIcons.FilterIcon />
            <span>Filters</span>
            <SurveyIcons.ChevronDownIcon className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <SurveyIcons.SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search responses, departments..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] focus:border-transparent transition-all ease-in-out"
              />
            </div>
          </div>

          {/* Score Filter */}
          <div className="md:w-48">
            <select
              value={scoreFilter}
              onChange={(e) => setScoreFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] focus:border-transparent transition-all ease-in-out"
            >
              <option value="">All Scores</option>
              <option value="high">High (8-10)</option>
              <option value="medium">Medium (5-7)</option>
              <option value="low">Low (0-4)</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="md:w-48">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] focus:border-transparent transition-all ease-in-out"
            />
          </div>

          {/* Location Filter */}
          <div className="md:w-48">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] focus:border-transparent transition-all ease-in-out"
            >
              <option value="">All Studios</option>
              {salonLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          {/* Service Filter */}
          <div className="md:w-48">
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] focus:border-transparent transition-all ease-in-out"
            >
              <option value="">All Rituals</option>
              {salonServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Survey Type
                </label>
                <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option value="">All Types</option>
                  <option value="nps">NPS</option>
                  <option value="csat">CSAT</option>
                  <option value="ces">CES</option>
                  <option value="text">Text</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date Range
                </label>
                <div className="flex space-x-2">
                  <input
                    type="date"
                    className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <input
                    type="date"
                    className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Has Comments
                </label>
                <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option value="">All</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Responses ({filteredResponses.length})
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <span>Total: {responses.length}</span>
            <span>Filtered: {filteredResponses.length}</span>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading responses...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-lg"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Responses Table */}
      {!loading && !error && (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Table Header - Fixed */}
        <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 border-b border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Survey Responses
            </h3>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Showing {displayedResponses.length} of {filteredResponses.length} responses
              </span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Scrollable Table Container */}
        <div className="relative">
          <div 
            ref={setScrollContainer}
            className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800 hover:scrollbar-thumb-gray-400 dark:hover:scrollbar-thumb-gray-500"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#d1d5db #f3f4f6'
            }}
          >
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Comment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {displayedResponses.map((response, index) => (
                <tr key={response.feedback_id || index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20 flex items-center justify-center">
                          <span className="text-sm font-medium text-[#D4AF37] dark:text-[#F5E6BE]">
                            {response.email.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {response.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getDepartmentColor(getDepartment(response))}`}>
                      {getDepartment(response)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {response.location || '—'}
                    </div>
                    {response.loyaltyStage && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">{response.loyaltyStage} tier</p>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {response.service || '—'}
                    </div>
                    {response.visitType && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">{response.visitType}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getScoreColor(response.rating)}`}>
                      {response.rating} ({getScoreLabel(response.rating)})
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate">
                      {response.comment}
                    </div>
                    {response.stylist && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Stylist: {response.stylist}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <SurveyIcons.CalendarIcon className="w-4 h-4 mr-2" />
                      {response.submitted_date ? new Date(response.submitted_date).toISOString().split('T')[0] : 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setDeleteConfirm(response.feedback_id || '')}
                      disabled={deleteLoading === response.feedback_id}
                      className="inline-flex items-center px-3 py-1.5 border border-red-300 dark:border-red-700 shadow-sm text-sm font-medium rounded-md text-red-700 dark:text-red-400 bg-white dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {deleteLoading === response.feedback_id ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600 mr-2"></div>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          
          {/* Scroll Indicator */}
          {filteredResponses.length > 10 && (
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white dark:from-gray-800 to-transparent pointer-events-none"></div>
          )}
          
          {/* Scroll to Top Button */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="absolute bottom-4 right-4 w-10 h-10 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group z-10"
              aria-label="Scroll to top"
            >
              <SurveyIcons.ArrowUpIcon className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
            </button>
          )}
        </div>
        
        {/* Load More Button */}
        {visibleRows < filteredResponses.length && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button 
              onClick={loadMore}
              className="w-full py-2 px-4 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors duration-200"
            >
              Load More Responses ({filteredResponses.length - visibleRows} remaining)
            </button>
          </div>
        )}
        
        {filteredResponses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400">
              <SurveyIcons.UserIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium">No responses found</p>
              <p className="text-sm">Try adjusting your filters or search terms</p>
            </div>
          </div>
        )}
      </div>
      )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/20">
                  <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Delete Survey Response
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Are you sure you want to delete this survey response? This action cannot be undone.
                </p>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(deleteConfirm)}
                    disabled={deleteLoading === deleteConfirm}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {deleteLoading === deleteConfirm ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResponsesPage;
