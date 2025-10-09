import React, { useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { Appbar, Button, Card, Chip, IconButton, List, Text } from 'react-native-paper'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

type ViewMode = 'menu' | 'doctors' | 'personnel'

type OrderStatus = 'on_queue' | 'in_progress' | 'done' | 'cancelled' | 'other'

type Order = {
    id: string
    title: string
    patient?: string
    date?: string
    status?: OrderStatus
}

const initialDoctorsOrders: Order[] = [
    { id: 'D-001', title: 'X-Ray Request', patient: 'John Doe', date: '2025-10-01', status: 'on_queue' },
    { id: 'D-002', title: 'Blood Test', patient: 'Jane Smith', date: '2025-10-02', status: 'done' },
]

const initialPersonnelOrders: Order[] = [
    { id: 'P-101', title: 'Shift Replacement', patient: undefined, date: '2025-10-03', status: 'on_queue' },
    { id: 'P-102', title: 'Equipment Repair', patient: undefined, date: '2025-09-30', status: 'on_queue' },
]

export default function Main() {
    const [mode, setMode] = useState<ViewMode>('menu')
    const [doctorsOrders, setDoctorsOrders] = useState<Order[]>(initialDoctorsOrders)
    const [personnelOrders, setPersonnelOrders] = useState<Order[]>(initialPersonnelOrders)

    const [filter, setFilter] = useState<'all' | 'on_queue' | 'in_progress' | 'done' | 'cancelled'>('all')

    const toggleComplete = (list: 'doctors' | 'personnel', id: string) => {
        const updater = (orders: Order[]) =>
            orders.map(o =>
                o.id === id
                    ? {
                          ...o,
                          status: o.status === 'done' ? 'on_queue' : 'done',
                      }
                    : o
            )

        // if (list === 'doctors') setDoctorsOrders(prev => updater(prev))
        // else setPersonnelOrders(prev => updater(prev))
    }

    const renderHeader = (title: string) => (
        <Appbar.Header>
            <Appbar.BackAction onPress={() => setMode('menu')} />
            <Appbar.Content title={title} />
            <Appbar.Action icon="plus" onPress={() => { /* placeholder for create new order */ }} />
        </Appbar.Header>
    )

    const matchesFilter = (order: Order) => {
        if (filter === 'all') return true
        return order.status === filter
    }

  

    const renderMenu = () => (
        <>
            <Appbar.Header>
                <Appbar.Content title="Hospital Dashboard" subtitle="Orders & Personnel" />
            </Appbar.Header>

    
            <ScrollView contentContainerStyle={styles.container}>
                <Card style={styles.card} onPress={() => setMode('doctors')}>
                    <Card.Title title="Doctors Orders" subtitle={`${doctorsOrders.length} orders`} />
                    <Card.Content>
                        <Text>Manage all orders requested by doctors (labs, imaging, meds).</Text>
                    </Card.Content>
                    <Card.Actions>
                        <Button mode="contained" onPress={() => setMode('doctors')}>Open</Button>
                        <Chip style={styles.chip} icon="stethoscope">{doctorsOrders.filter(o => o.status === 'on_queue').length} on queue</Chip>
                    </Card.Actions>
                </Card>

                <Card style={styles.card} onPress={() => setMode('personnel')}>
                    <Card.Title title="Hospital Personnel Orders" subtitle={`${personnelOrders.length} orders`} />
                    <Card.Content>
                        <Text>Requests related to staffing, equipment, and logistics.</Text>
                    </Card.Content>
                    <Card.Actions>
                        <Button mode="contained" onPress={() => setMode('personnel')}>Open</Button>
                        <Chip style={styles.chip} icon="account-group">{personnelOrders.filter(o => o.status === 'on_queue').length} on queue</Chip>
                    </Card.Actions>
                </Card>
            </ScrollView>
        </>
    )

    const renderOrdersList = (title: string, orders: Order[], listKey: 'doctors' | 'personnel') => {
        const filtered = orders.filter(matchesFilter)
        return (
            <>
                {renderHeader(title)}
                <ScrollView contentContainerStyle={styles.listContainer}>
                    {filtered.map(order => (
                        <List.Item
                            key={order.id}
                            title={`${order.title} (${order.id})`}
                            description={`${order.patient ? `${order.patient} • ` : ''}${order.date ?? ''}`}
                            left={props => <List.Icon {...props} icon={order.patient ? 'account' : 'briefcase'} />}
                            right={() => (
                                <View style={styles.rightActions}>
                                    <Text style={order.status === 'done' ? styles.completed : styles.pending}>
                                        {order.status}
                                    </Text>
                                    <IconButton
                                        icon={order.status === 'done' ? 'undo' : 'check'}
                                        onPress={() => toggleComplete(listKey, order.id)}
                                    />
                                </View>
                            )}
                            style={styles.listItem}
                        />
                    ))}
                    {filtered.length === 0 && (
                        <View style={styles.empty}>
                            <Text>No orders found for the selected filter.</Text>
                            <Button onPress={() => setMode('menu')}>Back to menu</Button>
                        </View>
                    )}
                </ScrollView>
            </>
        )
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safe}>
                {mode === 'menu' && renderMenu()}
                {mode === 'doctors' && renderOrdersList('Doctors Orders', doctorsOrders, 'doctors')}
                {mode === 'personnel' && renderOrdersList('Hospital Personnel Orders', personnelOrders, 'personnel')}
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#fff' },
    container: { padding: 16 },
    card: { marginBottom: 12 },
    chip: { marginLeft: 8 },
    filterRow: { paddingHorizontal: 12, paddingVertical: 8 },
    filterChip: { marginRight: 8 },
    listContainer: { padding: 8 },
    listItem: { backgroundColor: '#fafafa', marginBottom: 6, borderRadius: 4 },
    rightActions: { flexDirection: 'row', alignItems: 'center' },
    completed: { color: 'green', marginRight: 8, textTransform: 'capitalize' },
    pending: { color: 'orange', marginRight: 8, textTransform: 'capitalize' },
    empty: { padding: 24, alignItems: 'center' },
})