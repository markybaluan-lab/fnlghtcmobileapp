import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { Dimensions, RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { Appbar, Avatar, Card, IconButton, Text, useTheme } from "react-native-paper";
import { AnimatedView, COLORS, ModuleCard, NotificationItem, StatCard } from "../../main/_components";
import { DASHBOARD_ENDPOINTS } from "../../main/_config";
import { AppSettingsContext } from "../../main/_context";

const { width } = Dimensions.get("window");

export default function AdminDashboard() {
  const theme = useTheme();
  const router = useRouter();
  const { userName, setUserId, setUserRole, setUserName } = useContext(AppSettingsContext);

  const [metrics, setMetrics] = useState({
    admitted: 0,
    critical: 0,
    outpatients: 0,
    availableBeds: 0,
    emergencyQueue: 0,
    onDutyStaff: 0
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMetrics = async () => {
    try {
      const response = await axios.get(DASHBOARD_ENDPOINTS.getStats);
      if (response.data.success) {
        setMetrics(response.data.data);
      }
    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchMetrics();
  };

  const handleLogout = () => {
    setUserId("");
    setUserRole("" as any);
    setUserName("");
    router.replace('/auth/login');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={[COLORS.secondary, "#1E293B"]} style={styles.headerBG} />

      <Appbar.Header style={styles.appbar}>
        <View style={styles.appbarContent}>
          <View style={styles.userInfo}>
            <Avatar.Text
              size={40}
              label={userName ? userName.substring(0, 2).toUpperCase() : "AD"}
              style={{ backgroundColor: COLORS.primary }}
              color="#fff"
            />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userNameText}>{userName || "Administrator"}</Text>
            </View>
          </View>
          <IconButton icon="logout" iconColor="#fff" onPress={handleLogout} />
        </View>
      </Appbar.Header>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        {/* --- Stats Overview --- */}
        <Text style={styles.sectionTitle}>HOSPITAL OVERVIEW</Text>
        <View style={styles.statsGrid}>
          <AnimatedView delay={100}><StatCard label="Admitted" value={metrics.admitted} icon="bed" trend="up" trendValue="12%" /></AnimatedView>
          <AnimatedView delay={200}><StatCard label="Critical" value={metrics.critical} icon="alert-decagram" trend="down" trendValue="5%" /></AnimatedView>
          <AnimatedView delay={300}><StatCard label="Outpatients" value={metrics.outpatients} icon="account-group" trend="up" trendValue="18%" /></AnimatedView>
          <AnimatedView delay={400}><StatCard label="Available Beds" value={metrics.availableBeds} icon="bed-empty" /></AnimatedView>
          <AnimatedView delay={500}><StatCard label="ER Queue" value={metrics.emergencyQueue} icon="ambulance" trend="up" trendValue="2%" /></AnimatedView>
          <AnimatedView delay={600}><StatCard label="On-Duty Staff" value={metrics.onDutyStaff} icon="doctor" /></AnimatedView>
        </View>

        {/* --- Management Hub --- */}
        <Text style={styles.sectionTitle}>MANAGEMENT HUB</Text>
        <View style={styles.moduleGrid}>
          <AnimatedView delay={700}><ModuleCard label="Patient Directory" icon="folder-account" onPress={() => { }} /></AnimatedView>
          <AnimatedView delay={800}><ModuleCard label="Staff Directory" icon="doctor" onPress={() => { }} /></AnimatedView>
          <AnimatedView delay={900}><ModuleCard label="Scheduling" icon="calendar-clock" onPress={() => { }} /></AnimatedView>
          <AnimatedView delay={1000}><ModuleCard label="Bed Management" icon="hospital-building" onPress={() => { }} /></AnimatedView>
          <AnimatedView delay={1100}><ModuleCard label="Billing Logs" icon="receipt" onPress={() => { }} /></AnimatedView>
          <AnimatedView delay={1200}><ModuleCard label="System Settings" icon="cog-outline" onPress={() => { }} /></AnimatedView>
        </View>

        {/* --- Recent Activity --- */}
        <AnimatedView delay={1300}>
          <Card style={styles.activityCard}>
            <Card.Content>
              <Text style={styles.activityTitle}>Live System Updates</Text>
              <NotificationItem title="Dr. Reyes updated Patient ID #1042" time="2 mins ago" icon="pencil-outline" color={COLORS.primary} />
              <NotificationItem title="ER Capacity Alert: 90% reached" time="15 mins ago" icon="alert-outline" color="#EF4444" />
              <NotificationItem title="New inventory shipment received" time="1 hour ago" icon="package-variant-closed" color="#FACC15" />
            </Card.Content>
          </Card>
        </AnimatedView>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBG: { position: 'absolute', top: 0, left: 0, right: 0, height: 260 },
  appbar: { backgroundColor: 'transparent', height: 80, justifyContent: 'center' },
  appbarContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingHorizontal: 20 },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  welcomeText: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  userNameText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },

  scrollContent: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 16, marginTop: 8 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  moduleGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },

  activityCard: { borderRadius: 16, backgroundColor: '#fff', elevation: 2, marginTop: 12 },
  activityTitle: { fontSize: 14, fontWeight: 'bold', color: COLORS.secondary, marginBottom: 12 },
});
