import React from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Toast from 'react-native-toast-message';
import styles from './styles';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: { title: string; description?: string }) => void;
  initial?: { title: string; description?: string };
  submitLabel?: string;
};

const TodoModal: React.FC<Props> = ({
  visible,
  onClose,
  onSubmit,
  initial,
  submitLabel,
}) => {
  const [title, setTitle] = React.useState(initial?.title ?? '');
  const [description, setDescription] = React.useState(initial?.description ?? '');

  React.useEffect(() => {
    setTitle(initial?.title ?? '');
    setDescription(initial?.description ?? '');
  }, [initial, visible]);

  const handleSubmit = () => {
    if (!title.trim()) {
      Toast.show({ type: 'error', text1: 'Title is required' });
      return;
    }

    onSubmit({ title: title.trim(), description: description || undefined });
    setTitle('');
    setDescription('');
  };

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.modalWrapperCenter}>
        <View style={styles.modalCardCenter}>
          <Text style={styles.modalTitle}>{submitLabel} Todo</Text>

          <TextInput
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          <TextInput
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
            style={[styles.input, styles.multiline]}
            multiline
          />

          <View style={styles.modalButtonsRow}>
            <TouchableOpacity
              style={[styles.btn, styles.cancelBtn]}
              onPress={onClose}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, styles.saveBtn]}
              onPress={handleSubmit}
            >
              <Text style={[styles.btnText, { color: '#fff' }]}>
                {submitLabel}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TodoModal;
