'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft,
    Download,
    CheckCircle,
    XCircle,
    AlertTriangle,
    Globe,
    Zap,
    Shield,
    Smartphone,
    Search,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

interface AuditData {
    url: string;
    timestamp: string;
    overallScore: number;
    technicalSEO: { score: number;[key: string]: any };
    onPageSEO: { score: number;[key: string]: any };
    performance: { score: number;[key: string]: any };
    security: { score: number;[key: string]: any };
    mobile: { score: number;[key: string]: any };
    issues: string[];
    recommendations: string[];
}

function ReportContent() {
    const searchParams = useSearchParams();
    const url = searchParams.get('url');
    const [data, setData] = useState<AuditData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [expandedSection, setExpandedSection] = useState<string | null>(null);

    useEffect(() => {
        if (!url) return;

        const fetchData = async () => {
            try {
                const response = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url }),
                });

                if (!response.ok) throw new Error('Analysis failed');

                const result = await response.json();
                setData(result);
            } catch (err) {
                setError('Failed to generate report. Please try again.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]);

    if (!url) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">No URL provided</h2>
                    <Link href="/" className="text-indigo-400 hover:underline">Go back home</Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <div className="spinner w-16 h-16 border-4 mb-8"></div>
                <h2 className="text-2xl font-bold animate-pulse">Analyzing Website...</h2>
                <p className="text-gray-400 mt-2">Gathering SEO metrics for {url}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center glass p-8 rounded-2xl border border-red-500/30">
                    <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Analysis Failed</h2>
                    <p className="text-gray-400 mb-6">{error}</p>
                    <Link
                        href="/"
                        className="px-6 py-3 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Try Again
                    </Link>
                </div>
            </div>
        );
    }

    if (!data) return null;

    const getScoreColor = (score: number) => {
        if (score >= 90) return 'text-green-400 border-green-400';
        if (score >= 70) return 'text-yellow-400 border-yellow-400';
        return 'text-red-400 border-red-400';
    };

    const getScoreBg = (score: number) => {
        if (score >= 90) return 'bg-green-400/10';
        if (score >= 70) return 'bg-yellow-400/10';
        return 'bg-red-400/10';
    };

    return (
        <div className="min-h-screen pb-20">
            {/* Header */}
            <header className="glass sticky top-0 z-50 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold">SEO Audit Report</h1>
                            <p className="text-sm text-gray-400">{data.url}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download PDF</span>
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Overall Score */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="md:col-span-1">
                        <div className="glass rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10"></div>
                            <h2 className="text-xl font-semibold mb-6 relative z-10">Overall Health Score</h2>
                            <div className={`w-40 h-40 rounded-full border-8 flex items-center justify-center mb-4 relative z-10 ${getScoreColor(data.overallScore)}`}>
                                <span className="text-5xl font-bold">{data.overallScore}</span>
                            </div>
                            <p className="text-gray-400 relative z-10">
                                {data.overallScore >= 90 ? 'Excellent' : data.overallScore >= 70 ? 'Good' : 'Needs Improvement'}
                            </p>
                        </div>
                    </div>

                    <div className="md:col-span-2 grid grid-cols-2 gap-4">
                        {[
                            { title: 'Technical SEO', score: data.technicalSEO.score, icon: <Globe /> },
                            { title: 'On-Page SEO', score: data.onPageSEO.score, icon: <Search /> },
                            { title: 'Performance', score: data.performance.score, icon: <Zap /> },
                            { title: 'Security', score: data.security.score, icon: <Shield /> },
                        ].map((metric) => (
                            <div key={metric.title} className="glass p-6 rounded-xl flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 rounded-lg bg-white/5">
                                        {metric.icon}
                                    </div>
                                    <span className={`text-2xl font-bold ${getScoreColor(metric.score).split(' ')[0]}`}>
                                        {metric.score}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="font-medium mb-2">{metric.title}</h3>
                                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${getScoreColor(metric.score).split(' ')[0].replace('text-', 'bg-')}`}
                                            style={{ width: `${metric.score}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Issues & Recommendations */}
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    <div className="glass rounded-2xl p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <AlertTriangle className="text-yellow-400" />
                            Issues Found ({data.issues.length})
                        </h3>
                        <div className="space-y-4">
                            {data.issues.map((issue, i) => (
                                <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                                    <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                    <span className="text-red-200">{issue}</span>
                                </div>
                            ))}
                            {data.issues.length === 0 && (
                                <div className="text-center py-8 text-gray-400">
                                    <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
                                    No critical issues found!
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="glass rounded-2xl p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Zap className="text-indigo-400" />
                            Recommendations ({data.recommendations.length})
                        </h3>
                        <div className="space-y-4">
                            {data.recommendations.map((rec, i) => (
                                <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                                    <CheckCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                                    <span className="text-indigo-200">{rec}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Detailed Breakdown */}
                <h3 className="text-2xl font-bold mb-6">Detailed Breakdown</h3>
                <div className="space-y-4">
                    {/* Technical Details */}
                    <div className="glass rounded-xl overflow-hidden">
                        <button
                            onClick={() => setExpandedSection(expandedSection === 'technical' ? null : 'technical')}
                            className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <Globe className="text-blue-400" />
                                <div className="text-left">
                                    <h4 className="font-bold">Technical SEO</h4>
                                    <p className="text-sm text-gray-400">Crawlability and Indexing</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`font-bold ${getScoreColor(data.technicalSEO.score).split(' ')[0]}`}>
                                    {data.technicalSEO.score}/100
                                </span>
                                {expandedSection === 'technical' ? <ChevronUp /> : <ChevronDown />}
                            </div>
                        </button>
                        {expandedSection === 'technical' && (
                            <div className="p-6 border-t border-white/10 bg-black/20">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="flex justify-between p-3 rounded bg-white/5">
                                        <span>Robots.txt</span>
                                        <span className={data.technicalSEO.hasRobotsTxt ? 'text-green-400' : 'text-red-400'}>
                                            {data.technicalSEO.hasRobotsTxt ? 'Found' : 'Missing'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between p-3 rounded bg-white/5">
                                        <span>Sitemap</span>
                                        <span className={data.technicalSEO.hasSitemap ? 'text-green-400' : 'text-red-400'}>
                                            {data.technicalSEO.hasSitemap ? 'Found' : 'Missing'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between p-3 rounded bg-white/5">
                                        <span>Canonical Tags</span>
                                        <span className={data.technicalSEO.hasCanonical ? 'text-green-400' : 'text-red-400'}>
                                            {data.technicalSEO.hasCanonical ? 'Present' : 'Missing'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* On-Page Details */}
                    <div className="glass rounded-xl overflow-hidden">
                        <button
                            onClick={() => setExpandedSection(expandedSection === 'onpage' ? null : 'onpage')}
                            className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <Search className="text-purple-400" />
                                <div className="text-left">
                                    <h4 className="font-bold">On-Page SEO</h4>
                                    <p className="text-sm text-gray-400">Content and Meta Tags</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`font-bold ${getScoreColor(data.onPageSEO.score).split(' ')[0]}`}>
                                    {data.onPageSEO.score}/100
                                </span>
                                {expandedSection === 'onpage' ? <ChevronUp /> : <ChevronDown />}
                            </div>
                        </button>
                        {expandedSection === 'onpage' && (
                            <div className="p-6 border-t border-white/10 bg-black/20">
                                <div className="space-y-4">
                                    <div>
                                        <h5 className="text-sm text-gray-400 mb-1">Title Tag ({data.onPageSEO.titleLength} chars)</h5>
                                        <p className="p-3 rounded bg-white/5 border-l-4 border-indigo-500">{data.onPageSEO.title || 'Missing'}</p>
                                    </div>
                                    <div>
                                        <h5 className="text-sm text-gray-400 mb-1">Meta Description ({data.onPageSEO.metaDescriptionLength} chars)</h5>
                                        <p className="p-3 rounded bg-white/5 border-l-4 border-pink-500">{data.onPageSEO.metaDescription || 'Missing'}</p>
                                    </div>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div className="p-3 rounded bg-white/5">
                                            <span className="block text-sm text-gray-400">H1 Tags</span>
                                            <span className="text-xl font-bold">{data.onPageSEO.h1Tags.length}</span>
                                        </div>
                                        <div className="p-3 rounded bg-white/5">
                                            <span className="block text-sm text-gray-400">Total Images</span>
                                            <span className="text-xl font-bold">{data.onPageSEO.images.total}</span>
                                        </div>
                                        <div className="p-3 rounded bg-white/5">
                                            <span className="block text-sm text-gray-400">Missing Alt Text</span>
                                            <span className={`text-xl font-bold ${data.onPageSEO.images.withoutAlt > 0 ? 'text-red-400' : 'text-green-400'}`}>
                                                {data.onPageSEO.images.withoutAlt}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Branding Footer */}
            <footer className="mt-20 py-8 text-center border-t border-white/10">
                <p className="text-gray-500 text-sm">
                    Report generated by <span className="text-indigo-400 font-semibold">AleemSEO Tools</span>
                </p>
                <p className="text-gray-600 text-xs mt-2">
                    Need help fixing these issues? Contact Muhammad Aleem Shahzad at contact@aleemshahzad.com
                </p>
            </footer>
        </div>
    );
}

export default function ReportPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="spinner w-10 h-10 border-4"></div>
            </div>
        }>
            <ReportContent />
        </Suspense>
    );
}
