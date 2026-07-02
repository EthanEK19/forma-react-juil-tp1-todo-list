import React, { use, useState } from 'react';
import './App.css';


function Compteur (){

  const [compteur,setCompteur] = useState(0);

  return(
    <>
      <h1>Exemple avec un composant et state à ETAT</h1>
      <p>{compteur}</p>
      <button onClick={() => setCompteur(compteur + 1)}> Incrémenter</button>
      <button onClick={() => setCompteur(compteur - 1)}> Décrémenter</button>
    </>
  )
}

class App extends React.Component{

  constructor(){
    super();
    this.state = {
      compteur: 0
    }
    this.increment = this.increment.bind(this);
  }

  increment(params) {
    this.setState({compteur: this.state.compteur + 1});
  }

  decriment = () => {
    this.setState({compteur: this.state.compteur - 1});
  }
  
  render(){
    return (
      <>
        <div>
          <h1>Exemple avec un composant et state à ETAT</h1>
          <p> {this.state.compteur}</p>
          <button onClick={this.increment}> Incrémenter</button>
          <button onClick={this.decriment}> Décrémenter</button>
        </div>
        
        <Compteur/>
      </>
    );
  }
}




export default App;