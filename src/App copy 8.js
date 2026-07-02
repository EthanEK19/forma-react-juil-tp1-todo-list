import axios from 'axios';
import { useState, useEffect } from "react";
import "./App.css";

function APP() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <h3>Liste des produits</h3>

      <div id="allProducts">
        {products.map((p) => (
          <div key={p.id} id="oneProduct">
            <td><img height="100px" src={p.image} alt="{p.image}"/></td>
            <td>{p.title}</td>
          </div>
        ))}
      </div>

      <FetchUrlAxios/>
    </>
  );
}


  function FetchUrlAxios(){

        const [users, setUsers] = useState([]);

        useEffect( ()=>{
 
            axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then( (response)=>{
              setUsers(response.data)
            })
            .catch((error)=>{
              console.log(error);
            })

        }, []); 

        return(

                <>
                      <h3> la liste des users à partir de Axios</h3>
                      
                         <ul>
                            {users.map( (user,index)=>(
                                <li> {user.name}</li>
      ))}

                         </ul>

                </>
        )

      }

export default APP;