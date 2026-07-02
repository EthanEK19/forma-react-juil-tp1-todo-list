import React from 'react';
import './App.css';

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

  render(){
    return (
      <div>
        <h1>Exemple avec un composant et state à ETAT</h1>
        <p> {this.state.compteur}</p>
        <button onClick={this.increment}> Incrémenter</button>
      </div>
    );
  }
}

export default App;