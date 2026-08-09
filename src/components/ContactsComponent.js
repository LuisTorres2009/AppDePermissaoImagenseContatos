import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import * as Contacts from 'expo-contacts';
import { FontAwesome5 } from '@expo/vector-icons';
import ImagePickerComponent from './ImagePickerComponent';

const ContactsComponent = () => {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permissão Negada', 'Permissão para acessar contatos foi negada.');
      return;
    }

    try {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Emails, Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        // Ordenação alfabética (A - Z)
        const sortedContacts = data.sort((a, b) => {
          const nameA = `${a.firstName || ''} ${a.lastName || ''}`.trim().toLowerCase();
          const nameB = `${b.firstName || ''} ${b.lastName || ''}`.trim().toLowerCase();
          return nameA.localeCompare(nameB);
        });

        setContacts(sortedContacts);
      } else {
        Alert.alert('Sem Contatos', 'Nenhum contato encontrado.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao carregar os contatos.');
      console.error(error);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const getUniquePhoneNumbers = (phoneNumbers) => {
    if (!phoneNumbers) return [];
    const seen = new Set();
    return phoneNumbers.filter((phone) => {
      const cleanNumber = phone.number ? phone.number.replace(/\D/g, '') : '';
      if (seen.has(cleanNumber)) {
        return false;
      }
      seen.add(cleanNumber);
      return true;
    });
  };

  const renderItem = ({ item }) => {
    const fullName = `${item.firstName || ''} ${item.lastName || ''}`.trim() || 'Sem Nome';
    const initial = fullName.charAt(0).toUpperCase();
    const uniquePhones = getUniquePhoneNumbers(item.phoneNumbers);

    return (
      <View style={styles.cardShadow}>
        <View style={styles.cardContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.contactName}>{fullName}</Text>
            
            {uniquePhones.map((phone, index) => (
              <View key={index} style={styles.detailRow}>
                <FontAwesome5 name="phone-alt" size={12} color="#5c4635" style={styles.icon} />
                <Text style={styles.detailText}>{phone.number}</Text>
                {/* Removido o rótulo "mobile" que aparecia em azul */}
              </View>
            ))}

            {item.emails && item.emails.map((email, index) => (
              <View key={index} style={styles.detailRow}>
                <FontAwesome5 name="envelope" size={12} color="#5c4635" style={styles.icon} />
                <Text style={styles.detailText}>{email.email}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <ImagePickerComponent />
            
            <View style={styles.titleSection}>
              <Text style={styles.sectionTitle}>Meus Contatos</Text>
              <TouchableOpacity style={styles.refreshButton} onPress={loadContacts}>
                <FontAwesome5 name="sync-alt" size={14} color="#FFF" />
                <Text style={styles.refreshButtonText}>Atualizar Lista</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fae9cf',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 15,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3f2f22',
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3f2f22',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  refreshButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  cardShadow: {
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    backgroundColor: '#fff7ef',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#422f21',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  infoContainer: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3f2f22',
    marginBottom: 6,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  icon: {
    marginRight: 8,
    width: 14,
  },
  detailText: {
    fontSize: 13,
    color: '#5c4635',
    marginRight: 6,
  },
});

export default ContactsComponent;