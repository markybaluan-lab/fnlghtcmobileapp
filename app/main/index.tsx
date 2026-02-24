import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, {
  useContext,
  useState
} from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import {
  Avatar,
  Button,
  Card,
  List,
  Text,
  useTheme
} from "react-native-paper";
import Animated, {
  FadeInDown
} from "react-native-reanimated";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const screenWidth = Dimensions.get("window").width;

import { AnimatedView, ChartWidget, NotificationItem } from "./_components";
import { AppSettingsContext, initialData } from "./_context";
import AppointmentsScreen from "./appointments";
import { PatientDashboard } from "./patient_dashboard";
import { ProfileScreen } from "./profile";

// --- Screen Components ---

const DashboardScreen = ({
  onNavigate,
}: {
  onNavigate: (screen: string, data?: any) => void;
}) => {
  const { metrics, appointments, patients, doctors, roleData } = initialData;
  const { userRole } = useContext(AppSettingsContext);
  const theme = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <AnimatedView from="left">
        <Text
          variant="headlineMedium"
          style={{
            fontWeight: "bold",
            marginBottom: 20,
            color: theme.colors.primary,
          }}
        >
          Hospital Overview
        </Text>
      </AnimatedView>

      {/* Metrics Carousel */}
      <AnimatedView delay={100}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.metricsContainer}
        >
          {[
            { icon: "bed-empty", value: metrics.admitted, label: "Admitted", trend: "up" },
            { icon: "alert", value: metrics.critical, label: "Critical", trend: "down" },
            { icon: "doctor", value: metrics.doctorsOnShift, label: "Doctors on Shift", trend: "up" }
          ].map((metric, index) => (
            <Card
              key={index}
              style={[
                styles.metricCard,
                { backgroundColor: theme.colors.secondaryContainer },
              ]}
            >
              <Card.Content>
                <Icon
                  name={metric.icon}
                  size={30}
                  color={theme.colors.onSecondaryContainer}
                />
                <Text
                  variant="titleLarge"
                  style={{
                    fontWeight: "bold",
                    marginTop: 10,
                    color: theme.colors.onSecondaryContainer,
                  }}
                >
                  {metric.value}
                </Text>
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSecondaryContainer }}
                >
                  {metric.label}
                </Text>
                <Text
                  variant="labelSmall"
                  style={{
                    color:
                      metric.trend === "up"
                        ? theme.colors.primary
                        : theme.colors.error,
                  }}
                >
                  {metric.trend === "up" ? "↑" : "↓"} vs last week
                </Text>
              </Card.Content>
            </Card>
          ))}
        </ScrollView>
      </AnimatedView>

      {/* Chart Section */}
      <AnimatedView delay={200} style={{ marginVertical: 20 }}>
        <Text
          variant="titleLarge"
          style={{
            fontWeight: "bold",
            marginBottom: 10,
            color: theme.colors.onBackground,
          }}
        >
          Admissions Trend
        </Text>
        <ChartWidget title="Hospital Occupancy" data={roleData.admin.chartData} type="pie" />
      </AnimatedView>

      {/* Recent Activity */}
      <AnimatedView delay={300}>
        <Text
          variant="titleLarge"
          style={{
            fontWeight: "bold",
            marginBottom: 10,
            color: theme.colors.onBackground,
          }}
        >
          System Updates
        </Text>
        {roleData.admin.notifications.map((note, index) => (
          <NotificationItem
            key={note.title + index}
            {...note}
          />
        ))}
      </AnimatedView>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const PatientListScreen = () => {
  const { patients } = initialData;
  const theme = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text
        variant="headlineMedium"
        style={{
          fontWeight: "bold",
          marginBottom: 20,
          color: theme.colors.primary,
        }}
      >
        Patient Directory
      </Text>
      {patients.map((patient, index) => (
        <Animated.View
          key={patient.id}
          entering={FadeInDown.delay(index * 50)}
        >
          <List.Item
            title={patient.name}
            description={`Room: ${patient.room} | Condition: ${patient.condition}`}
            left={(props) => (
              <Avatar.Text
                {...props}
                label={patient.name.substring(0, 2).toUpperCase()}
                style={{ backgroundColor: theme.colors.primaryContainer }}
                color={theme.colors.onPrimaryContainer}
              />
            )}
            right={(props) => (
              <List.Icon
                {...props}
                icon="chevron-right"
                color={theme.colors.outline}
              />
            )}
            style={[
              styles.listItem,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.outlineVariant,
              },
            ]}
          />
        </Animated.View>
      ))}
    </ScrollView>
  );
};

