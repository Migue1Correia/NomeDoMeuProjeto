import { TouchableOpacity, View, StyleSheet, FlatList, Text , TextInput} from 'react-native';

export default function TodoScreen() {
    
    // lista fixa
    const taskList = [
        {id:'1', text:'Estudar React Native', completed: false},
        {id:'2', text:'Academia ás 18h', completed: true},
        {id:'3', text:'Ler um livro', completed: true},
    ];
    // função apenas visual para renderizar cada item
    const renderTodoItem = ({item}) => (
        <View style={styles.taskContainer}>
            <TouchableOpacity style={styles.taskTextContainer}>
                <View style={[styles.cicle, 
                                     item.completed && 
                                     styles.cicleCompleted]}>

                    {item.completed &&(                    
                    <Text style={styles.checkMark}>✓</Text>
                    )}
                </View>




                <Text style={[styles.taskText, item.completed && styles.taskTextCompleted]}>
                    
                    
                    {item.text}
                    
                </Text>





            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>X</Text>
            </TouchableOpacity>

        </View>
    );
    return(
    <View style={styles.container}>
        <View style={styles.headerContainer}>
            <Text style={styles.title}>Minhas Tarefas</Text>
            <Text style={styles.subtitle}>1 Pendente</Text>
        </View>  
        <FlatList
            data={taskList}
            renderItem={renderTodoItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
        />

        <View style={styles.inputContainer}>
            <TextInput style={styles.input} placeholder="Nova tarefa..." placeholderTextColor="#666"/>
            <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>

        

        </View>
    </View>  
)
}



const styles = StyleSheet.create({
    taskContainer: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        shadowColor: '#000000ff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },

    taskTextContainer: {
        flexDirection: "row",
        alignItems: 'center',
        flex: 1,
    },

    cicle: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#FFCB04',
        justifyContent: "center",
        alignItems: 'center',
        marginRight: 12,
        
    },
    cicleCompleted: {
        backgroundColor: '#FFCB04',
        borderColor: '#FFCB04',
    },
    taskText:{
        fontSize: 16,
        color: '#333',
        flex: 1,
         

    },
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        paddingTop: 25,
    },
    headerContainer: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 4,
    },

    checkMark: {
        color: '#fff',
        fontSize : 12,
        fontWeight: 'bold',
    },

    inputContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right:24,
        flexDirection: 'row',
        alignItems: 'center',

    },
    input: {
        flex: 1,
        height: 48,
        backgroundColor: '#fff',
        borderRadius: 15,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#333',
        shadowColor: '#000000ff',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
        marginRight: 12,
        
    },
    addButton: {
        width: 45,
        height: 45,
        backgroundColor: '#FFCB04',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 15,

        shadowColor: '#000000ff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    addButtonText: {
        color: '#000000ff',
        fontSize: 24,
        fontWeight: '300'
    },    

    textCompleted: {
        textDecorationLine: 'line-through',
        color: '#999',
    },    








})
 