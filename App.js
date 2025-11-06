import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

<Image
        source={require('./assets/ronke.png')} style={styles.profileImage} />

      <View style={styles.profileBox}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.info}>Lester Acbang</Text>

        <Text style={styles.label}>Age:</Text>
        <Text style={styles.info}>20</Text>

        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.info}>BS Computer Science / 3rd Year / Class 3</Text>

        <Text style={styles.label}>About Me:</Text>
        <Text style={styles.info}>
          A passionate student who loves to learn more about trading and coding. {'\n'}
          Dreaming a successful life being a programmer and a trader.
        </Text>

        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.info}>
          • Living to this date{'\n'}
          • Completed 100$ to 1000$ {'\n'}
        </Text>

        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.info}>
          • HTML, CSS, JavaScript{'\n'}
          • ICT Focused on CRT
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2e',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginVertical: 20,
  },
   profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: '#008000',
  },
  profileBox: {
    backgroundColor: '#2c2c3c',
    borderRadius: 15,
    padding: 20,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffb86c',
    marginTop: 10,
  },
  info: {
    fontSize: 16,
    color: '#f8f8f2',
    marginBottom: 5,
  },
});