const DoctorProfileScreen = ({ doctor }: { doctor: any }) => {
  const theme = useTheme();
  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <View style={{ alignItems: "center", marginBottom: 30 }}>
        <Avatar.Image
          size={120}
          source={{ uri: doctor.image }}
          style={{ marginBottom: 15 }}
        />
        <Text
          variant="headlineMedium"
          style={{ fontWeight: "bold", color: theme.colors.onBackground }}
        >
          {doctor.name}
        </Text>
        <Text
          variant="titleMedium"
          style={{ color: theme.colors.secondary, marginBottom: 5 }}
        >
          {doctor.specialty}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 5,
          }}
        >
          <Icon name="star" size={20} color="#FFD700" />
          <Text
            variant="bodyLarge"
            style={{ marginLeft: 5, color: theme.colors.onSurfaceVariant }}
          >
            {doctor.rating} ({doctor.reviews} reviews)
          </Text>
        </View>
      </View>

      <Card style={{ marginBottom: 20, backgroundColor: theme.colors.surface }}>
        <Card.Title title="Biography" />
        <Card.Content>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
            Dr. {doctor.name.split(" ").pop()} has over 15 years of experience
            in {doctor.specialty}. Dedicated to providing top-quality patient
            care.
          </Text>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        icon="calendar"
        style={{ borderRadius: 8 }}
        contentStyle={{ paddingVertical: 8 }}
      >
        Book Appointment
      </Button>
    </ScrollView>
  );
};

// --- Main App Component ---

export default function AppContent() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState(initialData.doctors[0]);
  const theme = useTheme();
  const { userRole } = useContext(AppSettingsContext);

  const [routes] = useState([
    {
      key: "dashboard",
      title: "Home",
      focusedIcon: "home",
      unfocusedIcon: "home-outline",
    },
    {
      key: "patientList",
      title: "Patients",
      focusedIcon: "account-group",
      unfocusedIcon: "account-group-outline",
    },
    {
      key: "appointments",
      title: "Appointments",
      focusedIcon: "calendar-clock",
      unfocusedIcon: "calendar-blank-outline",
    },
    {
      key: "messages",
      title: "Messages",
      focusedIcon: "message",
      unfocusedIcon: "message-outline",
    },
    {
      key: "profile",
      title: "Profile",
      focusedIcon: "account",
      unfocusedIcon: "account-outline",
    },
  ]);

  const handleNavigate = (screenKey: string, data: any = null) => {
    const routeIndex = routes.findIndex((r) => r.key === screenKey);
    if (routeIndex !== -1) {
      if (screenKey === "doctorProfile") {
        setSelectedDoctor(data || initialData.doctors[0]);
      }
      setIndex(routeIndex);
    } else {
      router.push(`/main/${screenKey}` as any);
    }
  };

  const renderScene = () => {
    switch (routes[index].key) {
      case "dashboard":
        return <PatientDashboard onNavigate={handleNavigate} />;
      case "patientList":
        return <PatientListScreen />;
      case "appointments":
        return <AppointmentsScreen />;
      case "messages":
        // Fallback for messages right now
        return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Messages Screen</Text></View>;
      case "profile":
        return <ProfileScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <LinearGradient
        colors={[theme.colors.primaryContainer, theme.colors.background]} // Subtle gradient background
        style={[StyleSheet.absoluteFill, { opacity: 0.3 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Dynamic Header */}
      {/* 
      <Appbar.Header style={{ backgroundColor: 'transparent' }}>
          <Appbar.Content title={routes[index].title} titleStyle={{ fontWeight: 'bold' }} />
          <Appbar.Action icon="bell" onPress={() => {}} />
      </Appbar.Header> 
      */}

      <View style={{ flex: 1 }}>{renderScene()}</View>

      <View style={styles.tabBar}>
        {routes.map((route, i) => {
          const isFocused = index === i;
          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => setIndex(i)}
              style={styles.tabItem}
            >
              <Animated.View style={styles.iconContainer}>
                <Icon
                  name={isFocused ? route.focusedIcon : route.unfocusedIcon}
                  size={26}
                  color={isFocused ? "#2563EB" : "#64748B"}
                />
              </Animated.View>
              <Text
                variant="labelSmall"
                style={{
                  color: isFocused ? "#2563EB" : "#64748B",
                  fontWeight: isFocused ? "bold" : "normal",
                  marginTop: -6,
                }}
              >
                {route.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100,
  },
  metricsContainer: {
    marginBottom: 10,
  },
  metricCard: {
    width: 140,
    marginRight: 15,
    borderRadius: 12,
  },
  listItem: {
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.9)", // Glass effect
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
    paddingVertical: 10,
    paddingBottom: 20, // For iPhone home indicator
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    width: 60,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
});
