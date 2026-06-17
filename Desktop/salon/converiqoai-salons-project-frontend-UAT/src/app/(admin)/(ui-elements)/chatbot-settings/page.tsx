'use client';

import { useState, useEffect } from 'react';
import {
    Save,
    Settings,
    MessageSquare,
    Menu,
    Plus,
    Trash2,
    GripVertical,
    RefreshCw,
    Eye,
    ToggleLeft,
    ToggleRight
} from 'lucide-react';

interface CTAButton {
    label: string;
    text: string;
    icon?: string;
    enabled: boolean;
    order: number;
    action_type: string;
}

interface MenuItem {
    label: string;
    text: string;
    icon?: string;
    enabled: boolean;
}

interface MenuSection {
    title: string;
    emoji: string;
    items: MenuItem[];
    order: number;
    enabled: boolean;
}

interface FooterLink {
    label: string;
    url: string;
}

interface ChatbotConfig {
    tenant_id: string;
    bot_name: string;
    bot_avatar?: string;
    welcome_message: string;
    cta_buttons: CTAButton[];
    menu_sections: MenuSection[];
    footer_links: FooterLink[];
    enable_voice: boolean;
    enable_booking: boolean;
    enable_feedback: boolean;
    updated_at?: string;
}

export default function ChatbotSettings() {
    const [config, setConfig] = useState<ChatbotConfig | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('general');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [isDefault, setIsDefault] = useState(true);

    // Fetch current config
    const fetchConfig = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/v1/chatbot-config/');
            if (response.ok) {
                const result = await response.json();
                if (result.success) {
                    setConfig(result.config);
                    setIsDefault(result.is_default || false);
                }
            } else {
                throw new Error('Failed to fetch config');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load config');
            console.error('Error fetching chatbot config:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConfig();
    }, []);

    const handleSave = async () => {
        if (!config) return;

        try {
            setSaving(true);
            setError(null);
            setSuccess(null);

            const response = await fetch('/api/v1/chatbot-config/', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(config),
            });

            if (!response.ok) throw new Error('Failed to save config');

            const result = await response.json();
            if (result.success) {
                setSuccess('Chatbot configuration saved successfully!');
                setIsDefault(false);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to save config');
        } finally {
            setSaving(false);
        }
    };

    const handleReset = async () => {
        if (!confirm('Are you sure you want to reset to default settings?')) return;

        try {
            setSaving(true);
            const response = await fetch('/api/v1/chatbot-config/reset', {
                method: 'POST',
            });

            if (!response.ok) throw new Error('Failed to reset config');

            const result = await response.json();
            if (result.success) {
                setConfig(result.config);
                setIsDefault(true);
                setSuccess('Chatbot configuration reset to defaults!');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to reset config');
        } finally {
            setSaving(false);
        }
    };

    const updateCTAButton = (index: number, updates: Partial<CTAButton>) => {
        if (!config) return;
        const newButtons = [...config.cta_buttons];
        newButtons[index] = { ...newButtons[index], ...updates };
        setConfig({ ...config, cta_buttons: newButtons });
    };

    const addCTAButton = () => {
        if (!config) return;
        const newButton: CTAButton = {
            label: 'New Button',
            text: 'New action',
            enabled: true,
            order: config.cta_buttons.length + 1,
            action_type: 'message'
        };
        setConfig({ ...config, cta_buttons: [...config.cta_buttons, newButton] });
    };

    const removeCTAButton = (index: number) => {
        if (!config) return;
        const newButtons = config.cta_buttons.filter((_, i) => i !== index);
        setConfig({ ...config, cta_buttons: newButtons });
    };

    const updateMenuSection = (sectionIndex: number, updates: Partial<MenuSection>) => {
        if (!config) return;
        const newSections = [...config.menu_sections];
        newSections[sectionIndex] = { ...newSections[sectionIndex], ...updates };
        setConfig({ ...config, menu_sections: newSections });
    };

    const updateMenuItem = (sectionIndex: number, itemIndex: number, updates: Partial<MenuItem>) => {
        if (!config) return;
        const newSections = [...config.menu_sections];
        const newItems = [...newSections[sectionIndex].items];
        newItems[itemIndex] = { ...newItems[itemIndex], ...updates };
        newSections[sectionIndex] = { ...newSections[sectionIndex], items: newItems };
        setConfig({ ...config, menu_sections: newSections });
    };

    const addMenuItem = (sectionIndex: number) => {
        if (!config) return;
        const newSections = [...config.menu_sections];
        newSections[sectionIndex].items.push({
            label: 'New Item',
            text: 'New action',
            enabled: true
        });
        setConfig({ ...config, menu_sections: newSections });
    };

    const removeMenuItem = (sectionIndex: number, itemIndex: number) => {
        if (!config) return;
        const newSections = [...config.menu_sections];
        newSections[sectionIndex].items = newSections[sectionIndex].items.filter((_, i) => i !== itemIndex);
        setConfig({ ...config, menu_sections: newSections });
    };

    const updateFooterLink = (index: number, updates: Partial<FooterLink>) => {
        if (!config) return;
        const newLinks = [...config.footer_links];
        newLinks[index] = { ...newLinks[index], ...updates };
        setConfig({ ...config, footer_links: newLinks });
    };

    const addFooterLink = () => {
        if (!config) return;
        setConfig({ ...config, footer_links: [...config.footer_links, { label: 'New Link', url: 'https://' }] });
    };

    const removeFooterLink = (index: number) => {
        if (!config) return;
        setConfig({ ...config, footer_links: config.footer_links.filter((_, i) => i !== index) });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            </div>
        );
    }

    if (!config) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">No Configuration Found</h2>
                    <p className="text-gray-600">Unable to load chatbot configuration.</p>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'general', label: 'General', icon: Settings },
        { id: 'ctas', label: 'CTA Buttons', icon: MessageSquare },
        { id: 'menu', label: 'Menu Sections', icon: Menu },
        { id: 'features', label: 'Features', icon: ToggleRight },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                            <MessageSquare className="h-8 w-8 text-amber-600" />
                            Chatbot Settings
                        </h1>
                        <p className="text-gray-600">
                            Configure your chatbot&apos;s CTAs, welcome message, and menu options
                            {isDefault && <span className="ml-2 text-amber-600 font-medium">(Using defaults)</span>}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleReset}
                            className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Reset to Defaults
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="flex items-center gap-2 bg-amber-600 text-white px-6 py-2 rounded-md hover:bg-amber-700 disabled:opacity-50 transition-colors font-medium"
                        >
                            <Save className="h-4 w-4" />
                            {saving ? 'Saving...' : 'Save Settings'}
                        </button>
                    </div>
                </div>

                {/* Status Messages */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                        {success}
                    </div>
                )}

                {/* Tab Navigation */}
                <div className="mb-6">
                    <nav className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm border">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab.id
                                            ? 'bg-amber-600 text-white'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                        }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Tab Content */}
                <div className="bg-white rounded-lg shadow-sm border p-6">
                    {activeTab === 'general' && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">General Settings</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Bot Name
                                    </label>
                                    <input
                                        type="text"
                                        value={config.bot_name}
                                        onChange={(e) => setConfig({ ...config, bot_name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="Virtual Assistant"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Bot Avatar URL
                                    </label>
                                    <input
                                        type="text"
                                        value={config.bot_avatar || ''}
                                        onChange={(e) => setConfig({ ...config, bot_avatar: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="https://example.com/avatar.png"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Welcome Message
                                    </label>
                                    <textarea
                                        value={config.welcome_message}
                                        onChange={(e) => setConfig({ ...config, welcome_message: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        rows={3}
                                        placeholder="Hi! How can I help you today?"
                                    />
                                </div>
                            </div>

                            {/* Footer Links */}
                            <div className="mt-8">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-medium text-gray-900">Footer Links</h3>
                                    <button
                                        onClick={addFooterLink}
                                        className="flex items-center gap-1 text-sm text-amber-600 hover:text-amber-700"
                                    >
                                        <Plus className="h-4 w-4" />
                                        Add Link
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {config.footer_links.map((link, index) => (
                                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                            <input
                                                type="text"
                                                value={link.label}
                                                onChange={(e) => updateFooterLink(index, { label: e.target.value })}
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                placeholder="Label"
                                            />
                                            <input
                                                type="text"
                                                value={link.url}
                                                onChange={(e) => updateFooterLink(index, { url: e.target.value })}
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                placeholder="URL"
                                            />
                                            <button
                                                onClick={() => removeFooterLink(index)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'ctas' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">CTA Buttons</h2>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Configure the quick action buttons shown in the chatbot
                                    </p>
                                </div>
                                <button
                                    onClick={addCTAButton}
                                    className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add Button
                                </button>
                            </div>

                            <div className="space-y-4">
                                {config.cta_buttons.map((button, index) => (
                                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border">
                                        <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />

                                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-xs text-gray-500 mb-1">Label</label>
                                                <input
                                                    type="text"
                                                    value={button.label}
                                                    onChange={(e) => updateCTAButton(index, { label: e.target.value })}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                    placeholder="Button Label"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs text-gray-500 mb-1">Message Text</label>
                                                <input
                                                    type="text"
                                                    value={button.text}
                                                    onChange={(e) => updateCTAButton(index, { text: e.target.value })}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                    placeholder="Message sent when clicked"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs text-gray-500 mb-1">Action Type</label>
                                                <select
                                                    value={button.action_type}
                                                    onChange={(e) => updateCTAButton(index, { action_type: e.target.value })}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                >
                                                    <option value="message">Message</option>
                                                    <option value="form">Open Form</option>
                                                    <option value="stylist">Show Stylists</option>
                                                    <option value="link">External Link</option>
                                                </select>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => updateCTAButton(index, { enabled: !button.enabled })}
                                            className={`p-2 rounded ${button.enabled ? 'text-green-600' : 'text-gray-400'}`}
                                        >
                                            {button.enabled ? <ToggleRight className="h-6 w-6" /> : <ToggleLeft className="h-6 w-6" />}
                                        </button>

                                        <button
                                            onClick={() => removeCTAButton(index)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'menu' && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Menu Sections</h2>
                            <p className="text-gray-600 text-sm mb-6">
                                Configure the hamburger menu sections and items
                            </p>

                            <div className="space-y-6">
                                {config.menu_sections.map((section, sectionIndex) => (
                                    <div key={sectionIndex} className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="text"
                                                    value={section.emoji}
                                                    onChange={(e) => updateMenuSection(sectionIndex, { emoji: e.target.value })}
                                                    className="w-12 px-2 py-1 border border-gray-300 rounded text-center text-xl"
                                                />
                                                <input
                                                    type="text"
                                                    value={section.title}
                                                    onChange={(e) => updateMenuSection(sectionIndex, { title: e.target.value })}
                                                    className="px-3 py-2 border border-gray-300 rounded-md font-medium"
                                                    placeholder="Section Title"
                                                />
                                                <button
                                                    onClick={() => updateMenuSection(sectionIndex, { enabled: !section.enabled })}
                                                    className={`p-2 rounded ${section.enabled ? 'text-green-600' : 'text-gray-400'}`}
                                                >
                                                    {section.enabled ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => addMenuItem(sectionIndex)}
                                                className="flex items-center gap-1 text-sm text-amber-600 hover:text-amber-700"
                                            >
                                                <Plus className="h-4 w-4" />
                                                Add Item
                                            </button>
                                        </div>

                                        <div className="space-y-2 ml-4">
                                            {section.items.map((item, itemIndex) => (
                                                <div key={itemIndex} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                                                    <input
                                                        type="text"
                                                        value={item.label}
                                                        onChange={(e) => updateMenuItem(sectionIndex, itemIndex, { label: e.target.value })}
                                                        className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                                                        placeholder="Label"
                                                    />
                                                    <input
                                                        type="text"
                                                        value={item.text}
                                                        onChange={(e) => updateMenuItem(sectionIndex, itemIndex, { text: e.target.value })}
                                                        className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                                                        placeholder="Action Text"
                                                    />
                                                    <button
                                                        onClick={() => updateMenuItem(sectionIndex, itemIndex, { enabled: !item.enabled })}
                                                        className={`p-1 ${item.enabled ? 'text-green-600' : 'text-gray-400'}`}
                                                    >
                                                        {item.enabled ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                                                    </button>
                                                    <button
                                                        onClick={() => removeMenuItem(sectionIndex, itemIndex)}
                                                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'features' && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Feature Toggles</h2>
                            <p className="text-gray-600 text-sm mb-6">
                                Enable or disable chatbot features
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900">Voice Input</h3>
                                        <p className="text-sm text-gray-500">Allow users to speak to the chatbot</p>
                                    </div>
                                    <button
                                        onClick={() => setConfig({ ...config, enable_voice: !config.enable_voice })}
                                        className={`p-2 rounded ${config.enable_voice ? 'text-green-600' : 'text-gray-400'}`}
                                    >
                                        {config.enable_voice ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8" />}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900">Appointment Booking</h3>
                                        <p className="text-sm text-gray-500">Enable booking functionality in chat</p>
                                    </div>
                                    <button
                                        onClick={() => setConfig({ ...config, enable_booking: !config.enable_booking })}
                                        className={`p-2 rounded ${config.enable_booking ? 'text-green-600' : 'text-gray-400'}`}
                                    >
                                        {config.enable_booking ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8" />}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900">Feedback Collection</h3>
                                        <p className="text-sm text-gray-500">Allow users to submit feedback</p>
                                    </div>
                                    <button
                                        onClick={() => setConfig({ ...config, enable_feedback: !config.enable_feedback })}
                                        className={`p-2 rounded ${config.enable_feedback ? 'text-green-600' : 'text-gray-400'}`}
                                    >
                                        {config.enable_feedback ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
