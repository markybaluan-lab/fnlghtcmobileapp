
import React from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LineChart, PieChart } from "react-native-chart-kit";
import { useTheme } from "react-native-paper";
import Animated, { FadeInDown, FadeInLeft } from "react-native-reanimated";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const screenWidth = Dimensions.get("window").width;

// --- Reusable Animated Component ---
export const AnimatedView = ({
    children,
    style,
    delay = 0,
    from,
}: {
    children: React.ReactNode;
    style?: any;
    delay?: number;
    from?: "bottom" | "left";
}) => {
    const entering = from === "left" ? FadeInLeft : FadeInDown;
    return (
        <Animated.View
            entering={entering.delay(delay).springify().damping(12)}
            style={style}
        >
            {children}
        </Animated.View>
    );
};

// --- Chart Widget ---
export const ChartWidget = ({ title, data, type = "line", delay = 0 }: { title: string, data: any, type?: "line" | "pie" | "progress", delay?: number }) => {
    const theme = useTheme();
    const chartConfig = {
        backgroundGradientFrom: "#ffffff",
        backgroundGradientTo: "#ffffff",
        color: (opacity = 1) => `rgba(15, 23, 42, ${opacity})`, // Slate 900
        strokeWidth: 2,
        barPercentage: 0.5,
        useShadowColorFromDataset: false,
        decimalPlaces: 0,
    };

    return (
        <AnimatedView delay={delay} style={styles.chartCard}>
            <Text style={[styles.chartTitle, { color: theme.colors.onSurface }]}>{title}</Text>
            {type === "line" && (
                <LineChart
                    data={data}
                    width={screenWidth - 64}
                    height={220}
                    chartConfig={chartConfig}
                    bezier
                    style={{
                        marginVertical: 8,
                        borderRadius: 16,
                    }}
                />
            )}
            {type === "pie" && (
                <PieChart
                    data={data}
                    width={screenWidth - 64}
                    height={220}
                    chartConfig={chartConfig}
                    accessor={"population"}
                    backgroundColor={"transparent"}
                    paddingLeft={"15"}
                    center={[10, 10]}
                    absolute
                />
            )}
        </AnimatedView>
    );
};

// --- Quick Action Component ---
export const QuickAction = ({ icon, label, onPress, delay }: { icon: string, label: string, onPress: () => void, delay: number }) => {
    const theme = useTheme();
    return (
        <AnimatedView delay={delay} style={styles.quickActionContainer}>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: theme.colors.secondaryContainer }]} onPress={onPress}>
                <Icon name={icon} size={28} color={theme.colors.onSecondaryContainer} />
            </TouchableOpacity>
            <Text style={[styles.quickActionLabel, { color: theme.colors.onSurfaceVariant }]}>{label}</Text>
        </AnimatedView>
    );
};

// --- Notification Item Component ---
export const NotificationItem = ({ title, message, time, type }: { title: string, message: string, time: string, type: "alert" | "info" }) => {
    const theme = useTheme();
    const color = type === "alert" ? theme.colors.error : theme.colors.primary;
    const itemStyle = type === "alert" ? styles.notificationAlert : styles.notificationInfo;

    return (
        <View style={[styles.notificationItem, itemStyle]}>
            <Icon name={type === "alert" ? "alert-circle" : "information"} size={24} color={color} />
            <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ fontWeight: 'bold', color: theme.colors.onSurface }}>{title}</Text>
                <Text style={{ fontSize: 12, color: theme.colors.onSurfaceVariant }}>{message}</Text>
            </View>
            <Text style={{ fontSize: 10, color: theme.colors.onSurfaceVariant }}>{time}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    chartCard: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 16,
        marginVertical: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    chartTitle: {
        marginBottom: 12,
        fontWeight: 'bold',
        fontSize: 16,
    },
    quickActionContainer: {
        width: '23%',
        alignItems: 'center',
        marginBottom: 16,
    },
    quickActionButton: {
        width: 56,
        height: 56,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    quickActionLabel: {
        fontSize: 11,
        textAlign: 'center',
        fontWeight: '500',
    },
    notificationItem: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 12,
        borderLeftWidth: 4,
    },
    notificationAlert: {
        backgroundColor: '#fef2f2',
        borderLeftColor: '#ef4444',
    },
    notificationInfo: {
        backgroundColor: '#eff6ff',
        borderLeftColor: '#3b82f6',
    },
});
