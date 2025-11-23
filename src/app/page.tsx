'use client';

import { useState } from 'react';
import { Search, CheckCircle, AlertCircle, Globe, Zap, Shield, Smartphone, TrendingUp, Award } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsAnalyzing(true);

    // Simulate API call
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
      // Navigate to results page
      window.location.href = `/report?url=${encodeURIComponent(url)}`;
    }, 2000);
  };

  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Technical SEO',
      description: 'Crawlability, indexability, sitemap & robots.txt analysis'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Performance',
      description: 'PageSpeed, Core Web Vitals & Lighthouse metrics'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Security Audit',
      description: 'SSL certificates, HTTPS & security headers check'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile Optimization',
      description: 'Responsive design & mobile-friendly testing'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'On-Page SEO',
      description: 'Meta tags, headers, images & keyword optimization'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Health Score',
      description: 'Overall SEO score from 0-100 with recommendations'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Animated Background Particles */}
      <div className="particles">
        <div className="particle" style={{ width: '300px', height: '300px', top: '10%', left: '10%', animationDelay: '0s' }}></div>
        <div className="particle" style={{ width: '200px', height: '200px', top: '60%', right: '15%', animationDelay: '5s' }}></div>
        <div className="particle" style={{ width: '150px', height: '150px', bottom: '20%', left: '50%', animationDelay: '10s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg animated-gradient flex items-center justify-center">
              <Search className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">SEO Audit Pro</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">by Muhammad Aleem Shahzad</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 flex-1 flex flex-col justify-center items-center w-full">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-32">
          {/* Main Content */}
          <div className="text-center">
            <h2 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              Discover Your Website's
              <br />
              <span className="gradient-text">SEO Potential</span>
            </h2>
            <p className="text-2xl text-gray-300 max-w-2xl mx-auto mb-16 font-medium">
              Get instant insights. Optimize performance. Rank higher.
            </p>

            {/* Audit Form */}
            <div className="max-w-4xl mx-auto mb-24">
              <form onSubmit={handleAnalyze} className="glass rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="Enter your website URL (e.g., https://example.com)"
                      className="w-full px-6 py-6 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-lg"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="btn-glow px-12 py-6 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-bold text-xl rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 min-w-[220px] shadow-2xl shadow-indigo-500/25 animate-pulse-slow"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="spinner w-5 h-5 border-2"></div>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Search className="w-5 h-5" />
                        Analyze Now
                      </>
                    )}
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-4 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  100% Free • No Credit Card Required • Instant Results
                </p>
              </form>
            </div>
          </div>

          {/* Features Grid */}
          <div>
            <h3 className="text-4xl font-bold text-center mb-16">
              Comprehensive <span className="gradient-text">SEO Analysis</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="glass rounded-2xl p-8 hover:bg-white/15 transition-all transform hover:scale-105 cursor-pointer hover:shadow-2xl"
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-600 to-pink-600 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h4 className="text-2xl font-semibold mb-3">{feature.title}</h4>
                  <p className="text-gray-300 text-lg leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="glass rounded-2xl p-16 text-center">
            <div className="grid md:grid-cols-4 gap-12 text-center">
              <div>
                <div className="text-5xl font-bold gradient-text mb-3">10K+</div>
                <div className="text-gray-300 text-lg">Audits Completed</div>
              </div>
              <div>
                <div className="text-5xl font-bold gradient-text mb-3">50+</div>
                <div className="text-gray-300 text-lg">SEO Metrics</div>
              </div>
              <div>
                <div className="text-5xl font-bold gradient-text mb-3">100%</div>
                <div className="text-gray-300 text-lg">Free to Use</div>
              </div>
              <div>
                <div className="text-5xl font-bold gradient-text mb-3">&lt;30s</div>
                <div className="text-gray-300 text-lg">Analysis Time</div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center glass rounded-2xl p-16">
            <h3 className="text-4xl font-bold mb-6">Ready to Boost Your SEO?</h3>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Get your free comprehensive SEO audit report now and start optimizing your website
              for better search engine rankings, faster performance, and more traffic.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-glow px-12 py-6 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-bold text-xl rounded-xl transition-all transform hover:scale-105 inline-flex items-center gap-3 shadow-2xl shadow-indigo-500/25"
            >
              <Search className="w-6 h-6" />
              Start Free Audit
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-16 mt-24 border-t border-white/20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h4 className="text-2xl font-bold gradient-text mb-3">Muhammad Aleem Shahzad</h4>
            <p className="text-gray-300 text-lg">SEO Specialist & Digital Marketing Expert</p>
          </div>
          <div className="flex justify-center gap-8 text-base text-gray-300">
            <a href="mailto:contact@aleemshahzad.com" className="hover:text-indigo-400 transition-colors font-medium">
              Email: contact@aleemshahzad.com
            </a>
            <span className="text-gray-500">•</span>
            <a href="tel:+1234567890" className="hover:text-indigo-400 transition-colors font-medium">
              Phone: +92 XXX XXXXXXX
            </a>
          </div>
          <p className="text-gray-400 text-base mt-8 font-medium">
            © 2025 SEO Audit Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
