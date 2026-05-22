import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Creature, Achievement, Challenge, MascotStats, MascotEvolution, NotificationSettings, PrivacySettings, Device } from '../types';
import { CREATURES, ACHIEVEMENTS, CHALLENGES } from '../constants';

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  capturedCreatures: string[];
  captureCreature: (id: string) => void;
  earnedAchievements: string[];
  activityLogs: { date: string, km: number, minutes: number }[];
  addActivity: (km: number, minutes: number) => void;
  loading: boolean;
  updateMascot: (updates: Partial<MascotStats>) => void;
  activeSession: {
    isActive: boolean;
    startTime: number | null;
    distance: number;
    steps: number;
    speed: number;
    accuracy: number | null;
    path: { lat: number, lng: number }[];
    lastPos: { lat: number, lng: number, timestamp: number } | null;
  };
  startSession: () => void;
  stopSession: () => void;
  updateSession: (lat: number, lng: number, accuracy: number) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  updatePrivacySettings: (settings: Partial<PrivacySettings>) => void;
  linkDevice: (device: Device) => void;
  unlinkDevice: (deviceId: string) => void;
  joinClass: (classCode: string, schoolName: string, className: string) => void;
  leaveClass: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_MASCOT: MascotStats = {
  id: 'mascot_1',
  name: 'Sparky',
  level: 1,
  xp: 0,
  nextLevelXp: 100,
  energy: 80,
  happiness: 80,
  evolution: 'sedentario'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [capturedCreatures, setCapturedCreatures] = useState<string[]>([]);
  const [earnedAchievements, setEarnedAchievements] = useState<string[]>([]);
  const [activityLogs, setActivityLogs] = useState<{ date: string, km: number, minutes: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSession, setActiveSession] = useState<{
    isActive: boolean;
    startTime: number | null;
    distance: number;
    steps: number;
    speed: number;
    accuracy: number | null;
    path: { lat: number, lng: number }[];
    lastPos: { lat: number, lng: number, timestamp: number } | null;
  }>({
    isActive: false,
    startTime: null,
    distance: 0,
    steps: 0,
    speed: 0,
    accuracy: null,
    path: [],
    lastPos: null
  });

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const startSession = () => {
    setActiveSession({
      isActive: true,
      startTime: Date.now(),
      distance: 0,
      steps: 0,
      speed: 0,
      accuracy: null,
      path: [],
      lastPos: null
    });
  };

  const stopSession = () => {
    if (activeSession.isActive && activeSession.startTime) {
      const durationMin = Math.floor((Date.now() - activeSession.startTime) / 60000);
      addActivity(activeSession.distance, durationMin > 0 ? durationMin : 1);
    }
    setActiveSession(prev => ({ ...prev, isActive: false }));
  };

  const updateSession = (lat: number, lng: number, accuracy: number) => {
    setActiveSession(prev => {
      const now = Date.now();
      
      // Always update current accuracy for UI status
      if (!prev.isActive) {
        return { ...prev, accuracy };
      }
      
      // 1. Accuracy Filter: Increase threshold to be more permissive (60m)
      if (accuracy > 60) {
        return { ...prev, accuracy };
      }

      let newDistance = prev.distance;
      let newSteps = prev.steps;
      let newSpeed = prev.speed;

      if (prev.lastPos) {
        const d = calculateDistance(prev.lastPos.lat, prev.lastPos.lng, lat, lng);
        const timeDiffSeconds = (now - prev.lastPos.timestamp) / 1000;

        // Ensure time has actually passed
        if (timeDiffSeconds <= 0) return { ...prev, accuracy };

        const instantSpeed = d / (timeDiffSeconds / 3600);

        // 2. Sanity Check: Ignore speed spikes > 30 km/h (jumping or driving)
        if (instantSpeed > 30) return { ...prev, accuracy };

        // 3. Movement threshold: Add distance only if movement > 3 meters
        if (d > 0.003) {
          newDistance += d;
          // Step Estimation: 0.70m per step as requested
          newSteps += Math.round((d * 1000) / 0.70);
          
          // 4. Speed Smoothing (Exponential Moving Average)
          // currentSpeed = alpha * instantSpeed + (1 - alpha) * lastSpeed
          const alpha = 0.3; 
          newSpeed = (alpha * instantSpeed) + ((1 - alpha) * prev.speed);
        } else {
          // If stationary for more than 5 seconds, speed should drop towards 0
          if (timeDiffSeconds > 5) {
            newSpeed = prev.speed * 0.5;
            if (newSpeed < 0.1) newSpeed = 0;
          }
        }
      }
      
      return {
        ...prev,
        distance: newDistance,
        steps: newSteps,
        speed: newSpeed,
        accuracy: accuracy,
        lastPos: { lat, lng, timestamp: now },
        path: [...prev.path, { lat, lng }]
      };
    });
  };

  // Load from localStorage for persistence in demo
  useEffect(() => {
    const savedUser = localStorage.getItem('active_kids_user');
    const savedCaptures = localStorage.getItem('active_kids_captures');
    const savedAchievements = localStorage.getItem('active_kids_achievements');
    const savedLogs = localStorage.getItem('active_kids_logs');

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      // Ensure mascot exists
      if (!parsedUser.mascot) {
        parsedUser.mascot = { ...INITIAL_MASCOT };
      }
      setUser(parsedUser);
    }
    if (savedCaptures) setCapturedCreatures(JSON.parse(savedCaptures));
    if (savedAchievements) setEarnedAchievements(JSON.parse(savedAchievements));
    if (savedLogs) setActivityLogs(JSON.parse(savedLogs));
    
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('active_kids_user', JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('active_kids_captures', JSON.stringify(capturedCreatures));
  }, [capturedCreatures]);

  useEffect(() => {
    localStorage.setItem('active_kids_achievements', JSON.stringify(earnedAchievements));
  }, [earnedAchievements]);

  useEffect(() => {
    localStorage.setItem('active_kids_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  const getEvolution = (level: number): MascotEvolution => {
    if (level >= 50) return 'leyenda';
    if (level >= 25) return 'entrenador';
    if (level >= 10) return 'explorador';
    if (level >= 3) return 'activo';
    return 'sedentario';
  };

  const updateMascot = (updates: Partial<MascotStats>) => {
    if (!user || !user.mascot) return;
    
    const updatedMascot = { ...user.mascot, ...updates };
    updatedMascot.evolution = getEvolution(updatedMascot.level);
    
    setUser({ ...user, mascot: updatedMascot });
  };

  const captureCreature = (id: string) => {
    // Check if we are passing a dynamic ID (e.g., "1-1684...") and extract the base ID ("1")
    const baseId = id.split('-')[0];
    
    if (!capturedCreatures.includes(baseId)) {
      setCapturedCreatures(prev => [...prev, baseId]);
      const creature = CREATURES.find(c => c.id === baseId);
      
      if (creature && user && user.mascot) {
        // Mascot gains XP
        const distanceBonus = activeSession.isActive ? Math.min(1, activeSession.distance) : 0;
        const xpGain = Math.round(creature.points * (1 + distanceBonus));
        
        let newXp = user.mascot.xp + xpGain;
        let newLevel = user.mascot.level;
        let nextXp = user.mascot.nextLevelXp;

        while (newXp >= nextXp) {
          newXp -= nextXp;
          newLevel++;
          nextXp = Math.floor(nextXp * 1.5);
        }

        const updatedMascot = { 
          ...user.mascot, 
          xp: newXp, 
          level: newLevel, 
          nextLevelXp: nextXp,
          happiness: Math.min(100, user.mascot.happiness + 10)
        };

        updatedMascot.evolution = getEvolution(newLevel);

        setUser({ 
          ...user, 
          points: user.points + creature.points,
          mascot: updatedMascot
        });
      }
    }
  };

  const addActivity = (km: number, minutes: number) => {
    const today = new Date().toISOString().split('T')[0];
    const newLogs = [...activityLogs];
    const todayIndex = newLogs.findIndex(l => l.date === today);

    if (todayIndex > -1) {
      newLogs[todayIndex].km += km;
      newLogs[todayIndex].minutes += minutes;
    } else {
      newLogs.push({ date: today, km, minutes });
    }
    setActivityLogs(newLogs);

    if (user && user.mascot) {
      const newTotalKm = user.totalKm + km;
      const newTotalMinutes = user.totalMinutes + minutes;
      
      // Mascot XP gain from activity (1 XP per 0.1km approximately, or custom logic)
      const xpGain = Math.floor(km * 100);
      let newXp = user.mascot.xp + xpGain;
      let newLevel = user.mascot.level;
      let nextXp = user.mascot.nextLevelXp;

      while (newXp >= nextXp) {
        newXp -= nextXp;
        newLevel++;
        nextXp = Math.floor(nextXp * 1.5);
      }

      const updatedMascot = { 
        ...user.mascot, 
        xp: newXp, 
        level: newLevel, 
        nextLevelXp: nextXp,
        energy: Math.max(0, user.mascot.energy - (km * 10)), // Activity consumes energy
        happiness: Math.min(100, user.mascot.happiness + (km * 5)) // Walking makes mascot happy
      };

      updatedMascot.evolution = getEvolution(newLevel);
      
      // Check for achievements
      const newlyEarned: string[] = [];
      ACHIEVEMENTS.forEach(ach => {
        if (!earnedAchievements.includes(ach.id)) {
          if (ach.type === 'distance' && newTotalKm >= ach.threshold) newlyEarned.push(ach.id);
          if (ach.type === 'time' && newTotalMinutes >= ach.threshold) newlyEarned.push(ach.id);
        }
      });

      if (newlyEarned.length > 0) {
        setEarnedAchievements(prev => [...prev, ...newlyEarned]);
        const bonusPoints = newlyEarned.reduce((total, id) => {
          const ach = ACHIEVEMENTS.find(a => a.id === id);
          return total + (ach?.pointsReward || 0);
        }, 0);
        setUser({ 
          ...user, 
          totalKm: newTotalKm, 
          totalMinutes: newTotalMinutes, 
          points: user.points + (km * 10) + bonusPoints,
          mascot: updatedMascot
        });
      } else {
        setUser({ 
          ...user, 
          totalKm: newTotalKm, 
          totalMinutes: newTotalMinutes, 
          points: user.points + (km * 10),
          mascot: updatedMascot
        });
      }
    }
  };

  const updateNotificationSettings = (settings: Partial<NotificationSettings>) => {
    if (!user) return;
    const currentSettings = user.notificationSettings || {
      general: true,
      activityReminders: true,
      nearbyCreatures: true,
      dailyChallenges: true,
      mascotEvolution: true
    };
    setUser({
      ...user,
      notificationSettings: { ...currentSettings, ...settings }
    });
  };

  const updatePrivacySettings = (settings: Partial<PrivacySettings>) => {
    if (!user) return;
    const currentSettings = user.privacySettings || {
      shareLocation: true,
      saveActivity: true,
      showInRankings: true,
      schoolConnections: true
    };
    setUser({
      ...user,
      privacySettings: { ...currentSettings, ...settings }
    });
  };

  const linkDevice = (device: Device) => {
    if (!user) return;
    const devices = user.linkedDevices || [];
    const existingIndex = devices.findIndex(d => d.id === device.id);
    
    let newDevices;
    if (existingIndex > -1) {
      newDevices = [...devices];
      newDevices[existingIndex] = { ...device, connected: true, lastSync: new Date().toISOString() };
    } else {
      newDevices = [...devices, { ...device, connected: true, lastSync: new Date().toISOString() }];
    }
    
    setUser({ ...user, linkedDevices: newDevices });
  };

  const unlinkDevice = (deviceId: string) => {
    if (!user) return;
    const devices = user.linkedDevices || [];
    const newDevices = devices.filter(d => d.id !== deviceId);
    setUser({ ...user, linkedDevices: newDevices });
  };

  const joinClass = (classCode: string, schoolName: string, className: string) => {
    if (!user) return;
    setUser({
      ...user,
      classId: classCode,
      school: schoolName,
      grade: className // Using grade as class name for now
    });
  };

  const leaveClass = () => {
    if (!user) return;
    setUser({
      ...user,
      classId: undefined,
      school: undefined,
      grade: undefined
    });
  };

  return (
    <AppContext.Provider value={{
      user, setUser,
      capturedCreatures, captureCreature,
      earnedAchievements,
      activityLogs, addActivity,
      loading,
      updateMascot,
      activeSession, startSession, stopSession, updateSession,
      updateNotificationSettings,
      updatePrivacySettings,
      linkDevice,
      unlinkDevice,
      joinClass,
      leaveClass
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
