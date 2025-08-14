import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    // Wait for analytics to be loaded
    const trackPageView = () => {
      try {
        // Track page view with Google Analytics
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('config', 'G-7BYRRRM0WX', {
            page_path: location.pathname + location.search,
            page_title: document.title
          });
        }

        // Track page view with Meta Pixel
        if (typeof window !== 'undefined' && (window as any).fbq) {
          (window as any).fbq('track', 'PageView');
        }

        // Track page view with Microsoft Clarity
        if (typeof window !== 'undefined' && (window as any).clarity) {
          (window as any).clarity('set', 'page_view', {
            url: window.location.href,
            title: document.title
          });
        }

        // Log for debugging
        console.log('Page tracking triggered:', {
          path: location.pathname,
          search: location.search,
          title: document.title
        });
      } catch (error) {
        console.warn('Analytics tracking error:', error);
      }
    };

    // Small delay to ensure analytics scripts are loaded
    const timeoutId = setTimeout(trackPageView, 100);

    return () => clearTimeout(timeoutId);
  }, [location]);
}; 