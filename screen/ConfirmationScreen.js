import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


const ConfirmationScreen = ({ navigation, route }) => {
    const {
        student_id,
        full_name,
        course,
        year_level,
        date_registered
    } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Confirmation</Text>
      <Text style={styles.text}>The following details were submitted:</Text>
     
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>{student_id}</Text>
      </View>

      <View style={styles.detailContainer}>
        <Text style={styles.label}>Full name:</Text>
        <Text style={styles.value}>{full_name}</Text>
      </View>

      <View style={styles.detailContainer}>
        <Text style={styles.label}>Course:</Text>
        <Text style={styles.value}>{course}</Text>
      </View>

      <View style={styles.detailContainer}>
        <Text style={styles.label}>Year Level:</Text>
        <Text style={styles.value}>{year_level}</Text>
      </View>
     
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Date:</Text>
        <Text style={styles.value}>{date_registered}</Text>
      </View>
     
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    alignContent: 'center'
  },
  detailContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  value: {
    fontSize: 16,
  },
});

export default ConfirmationScreen;
