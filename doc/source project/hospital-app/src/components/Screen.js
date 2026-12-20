import React, { useContext } from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { HeaderHeightContext } from '@react-navigation/elements';

/**
 * Контейнер экрана.
 *
 * В браузере прокрутка страницы отключена: Expo задаёт body { overflow: hidden }.
 * Стек-навигатор при этом на web делает страницу высотой по содержимому
 * (minHeight: 100%) и рассчитывает, что листать будет сама страница. В итоге всё,
 * что не помещается в окно, обрезалось, и ни список, ни форма не прокручивались.
 *
 * Здесь на web задаётся точная высота видимой области за вычетом шапки
 * навигатора, поэтому прокрутка идёт внутри FlatList и ScrollView.
 * На телефоне высоту задаёт сам экран, там остаётся обычный flex: 1.
 */
export default function Screen({ children, style }) {
  const { height } = useWindowDimensions();
  const headerHeight = useContext(HeaderHeightContext) ?? 0;

  const webStyle =
    Platform.OS === 'web'
      ? { height: Math.max(320, Math.round(height - headerHeight)) }
      : null;

  return <View style={[styles.frame, webStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  frame: { flex: 1, backgroundColor: '#f0fdfa' },
});