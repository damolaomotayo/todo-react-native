import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Plus } from 'lucide-react-native';

interface AddTodoInputProps {
  onAddTodo: (text: string) => void;
}

export function AddTodoInput({ onAddTodo }: AddTodoInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmedText = text.trim();
    
    if (!trimmedText) {
      Alert.alert('Empty Task', 'Please enter a task description');
      return;
    }

    if (trimmedText.length > 100) {
      Alert.alert('Task Too Long', 'Please keep tasks under 100 characters');
      return;
    }

    onAddTodo(trimmedText);
    setText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Add a new task..."
          placeholderTextColor="#9CA3AF"
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
          maxLength={100}
        />
        <TouchableOpacity
          style={[
            styles.addButton,
            { opacity: text.trim() ? 1 : 0.5 }
          ]}
          onPress={handleSubmit}
          disabled={!text.trim()}
        >
          <Plus size={20} color="#FFFFFF" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 4,
    paddingVertical: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    paddingVertical: 12,
    fontWeight: '400',
  },
  addButton: {
    backgroundColor: '#3B82F6',
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});