import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';
import { Todo } from './todoLogic';

type Props = {
  visible: boolean;
  todo: Todo | null;
  onClose: () => void;
};

const DetailModal: React.FC<Props> = ({ visible, todo, onClose }) => (
  <Modal transparent visible={visible} animationType="fade">
    <View style={styles.modalWrapperCenter}>
      <View style={styles.modalCardCenter}>
        <Text style={styles.detailTitle}>{todo?.title}</Text>
        <Text style={styles.detailDescription}>
          {todo?.description || 'No description'}
        </Text>

        <TouchableOpacity
          style={styles.detailCloseBtn}
          onPress={onClose}
        >
          <Text style={styles.detailCloseText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

export default DetailModal;
