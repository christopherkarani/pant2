/*
 * Analytics Hook — Track user interactions and events
 */
import { useEffect } from 'react';

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
}

export function useAnalytics() {
  // Track page view on mount
  useEffect(() => {
    trackEvent('page_view', {
      url: window.location.href,
      timestamp: new Date().toISOString(),
    });
  }, []);

  // Track scroll depth
  useEffect(() => {
    let maxScroll = 0;

    const handleScroll = () => {
      const scrollPercentage =
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

      if (scrollPercentage > maxScroll) {
        maxScroll = scrollPercentage;

        // Track scroll milestones
        if (scrollPercentage > 25 && scrollPercentage <= 50) {
          trackEvent('scroll_25_percent');
        } else if (scrollPercentage > 50 && scrollPercentage <= 75) {
          trackEvent('scroll_50_percent');
        } else if (scrollPercentage > 75) {
          trackEvent('scroll_75_percent');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { trackEvent };
}

export function trackEvent(eventName: string, properties?: Record<string, any>) {
  const event: AnalyticsEvent = {
    event: eventName,
    properties: {
      ...properties,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    },
  };

  // Log to console for debugging
  console.log('[Analytics]', event);

  // Send to analytics endpoint if available
  if (typeof window !== 'undefined' && window.umami) {
    window.umami.track(eventName, properties);
  }

  // You can also send to your own analytics backend
  // fetch('/api/analytics', { method: 'POST', body: JSON.stringify(event) });
}

// Track specific user interactions
export function trackButtonClick(buttonName: string) {
  trackEvent('button_click', { button: buttonName });
}

export function trackFormSubmit(formName: string) {
  trackEvent('form_submit', { form: formName });
}

export function trackNavigation(destination: string) {
  trackEvent('navigation', { destination });
}

export function trackCTAClick(ctaName: string) {
  trackEvent('cta_click', { cta: ctaName });
}

// Extend window interface for TypeScript
declare global {
  interface Window {
    umami?: {
      track: (eventName: string, properties?: Record<string, any>) => void;
    };
  }
}
