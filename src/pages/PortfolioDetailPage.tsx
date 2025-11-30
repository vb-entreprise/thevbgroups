/**
 * Portfolio Detail Page Component
 * 
 * Detailed case study page for individual portfolio projects.
 * Shows comprehensive project information, challenges, solutions,
 * results, and testimonials.
 * 
 * @author VB Entreprise
 */

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  TrendingUp,
  CheckCircle,
  ExternalLink,
  Github,
  Star,
  Quote,
  Target,
  Lightbulb,
  BarChart3
} from 'lucide-react';

// Utility function to create URL-friendly slugs
const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
};

const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Portfolio project data with detailed information
  const portfolioProjects = {
    'bottle-basket-uk-alcohol-gift-delivery-platform': {
      id: 1,
      title: 'Bottle Basket – UK Alcohol Gift & Delivery Platform',
      slug: 'bottle-basket-uk-alcohol-gift-delivery-platform',
      client: 'Bottle Basket',
      clientType: 'Alcohol Delivery',
      category: 'E-commerce',
      duration: '4 months',
      teamSize: '5 developers, 1 PM',
      budget: '£20-30k',
      launchDate: '2022',
      image: '/images/projects/bottle-basket/Hero .png',
      gallery: [
        {
          image: '/images/projects/bottle-basket/Hero .png',
          label: 'Homepage & Hero Section',
          description: 'Main landing page with custom theme design and branding'
        },
        {
          image: '/images/projects/bottle-basket/single product page.jpg',
          label: 'Product Detail Page',
          description: 'Individual product showcase with detailed information and reviews'
        },
        {
          image: '/images/projects/bottle-basket/add to cart.jpg',
          label: 'Shopping Cart & Checkout',
          description: 'E-commerce functionality with seamless cart experience'
        }
      ],
      overview: 'Bottle Basket needed to pivot into the online alcohol gift and delivery space—fast. We transformed their fragmented setup into a modern WordPress e-commerce platform with custom theme development, enhanced UI/UX, and engaging gamification features that significantly improved customer experience and conversion rates.',
      challenge: 'Bottle Basket\'s existing setup was fragmented: slow site, poor UX, low mobile conversion, and manual order handling, which led to abandoned baskets and lost revenue. They needed a complete website overhaul to compete in the fast-paced online alcohol gift and delivery market.',
      solution: 'We developed a completely custom WordPress theme tailored specifically for Bottle Basket\'s needs, integrated WooCommerce for robust e-commerce functionality, and enhanced the user experience with interactive features like spin-the-wheel promotions and AI-powered chatbot support. We also optimized the UI design and implemented SEO best practices for gift hampers and alcohol delivery keywords.',
      technologies: ['WordPress', 'Custom Theme Development', 'WooCommerce', 'PHP', 'JavaScript', 'CSS3', 'MySQL', 'Stripe', 'PayPal', 'Chatbot Integration'],
      features: [
        'Custom WordPress theme development',
        'Enhanced UI/UX design and user interface',
        'Spin-the-wheel gamification feature',
        'AI-powered chatbot for customer support',
        'Gift customization (baskets, messages, scheduling)',
        'WooCommerce integration for e-commerce functionality',
        'Real-time inventory & delivery slot management',
        'Integrated payment processing (Stripe/PayPal)',
        'Email/SMS notifications system',
        'SEO-optimized blog and landing pages',
        'Age verification and UK compliance features',
        'Mobile-responsive design optimization'
      ],
      results: [
        { metric: '+40%', label: 'Conversion Rate', description: 'Conversion rate improved from 1.8% to 2.5%' },
        { metric: '70%', label: 'Mobile Traffic', description: '70% of total traffic now comes from mobile devices' },
        { metric: '<1.8s', label: 'Page Load Speed', description: 'Page load speed dropped to under 1.8 seconds' },
        { metric: '99.9%', label: 'Uptime', description: 'Maintained 99.9% uptime with reliable infrastructure' },
        { metric: '-35%', label: 'Cart Abandonment', description: 'Basket abandonment reduced by 35%' },
        { metric: '2.5x', label: 'Peak Performance', description: 'Successfully handled peak-hour traffic spikes' }
      ],
      testimonial: {
        text: "VB Groups completely transformed our website with a beautiful custom WordPress theme and amazing features like the spin-the-wheel and chatbot. The new UI is stunning and our customers love the interactive elements. Our conversion rates have improved dramatically since the launch.",
        author: "James Thompson",
        position: "Founder, Bottle Basket",
        avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      challenges: [
        {
          title: 'Custom Theme Development',
          description: 'Creating a unique, brand-specific WordPress theme from scratch',
          solution: 'Developed a fully custom WordPress theme with modern design principles and optimized performance'
        },
        {
          title: 'User Engagement & Gamification',
          description: 'Needed to increase user engagement and reduce bounce rates',
          solution: 'Implemented interactive features like spin-the-wheel promotions and engaging UI elements'
        },
        {
          title: 'Customer Support Automation',
          description: 'Manual customer support was overwhelming during peak times',
          solution: 'Integrated AI-powered chatbot to handle common queries and provide automated support'
        },
        {
          title: 'UK Alcohol Delivery Compliance',
          description: 'Complex age verification and UK alcohol delivery laws compliance',
          solution: 'Implemented comprehensive age verification logic and compliance checks within WordPress'
        }
      ],
      timeline: [
        { phase: 'Discovery & Design', duration: '2 weeks', description: 'Discovery, wireframes, UI/UX design, and brand analysis' },
        { phase: 'Custom Theme Development', duration: '3 weeks', description: 'WordPress custom theme development and WooCommerce integration' },
        { phase: 'Interactive Features', duration: '2 weeks', description: 'Spin-the-wheel gamification and chatbot integration' },
        { phase: 'UI Enhancement & SEO', duration: '2 weeks', description: 'UI improvements, SEO optimization, and content integration' },
        { phase: 'Testing & Compliance', duration: '1 week', description: 'QA testing, age verification, and UK compliance implementation' },
                 { phase: 'Launch & Support', duration: '1 week', description: 'Website launch, monitoring, and post-launch support' }
       ]
     },
         'sipup-food-drink-discovery-app-uk': {
      id: 2,
       title: 'SipUp – Food & Drink Discovery App for the UK',
       slug: 'sipup-food-drink-discovery-app-uk',
       client: 'SipUp',
       clientType: 'Food Tech',
       category: 'Mobile Apps',
       duration: '6 months',
       teamSize: '6 (2 mobile devs, 1 backend, 1 UI/UX, 1 PM, 1 QA)',
       budget: '£40-50k',
       launchDate: '2023',
       image: '/images/projects/sipup/homepage.jpeg',
       gallery: [
         {
           image: '/images/projects/sipup/homepage.jpeg',
           label: 'App Homepage & Discovery',
           description: 'Main interface showing venue discovery with geo-location and search features'
         },
         {
           image: '/images/projects/sipup/single product.jpeg',
           label: 'Venue Detail Page',
           description: 'Individual venue showcase with menus, ratings, and booking options'
         },
         {
           image: '/images/projects/sipup/cart.jpeg',
           label: 'Order & Cart Management',
           description: 'Seamless ordering experience with cart functionality and payment integration'
         }
       ],
       overview: 'The UK lacked a hyper-localized food and bar discovery app with an intuitive interface tailored for the UK market. We built SipUp as a native mobile solution with lightning-fast performance, real-time listings, geo-fencing capabilities, and comprehensive admin tools for venue management.',
       challenge: 'SipUp needed native mobile apps with lightning-fast performance, real-time listings for bars, cafés, and food joints, geo-fencing and event-based visibility, plus admin tools to manage merchants, menus, and offers. They wanted scale, data insights, and a UX that Gen Z wouldn\'t uninstall after 2 minutes.',
       solution: 'We built SipUp with native tech stacks (Kotlin for Android, Swift for iOS) to guarantee performance and system-level access for location and notifications. The Laravel-powered backend dashboard enabled venue onboarding, menu management, push notifications, and real-time promo campaigns. We integrated Firebase and OneSignal for notifications and analytics.',
       technologies: ['Kotlin (Android)', 'Swift (iOS)', 'Laravel (PHP)', 'MySQL', 'Firebase', 'OneSignal', 'Google Places API', 'AWS S3', 'Google Analytics', 'Hotjar'],
       features: [
         'Smart geo-location and venue listing',
         'Real-time menus, ratings, and reviews',
         'Swipeable card-based UI for UX simplicity',
         'Push notifications for deals and events',
         'Live event tracker with RSVP functionality',
         'Admin CMS for vendors (multi-role)',
         'iOS & Android dark mode support',
         'Dynamic venue onboarding with verification',
         'QR code linking for venues',
         'Cross-platform API architecture',
         'Real-time promo campaign management',
         'Advanced analytics and insights dashboard'
       ],
       results: [
         { metric: '20K+', label: 'Downloads', description: '20,000+ downloads achieved within first 90 days of launch' },
         { metric: '41%', label: '30-Day Retention', description: 'Exceptional 41% user retention rate after 30 days' },
         { metric: '4.6★', label: 'App Rating', description: 'Maintained 4.6-star average rating across app stores' },
         { metric: '<2s', label: 'Load Time', description: 'Sub-2 second load times achieved on all devices' },
         { metric: '80+', label: 'Active Venues', description: '80+ venues actively managing their listings through admin panel' },
         { metric: '65%', label: 'Daily Active Users', description: 'Strong daily engagement with 65% of users returning daily' }
       ],
       testimonial: {
         text: "VB Groups delivered exactly what we envisioned - a fast, intuitive app that our users love. The native development approach made all the difference in performance, and the admin dashboard gives us complete control over our platform. The team understood our vision perfectly.",
         author: "Alex Mitchell",
         position: "Founder & CEO, SipUp",
         avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150"
       },
       challenges: [
         {
           title: 'Fragmented Data & Venue Onboarding',
           description: 'Complex venue onboarding process with varying data requirements',
           solution: 'Developed dynamic onboarding flow with verification system and QR linking'
         },
         {
           title: 'Geo-location Accuracy',
           description: 'Ensuring precise location-based venue discovery and recommendations',
           solution: 'Integrated Google Places API with fallback to native GPS for maximum accuracy'
         },
         {
           title: 'Cross-platform Scalability',
           description: 'Building scalable architecture for future platform expansion',
           solution: 'Built reusable API modules designed for future web app version'
         },
         {
           title: 'Gen Z User Experience',
           description: 'Creating an interface that would retain young users beyond initial downloads',
           solution: 'Implemented swipeable card-based UI with dark mode and intuitive navigation'
         }
       ],
       timeline: [
         { phase: 'Requirements & Design', duration: '2 weeks', description: 'Requirements gathering, wireframes, and UI/UX design in Figma' },
         { phase: 'Native App Development', duration: '4 weeks', description: 'Android (Kotlin) & iOS (Swift) base app development' },
         { phase: 'Backend & CMS', duration: '3 weeks', description: 'Laravel CMS development and API integration' },
         { phase: 'Beta Testing', duration: '1 week', description: 'Beta testing with selected users and venue partners' },
                   { phase: 'Launch Preparation', duration: '2 weeks', description: 'Bug fixes, optimization, and final launch preparation' }
        ]
      },
      'rrsa-india-shelter-management-system': {
        id: 3,
        title: 'RRSA India – Shelter Management System',
        slug: 'rrsa-india-shelter-management-system',
        client: 'RRSA India',
        clientType: 'NGO',
        category: 'Web Development',
        duration: '3 months',
        teamSize: '4 members',
        budget: '₹8-12 Lakhs',
        launchDate: '2024',
        image: '/images/projects/rrsa-india/dashboard.jpg',
        gallery: [
          {
            image: '/images/projects/rrsa-india/dashboard.jpg',
            label: 'Main Dashboard & Analytics',
            description: 'Central control panel showing animal statistics, recent activities, and key metrics'
          },
          {
            image: '/images/projects/rrsa-india/casepaper.jpg',
            label: 'Animal Case Management',
            description: 'Individual animal records with medical history, treatment tracking, and documentation'
          },
          {
            image: '/images/projects/rrsa-india/about system.jpg',
            label: 'System Information & Features',
            description: 'Overview of shelter management system capabilities and organizational information'
          }
        ],
        overview: 'RRSA India, a leading NGO for animal welfare, was managing thousands of animal records using spreadsheets and paper logs. We built a comprehensive full-stack web application that transformed their operations with real-time tracking, automated reminders, and role-based access for their entire team.',
        challenge: 'RRSA India was stuck managing thousands of records using spreadsheets and paper logs, leading to unreliable tracking of rescued, treated, or adopted animals, missed treatments & vaccinations, lack of centralized access for volunteers, vets, and admin, and no audit trail for government or donor reporting.',
        solution: 'We built a full-stack web application using React for frontend, Node.js as middleware, and Firebase Firestore for real-time data operations. The solution includes real-time updates across devices, role-based dashboards for different user types, cloud-based photo uploads, medical logs, and Firebase Authentication for secure access.',
        technologies: ['React.js', 'TailwindCSS', 'Node.js', 'Express', 'Firebase Firestore', 'Firebase Auth', 'Firebase Hosting', 'Firebase Cloud Storage', 'PM2', 'NGINX'],
        features: [
          'Animal intake with auto-ID, image & microchip tagging',
          'Comprehensive medical history and treatment scheduling',
          'Automated vaccination reminder system',
          'Foster and adoption management workflow',
          'Volunteer activity tracking and coordination',
          'One-click data export (PDF/CSV)',
          'Firebase real-time notifications for status changes',
          'Role-based dashboard (admins, staff, volunteers, vets)',
          'Cloud-based photo uploads and medical documentation',
          'Offline persistence for low-bandwidth areas',
          'Automated report generation for donors and government',
          'Audit trail for all animal welfare activities'
        ],
        results: [
          { metric: '<2s', label: 'Record Access Time', description: 'Record access time reduced from 5-10 minutes to under 2 seconds' },
          { metric: '0', label: 'Missed Vaccinations', description: 'Zero missed vaccinations after automation (previously 15-20/month)' },
          { metric: '<0.01%', label: 'Data Loss', description: 'Data loss reduced to <0.01% with auto-sync (previously common)' },
          { metric: 'Instant', label: 'Report Generation', description: 'Report generation changed from manual & error-prone to instant downloads' },
          { metric: '<2 hours', label: 'Staff Training', description: 'Staff training time reduced from 2+ days to under 2 hours' },
          { metric: '100%', label: 'Real-time Sync', description: 'All devices sync in real-time across multiple shelter locations' }
        ],
        testimonial: {
          text: "This system has revolutionized how we manage our animal welfare operations. What used to take hours now happens in seconds, and we haven't missed a single vaccination since the automation was implemented. The team understood our mission and delivered a solution that truly makes a difference.",
          author: "Dr. Priya Nair",
          position: "Director, RRSA India",
          avatar: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=150"
        },
        challenges: [
          {
            title: 'Low Bandwidth in Remote Shelters',
            description: 'Many shelter locations had poor internet connectivity affecting system usability',
            solution: 'Implemented Firebase\'s offline persistence and local sync for functionality without active internet'
          },
          {
            title: 'Image-Heavy Data Management',
            description: 'Large volumes of animal photos and medical documents needed efficient storage',
            solution: 'Used Firebase Storage with compression pipeline to optimize image handling'
          },
          {
            title: 'Complex User Role Management',
            description: 'Different access levels needed for admins, staff, volunteers, and veterinarians',
            solution: 'Implemented Firebase Auth with custom claims to build comprehensive role-based dashboard'
          },
          {
            title: 'Legacy Data Migration',
            description: 'Thousands of existing records in spreadsheets needed to be migrated safely',
            solution: 'Built automated migration tools with data validation and backup systems'
          }
        ],
        timeline: [
          { phase: 'Discovery & Architecture', duration: '2 weeks', description: 'Stakeholder interviews, UX wireframes, and Firebase architecture setup' },
          { phase: 'Core Development', duration: '2 weeks', description: 'Animal intake system, treatment logs, and image upload functionality' },
          { phase: 'Advanced Features', duration: '1 week', description: 'Dashboard development, automated reports, and reminder systems' },
          { phase: 'Role Management & Testing', duration: '1 week', description: 'Role-based views implementation and field-testing with volunteers' },
          { phase: 'QA & Training', duration: '1 week', description: 'Quality assurance, documentation, and volunteer training sessions' },
          { phase: 'Deployment & Support', duration: '1 week', description: 'Final deployment and support handoff to RRSA team' }
        ]
      },
      'spec-campus-website-revamp-modern-education': {
        id: 4,
        title: 'SPEC – Campus Website Revamp for Modern Education',
        slug: 'spec-campus-website-revamp-modern-education',
        client: 'SPEC',
        clientType: 'Education',
        category: 'Web Development',
        duration: '5 weeks',
        teamSize: '3 members',
        budget: '₹5-8 Lakhs',
        launchDate: '2024',
        image: '/images/projects/spec/homepage.jpg',
        gallery: [
          {
            image: '/images/projects/spec/homepage.jpg',
            label: 'Modern Homepage Design',
            description: 'Clean, responsive homepage showcasing SPEC programs and campus information'
          },
          {
            image: '/images/projects/spec/about college.jpg',
            label: 'College Information Section',
            description: 'Detailed college overview with facilities, achievements, and institutional information'
          },
          {
            image: '/images/projects/spec/about course.jpg',
            label: 'Academic Programs Display',
            description: 'Comprehensive course listings with program details and admission information'
          }
        ],
        overview: 'SPEC needed a clean, mobile-first, and modern web presence to reflect its growing stature and attract students across Gujarat. We delivered a React.js-based website with component architecture ensuring scalability, maintainability, and blazing-fast load times optimized for rural internet access.',
        challenge: 'The old SPEC website was outdated in design and structure, not responsive or mobile-optimized, poorly indexed on Google, and hard to update without developer involvement. The institution wanted dynamic program listings, event management, lightweight performance for rural access, and a future-ready platform for add-ons.',
        solution: 'We redesigned SPEC\'s website using React.js with a component-based architecture, including category-wise program display, photo/video gallery, academic calendar, notice board system, CTA-driven admissions panel, and comprehensive SEO optimization with GitHub CI/CD for seamless updates.',
        technologies: ['React.js', 'JSX Routing', 'TailwindCSS', 'Netlify', 'Vercel', 'GitHub Pages', 'GitHub CI/CD', 'Google Search Console', 'JSON Data Layer'],
        features: [
          'Fully responsive design across all devices',
          'Dynamic routing for programs and departments',
          'Real-time search and filtering functionality',
          'Category-wise program display (UG, PG, Diploma, PhD)',
          'Interactive photo and video gallery',
          'Academic calendar and events management',
          'Notice board system with real-time updates',
          'CTA-driven admissions panel',
          'On-site SEO and metadata enhancements',
          'Chatbot-ready structure for future integration',
          'CDN-accelerated asset delivery',
          'JSON-based dynamic content loading'
        ],
        results: [
          { metric: '1.9s', label: 'Page Speed (LCP)', description: 'Page load speed improved from ~6.5 seconds to 1.9 seconds' },
          { metric: '38%', label: 'Bounce Rate', description: 'Bounce rate reduced from 62% to 38%' },
          { metric: '100%', label: 'Mobile Responsive', description: 'Achieved excellent mobile friendliness (100% responsive)' },
          { metric: '100+', label: 'Indexed Pages', description: 'SEO visibility improved from ~15 to 100+ indexed pages with schema tags' },
          { metric: '70%', label: 'Performance Boost', description: 'Overall website performance improved by 70%' },
          { metric: '0', label: 'Developer Dependency', description: 'Minimal admin intervention needed for content updates' }
        ],
        testimonial: {
          text: "VB Entreprise transformed our online presence completely. The new website is fast, beautiful, and easy to manage. Our student inquiries have increased significantly, and the mobile experience is exceptional for our rural audience.",
          author: "Dr. Rajesh Patel",
          position: "Principal, SPEC",
          avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
        },
        challenges: [
          {
            title: 'High Rural Mobile Access',
            description: 'Many students access the site from rural areas with limited internet connectivity',
            solution: 'Implemented lightweight JS bundles and optimized media delivery for faster loading'
          },
          {
            title: 'No CMS Access for Staff',
            description: 'Non-technical staff needed to update content without developer involvement',
            solution: 'Created JSON-based dynamic content loading with GitHub workflow for easy updates'
          },
          {
            title: 'Legacy SEO Issues',
            description: 'Poor search engine visibility and indexing of the old website',
            solution: 'Implemented comprehensive SEO optimization with schema markup and Google Search Console integration'
          },
          {
            title: 'Future Scalability',
            description: 'Need for a platform ready for future add-ons like LMS, chatbot, and CRM',
            solution: 'Built modular site architecture with component-based design for easy feature additions'
          }
        ],
        timeline: [
          { phase: 'Audit & Planning', duration: '1 week', description: 'Website audit, sitemap creation, and wireframe development' },
          { phase: 'Design & Development', duration: '2 weeks', description: 'Component design and core development with React.js' },
          { phase: 'Feature Integration', duration: '1 week', description: 'Dynamic listing integration, gallery, and calendar implementation' },
          { phase: 'Testing & Deployment', duration: '1 week', description: 'Testing, SEO optimization, domain linking, and deployment' }
        ]
      },
      'cms-organic-d2c-organic-products-website': {
        id: 5,
        title: 'CMS Organic – D2C Organic Products Website',
        slug: 'cms-organic-d2c-organic-products-website',
        client: 'CMS Organic',
        clientType: 'D2C Organic',
        category: 'E-commerce',
        duration: '4 weeks',
        teamSize: '3 members',
        budget: '₹6-10 Lakhs',
        launchDate: '2023',
        image: '/images/projects/cms organics/homepage.png',
        gallery: [
          {
            image: '/images/projects/cms organics/homepage.png',
            label: 'Organic Brand Homepage',
            description: 'Sustainability-focused homepage design with eco-conscious branding and product showcase'
          },
          {
            image: '/images/projects/cms organics/single product.png',
            label: 'Product Detail Pages',
            description: 'Detailed product pages with certifications, health benefits, and ingredient information'
          },
          {
            image: '/images/projects/cms organics/contact.png',
            label: 'Contact & Support',
            description: 'Customer-friendly contact page with WhatsApp integration and support options'
          }
        ],
        overview: 'CMS Organic approached VB Entreprise to build a trustworthy, brand-driven website to showcase and sell their organic products online. We delivered a WooCommerce-powered WordPress site with sustainability-focused design, comprehensive e-commerce capabilities, and SEO optimization for organic reach.',
        challenge: 'CMS Organic needed a clean and credible layout aligned with sustainability values, e-commerce capabilities for pan-India shipping, SEO optimization for organic reach, and a backend simple enough for their internal team to manage without technical expertise.',
        solution: 'We built a WooCommerce-powered WordPress site with a full design theme tailored around minimalism, health, and eco-conscious branding. The solution included product pages with certifications, category-based filtering, testimonials, delivery zone mapping, and custom blog pages for SEO.',
        technologies: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Razorpay', 'UPI', 'cPanel', 'Cloudflare', 'Yoast SEO', 'Schema Markup'],
        features: [
          'Full WooCommerce shopping cart and checkout system',
          'Product detail pages with health benefits and ingredients',
          'Product certifications and usage guidance display',
          'Category-based filtering and search functionality',
          'Customer testimonials and trust badges',
          'Delivery zone mapping with cart-level logic',
          'Custom blog system for organic SEO',
          'WhatsApp and phone call CTAs',
          'Mobile-responsive design for mobile shoppers',
          'Admin-ready CMS with Elementor-based editing',
          'Hindi-language CTAs for rural customers',
          'Structured data and localized meta content'
        ],
        results: [
          { metric: '+220%', label: 'Page Views', description: 'Page views increased by 220% after website launch' },
          { metric: '70+', label: 'Top 20 Keywords', description: '70+ organic keywords ranking in Google Top 20' },
          { metric: '-42%', label: 'Bounce Rate', description: 'Bounce rate reduced by 42% with improved user experience' },
          { metric: '~2.1s', label: 'Home Page Speed', description: 'Home page loads in approximately 2.1 seconds' },
          { metric: '~2.7s', label: 'Shop Page Speed', description: 'Shop pages load in approximately 2.7 seconds' },
          { metric: '2 weeks', label: 'First Organic Order', description: 'Received first organic order within 2 weeks of launch' }
        ],
        testimonial: {
          text: "VB Entreprise perfectly captured our brand essence and delivered a website that truly reflects our commitment to organic, sustainable products. The e-commerce functionality is seamless, and we can easily manage everything ourselves. Our online sales have grown tremendously.",
          author: "Priya Sharma",
          position: "Founder, CMS Organic",
          avatar: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=150"
        },
        challenges: [
          {
            title: 'Rural Customer Accessibility',
            description: 'Many customers accessing from rural India with limited internet and language barriers',
            solution: 'Optimized mobile performance and added Hindi-language CTAs for better accessibility'
          },
          {
            title: 'SEO and Organic Ranking',
            description: 'New website was not ranking well for organic product keywords',
            solution: 'Implemented structured data markup and localized meta content for better search visibility'
          },
          {
            title: 'Backend Management Complexity',
            description: 'Non-technical team needed to manage products and content independently',
            solution: 'Built fully modular pages with Elementor Pro for easy no-code updates and management'
          },
          {
            title: 'Trust and Credibility',
            description: 'Building customer trust for organic products in competitive online market',
            solution: 'Integrated product certifications, customer testimonials, and trust badges throughout the site'
          }
        ],
        timeline: [
          { phase: 'Branding & Planning', duration: '1 week', description: 'Branding audit and UI/UX planning with sustainability focus' },
          { phase: 'Development & Design', duration: '1 week', description: 'WordPress setup, WooCommerce configuration, and custom theme design' },
          { phase: 'E-commerce Setup', duration: '1 week', description: 'Product uploads, delivery logic implementation, and payment gateway integration' },
          { phase: 'SEO & Launch', duration: '1 week', description: 'SEO optimization, analytics setup, and launch support' }
        ]
      },
      'aidvita-instagram-growth-modern-healthcare-brand': {
        id: 6,
        title: 'Aidvita – Instagram Growth for Modern Healthcare Brand',
        slug: 'aidvita-instagram-growth-modern-healthcare-brand',
        client: 'Aidvita',
        clientType: 'Healthcare',
        category: 'Marketing',
        duration: 'Ongoing since Q1 2024',
        teamSize: '2 members',
        budget: '₹3-5 Lakhs',
        launchDate: 'Q1 2024',
        image: '/images/projects/aidvita/profile.jpg',
        gallery: [
          {
            image: '/images/projects/aidvita/profile.jpg',
            label: 'Brand Profile & Identity',
            description: 'Professional healthcare brand profile showcasing Aidvita visual identity and aesthetic'
          },
          {
            image: '/images/projects/aidvita/product info.jpg',
            label: 'Product Education Content',
            description: 'Educational content explaining supplement benefits and health information'
          },
          {
            image: '/images/projects/aidvita/festive.jpg',
            label: 'Seasonal & Festive Content',
            description: 'Engaging festive content connecting health awareness with special occasions'
          }
        ],
        overview: 'Aidvita approached VB Entreprise to build a powerful online brand identity and drive trust in a saturated health supplements market. We developed a comprehensive Instagram growth strategy focused on education, engagement, and establishing a premium healthcare brand presence.',
        challenge: 'Aidvita needed to establish visual consistency and professional tone, educate the audience on complex health ingredients and benefits, build engagement through interactive content, and prepare the brand for future e-commerce integration in a highly competitive nutraceuticals market.',
        solution: 'We adopted a 3-layered strategy: Educate (simplify complex health terms into visual formats), Engage (create polls, wellness tips, interactive stories), and Establish (build premium clinical aesthetic). We developed monthly content calendars, optimized hashtags, and monitored insights consistently.',
        technologies: ['Instagram Marketing', 'Canva Pro', 'Adobe Express', 'Meta Business Suite', 'Instagram Insights', 'Notion Analytics', 'Content Strategy', 'Competitive Analysis'],
        features: [
          'Carousel posts explaining vitamins, minerals, and supplement use-cases',
          'Reels featuring health hacks, trending audio, and product explainers',
          'Behind-the-scenes manufacturing and R&D content',
          'Highlight-based FAQ, testimonials, and certifications',
          'Topical content around World Health Days and immunity trends',
          'Monthly content calendars with strategic planning',
          'Optimized hashtag strategy for healthcare niche',
          'Peak-hour posting schedule optimization',
          'Interactive stories with polls and Q&A sessions',
          'Educational content pillars and brand kit development',
          'SEO-friendly captions for organic reach',
          'Competitive audit and market analysis'
        ],
        results: [
          { metric: '2,100+', label: 'Organic Followers', description: 'Grew from <200 to 2,100+ organic followers in 3 months' },
          { metric: '4.7%', label: 'Engagement Rate', description: 'Average engagement rate improved from <1% to 4.7%' },
          { metric: '6K', label: 'Peak Reel Views', description: 'Reel views increased from ~300 to 3,000-6,000 per reel' },
          { metric: '20+', label: 'Monthly Posts', description: 'Consistent content volume of 20+ posts per month' },
          { metric: '25', label: 'Weekly DM Queries', description: 'DM queries increased from 0-2/week to 10-25/week' },
          { metric: '1000%', label: 'Follower Growth', description: 'Over 1000% increase in follower count within 3 months' }
        ],
        testimonial: {
          text: "VB Entreprise transformed our Instagram presence completely. They understood our healthcare niche perfectly and created content that educates while engaging our audience. The growth has been phenomenal, and we're now ready for our e-commerce launch.",
          author: "Dr. Ankit Sharma",
          position: "Founder, Aidvita",
          avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
        },
        challenges: [
          {
            title: 'Low Product Awareness',
            description: 'Nutraceuticals market has low awareness about product benefits and ingredients',
            solution: 'Created "Why Aidvita?" and "Ingredient Explainer" content pillars to educate audience'
          },
          {
            title: 'Inconsistent Visual Identity',
            description: 'Brand lacked cohesive visual identity and professional healthcare aesthetic',
            solution: 'Built comprehensive brand kit with layout templates for all post types'
          },
          {
            title: 'Limited Marketing Budget',
            description: 'Startup budget constraints required maximum organic growth',
            solution: 'Focused on organic growth via SEO-friendly captions, strategic reels, and engagement optimization'
          },
          {
            title: 'Healthcare Content Compliance',
            description: 'Need to maintain medical accuracy while making content engaging',
            solution: 'Developed content approval process with healthcare experts and simplified complex terms'
          }
        ],
        timeline: [
          { phase: 'Strategy & Audit', duration: '1 week', description: 'Strategy alignment, brand audit, and Instagram bio revamp' },
          { phase: 'Brand Development', duration: '1 week', description: 'Design base templates, set tone & voice, and create brand guidelines' },
          { phase: 'Content Execution', duration: 'Monthly', description: 'Monthly content planning, 20+ creatives, reels, and story sets' },
          { phase: 'Analytics & Optimization', duration: 'Weekly', description: 'Weekly insights reporting and strategy adjustments for continuous improvement' }
        ]
      }
    };

  const project = portfolioProjects[slug as keyof typeof portfolioProjects];

  if (!project) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-primary-600 hover:text-primary-700">
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <Link 
                to="/portfolio"
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Portfolio
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div variants={itemVariants}>
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                  <span className="bg-accent-100 text-accent-600 px-3 py-1 rounded-full text-sm font-medium">
                    {project.clientType}
                  </span>
                </div>
                
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {project.title}
                </h1>
                
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {project.overview}
                </p>
                
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-primary-500" />
                    <span className="text-gray-600">Launched: {project.launchDate}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-primary-500" />
                    <span className="text-gray-600">Duration: {project.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-primary-500" />
                    <span className="text-gray-600">Team: {project.teamSize}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-primary-500" />
                    <span className="text-gray-600">Budget: {project.budget}</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Project Gallery</h2>
            <p className="text-lg text-gray-600">Visual showcase of key features and design elements</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {project.gallery.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={typeof item === 'string' ? item : item.image}
                  alt={typeof item === 'string' ? `${project.title} screenshot ${index + 1}` : item.label}
                  className="w-full h-64 object-cover"
                />
                {typeof item === 'object' && (
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.label}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            <motion.div variants={itemVariants}>
              <div className="bg-red-50 p-4 rounded-xl inline-block mb-6">
                <Target className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">The Challenge</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {project.challenge}
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <div className="bg-green-50 p-4 rounded-xl inline-block mb-6">
                <Lightbulb className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Our Solution</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {project.solution}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Comprehensive features designed to address specific business needs and user requirements.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {project.features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Technology Stack</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white text-gray-700 rounded-full font-medium shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results & Metrics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-4 rounded-xl inline-block mb-6">
                <BarChart3 className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Results & Impact</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Measurable outcomes that demonstrate the success and impact of our solution.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {project.results.map((result, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">
                    {result.metric}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">
                    {result.label}
                  </div>
                  <div className="text-sm text-gray-600">
                    {result.description}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Challenges & Solutions</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Key challenges we faced during development and how we overcame them.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="space-y-8"
            >
              {project.challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white p-8 rounded-2xl shadow-lg"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{challenge.title}</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-medium text-red-600 mb-2">Challenge:</h4>
                      <p className="text-gray-600">{challenge.description}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-green-600 mb-2">Solution:</h4>
                      <p className="text-gray-600">{challenge.solution}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Project Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Project Timeline</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                A detailed breakdown of our development process and key milestones.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="relative"
            >
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary-600 to-accent-500 hidden lg:block"></div>
              
              <div className="space-y-8">
                {project.timeline.map((phase, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                      index % 2 === 1 ? 'lg:text-right' : ''
                    }`}
                  >
                    {/* Content */}
                    <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">{phase.phase}</h3>
                          <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                            {phase.duration}
                          </span>
                        </div>
                        <p className="text-gray-600">{phase.description}</p>
                      </div>
                    </div>
                    
                    {/* Timeline Dot */}
                    <div className="hidden lg:flex justify-center">
                      <div className="w-4 h-4 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Client Testimonial */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="mb-8">
              <Quote className="w-16 h-16 text-white/20 mx-auto mb-6" />
              <blockquote className="text-xl lg:text-2xl text-white leading-relaxed mb-8">
                "{project.testimonial.text}"
              </blockquote>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex items-center justify-center space-x-4">
              <img
                src={project.testimonial.avatar}
                alt={project.testimonial.author}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="text-left">
                <div className="text-white font-semibold">{project.testimonial.author}</div>
                <div className="text-blue-100">{project.testimonial.position}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Ready to Start Your Project?
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              Let's discuss how we can help you achieve similar results for your business.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/contact"
                className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Start Your Project
              </Link>
              
              <Link
                to="/portfolio"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-primary-600 hover:text-primary-600 transition-all duration-300"
              >
                View More Projects
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioDetailPage;