import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Todo = {
  id: string;
  title: string;
  description?: string;
};

const STORAGE_KEY = '@todos_v1';

export function useTodos() {
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [filtered, setFiltered] = React.useState<Todo[]>([]);
  const [query, setQuery] = React.useState('');
  const [modalVisible, setModalVisible] = React.useState(false);
  const [editingTodo, setEditingTodo] = React.useState<Todo | null>(null);

  React.useEffect(() => {
    loadTodos();
  }, []);

  React.useEffect(() => {
    setFiltered(
      todos.filter(
        t =>
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          (t.description ?? '').toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query, todos]);

  const loadTodos = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) setTodos(JSON.parse(raw));
  };

  const saveTodos = async (data: Todo[]) => {
    setTodos(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const addTodo = (data: { title: string; description?: string }) => {
    saveTodos([{ id: Date.now().toString(), ...data }, ...todos]);
    setModalVisible(false);
  };

  const updateTodo = (data: { title: string; description?: string }) => {
    if (!editingTodo) return;
    saveTodos(
      todos.map(t => (t.id === editingTodo.id ? { ...t, ...data } : t))
    );
    setEditingTodo(null);
    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    saveTodos(todos.filter(t => t.id !== id));
  };

  return {
    filtered,
    query,
    setQuery,
    modalVisible,
    editingTodo,
    openAdd: () => setModalVisible(true),
    openEdit: (t: Todo) => {
      setEditingTodo(t);
      setModalVisible(true);
    },
    closeModal: () => {
      setModalVisible(false);
      setEditingTodo(null);
    },
    addTodo,
    updateTodo,
    handleDelete,
  };
}
