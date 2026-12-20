import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
export default function ActionButton({ label, onPress, disabled = false, secondary = false }) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.button, secondary && styles.secondary, (pressed || disabled) && styles.dimmed]}><Text style={styles.text}>{label}</Text></Pressable>;
}
const styles = StyleSheet.create({ button: { backgroundColor: '#0f766e', borderRadius: 10, paddingVertical: 11, paddingHorizontal: 15, alignItems: 'center', marginTop: 8 }, secondary: { backgroundColor: '#334155' }, text: { color: '#fff', fontWeight: '700' }, dimmed: { opacity: 0.5 } });
