import React from "react";
import { View, StyleSheet, Dimensions, Platform } from "react-native";
import { Text, Card, useTheme } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";

const { width } = Dimensions.get("window");

// --- Colors ---
export const COLORS = {
  primary: "#0D9488", // Teal
  secondary: "#0F172A", // Navy Blue
  accent: "#2DD4BF", // Light Teal
  background: "#F8FAFC",
  white: "#FFFFFF",
  slate: "#64748B",
  error: "#EF4444",
};

// --- Animated Container ---
export const AnimatedView = ({ children, delay = 0, style }: any) => (
  <Animated.View entering={FadeInDown.delay(delay).springify()} style={style}>
    {children}
  </Animated.View>
);

// --- Stat Card (E-Gov Style) ---
export const StatCard = ({ label, value, icon, trend, trendValue }: any) => {
  const theme = useTheme();
  return (
    <Card style={styles.statCard}>
      <Card.Content>
        <View style={styles.statHeader}>
          <View style={[styles.statIconBox, { backgroundColor: COLORS.primary + "20" }]}>
            <Icon name={icon} size={24} color={COLORS.primary} />
          </View>
          {trend && (
             <View style={[styles.trendBadge, { backgroundColor: trend === 'up' ? '#DCFCE7' : '#FEE2E2' }]}>
                <Text style={{ fontSize: 10, color: trend === 'up' ? '#166534' : '#991B1B', fontWeight: 'bold' }}>
                  {trend === 'up' ? '↑' : '↓'} {trendValue}
                </Text>
             </View>
          )}
        </View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </Card.Content>
    </Card>
  );
};

// --- Module Card (Grid Item) ---
export const ModuleCard = ({ label, icon, onPress }: any) => (
  <Card style={styles.moduleCard} onPress={onPress}>
    <Card.Content style={styles.moduleContent}>
      <View style={styles.moduleIconWrapper}>
         <Icon name={icon} size={32} color={COLORS.primary} />
      </View>
      <Text style={styles.moduleLabel}>{label}</Text>
    </Card.Content>
  </Card>
);

// --- Notification Item ---
export const NotificationItem = ({ title, time, icon, color }: any) => (
  <View style={styles.notificationItem}>
    <View style={[styles.notifIcon, { backgroundColor: color + "15" }]}>
      <Icon name={icon} size={18} color={color} />
    </View>
    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={styles.notifTitle}>{title}</Text>
      <Text style={styles.notifTime}>{time}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  statCard: {
    width: (width - 48) / 2,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconBox: {
    width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center',
  },
  statValue: { fontSize: 24, fontWeight: 'bold', color: COLORS.secondary },
  statLabel: { fontSize: 12, color: COLORS.slate, marginTop: 4 },
  trendBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  
  moduleCard: {
    width: (width - 48) / 3,
    height: 100,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    elevation: 2,
  },
  moduleContent: { alignItems: 'center', justifyContent: 'center' },
  moduleIconWrapper: { marginBottom: 8 },
  moduleLabel: { fontSize: 11, fontWeight: 'bold', color: COLORS.secondary, textAlign: 'center' },

  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth:1,
    borderBottomColor: '#f1f5f9',
  },
  notifIcon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  notifTitle: { fontSize: 14, fontWeight: '500', color: COLORS.secondary },
  notifTime: { fontSize: 11, color: COLORS.slate, marginTop: 2 },
});
