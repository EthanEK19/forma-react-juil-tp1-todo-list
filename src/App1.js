import './App.css';
import { Component } from 'react';


class Login extends Component {
  render(){
    return (
      <>
      <form>
        <input type="text" value="pass"  className='toto'/>
      </form>
      </>
    )
  }
}

class App extends Component {

  constructor(){
    super();
    this.state = {
      dateProduit:  [
        {
          id:1,
          produit: 'iphone',
          prix: '1200.00'
        },
        {
          id:2,
          produit: 'huawai',
          prix: '600.00'
        },
        {
          id:3,
          produit: 'samsumng',
          prix: '300.00'
        }
      ]
    }
  }
  
  render(){

    return (
       <>
        <h1> Composant avec une classe. </h1>
        <Login />

        <ul>
          {this.state.dateProduit.map ( (p,i) => {
            return (<li key={i} data-index={i}> {p.produit} </li>)
          } )}
        </ul>

        <table>
            <tbody>
              {this.state.dateProduit.map( (p,i) => <TableProduit key={i} dateProduit={p}/> )}
            </tbody>
        </table>
      </>
    )

  }
}

class TableProduit extends Component {
  render() {
    return (
      <>
        <tr>
          <td>{this.props.dateProduit.id}</td>
          <td>{this.props.dateProduit.produit}</td>
          <td>{this.props.dateProduit.prix}</td>
        </tr>
      </>
    )
  }
}

/*
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}*/

export default App;
