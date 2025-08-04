// screens/EventHubScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Share,
  Linking
} from 'react-native';
import { COLORS } from '../constants/Colors';
import Icon from 'react-native-vector-icons/Feather';

export default function EventHubScreen() {
  const [events, setEvents] = useState([]);
  const [selectedView, setSelectedView] = useState('upcoming'); // upcoming, calendar

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => {
    // Mock data - Replace with Firebase queries
    const mockEvents = [
      {
        id: '1',
        title: 'Onam Celebration 2025',
        date: new Date('2025-08-25'),
        time: '10:00 AM',
        location: 'Federation Square, Melbourne',
        organizer: 'Kerala Association of Victoria',
        verified: true,
        attendees: 145,
        description: 'Join us for the grand Onam celebration with traditional food, music, and dance.',
        rsvpRequired: true,
        isOnline: false,
        category: 'festival'
      },
      {
        id: '2',
        title: 'Malayalam Movie Night',
        date: new Date('2025-08-15'),
        time: '7:00 PM',
        location: 'Community Hall, Harris Park',
        organizer: 'Sydney Malayalam Club',
        verified: true,
        attendees: 67,
        description: 'Screening of latest Malayalam blockbuster with English subtitles.',
        rsvpRequired: true,
        isOnline: false,
        category: 'entertainment'
      },
      {
        id: '3',
        title: 'Kerala Cuisine Cooking Class',
        date: new Date('2025-08-20'),
        time: '2:00 PM',
        location: 'Online via Zoom',
        organizer: 'Priya Menon',
        verified: false,
        attendees: 23,
        description: 'Learn to make authentic Kerala dishes from home.',
        rsvpRequired: true,
        isOnline: true,
        category: 'workshop'
      }
    ];
    setEvents(mockEvents);
  };

  const handleRSVP = (eventId) => {
    Alert.alert(
      'RSVP Confirmation',
      'Would you like to RSVP for this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Yes, RSVP', 
          onPress: () => {
            // Handle RSVP logic
            Alert.alert('Success', 'Your RSVP has been confirmed!');
          }
        }
      ]
    );
  };

  const handleShareToWhatsApp = async (event) => {
    const message = `Check out this event: ${event.title}\nDate: ${event.date.toLocaleDateString()}\nLocation: ${event.location}\n\nJoin us!`;
    
    try {
      await Share.share({
        message: message,
        title: event.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const formatDate = (date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-AU', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'festival': return 'star';
      case 'entertainment': return 'play';
      case 'workshop': return 'book';
      default: return 'calendar';
    }
  };

  const renderEvent = ({ item }) => (
    <View style={eventStyles.eventCard}>
      <View style={eventStyles.eventHeader}>
        <View style={eventStyles.eventDate}>
          <Text style={eventStyles.dateText}>{formatDate(item.date)}</Text>
          <Text style={eventStyles.timeText}>{item.time}</Text>
        </View>
        
        <View style={eventStyles.eventCategory}>
          <Icon 
            name={getCategoryIcon(item.category)} 
            size={16} 
            color={COLORS.primary} 
          />
        </View>
      </View>
      
      <View style={eventStyles.eventContent}>
        <View style={eventStyles.titleRow}>
          <Text style={eventStyles.eventTitle}>{item.title}</Text>
          {item.verified && (
            <View style={eventStyles.verifiedBadge}>
              <Icon name="check" size={12} color={COLORS.white} />
            </View>
          )}
        </View>
        
        <Text style={eventStyles.organizer}>by {item.organizer}</Text>
        
        <View style={eventStyles.eventDetails}>
          <View style={eventStyles.detailRow}>
            <Icon 
              name={item.isOnline ? "monitor" : "map-pin"} 
              size={14} 
              color={COLORS.gray} 
            />
            <Text style={eventStyles.detailText}>{item.location}</Text>
          </View>
          
          <View style={eventStyles.detailRow}>
            <Icon name="users" size={14} color={COLORS.gray} />
            <Text style={eventStyles.detailText}>{item.attendees} attending</Text>
          </View>
        </View>
        
        <Text style={eventStyles.description}>{item.description}</Text>
        
        <View style={eventStyles.eventActions}>
          <TouchableOpacity
            style={eventStyles.rsvpButton}
            onPress={() => handleRSVP(item.id)}
          >
            <Icon name="check" size={16} color={COLORS.white} />
            <Text style={eventStyles.rsvpText}>RSVP</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={eventStyles.shareButton}
            onPress={() => handleShareToWhatsApp(item)}
          >
            <Icon name="share" size={16} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={eventStyles.container}>
      {/* View Toggle */}
      <View style={eventStyles.viewToggle}>
        <TouchableOpacity
          style={[
            eventStyles.toggleButton,
            selectedView === 'upcoming' && eventStyles.activeToggle
          ]}
          onPress={() => setSelectedView('upcoming')}
        >
          <Text style={[
            eventStyles.toggleText,
            selectedView === 'upcoming' && eventStyles.activeToggleText
          ]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            eventStyles.toggleButton,
            selectedView === 'calendar' && eventStyles.activeToggle
          ]}
          onPress={() => setSelectedView('calendar')}
        >
          <Text style={[
            eventStyles.toggleText,
            selectedView === 'calendar' && eventStyles.activeToggleText
          ]}>
            Calendar
          </Text>
        </TouchableOpacity>
      </View>

      {/* Events List */}
      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={eventStyles.eventsList}
      />
    </View>
  );
}

const eventStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 15,
    borderRadius: 25,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 20,
  },
  activeToggle: {
    backgroundColor: COLORS.primary,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray,
  },
  activeToggleText: {
    color: COLORS.white,
  },
  eventsList: {
    paddingHorizontal: 20,
  },
  eventCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  eventDate: {
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  timeText: {
    fontSize: 12,
    color: COLORS.light,
  },
  eventCategory: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 20,
  },
  eventContent: {
    padding: 20,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    flex: 1,
  },
  verifiedBadge: {
    backgroundColor: COLORS.accent,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  organizer: {
    fontSize: 14,
    color: COLORS.secondary,
    marginBottom: 15,
  },
  eventDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.gray,
    marginLeft: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.dark,
    lineHeight: 20,
    marginBottom: 20,
  },
  eventActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rsvpButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  rsvpText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: 5,
  },
  shareButton: {
    backgroundColor: COLORS.light,
    padding: 10,
    borderRadius: 20,
  },
});
