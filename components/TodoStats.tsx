import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TodoStatsProps {
  completed: number;
  total: number;
}

export function TodoStats({ completed, total }: TodoStatsProps) {
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <Text style={styles.statsText}>
          {completed} of {total} completed
        </Text>
        {total > 0 && (
          <Text style={styles.percentageText}>
            {completionPercentage}%
          </Text>
        )}
      </View>
      
      {total > 0 && (
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill,
              { width: `${completionPercentage}%` }
            ]} 
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statsText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  percentageText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 2,
  },
});