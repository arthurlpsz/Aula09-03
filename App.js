import { StyleSheet, Text, View, TextInput} from 'react-native';
import Botao from './components/Botao';
import { useState } from 'react';

export default function App() {
  //estados  
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [idade, setIdade] = useState(0);
  const [mensagem, setMensagem] = useState('');
  const [dados, setDados] = useState('');

  function cadastrar(){
    if(nome!='' && email!='' && idade!='' && mensagem!=''){
    const cadastro = `Cadastro realizado com sucesso!
      Nome: ${nome}
      E-mail: ${email}
      Idade: ${idade}
      Mensagem: ${mensagem}
      `
      setDados(cadastro)
    }
    else{
      setDados('Preencha todos os campos!')
    }
  }

  function cancelar(){
    setNome('')
    setEmail('')
    setSenha('')
    setIdade('')
    setMensagem('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastre-se!</Text>

      <Text>Nome</Text>
      <TextInput 
        style={styles.input}
        placeholder='Digite seu nome'
        value={nome}
        onChangeText={setNome}
      />

      <Text>E-mail</Text>
      <TextInput 
        style={styles.input}
        placeholder='Digite seu e-mail'
        keyboardType='email-address'
        value={email}
        onChangeText={setEmail}
      />

      <Text>Senha</Text>
      <TextInput 
        style={styles.input}
        placeholder='Digite sua senha'
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Text>Idade</Text>
      <TextInput 
        style={styles.input}
        placeholder='Digite sua idade'
        keyboardType='numeric'
        maxLength={2}
        value={idade}
        onChangeText={setIdade}
      />

      <Text>Quem sou</Text>
      <TextInput 
        style={styles.input}
        placeholder='Fale sobre você'
        multiline
        numberOfLines={5}
        value={mensagem}
        onChangeText={setMensagem}
      />

      <View style={styles.botoes}>
        <Botao nome='Cadastrar' cor='green' funcao={cadastrar}/>
        <Botao nome='Cancelar' cor='gray' funcao={cancelar}/>
      </View>

      { dados!=='' && (
        <View style={styles.dados}>
          <Text>{dados}</Text>

          {/*<Text>Nome: {nome}</Text>
          <Text>E-mail: {email}</Text>
          <Text>Idade: {idade}</Text>
          <Text>Mensagem: {mensagem}</Text> */}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dados:{
    backgroundColor: 'pink',
    padding: 15,
    marginTop: 10,
  },
  botoes:{
    flexDirection: 'row',
    justifyContent: 'center',
  },
  titulo:{
    marginVertical: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 24,
  },
  input:{
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginTop: 4,
    marginBottom: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
});