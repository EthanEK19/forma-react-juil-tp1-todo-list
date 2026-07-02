import './App.css';
import PropTypes, { func } from "prop-types"
//import { Component } from 'react';


App.defaultProps={
  entetePropos: "En tête props!",
  piedProps: "Pied props"
}

const moi = {
  nom:"X",
  prenom:"X",
  age:"X",
  adresse:"X",
  ville:"X",
  tel:"X"
}


function User(props) {
    return(

       <h2> {props.nom}   </h2>
    )


  }

  //Valider une prop string
  User.prototype = {
    nom: PropTypes.string.isRequired,
    prix: PropTypes.number.isRequired,
    stock: PropTypes.bool.isRequired,
  }

export default function App() {
  return (
    <div className="App">
      <h1> Contact</h1>

      <table>
        <tbody>
          {Object.entries(agent).map(([cle, valeur]) => (
            <tr key={cle}>
              <td>{cle}</td>
              <td>{valeur}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
