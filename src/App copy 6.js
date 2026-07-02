import logo from './logo.svg';
import { useState , useEffect } from 'react';
import React  from 'react'
import './App.css';


function Forms (){

       const [form, setForm] = useState({
          nom:"",
          prenom:""
       }); 

        function onChange(e){
           setForm({
            ...form,
            [e.target.name] : e.target.value,
           }); 
 
        }  

        return(

              <>
                   <input  name="nom"   value={form.nom} onChange={ onChange } /> 
                   <input  name="prenom"  value={form.prenom} onChange={ onChange } /> 

                    <p> Nom : {form.nom}</p>
                    <p>  Prénom :{form.prenom} </p>
              
              </>
               
              
        )
       }

export default Forms;