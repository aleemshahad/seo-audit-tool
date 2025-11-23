import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';

interface SEOAuditResult {
    url: string;
    timestamp: string;
    technicalSEO: {
        crawlable: boolean;
        hasRobotsTxt: boolean;
        hasSitemap: boolean;
        hasCanonical: boolean;
        score: number;
    };
    onPageSEO: {
        title: string;
        titleLength: number;
        metaDescription: string;
        metaDescriptionLength: number;
        h1Tags: string[];
        h2Tags: string[];
        images: {
            total: number;
            withAlt: number;
            withoutAlt: number;
        };
        score: number;
    };
    performance: {
        loadTime: number;
        pageSize: number;
        score: number;
    };
    security: {
        hasSSL: boolean;
        protocol: string;
        score: number;
    };
    mobile: {
        responsive: boolean;
        score: number;
    };
    overallScore: number;
    issues: string[];
    recommendations: string[];
}

export async function POST(request: NextRequest) {
    try {
        const { url } = await request.json();

        if (!url) {
            return NextResponse.json(
                { error: 'URL is required' },
                { status: 400 }
            );
        }

        // Validate URL format
        let targetUrl: URL;
        try {
            targetUrl = new URL(url);
        } catch {
            return NextResponse.json(
                { error: 'Invalid URL format' },
                { status: 400 }
            );
        }

        // Perform SEO audit
        const auditResult = await performSEOAudit(targetUrl.toString());

        return NextResponse.json(auditResult);
    } catch (error) {
        console.error('SEO Audit Error:', error);
        return NextResponse.json(
            { error: 'Failed to perform SEO audit' },
            { status: 500 }
        );
    }
}

