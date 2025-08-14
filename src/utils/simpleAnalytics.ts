// Simple analytics utility that won't cause errors

/**
 * Safely track page views
 */
export const trackPageView = (path: string) => {
  try {
    // Google Analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', 'G-7BYRRRM0WX', {
        page_path: path,
        page_title: document.title
      });
    }

    // Meta Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'PageView');
    }

    // Microsoft Clarity
    if (typeof window !== 'undefined' && (window as any).clarity) {
      (window as any).clarity('set', 'page_view', {
        url: window.location.href,
        title: document.title
      });
    }
  } catch (error) {
    console.warn('Analytics error:', error);
  }
};

/**
 * Safely track events
 */
export const trackEvent = (eventName: string, parameters: any = {}) => {
  try {
    // Google Analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, parameters);
    }

    // Meta Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', eventName, parameters);
    }

    // Microsoft Clarity
    if (typeof window !== 'undefined' && (window as any).clarity) {
      (window as any).clarity('event', eventName, parameters);
    }
  } catch (error) {
    console.warn('Analytics error:', error);
  }
}; 