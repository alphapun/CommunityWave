// screens/JobDiscoveryScreen.js
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanGestureHandler,
  Animated,
  Dimensions,
  TouchableOpacity,
  Modal,
  ScrollView
} from 'react-native';
import { COLORS } from '../constants/Colors';
import Icon from 'react-native-vector-icons/Feather';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;

export default function JobDiscoveryScreen() {
  const [jobs, setJobs] = useState([
    {
      id: '1',
      title: 'Software Developer',
      employer: 'Tech Solutions Pty Ltd',
      salary: 35,
      type: 'Full-time',
      location: 'Melbourne CBD',
      rating: 4.5,
      visaSponsorship: true,
      description: 'Looking for a React Native developer...'
    },
    {
      id: '2',
      title: 'Kitchen Assistant',
      employer: 'Malabar Restaurant',
      salary: 22,
      type: 'Part-time',
      location: 'Harris Park',
      rating: 4.2,
      visaSponsorship: false,
      description: 'Experience with South Indian cuisine preferred...'
    }
  ]);
  
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    jobType: 'all',
    visaSponsorship: false,
    industry: 'all'
  });

  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  const onSwipeLeft = () => {
    // Skip job
    Animated.timing(translateX, {
      toValue: -width,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      nextJob();
    });
  };

  const onSwipeRight = () => {
    // Apply for job
    Animated.timing(translateX, {
      toValue: width,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      handleApply(jobs[currentJobIndex]);
      nextJob();
    });
  };

  const nextJob = () => {
    if (currentJobIndex < jobs.length - 1) {
      setCurrentJobIndex(currentJobIndex + 1);
      translateX.setValue(0);
      translateY.setValue(0);
      rotate.setValue(0);
    }
  };

  const handleApply = (job) => {
    // Handle job application
    console.log('Applied to:', job.title);
  };

  const currentJob = jobs[currentJobIndex];

  if (!currentJob) {
    return (
      <View style={[styles.container, styles.emptyState]}>
        <Icon name="briefcase" size={80} color={COLORS.gray} />
        <Text style={styles.emptyTitle}>No More Jobs!</Text>
        <Text style={styles.emptySubtitle}>Check back later for new opportunities</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Filters Button */}
      <TouchableOpacity
        style={styles.filtersButton}
        onPress={() => setShowFilters(true)}
      >
        <Icon name="filter" size={20} color={COLORS.white} />
        <Text style={styles.filtersText}>Filters</Text>
      </TouchableOpacity>

      {/* Job Card */}
      <Animated.View
        style={[
          styles.jobCard,
          {
            transform: [
              { translateX },
              { rotate: rotate.interpolate({
                inputRange: [-width/2, 0, width/2],
                outputRange: ['-10deg', '0deg', '10deg'],
              })}
            ]
          }
        ]}
      >
        <View style={styles.jobHeader}>
          <Text style={styles.jobTitle}>{currentJob.title}</Text>
          <Text style={styles.jobEmployer}>{currentJob.employer}</Text>
          <View style={styles.jobMeta}>
            <Text style={styles.jobSalary}>${currentJob.salary}/hr</Text>
            <Text style={styles.jobType}>{currentJob.type}</Text>
            <View style={styles.rating}>
              <Icon name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingText}>{currentJob.rating}</Text>
            </View>
          </View>
        </View>

        <View style={styles.jobDetails}>
          <View style={styles.detailRow}>
            <Icon name="map-pin" size={16} color={COLORS.gray} />
            <Text style={styles.detailText}>{currentJob.location}</Text>
          </View>
          
          {currentJob.visaSponsorship && (
            <View style={styles.visaTag}>
              <Text style={styles.visaText}>Visa Sponsorship Available</Text>
            </View>
          )}
          
          <Text style={styles.jobDescription}>{currentJob.description}</Text>
        </View>
      </Animated.View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.skipButton} onPress={onSwipeLeft}>
          <Icon name="x" size={30} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={onSwipeRight}>
          <Icon name="heart" size={30} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Filters Modal */}
      <Modal visible={showFilters} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Job Filters</Text>
            {/* Filter options would go here */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowFilters(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
    paddingHorizontal: 20,
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 20,
  },
  emptySubtitle: {
    fontSize: 16,
    color: COLORS.gray,
    marginTop: 10,
    textAlign: 'center',
  },
  filtersButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'flex-end',
    marginTop: 20,
    marginBottom: 20,
  },
  filtersText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: 5,
  },
  jobCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 25,
    flex: 1,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  jobHeader: {
    marginBottom: 20,
  },
  jobTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  jobEmployer: {
    fontSize: 16,
    color: COLORS.secondary,
    marginBottom: 15,
  },
  jobMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  jobSalary: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginRight: 15,
  },
  jobType: {
    backgroundColor: COLORS.accent,
    color: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '600',
    marginRight: 15,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    color: COLORS.gray,
    fontWeight: '600',
  },
  jobDetails: {
    flex: 1,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.gray,
  },
  visaTag: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  visaText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  jobDescription: {
    fontSize: 16,
    color: COLORS.dark,
    lineHeight: 24,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 30,
  },
  skipButton: {
    backgroundColor: COLORS.gray,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 30,
    width: width * 0.85,
    maxHeight: height * 0.7,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 20,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  closeButtonText: {
    color: COLORS.white,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});