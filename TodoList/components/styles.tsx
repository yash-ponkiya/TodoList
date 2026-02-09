import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },

  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },

  addBtn: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    height: 40,
    width: 120,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  addBtnText: {
    color: '#fff',
    fontWeight: '600'
  },

  searchInput: {
    marginHorizontal: 16,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 25,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
    
  },

  todoRow: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },

  todoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },

  todoDesc: {
    fontSize: 13,
    color: '#555',
  },

  todoActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  actionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    height:35,
    width:70,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionText: {
    fontWeight: '600',
    color: '#fff',
  },

  emptyWrap: {
    padding: 32,
    alignItems: 'center',
  },

  emptyText: {
    color: '#777',
  },

  modalWrapperCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backdrop: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  modalContentContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },

  modalCardCenter: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#f6f7fb',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  multiline: {
    height: 80,
    textAlignVertical: 'top',
  },

  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },

  btn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  
  },

  cancelBtn: {
    backgroundColor: '#eee',
    marginRight: 8,

  },

  saveBtn: {
    backgroundColor: '#1976d2',
  },

  btnText: {
    fontWeight: '700',
    color: '#000',
  },


  detailTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },

  detailDescription: {
    fontSize: 15,
    color: '#444',
    marginBottom: 20,
    alignSelf: 'center'
  },

  detailCloseBtn: {
    backgroundColor: '#1976d2',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 10,

  },

  detailCloseText: {
    color: '#fff',
    fontWeight: '700',

  },
});

export default styles;
