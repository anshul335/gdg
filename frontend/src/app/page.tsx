'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Event {
  id: string;
  name: string;
  description: string;
  time: string;
  venue: string;
  notification_enabled: boolean;
  created_at: string;
}

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events')
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-12 pt-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-gdg-blue" />
          <div className="w-3 h-3 rounded-full bg-gdg-red" />
          <div className="w-3 h-3 rounded-full bg-gdg-yellow" />
          <div className="w-3 h-3 rounded-full bg-gdg-green" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
          Viva <span className="text-gdg-blue">G</span>
          <span className="text-gdg-red">D</span>
          <span className="text-gdg-yellow">G</span>
        </h1>
        <p className="text-dark-text-secondary text-lg max-w-xl mx-auto">
          Community events platform. Stay updated with the latest workshops, meetups, and tech talks.
        </p>
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gdg-blue hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Open Admin Panel
        </Link>
      </div>

      {/* Upcoming Events */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Upcoming Events</h2>
        {loading ? (
          <div className="text-center py-12 text-dark-text-secondary">
            <div className="inline-block w-8 h-8 border-2 border-dark-text-secondary border-t-white rounded-full animate-spin mb-3" />
            <p>Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 bg-dark-card rounded-xl border border-dark-border">
            <svg className="w-16 h-16 mx-auto mb-4 text-dark-text-secondary opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-dark-text-secondary text-lg mb-1">No events scheduled</p>
            <p className="text-dark-text-secondary text-sm">Check back later or create events from the admin panel.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-gdg-blue/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-white truncate">{event.name}</h3>
                  {event.notification_enabled && (
                    <span className="shrink-0 w-2 h-2 rounded-full bg-gdg-green animate-pulse" title="Notification active" />
                  )}
                </div>
                <p className="text-dark-text-secondary text-sm mb-3 line-clamp-2" style={{
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {event.description}
                </p>
                <div className="flex flex-col gap-1 text-xs text-dark-text-secondary">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-gdg-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {event.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-gdg-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.venue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
