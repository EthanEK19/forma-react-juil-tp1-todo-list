import logo from './logo.svg';
import { useState , useEffect } from 'react';
import React  from 'react'
import './App.css';


class App extends React.Component{
 constructor(){
        super();
      this.state= { 
          compteur:1
        }

    this.increment = this.increment.bind(this); // les fonctions type arrow  permettent d'éviter le bind
 };
// méthode de classe 
    increment () {
  this.setState({compteur: this.state.compteur +1 }); 
   }
  
   decriment = () =>{
    this.setState({compteur: this.state.compteur - 1 }); 
   }
  // depuis les versions 18 et 19  de React  pour gérer les états dans les fonctions composants
  // on utilise les Hooks = useState 

  render(){

       return (

             <div>
                   <h1> Exemple avec un composant classe et state à ETAT </h1>
                   <p> {this.state.compteur}</p>
                   <button onClick={this.increment}> Incrémenter </button>
                   <button onClick={this.decriment}> Décrémenter </button>

           <h2> Compteur composant à Etat</h2>
              <Compteur />
            <h2> Compteur composant à Etat avec useEffect()</h2>
              <Effect />
              <h2>User composant à Etat avec useState()</h2>
              <UserInput />
             </div>


       );

  }
}

  function Compteur (){

      const [compteur, setCompteur] = useState(0); 
       

    return(
            <>
                 <h1> Exemple avec un composant fonction et useState </h1>
                 <p> {compteur}</p>
                 <button onClick={  ()=> setCompteur(compteur + 1)}> Incrémenter </button>
                 <button onClick={  ()=> setCompteur(compteur - 1)}> Décrémenter </button>
                
            </>
         
    )
  }


    function Effect(){

       useEffect(  ()=>{
      
        console.log("mon composant est monté ");
       }, []); 

      return  <h1>  Je suis un composant utilisant le useEffect </h1>
    }



  // useState représente des données qui peuvent changer au cours de l'éxécution de l'application
  // ( compteur, saisie, une liste json, API, panier 
  //  ...). 

  //  const  [state, setState] = useState(valeur intiale)


  // Autre exemple composant 

  function UserInput (){

      const [nom, setNom] = useState("");


    return(

          <>
              <input value={nom}  onChange={ (e)=> setNom(e.target.value)} />

              <span>  bonjour Monsieur {nom}</span>
          </>

          
    )
  }

export default App;