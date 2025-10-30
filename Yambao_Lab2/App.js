import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Banner Header */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>My Student Profile</Text>
      </View>

      {/* Avatar + Name */}
      <View style={styles.profileHeader}>
        <Image
          style={styles.avatar}
          source={{
            uri: 'https://scontent.fmnl30-1.fna.fbcdn.net/v/t39.30808-6/449207020_3857344631256667_6694288366957750200_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH5yHim45eHOKbxnZfkyIoNE7GxDuP8WxUTsbEO4_xbFVVrTOAVHt_LA1MxvfyAaVyvMGFwTi1M3gQ7LlxXspKB&_nc_ohc=0cYmXgnVOfYQ7kNvwEITBCj&_nc_oc=Adkk2GjLvt_eSoYjBVM_sAPLfK9KibUSpOEClYbdC3yTFc32Ihavgtm5zVBU8IDWs2M&_nc_zt=23&_nc_ht=scontent.fmnl30-1.fna&_nc_gid=DkIX4gv4P2Mt0_mMHocmBg&oh=00_AfemEigjxUKSsMeXbOr-l6OSZrrkETtAIDUm1nHp3ahTHw&oe=6908D47F',
          }}
        />
        <View style={styles.nameContainer}>
          <Text style={styles.name}>Tanya Denise Yambao</Text>
          <Text style={styles.tag}>@tdyambao</Text>
          <Text style={styles.status}>🟢 Online</Text>
        </View>
      </View>

      {/* Profile Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.info}>
          I'm currently learning mobile app dev with React Native and Flutter. I am also practicing how to use Google Sheets. {'\n'}{'\n'}

          I have two dogs! A mini-dachsund and a beagle. This profile UI is inspired by Discord.
        </Text>
        <Text style={styles.sectionTitle}>Hobbies</Text>
        <View style={styles.hobbiesContainer}>
          <Text style={styles.badge}>Reading Books</Text>
          <Text style={styles.badge}>Playing Video Games</Text>
          <Text style={styles.badge}>Studying Languages</Text>
          <Text style={styles.badge}>Listening to Music</Text>
        </View>

        <Text style={styles.sectionTitle}>Age</Text>
        <Text style={styles.info}>21</Text>

        <Text style={styles.sectionTitle}>Course / Year / Section</Text>
        <Text style={styles.info}>BSCS 3-3</Text>

        <Text style={styles.sectionTitle}>Achievements</Text>
        <Text style={styles.info}>• Finished a project I built myself </Text>

        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          <Text style={styles.badge}>React Native</Text>
          <Text style={styles.badge}>Flutter</Text>
          <Text style={styles.badge}>Story Analysis</Text>
          <Text style={styles.badge}>Time Management</Text>
          <Text style={styles.badge}>JavaScript</Text>
          <Text style={styles.badge}>Graphic Design</Text>
          <Text style={styles.badge}>Python</Text>
          <Text style={styles.badge}>Java</Text>
          <Text style={styles.badge}>C++</Text>
          <Text style={styles.badge}>UI Design</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#36393f',
    alignItems: 'center',
  },
  banner: {
    width: '100%',
    height: 120,
    backgroundColor: '#5865F2',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  bannerText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '700',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2f3136',
    padding: 15,
    borderRadius: 15,
    marginTop: -40,
    width: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#5865F2',
    marginRight: 15,
  },
  nameContainer: {
    flexDirection: 'column',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  tag: {
    fontSize: 15,
    color: '#B9BBBE',
  },
  status: {
    fontSize: 14,
    color: '#43B581',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#2f3136',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#5865F2',
    marginTop: 12,
  },
  info: {
    fontSize: 15,
    color: '#B9BBBE',
    marginTop: 5,
    lineHeight: 20,
  },
    hobbiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
badge: {
  backgroundColor: '#2f3136', 
  color: '#fff',
  fontSize: 13,
  paddingVertical: 4,
  paddingHorizontal: 10,
  borderRadius: 8,
  marginRight: 6,
  marginBottom: 6,
  borderWidth: 1,            
  borderColor: '#424242',     
},
});

