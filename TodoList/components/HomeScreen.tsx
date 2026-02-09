import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { useTodos, Todo } from './todoLogic';
import styles from './styles';
import TodoModal from './TodoModal';
import DetailModal from './DetailModal';

const HomeScreen: React.FC = () => {
  const {
    filtered,
    query,
    setQuery,
    modalVisible,
    editingTodo,
    openAdd,
    openEdit,
    closeModal,
    addTodo,
    updateTodo,
    handleDelete,
  } = useTodos();

  const [detailVisible, setDetailVisible] = React.useState(false);
  const [selectedTodo, setSelectedTodo] = React.useState<Todo | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Todos List</Text>

      <TextInput
        placeholder="Search todos..."
        value={query}
        onChangeText={setQuery}
        style={styles.searchInput}
      />

      <TouchableOpacity style={styles.addBtn} onPress={openAdd}>
        <Text style={styles.addBtnText}>Add Todo</Text>
      </TouchableOpacity>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setSelectedTodo(item);
              setDetailVisible(true);
            }}
          >
            <View style={styles.todoRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.todoTitle}>{item.title}</Text>
                {!!item.description && (
                  <Text style={styles.todoDesc}>{item.description}</Text>
                )}
              </View>

              <View style={styles.todoActions}>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: '#1976d2' }]}
                  onPress={() => openEdit(item)}
                >
                  <Text style={styles.actionText}>✍️</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionBtn,
                    { backgroundColor: '#e53935', marginLeft: 8 },
                  ]}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.actionText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No todos yet.</Text>
        }
      />

      <TodoModal
        visible={modalVisible}
        onClose={closeModal}
        onSubmit={editingTodo ? updateTodo : addTodo}
        submitLabel={editingTodo ? 'Update' : 'Save'}
        initial={
          editingTodo
            ? { title: editingTodo.title, description: editingTodo.description }
            : undefined
        }
      />

      <DetailModal
        visible={detailVisible}
        todo={selectedTodo}
        onClose={() => setDetailVisible(false)}
      />

      <Toast />
    </SafeAreaView>
  );
};

export default HomeScreen;
