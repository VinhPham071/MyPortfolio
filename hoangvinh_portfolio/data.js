// =========================================================================
// DATA SOURCE - PHAM LE HOANG VINH PORTFOLIO
// Positioning: Data-Driven Performance Marketing
// =========================================================================

const portfolioData = {
    profile: {
        name: "PHAM LE HOANG VINH",
        title: "Data-Driven Performance Marketing",
        subtitle: "Building Toward User Acquisition & Mobile Growth",
        email: "vinhpham071@gmail.com",
        phone: "+84 935 736 964",
        linkedin: "https://linkedin.com/in/hoangvinh", // Thay bằng link thật của bạn
        cvLink: "docs/cv.pdf" // Đảm bảo file CV được đặt đúng thư mục
    },

    experience: [
        {
            id: "trustingsocial",
            company: "Trusting Social",
            role: "Data Operations Associate",
            period: "03/2025 – 12/2025",
            highlights: [
                "Workflow Coordination",
                "Quality Assurance",
                "Stakeholder Communication",
                "Reporting",
                "Collaboration with Data Scientists"
            ]
        },
        {
            id: "netsolutions",
            company: "Net Solutions",
            role: "Performance Marketing Intern",
            period: "12/2025 – Present",
            highlights: [
                "Audience Research",
                "Campaign Monitoring",
                "Campaign Optimization",
                "Google Ads",
                "SEO",
                "Performance Reporting"
            ]
        }
    ],

    caseStudies: [
        {
            id: "thuedotkich",
            title: "Thuê Đột Kích",
            category: "Lead Generation",
            channels: ["Meta Ads", "Google Ads"],
            budget: "Google: 6.5M VND/month | Meta: 3.5M VND/month",
            role: "Built and managed Meta Lead Generation campaigns, including campaign setup, audience targeting, lead form creation, creative testing, and performance monitoring.",
            results: [
                "360 Clicks",
                "CTR: 6.77%",
                "Avg CPC: ~2,110 VND"
            ],
            // Upload các ảnh screenshot thực tế vào folder assets/images/
            gallery: [
                "assets/images/google-ads-dashboard.jpg", 
                "assets/images/audience-search-terms.jpg"
            ]
        },
        {
            id: "hungphat",
            title: "Hùng Phát",
            category: "SEO & Organic Growth",
            role: "SEO Content Support",
            stats: [
                "94.7K Clicks",
                "2.88M Impressions",
                "CTR 3.3%",
                "Position 6"
            ],
            description: "Contributed to SEO efforts for a website generating 94.7K clicks and 2.88M impressions.",
            gallery: [
                "assets/images/gsc-screenshot.jpg"
            ]
        }
    ],

    certificates: [
        {
            group: "Google AI",
            title: "AI Fundamentals",
            date: "Jun 2026",
            verifyId: "AM2L8D565EE8",
            verifyUrl: "https://coursera.org/verify/AM2L8D565EE8"
        },
        {
            group: "Google Digital Marketing & E-commerce",
            title: "Foundations of Digital Marketing & E-commerce",
            date: "Nov 2025",
            verifyId: "73X9MDRFTS43",
            verifyUrl: "https://coursera.org/verify/73X9MDRFTS43"
        }
    ],

    growthAnalysis: {
        title: "What UA Marketers Can Learn From Honkai: Star Rail",
        source: "https://www.blog.udonis.co/mobile-marketing/mobile-games/honkai-star-rail-player-count",
        pdfLink: "docs/hsr-analysis.pdf", // Cập nhật đường dẫn file phân tích HSR
        takeaways: [
            {
                concept: "Pity System",
                metric: "Conversion Psychology",
                desc: "Leveraging behavioral psychology to turn luck into a calculated goal, driving conversion loops."
            },
            {
                concept: "Monthly Pass",
                metric: "Retention Tool",
                desc: "Establishing a daily log-in habit through continuous value, locking in long-term retention."
            },
            {
                concept: "Battle Pass",
                metric: "F2P to Low Spender",
                desc: "Smoothing the monetization bridge to naturally convert Free-to-Play users based on engagement."
            },
            {
                concept: "Eidolon",
                metric: "Whale Monetization",
                desc: "Creating power scaling metrics through duplicate items to maximize high-value user revenue."
            }
        ]
    }
};