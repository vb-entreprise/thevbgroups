// Analytics utility functions for tracking events across all platforms

/**
 * Track a custom event across all analytics platforms
 * @param eventName - Name of the event
 * @param parameters - Event parameters
 */
export const trackEvent = (eventName: string, parameters: Record<string, any> = {}) => {
  try {
    // Track with Google Analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, parameters);
    }

    // Track with Meta Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', eventName, parameters);
    }

    // Track with Microsoft Clarity
    if (typeof window !== 'undefined' && (window as any).clarity) {
      (window as any).clarity('event', eventName, parameters);
    }

    // Log for debugging
    console.log('Event tracked:', { eventName, parameters });
  } catch (error) {
    console.warn('Analytics event tracking error:', error);
  }
};

/**
 * Track form submissions
 * @param formName - Name of the form
 * @param formType - Type of form (contact, inquiry, etc.)
 */
export const trackFormSubmission = (formName: string, formType: string) => {
  trackEvent('form_submit', {
    form_name: formName,
    form_type: formType,
    page_url: window.location.href
  });
};

/**
 * Track button clicks
 * @param buttonName - Name of the button
 * @param buttonLocation - Location of the button
 */
export const trackButtonClick = (buttonName: string, buttonLocation: string) => {
  trackEvent('button_click', {
    button_name: buttonName,
    button_location: buttonLocation,
    page_url: window.location.href
  });
};

/**
 * Track package inquiries
 * @param packageName - Name of the package
 * @param packagePrice - Price of the package
 */
export const trackPackageInquiry = (packageName: string, packagePrice?: string) => {
  trackEvent('package_inquiry', {
    package_name: packageName,
    package_price: packagePrice,
    page_url: window.location.href
  });
};

/**
 * Track navigation events
 * @param linkText - Text of the link
 * @param linkUrl - URL being navigated to
 */
export const trackNavigation = (linkText: string, linkUrl: string) => {
  trackEvent('navigation', {
    link_text: linkText,
    link_url: linkUrl,
    page_url: window.location.href
  });
};

/**
 * Track scroll depth
 * @param scrollDepth - Percentage of page scrolled
 */
export const trackScrollDepth = (scrollDepth: number) => {
  trackEvent('scroll_depth', {
    scroll_percentage: scrollDepth,
    page_url: window.location.href
  });
}; 