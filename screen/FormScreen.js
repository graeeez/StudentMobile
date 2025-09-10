import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';


  const FormScreen = ({ navigation }) => {
  const [student_id, setId] = useState('');
  const [full_name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [year_level, setLevel] = useState('');
  const [date_registered, setDate] = useState('');
 
      const handleSubmit = () => {
          navigation.navigate('Confirmation', {
              student_id: student_id,
              full_name: full_name,
              course: course,
              year_level: year_level,
              date_registered: date_registered,
          });
      };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Student ID :</Text>
      <TextInput
        style={styles.input}
        value={student_id}
        onChangeText={setId}
        placeholder="Enter student Id "
      />


      <Text style={styles.label}>Full Name :</Text>
      <TextInput
        style={styles.input}
        value={full_name}
        onChangeText={setName}
        placeholder="Enter Full Name "
      />


      <Text style={styles.label}>Course :</Text>
      <TextInput
        style={styles.input}
        value={course}
        onChangeText={setCourse}
        placeholder="Enter Course "
      />


      <Text style={styles.label}>Year Level :</Text>
      <TextInput
        style={styles.input}
        value={year_level}
        onChangeText={setLevel}
        placeholder="Enter Year Level "
      />


      <Text style={styles.label}>Date :</Text>
      <TextInput
        style={styles.input}
        value={date_registered}
        onChangeText={setDate}
        placeholder="YYYY-MM-DD"
      />


      <Button
        title="Submit"
        onPress={handleSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
});

export default FormScreen;