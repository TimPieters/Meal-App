import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../constants';

interface Props {
  currentStep: number;
  totalSteps: number;
}

export const SegmentedProgressBar: React.FC<Props> = ({
  currentStep,
  totalSteps,
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            index < currentStep && styles.segmentCompleted,
            index === currentStep && styles.segmentActive,
            index > currentStep && styles.segmentInactive,
            index === 0 && styles.segmentFirst,
            index === totalSteps - 1 && styles.segmentLast,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },
  segment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
  },
  segmentCompleted: {
    backgroundColor: Colors.accent,
  },
  segmentActive: {
    backgroundColor: Colors.accent,
  },
  segmentInactive: {
    backgroundColor: Colors.cardBackground,
  },
  segmentFirst: {
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
  },
  segmentLast: {
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
});
