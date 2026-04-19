import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const Header = ()  => {
  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        {/* Left: icon + title */}
        <View style={styles.left}>
          <View style={styles.iconBox}>
            {/* Extension puzzle-piece icon using unicode */}
            <Text style={styles.iconText}>🧩</Text>
          </View>
          <Text style={styles.title}>Extensions</Text>
        </View>

        {/* Right: settings button */}
        <TouchableOpacity style={styles.settingsBtn} activeOpacity={0.7}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBox: {
    marginRight: 4,
  },
  iconText: {
    fontSize: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  settingsBtn: {
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 8,
    padding: 8,
  },
  settingsIcon: {
    fontSize: 18,
  },
});
