import React from 'react';
import { Modal, Text, View, StyleSheet } from 'react-native';
import Button from '@/components/Button'

interface ModalIncluirProps {
  visivel: boolean;
  onManual: () => void;
  onAutomatica: () => void;
  onCancel: () => void;
}

export default function ModalIncluir({ visivel, onManual, onAutomatica, onCancel }: ModalIncluirProps) {
    return (
    <Modal visible={visivel} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalConteudo}>
          <Text style={styles.title} allowFontScaling={false}>Como será realizada a separação?</Text>
          
          <Button style={styles.botao} onPress={onManual}>
            <Text allowFontScaling={false}>Manual</Text>
          </Button>

          <Button style={styles.botao} onPress={onAutomatica}>
            <Text allowFontScaling={false}>Automática</Text>
          </Button>

          <Button style={[styles.botao, {backgroundColor: '#fff'}]} onPress={onCancel}>
            <Text allowFontScaling={false}>Voltar</Text>
          </Button>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  conteudo: { 
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10
  },
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    alignItems: 'center' 
  },
  modalConteudo: { 
    marginTop: "70%",
    width: '85%', 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 15,
    elevation: 5, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  botao: {  
    padding: 12, 
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    marginTop: 10,
  },
  title: {
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center'
  },
});