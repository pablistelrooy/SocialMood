import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SwipeDiscovery } from './components/SwipeDiscovery';
import { EventsView } from './components/EventsView';
import { ChatView } from './components/ChatView';
import { MembershipView } from './components/MembershipView';
import { ProfileEditor } from './components/ProfileEditor';
import { MatchModal } from './components/MatchModal';
import { EventDetailModal } from './components/EventDetailModal';
import { AndroidApiModal } from './components/AndroidApiModal';

import { 
  UserProfile, 
  BarEvent, 
  BarVenue, 
  MatchRecord, 
  MembershipPlan, 
  MembershipTier 
} from './types';
import { 
  CURRENT_USER, 
  INITIAL_PROFILES, 
  BAR_VENUES, 
  UPCOMING_EVENTS, 
  MEMBERSHIP_PLANS, 
  INITIAL_MATCHES 
} from './data/mockData';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'swipe' | 'events' | 'chats' | 'membership' | 'profile'>('swipe');

  // Application Data States
  const [currentUser, setCurrentUser] = useState<UserProfile>(CURRENT_USER);
  const [profiles, setProfiles] = useState<UserProfile[]>(INITIAL_PROFILES);
  const [events, setEvents] = useState<BarEvent[]>(UPCOMING_EVENTS);
  const [venues, setVenues] = useState<BarVenue[]>(BAR_VENUES);
  const [matches, setMatches] = useState<MatchRecord[]>(INITIAL_MATCHES);
  const [membershipPlans, setMembershipPlans] = useState<MembershipPlan[]>(MEMBERSHIP_PLANS);

  // Filters State
  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [selectedIntent, setSelectedIntent] = useState<string>('ALL');

  // Modal & Selection States
  const [activeMatchForModal, setActiveMatchForModal] = useState<MatchRecord | null>(null);
  const [selectedEventForModal, setSelectedEventForModal] = useState<BarEvent | null>(null);
  const [activeChatMatchId, setActiveChatMatchId] = useState<string | null>(matches[0]?.id || null);
  const [showAndroidDocs, setShowAndroidDocs] = useState<boolean>(false);

  // Load initial backend state if available
  useEffect(() => {
    fetch('/api/me')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.user) setCurrentUser(data.user);
      })
      .catch(() => {});

    fetch('/api/profiles')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.profiles) setProfiles(data.profiles);
      })
      .catch(() => {});

    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.events) setEvents(data.events);
      })
      .catch(() => {});

    fetch('/api/matches')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.matches) setMatches(data.matches);
      })
      .catch(() => {});
  }, []);

  // Filtered Profiles
  const filteredProfiles = profiles.filter(p => {
    const matchSector = selectedSector === 'ALL' || p.locationSector.toLowerCase().includes(selectedSector.toLowerCase());
    const matchIntent = selectedIntent === 'ALL' || p.socialIntent === selectedIntent;
    return matchSector && matchIntent;
  });

  // Handle Swipe (Like / Pass / Super Like)
  const handleSwipe = async (targetUserId: string, action: 'LIKE' | 'PASS' | 'SUPER_LIKE') => {
    try {
      const res = await fetch('/api/swipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUserId, action })
      });
      const data = await res.json();

      if (data.success) {
        if (data.isMatch && data.match) {
          setMatches(prev => [data.match, ...prev]);
          setActiveMatchForModal(data.match);
          setActiveChatMatchId(data.match.id);
        }
      }
    } catch (err) {
      console.error("Swipe error", err);
    }
  };

  // Reset Discovery Deck
  const handleResetDeck = async () => {
    try {
      await fetch('/api/profiles/reset', { method: 'POST' });
      const res = await fetch('/api/profiles');
      const data = await res.json();
      if (data.success && data.profiles) {
        setProfiles(data.profiles);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Event RSVP
  const handleEventRsvp = async (eventId: string, status: 'GOING' | 'INTERESTED' | 'NOT_GOING') => {
    try {
      const res = await fetch(`/api/events/${eventId}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success && data.event) {
        setEvents(prev => prev.map(e => e.id === eventId ? data.event : e));
        if (selectedEventForModal?.id === eventId) {
          setSelectedEventForModal(data.event);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Upgrade Membership Tier
  const handleUpgradeTier = async (tier: MembershipTier) => {
    try {
      const res = await fetch('/api/memberships/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier })
      });
      const data = await res.json();
      if (data.success) {
        setCurrentUser(prev => ({ ...prev, membershipTier: tier }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Update Profile
  const handleSaveProfile = async (updated: Partial<UserProfile>) => {
    try {
      const res = await fetch('/api/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Unread messages counter
  const unreadCount = matches.reduce((acc, m) => acc + (m.unreadCount || 0), 0);

  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans text-[#1A1A1A] flex flex-col antialiased selection:bg-[#E67E22] selection:text-white pb-20 md:pb-8">
      
      {/* Top Main Navigation Header */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        membershipTier={currentUser.membershipTier}
        unreadCount={unreadCount}
        onOpenAndroidDocs={() => setShowAndroidDocs(true)}
        matchesCount={matches.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto py-2 sm:py-4">
        {activeTab === 'swipe' && (
          <SwipeDiscovery
            profiles={filteredProfiles}
            currentUser={currentUser}
            onSwipe={handleSwipe}
            onResetDeck={handleResetDeck}
            onSelectEventView={() => setActiveTab('events')}
            onOpenProfileDetail={(profile) => {}}
            selectedSector={selectedSector}
            onSectorChange={setSelectedSector}
            selectedIntent={selectedIntent}
            onIntentChange={setSelectedIntent}
          />
        )}

        {activeTab === 'events' && (
          <EventsView
            events={events}
            venues={venues}
            currentUser={currentUser}
            onSelectEvent={(event) => setSelectedEventForModal(event)}
            onRsvp={handleEventRsvp}
            onOpenMembership={() => setActiveTab('membership')}
          />
        )}

        {activeTab === 'chats' && (
          <ChatView
            matches={matches}
            activeMatchId={activeChatMatchId}
            onSelectMatch={(matchId) => setActiveChatMatchId(matchId)}
            currentUser={currentUser}
            venues={venues}
            events={events}
          />
        )}

        {activeTab === 'membership' && (
          <MembershipView
            plans={membershipPlans}
            currentUser={currentUser}
            onUpgradeTier={handleUpgradeTier}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileEditor
            currentUser={currentUser}
            onSaveProfile={handleSaveProfile}
            onOpenMembership={() => setActiveTab('membership')}
          />
        )}
      </main>

      {/* Modals */}
      <MatchModal
        match={activeMatchForModal}
        currentUser={currentUser}
        onClose={() => setActiveMatchForModal(null)}
        onGoToChat={(matchId, initialMessage) => {
          setActiveMatchForModal(null);
          setActiveChatMatchId(matchId);
          setActiveTab('chats');
        }}
      />

      <EventDetailModal
        event={selectedEventForModal}
        currentUser={currentUser}
        onClose={() => setSelectedEventForModal(null)}
        onRsvp={handleEventRsvp}
        onOpenMembership={() => {
          setSelectedEventForModal(null);
          setActiveTab('membership');
        }}
      />

      {showAndroidDocs && (
        <AndroidApiModal onClose={() => setShowAndroidDocs(false)} />
      )}

    </div>
  );
}
