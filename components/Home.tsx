import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  Animated,
  Dimensions,
  Image,
  ListRenderItem,
} from 'react-native';

const { width } = Dimensions.get('window');

interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: 'in' | 'out';
}

export default function FintechBankingComponent() {
  const [balance, setBalance] = useState<number>(12540.75);
  const [isTransferOpen, setIsTransferOpen] = useState<boolean>(false);
  const [recipient, setRecipient] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', title: 'Salary', subtitle: 'Acme Corp', amount: 3000, type: 'in' },
    { id: '2', title: 'Coffee', subtitle: 'Cafe de la App', amount: 4.5, type: 'out' },
    { id: '3', title: 'Uber', subtitle: 'Ride', amount: 12.25, type: 'out' },
  ]);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const openTransfer = () => {
    Animated.spring(scaleAnim, { toValue: 0.98, useNativeDriver: true }).start();
    setTimeout(() => setIsTransferOpen(true), 80);
  };

  const closeTransfer = () => {
    setIsTransferOpen(false);
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  const doTransfer = () => {
    const amt = parseFloat(amount);
    if (!recipient || !amt || amt <= 0) {
      return; // error handling
    }
    const newTx: Transaction = {
      id: String(Date.now()),
      title: `Transfer to ${recipient}`,
      subtitle: note || 'Transfer',
      amount: amt,
      type: 'out',
    };
    setTransactions(prev => [newTx, ...prev]);
    setBalance(prev => +(prev - amt).toFixed(2));
    setRecipient('');
    setAmount('');
    setNote('');
    closeTransfer();
  };

  const renderTransaction: ListRenderItem<Transaction> = ({ item }) => (
    <View style={styles.txRow}>
      <View style={styles.txLeft}>
        <View
          style={[
            styles.avatarPlaceholder,
            item.type === 'in' ? styles.in : styles.out,
          ]}
        >
          <Text style={styles.avatarText}>
            {item.type === 'in' ? '↑' : '↓'}
          </Text>
        </View>
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.txTitle}>{item.title}</Text>
          <Text style={styles.txSubtitle}>{item.subtitle}</Text>
        </View>
      </View>
      <Text
        style={[
          styles.txAmount,
          item.type === 'in' ? styles.in : styles.out,
        ]}
      >
        {item.type === 'in' ? '+' : '-'}${item.amount}
      </Text>
    </View>
  );

  return (
    <Animated.View
      style={[styles.container, { transform: [{ scale: scaleAnim }] }]}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.hiText}>Welcome back</Text>
          <Text style={styles.nameText}>Ashar Khan</Text>
        </View>
        <View style={styles.profileWrap}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/100' }}
            style={styles.profileImg}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Available Balance</Text>
        <Text style={styles.balanceText}>
          $
          {balance.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>

        <View style={styles.cardRow}>
          <TouchableOpacity style={styles.quickBtn} onPress={openTransfer}>
            <Text style={styles.quickEmoji}>💸</Text>
            <Text style={styles.quickText}>Transfer</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickBtn} onPress={() => {}}>
            <Text style={styles.quickEmoji}>➕</Text>
            <Text style={styles.quickText}>Top Up</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickBtn} onPress={() => {}}>
            <Text style={styles.quickEmoji}>📨</Text>
            <Text style={styles.quickText}>Request</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <Text style={styles.sectionAction}>See all</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(i) => i.id}
        renderItem={renderTransaction}
        style={styles.txList}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={isTransferOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Send Money</Text>
            <TextInput
              placeholder="Recipient name or account"
              value={recipient}
              onChangeText={setRecipient}
              style={styles.input}
              placeholderTextColor="#999"
            />
            <TextInput
              placeholder="Amount (USD)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              style={styles.input}
              placeholderTextColor="#999"
            />
            <TextInput
              placeholder="Note (optional)"
              value={note}
              onChangeText={setNote}
              style={styles.input}
              placeholderTextColor="#999"
            />

            <View style={styles.modalRow}>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={closeTransfer}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.sendBtn]}
                onPress={doTransfer}
              >
                <Text style={[styles.btnText, { color: '#fff' }]}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F6F8FB' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  hiText: { color: '#666', fontSize: 13 },
  nameText: { fontSize: 20, fontWeight: '700', color: '#0B2240' },
  profileWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  profileImg: { width: '100%', height: '100%' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  cardLabel: { color: '#9AA4B2', fontSize: 13, marginBottom: 6 },
  balanceText: { fontSize: 28, fontWeight: '800', color: '#0B2240' },
  cardRow: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
  },
  quickBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: (width - 60) / 3,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F5F8FC',
  },
  quickEmoji: { fontSize: 20 },
  quickText: { fontSize: 13, marginTop: 6, color: '#1B3B6F' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0B2240' },
  sectionAction: { fontSize: 13, color: '#5B6B8A' },
  txList: { marginBottom: 40 },
  txRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  txLeft: { flexDirection: 'row', alignItems: 'center' },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, color: '#fff', fontWeight: '800' },
  txTitle: { fontSize: 15, fontWeight: '700', color: '#0B2240' },
  txSubtitle: { color: '#7E8CA3', fontSize: 12 },
  txAmount: { fontSize: 14, fontWeight: '800' },
  in: { backgroundColor: '#E6F8EE', color: '#0A7A3A' },
  out: { backgroundColor: '#FCEFEF', color: '#C62828' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(4,12,22,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
  },
  modalTitle: { fontSize: 18, fontWeight: '800', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#E6E9EE',
    borderRadius: 10,
    padding: 12,
    marginTop: 10,
    fontSize: 15,
    color: '#0B2240',
  },
  modalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  btn: {
    paddingVertical: 12,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
  },
  cancelBtn: { backgroundColor: '#F1F5F9' },
  sendBtn: { backgroundColor: '#114BFF' },
  btnText: { fontWeight: '700', color: '#0B2240' },
});
