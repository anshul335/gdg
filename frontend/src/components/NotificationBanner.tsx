'use client';

import { useState, useEffect } from 'react';

interface Event {
  id: string;
  name: string;
  description: string;
  time: string;
  venue: string;
  notification_enabled: boolean;
  created_at: string;
}

export function NotificationBanner() {
  const [notifications, setNotifications] = useState<Event[]>([]);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch('/api/events/notifications');
        if (res.ok) {
          const data: Event[] = await res.json();
          setNotifications(data);
        }
      } catch {
        // Non-critical, fail silently
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  const dismiss = (id: string) => {
    setDismissedIds((prev) => new Set(prev).add(id));
  };

  const visible = notifications.filter((n) => !dismissedIds.has(n.id));

  if (visible.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {visible.map((event) => (
        <div
          key={event.id}
          className="pointer-events-auto bg-gradient-to-br from-[#1a1a3e]/95 to-[#0d1b2a]/95 backdrop-blur-md border border-gdg-blue/30 rounded-xl p-4 shadow-2xl shadow-blue-900/20 animate-slide-in"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gdg-blue to-gdg-green flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <span className="text-xs font-semibold text-gdg-blue uppercase tracking-wider">
                Event Notification
              </span>
            </div>
            <button
              onClick={() => dismiss(event.id)}
              className="text-dark-text-secondary hover:text-white transition-colors p-0.5"
              aria-label="Dismiss notification"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <h3 className="text-white font-semibold text-sm mb-1">{event.name}</h3>
          <p className="text-dark-text-secondary text-xs mb-2" style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {event.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-dark-text-secondary/70">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 text-gdg-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {event.time}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 text-gdg-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.venue}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
