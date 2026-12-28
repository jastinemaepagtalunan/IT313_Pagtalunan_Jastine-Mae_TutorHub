
import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        selected && styles.selected,
      ]}
    >
      <Text
        style={[
          styles.label,
          selected && styles.selectedLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    marginRight: 8,
    marginVertical: 5,
  },
  selected: {
    backgroundColor: '#2563EB',
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});
