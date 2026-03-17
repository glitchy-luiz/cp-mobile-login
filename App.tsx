import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Switch,
  ScrollView,
  Image,
} from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import CustomInput from './components/CustomInput';
import CustomButton from './components/CustomButton';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRemembered, setIsRemembered] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert('Preencha todos os campos');
    } else {
      alert('Login realizado com sucesso!');
    }
  };

  return (
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <StatusBar style="dark" />
        <View style={styles.header}>
          <Image
            source={require('./assets/fiap.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Tela de Login</Text>
        </View>

        <CustomInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Digite seu email"
        />

        <CustomInput
          label="Senha"
          value={password}
          onChangeText={setPassword}
          placeholder="Digite sua senha"
          secureTextEntry
        />

        <View style={styles.rememberContainer}>
          <Switch
            value={isRemembered}
            onValueChange={setIsRemembered}
            trackColor={{ false: '#ccc', true: '#4CAF50' }}
            thumbColor={isRemembered ? '#fff' : '#ccc'}
          />
          <Text style={styles.rememberText}>Lembrar de mim</Text>
        </View>

        <CustomButton title="Entrar" onPress={handleLogin} />

        <TouchableOpacity onPress={() => alert('Redirecionar para tela de cadastro')}>
          <Text style={styles.createAccountText}>Criar conta</Text>
        </TouchableOpacity>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
  },
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 40,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  rememberText: {
    fontSize: 16,
    color: '#333',
  },
  createAccountText: {
    fontSize: 16,
    color: '#ED145B',
    textAlign: 'center',
    marginTop: 20,
  },
});