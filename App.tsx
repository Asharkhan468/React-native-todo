// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
// } from 'react-native';

// const TodoApp = () => {
//   const [tasks, setTasks] = useState<string[]>([]);
//   const [task, setTask] = useState('');
//   const [edit, setEdit] = useState(false);
//   const [editIndex, setEditIndex] = useState<number | null>(null);

//   // Add or Update Task
//   const addTask = () => {
//     if (task.trim() === '') return;

//     if (edit && editIndex !== null) {
//       // Update existing task
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEdit(false);
//       setEditIndex(null);
//     } else {
//       // Add new task
//       setTasks([...tasks, task]);
//     }
//     setTask('');
//   };

//   // Delete Task
//   const deleteTask = (index: number) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   // Edit Task
//   const editTask = (index: number) => {
//     setTask(tasks[index]); // input box fill with task value
//     setEdit(true);
//     setEditIndex(index);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <Text style={styles.header}>My To-Do App</Text>

//       {/* Input Box */}
//       <View style={styles.inputContainer}>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your task..."
//           value={task}
//           onChangeText={text => setTask(text)}
//         />
//         <TouchableOpacity style={styles.addButton} onPress={addTask}>
//           <Text style={styles.addText}>{edit ? '✓' : '+'}</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Task List */}
//       <FlatList
//         data={tasks}
//         keyExtractor={(_, index) => index.toString()}
//         renderItem={({ item, index }) => (
//           <View style={styles.taskCard}>
//             <Text style={styles.taskText}>{item}</Text>
//             <View style={{ flexDirection: 'row' }}>
//               <TouchableOpacity onPress={() => deleteTask(index)}>
//                 <Text style={styles.deleteBtn}>🗑</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.actionBtn}
//                 onPress={() => editTask(index)}>
//                 <Text style={styles.editBtn}>📝</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default TodoApp;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8fafc',
//     padding: 20,
//   },
//   header: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginVertical: 20,
//     color: '#2563eb',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#d1d5db',
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     fontSize: 16,
//     backgroundColor: '#fff',
//   },
//   addButton: {
//     marginLeft: 10,
//     backgroundColor: '#2563eb',
//     padding: 12,
//     borderRadius: 10,
//   },
//   addText: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   taskCard: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#e5e7eb',
//     padding: 15,
//     borderRadius: 10,
//     marginVertical: 5,
//   },
//   taskText: {
//     fontSize: 16,
//     color: '#111827',
//   },
//   deleteBtn: {
//     fontSize: 18,
//     color: 'red',
//   },
//   actionBtn: {
//     marginLeft: 10,
//   },
//   editBtn: {
//     fontSize: 18,
//     color: 'green',
//   },
// });



import React, { Component } from 'react'
import { Text, View } from 'react-native'
import FintechBankingComponent from './components/Home'

export default class App extends Component {
  render() {
    return (
     
        <FintechBankingComponent/>
      
    )
  }
}

