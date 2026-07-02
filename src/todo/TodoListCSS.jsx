import { useState, useEffect } from "react";
import "./todo.css";

/*Formulaire de nouvelle tâche*/
function NewTaskForm({ addNewTask }){
  const [newTaskValue, setNewTaskValue] = useState(""); 

  return (
    <>
      <input type="text" value={newTaskValue} onChange={(e) => setNewTaskValue(e.target.value) } />
    
      <button disabled={newTaskValue === ''} onClick={() => {
        addNewTask(newTaskValue);
        setNewTaskValue("");
      }}>
        +
      </button>
    </>
  )
}

//Composant Principale
export function TodoListCSS() {

//Déclaration variables [INIT Fixe] #############################################################################################################

  //Liste des tâches
  const [tasks, setTasks] = useState(
    localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : []
  );
  const [nbTotalTask, setNbTotalTask] = useState(0);
  const [nbTotalTaskComplete, setNbTotalTaskComplete] = useState(0);


//Changeur de variables [INIT Dynamique (et continue)] #############################################################################################################  
  useEffect(() => {
    setNbTotalTask(tasks.length);
    setNbTotalTaskComplete(tasks.filter((task) => task.state).length);
  }, [tasks]);


//CMD CRUD sur les Task #############################################################################################################

  //Création d'une nouvelle tâches
  function addNewTask(newTaskLabel){
    //Nouvelle tâches
    const newTask = {
      id: Date.now(),
      label: newTaskLabel,
      state: false
    };
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  //Retire une tâche
  function removeTask(id){
    const newTasks = tasks.filter( (task) => (task.id !== id));
    setTasks(newTasks);
  }

  //Change l'état d'une tâche
  function switchStateTask(id){
    const newTasks = tasks.map( (task) => (task.id === id ? {...task,"state":!task.state} : task));
    console.log("T",newTasks,id);
    setTasks(newTasks);
  }

//LOCAL STORAGE #############################################################################################################

  //Enregistre en local storage la todo list
  function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  //Va cherche dans le local storage la todo list
  function loadTasks(){
    const savedTasks = localStorage.getItem("tasks");
    setTasks( savedTasks ? JSON.parse(savedTasks) : []);
  }

 //HTML #############################################################################################################

  return (
    <>
    <h1>TO DO LIST TP1</h1>
    
    
    <table>
      <tbody>
        <tr>
          <td colSpan={3}>
            <NewTaskForm addNewTask={addNewTask} />
          </td>
        </tr>
        {tasks.map( (task,i) => {
            return(
            <tr key={i}>
              <td><p className={task.state ? "completed" : ""}>{task.label}</p></td>
              <td><input type="checkbox" checked={task.state} onChange={() => switchStateTask(task.id)}/></td>
              <td><button onClick={() => removeTask(task.id)}>🗑️</button></td>
            </tr>
            )
        })}
      </tbody>
      <tfoot>
        <tr>
          <td> Terminées</td>
          <td> Restantes</td>
          <td> TOTAL</td>
        </tr>
        <tr>
          <td> {nbTotalTaskComplete}</td>
          <td> {nbTotalTask - nbTotalTaskComplete}</td>
          <td> {nbTotalTask}</td>
        </tr>
        <tr>
          <td colSpan={3}>
            <button onClick={() => saveTasks()}>
              SAVE
            </button>
            <button onClick={() => loadTasks()}>
              LOAD
            </button>
          </td>
        </tr>
      </tfoot>
      
    </table>
    </>
  );
  
}

export default TodoListCSS;