async function performSEOAudit(url: string): Promise<SEOAuditResult> {
    const startTime = Date.now();
    const issues: string[] = [];
    const recommendations: string[] = [];

    try {
        // Fetch the webpage
        const response = await axios.get(url, {
            timeout: 10000,
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; SEO-Audit-Bot/1.0)',
            },
        });

        const html = response.data;
        const $ = cheerio.load(html);
        const loadTime = Date.now() - startTime;

        // Security Analysis
        const protocol = new URL(url).protocol;
        const hasSSL = protocol === 'https:';
        if (!hasSSL) {
            issues.push('Website is not using HTTPS');
            recommendations.push('Enable SSL certificate for better security and SEO');
        }

        // Technical SEO Analysis
        const hasCanonical = $('link[rel="canonical"]').length > 0;
        if (!hasCanonical) {
            issues.push('Missing canonical tag');
            recommendations.push('Add canonical tags to prevent duplicate content issues');
        }

        // Check for robots.txt and sitemap
        let hasRobotsTxt = false;
        let hasSitemap = false;
        try {
            const robotsResponse = await axios.get(`${new URL(url).origin}/robots.txt`, { timeout: 5000 });
            hasRobotsTxt = robotsResponse.status === 200;
            if (robotsResponse.data.includes('sitemap')) {
                hasSitemap = true;
            }
        } catch {
            issues.push('robots.txt not found');
            recommendations.push('Create a robots.txt file to guide search engine crawlers');
        }

        // On-Page SEO Analysis
        const title = $('title').text() || '';
        const titleLength = title.length;
        if (titleLength === 0) {
            issues.push('Missing title tag');
            recommendations.push('Add a descriptive title tag (50-60 characters)');
        } else if (titleLength > 60) {
            issues.push('Title tag too long');
            recommendations.push('Shorten title tag to 50-60 characters');
        }

        const metaDescription = $('meta[name="description"]').attr('content') || '';
        const metaDescriptionLength = metaDescription.length;
        if (metaDescriptionLength === 0) {
            issues.push('Missing meta description');
            recommendations.push('Add a compelling meta description (150-160 characters)');
        } else if (metaDescriptionLength > 160) {
            issues.push('Meta description too long');
            recommendations.push('Shorten meta description to 150-160 characters');
        }

        const h1Tags = $('h1').map((_, el) => $(el).text()).get();
        const h2Tags = $('h2').map((_, el) => $(el).text()).get();

        if (h1Tags.length === 0) {
            issues.push('Missing H1 tag');
            recommendations.push('Add one H1 tag per page with primary keyword');
        } else if (h1Tags.length > 1) {
            issues.push('Multiple H1 tags found');
            recommendations.push('Use only one H1 tag per page');
        }

        // Image Analysis
        const images = $('img');
        const totalImages = images.length;
        const imagesWithAlt = images.filter((_, el) => !!$(el).attr('alt')).length;
        const imagesWithoutAlt = totalImages - imagesWithAlt;

        if (imagesWithoutAlt > 0) {
            issues.push(`${imagesWithoutAlt} images missing alt text`);
            recommendations.push('Add descriptive alt text to all images for accessibility and SEO');
        }

        // Mobile Responsiveness Check
        const hasViewport = $('meta[name="viewport"]').length > 0;
        if (!hasViewport) {
            issues.push('Missing viewport meta tag');
            recommendations.push('Add viewport meta tag for mobile responsiveness');
        }

        // Performance Analysis
        const pageSize = Buffer.byteLength(html, 'utf8');
        if (pageSize > 1000000) { // 1MB
            issues.push('Large page size detected');
            recommendations.push('Optimize images and minify CSS/JS to reduce page size');
        }

        if (loadTime > 3000) {
            issues.push('Slow page load time');
            recommendations.push('Improve server response time and optimize resources');
        }

        // Calculate Scores
        const technicalScore = calculateTechnicalScore(hasRobotsTxt, hasSitemap, hasCanonical);
        const onPageScore = calculateOnPageScore(title, metaDescription, h1Tags, imagesWithoutAlt, totalImages);
        const performanceScore = calculatePerformanceScore(loadTime, pageSize);
        const securityScore = hasSSL ? 100 : 50;
        const mobileScore = hasViewport ? 100 : 50;

        const overallScore = Math.round(
            (technicalScore * 0.2 + onPageScore * 0.3 + performanceScore * 0.2 + securityScore * 0.15 + mobileScore * 0.15)
        );

        return {
            url,
            timestamp: new Date().toISOString(),
            technicalSEO: {
                crawlable: true,
                hasRobotsTxt,
                hasSitemap,
                hasCanonical,
                score: technicalScore,
            },
            onPageSEO: {
                title,
                titleLength,
                metaDescription,
                metaDescriptionLength,
                h1Tags,
                h2Tags: h2Tags.slice(0, 5), // Limit to first 5
                images: {
                    total: totalImages,
                    withAlt: imagesWithAlt,
                    withoutAlt: imagesWithoutAlt,
                },
                score: onPageScore,
            },
            performance: {
                loadTime,
                pageSize,
                score: performanceScore,
            },
            security: {
                hasSSL,
                protocol,
                score: securityScore,
            },
            mobile: {
                responsive: hasViewport,
                score: mobileScore,
            },
            overallScore,
            issues,
            recommendations,
        };
    } catch (error) {
        throw new Error(`Failed to audit website: ${error}`);
    }
}

function calculateTechnicalScore(hasRobotsTxt: boolean, hasSitemap: boolean, hasCanonical: boolean): number {
    let score = 0;
    if (hasRobotsTxt) score += 33;
    if (hasSitemap) score += 33;
    if (hasCanonical) score += 34;
    return score;
}

function calculateOnPageScore(
    title: string,
    metaDescription: string,
    h1Tags: string[],
    imagesWithoutAlt: number,
    totalImages: number
): number {
    let score = 100;

    if (!title || title.length === 0) score -= 25;
    else if (title.length > 60) score -= 10;

    if (!metaDescription || metaDescription.length === 0) score -= 25;
    else if (metaDescription.length > 160) score -= 10;

    if (h1Tags.length === 0) score -= 20;
    else if (h1Tags.length > 1) score -= 10;

    if (totalImages > 0) {
        const altPercentage = ((totalImages - imagesWithoutAlt) / totalImages) * 100;
        if (altPercentage < 100) score -= 20 * (1 - altPercentage / 100);
    }

    return Math.max(0, Math.round(score));
}

function calculatePerformanceScore(loadTime: number, pageSize: number): number {
    let score = 100;

    if (loadTime > 3000) score -= 40;
    else if (loadTime > 2000) score -= 20;
    else if (loadTime > 1000) score -= 10;

    if (pageSize > 2000000) score -= 30;
    else if (pageSize > 1000000) score -= 15;

    return Math.max(0, Math.round(score));
}
