'use client';

import { useState, useEffect, FormEvent } from 'react';

interface Event {
  id: string;
  name: string;
  description: string;
  time: string;
  venue: string;
  notification_enabled: boolean;
  created_at: string;
}

export default function AdminPanel() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('');
  const [venue, setVenue] = useState('');

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/events');
      if (!res.ok) throw new Error('Failed to fetch events');
      const data: Event[] = await res.json();
      setEvents(data);
    } catch {
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const resetForm = () => {
    setName('');
    setDescription('');
    setTime('');
    setVenue('');
    setEditingId(null);
  };

  const showSuccess = (msg: string) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload = { name, description, time, venue };

    try {
      if (editingId) {
        const res = await fetch(`/api/events/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Failed to update event');
        showSuccess('Event updated successfully!');
      } else {
        const res = await fetch('/api/events', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Failed to create event');
        showSuccess('Event created successfully!');
      }
      resetForm();
      await fetchEvents();
    } catch {
      setError(editingId ? 'Failed to update event' : 'Failed to create event');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleNotification = async (eventId: string, currentState: boolean) => {
    try {
      const res = await fetch(`/api/events/${eventId}/notification`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notification_enabled: !currentState }),
      });
      if (!res.ok) throw new Error('Failed to toggle notification');
      await fetchEvents();
      showSuccess(`Notification ${!currentState ? 'enabled' : 'disabled'}!`);
    } catch {
      setError('Failed to toggle notification');
    }
  };

  const deleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      const res = await fetch(`/api/events/${eventId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete event');
      await fetchEvents();
      showSuccess('Event deleted!');
    } catch {
      setError('Failed to delete event');
    }
  };

  const startEdit = (event: Event) => {
    setName(event.name);
    setDescription(event.description);
    setTime(event.time);
    setVenue(event.venue);
    setEditingId(event.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-gdg-blue" />
            <div className="w-2 h-2 rounded-full bg-gdg-red" />
            <div className="w-2 h-2 rounded-full bg-gdg-yellow" />
            <div className="w-2 h-2 rounded-full bg-gdg-green" />
          </div>
          <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
        </div>
        <p className="text-dark-text-secondary">
          Manage events and control which notifications are displayed on the website.
        </p>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-4 p-4 bg-red-900/40 border border-red-700/60 rounded-lg text-red-200 flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-400 hover:text-red-200 ml-4 text-lg leading-none">&times;</button>
        </div>
      )}
      {success && (
        <div className="mb-4 p-4 bg-green-900/40 border border-green-700/60 rounded-lg text-green-200">
          {success}
        </div>
      )}

      {/* Event Form */}
      <div className="bg-dark-card rounded-xl p-6 mb-8 border border-dark-border">
        <h2 className="text-xl font-semibold text-white mb-4">
          {editingId ? 'Edit Event' : 'Create New Event'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="event-name" className="block text-sm font-medium text-dark-text-secondary mb-1">
                Event Name *
              </label>
              <input
                id="event-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter event name"
                required
                className="w-full px-4 py-2.5 bg-dark-input border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gdg-blue focus:ring-1 focus:ring-gdg-blue transition-colors"
              />
            </div>
            <div>
              <label htmlFor="event-venue" className="block text-sm font-medium text-dark-text-secondary mb-1">
                Venue *
              </label>
              <input
                id="event-venue"
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Enter event venue"
                required
                className="w-full px-4 py-2.5 bg-dark-input border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gdg-blue focus:ring-1 focus:ring-gdg-blue transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="event-time" className="block text-sm font-medium text-dark-text-secondary mb-1">
              Date &amp; Time *
            </label>
            <input
              id="event-time"
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="e.g., Feb 15, 2026 at 6:00 PM"
              required
              className="w-full px-4 py-2.5 bg-dark-input border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gdg-blue focus:ring-1 focus:ring-gdg-blue transition-colors"
            />
          </div>

          <div>
            <label htmlFor="event-description" className="block text-sm font-medium text-dark-text-secondary mb-1">
              Description *
            </label>
            <textarea
              id="event-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter event description"
              required
              rows={3}
              className="w-full px-4 py-2.5 bg-dark-input border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gdg-blue focus:ring-1 focus:ring-gdg-blue transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 bg-gdg-blue hover:bg-blue-600 disabled:bg-blue-800 disabled:opacity-60 text-white font-medium rounded-lg transition-colors"
            >
              {submitting ? 'Saving...' : editingId ? 'Update Event' : 'Create Event'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2.5 bg-dark-card-hover hover:bg-gray-700 text-white font-medium rounded-lg border border-dark-border transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Events List */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h2 className="text-xl font-semibold text-white mb-4">
          Events ({events.length})
        </h2>

        {loading ? (
          <div className="text-center py-12 text-dark-text-secondary">
            <div className="inline-block w-8 h-8 border-2 border-dark-text-secondary border-t-white rounded-full animate-spin mb-3" />
            <p>Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 text-dark-text-secondary">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-lg mb-1">No events yet</p>
            <p className="text-sm">Create your first event using the form above.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-dark-bg border border-dark-border rounded-lg p-4 hover:border-gdg-blue/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-white truncate">{event.name}</h3>
                      {event.notification_enabled && (
                        <span className="shrink-0 inline-flex items-center px-2 py-0.5 bg-green-900/50 border border-green-700/60 text-green-300 text-xs font-medium rounded-full animate-pulse-glow">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                          </svg>
                          LIVE
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-dark-text-secondary mb-2" style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}>
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-dark-text-secondary">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-gdg-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-gdg-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Notification Toggle */}
                    <button
                      onClick={() => toggleNotification(event.id, event.notification_enabled)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
                        event.notification_enabled
                          ? 'bg-gdg-green/20 border border-gdg-green/40 text-green-300 hover:bg-gdg-green/30'
                          : 'bg-dark-card-hover border border-dark-border text-dark-text-secondary hover:text-white hover:border-gray-500'
                      }`}
                      title={event.notification_enabled ? 'Disable notification' : 'Enable notification'}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                      {event.notification_enabled ? 'ON' : 'OFF'}
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => startEdit(event)}
                      className="p-2 hover:bg-dark-card-hover rounded-lg text-dark-text-secondary hover:text-white border border-transparent hover:border-dark-border transition-colors"
                      title="Edit event"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className="p-2 hover:bg-red-900/30 rounded-lg text-dark-text-secondary hover:text-red-400 border border-transparent hover:border-red-800/40 transition-colors"
                      title="Delete event"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
