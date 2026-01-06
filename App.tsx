import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Home, List, PieChart } from 'lucide-react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { TransactionScreen } from './src/screens/TransactionScreen';
import { StatisticsScreen } from './src/screens/StatisticsScreen';


type Screen = 'home' | 'transactions' | 'statistics';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'transactions':
        return <TransactionScreen />;
      case 'statistics':
        return <StatisticsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Screen Content */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {/* Home Tab */}
        <TouchableOpacity
          onPress={() => setActiveScreen('home')}
          style={styles.navButton}
          activeOpacity={0.7}
        >
          <Home
            size={24}
            color={activeScreen === 'home' ? '#9333EA' : '#9CA3AF'}
            fill={activeScreen === 'home' ? '#9333EA' : 'none'}
          />
          <Text
            style={[
              styles.navLabel,
              activeScreen === 'home' && styles.navLabelActive
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        {/* Transactions Tab */}
        <TouchableOpacity
          onPress={() => setActiveScreen('transactions')}
          style={styles.navButton}
          activeOpacity={0.7}
        >
          <List
            size={24}
            color={activeScreen === 'transactions' ? '#9333EA' : '#9CA3AF'}
            fill={activeScreen === 'transactions' ? '#9333EA' : 'none'}
          />
          <Text
            style={[
              styles.navLabel,
              activeScreen === 'transactions' && styles.navLabelActive
            ]}
          >
            Transactions
          </Text>
        </TouchableOpacity>

        {/* Statistics Tab */}
        <TouchableOpacity
          onPress={() => setActiveScreen('statistics')}
          style={styles.navButton}
          activeOpacity={0.7}
        >
          <PieChart
            size={24}
            color={activeScreen === 'statistics' ? '#9333EA' : '#9CA3AF'}
            fill={activeScreen === 'statistics' ? '#9333EA' : 'none'}
          />
          <Text
            style={[
              styles.navLabel,
              activeScreen === 'statistics' && styles.navLabelActive
            ]}
          >
            Statistics
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#9CA3AF',
    marginTop: 4,
  },
  navLabelActive: {
    color: '#9333EA',
  },
});

export default App;