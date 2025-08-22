import { ScrollView, TextInput, Image, StyleSheet, Text, View, Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Hello, world!</Text>
        <Image
          source={{ uri: 'https://picsum.photos/300' }} //https://tse2.mm.bing.net/th/id/OIP._7czvhLtR-xcab-MoLP6MAHaHQ?rs=1&pid=ImgDetMain&o=7&rm=3a
          style={styles.image}
        />
        <TextInput placeholder="plim"
          style={styles.input} />

        <Button
          title="Enviar"
          onPress={() => alert("Teste")}
          style={styles.Button}
        />
        <View style={{ flexDirection: 'row', marginTop: 24 }}>
          <View style={[styles.box, { backgroundColor: '#f66' }]} />
          <View style={[styles.box, { backgroundColor: '#6f6' }]} />
          <View style={[styles.box, { backgroundColor: '#66f' }]} />
        </View>

      <Ionicons name="home" size={32} color="#0a7" style={{ marginTop: 24 }} />
      
      </View>
    </ScrollView>
  );

}
const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 24,
    fontWeight: '600',
  },

  image: {
    height: 200,
    width: 200,
    borderRadius: 100,
    marginTop: 17
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginTop: 16,
  },

  Button: {
    marginTop: 17
  },
  box: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginHorizontal: 4,
  }
});