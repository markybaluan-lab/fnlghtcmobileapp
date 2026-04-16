import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { BarChart, LineChart, PieChart } from "react-native-chart-kit";
import { Card, Text } from "react-native-paper";
import Animated, { Easing, FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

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

// --- Main Background (Animated Gradient) ---
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const MainBackground = ({ children }: { children: React.ReactNode }) => {
  const bgTranslateY = useSharedValue(0);

  React.useEffect(() => {
    bgTranslateY.value = withRepeat(
      withTiming(-50, { duration: 10000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
  }, []);

  const animatedBgStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bgTranslateY.value }],
  }));

  return (
    <View style={styles.mainBgRoot}>
      <Animated.View style={[styles.mainBgContainer, animatedBgStyle]}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary, COLORS.primary]}
          style={styles.mainBgGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        {/* Decorative Circles */}
        <View style={[styles.mainBgCircle, { top: -100, left: -50, width: 300, height: 300, backgroundColor: 'rgba(255,255,255,0.08)' }]} />
        <View style={[styles.mainBgCircle, { bottom: -50, right: -100, width: 400, height: 400, backgroundColor: 'rgba(255,255,255,0.04)' }]} />
      </Animated.View>
      <View style={{ flex: 1 }}>
        {children}
      </View>
    </View>
  );
};


// --- Animated Container ---
export const AnimatedView = ({ children, delay = 0, style }: any) => (
  <Animated.View entering={FadeInDown.delay(delay).springify()} style={style}>
    {children}
  </Animated.View>
);

// --- Stat Card ---
export const StatCard = React.memo(({ label, value, icon, trend, trendValue }: any) => {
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
});

// --- Module Card ---
export const ModuleCard = React.memo(({ label, icon, onPress }: any) => (
  <Card style={styles.moduleCard} onPress={onPress}>
    <Card.Content style={styles.moduleContent}>
      <View style={styles.moduleIconWrapper}>
        <Icon name={icon} size={32} color={COLORS.primary} />
      </View>
      <Text style={styles.moduleLabel}>{label}</Text>
    </Card.Content>
  </Card>
));

// --- Notification Item ---
export const NotificationItem = React.memo(({ title, time, icon, color }: any) => (
  <View style={styles.notificationItem}>
    <View style={[styles.notifIcon, { backgroundColor: color + "15" }]}>
      <Icon name={icon} size={18} color={color} />
    </View>
    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={styles.notifTitle}>{title}</Text>
      <Text style={styles.notifTime}>{time}</Text>
    </View>
  </View>
));

// --- Chart Widget ---
export const ChartWidget = React.memo(({ title, data, type = "line", height = 220 }: any) => {
  const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    color: (opacity = 1) => `rgba(13, 148, 136, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: COLORS.primary
    }
  };

  const renderChart = () => {
    switch (type) {
      case "pie":
        return (
          <PieChart
            data={data}
            width={width - 40}
            height={height}
            chartConfig={chartConfig}
            accessor={"population"}
            backgroundColor={"transparent"}
            paddingLeft={"15"}
            center={[0, 0]}
            absolute
          />
        );
      case "bar":
        return (
          <BarChart
            style={{ marginVertical: 8, borderRadius: 16 }}
            data={data}
            width={width - 64}
            height={height}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={chartConfig}
            verticalLabelRotation={30}
          />
        );
      default:
        return (
          <LineChart
            data={data}
            width={width - 64}
            height={height}
            chartConfig={chartConfig}
            bezier
            style={{ marginVertical: 8, borderRadius: 16 }}
          />
        );
    }
  };

  return (
    <Card style={styles.chartCard}>
      <Card.Content>
        {title && <Text style={styles.chartTitle}>{title}</Text>}
        <View style={styles.chartWrapper}>
          {renderChart()}
        </View>
      </Card.Content>
    </Card>
  );
});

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
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  notifIcon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  notifTitle: { fontSize: 14, fontWeight: '500', color: COLORS.secondary },
  notifTime: { fontSize: 11, color: COLORS.slate, marginTop: 2 },

  chartCard: {
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.9)',
    elevation: 4,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    overflow: 'hidden',
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.secondary,
    marginBottom: 16,
  },
  chartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainBgRoot: {
    flex: 1,
    backgroundColor: '#020617', // Dark navy base
  },
  mainBgContainer: {
    ...StyleSheet.absoluteFillObject,
    top: -50,
    height: SCREEN_HEIGHT + 100,
  },
  mainBgGradient: {
    flex: 1,
  },
  mainBgCircle: {
    position: 'absolute',
    borderRadius: 1000,
  },
});

