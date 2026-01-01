
import { useDispatch,useSelector } from "react-redux";

export default function App3(){
    const dispatch=useDispatch()
   const id = useSelector(state => state.id);
   const designation = useSelector(state => state.designation);
   const prix = useSelector(state => state.prix);
   const liste = useSelector(state => state.liste);


    

    const changeid=(e)=>{
        dispatch({type:"INPUT",payload: {name:"id" ,value:e.target.value}})
    }
    const changedesignation=(e)=>{
        dispatch({type:"INPUT",payload:{name:"designation",value:e.target.value}})
    }
    const changeprix=(e)=>{
        dispatch({type:"INPUT",payload:{name:"prix",value:e.target.value}})
    }
  
    return(<>
    <h1>Ajout d'un Article</h1>

    <p>id:</p><input type="text" value={id} onChange={changeid}/>
    <p>Designation:</p><input type="text" value={designation} onChange={changedesignation}/>
    <p>prix:</p><input type="text" value={prix} onChange={changeprix}/>
    <button onClick={()=>dispatch({type:"ajoute"})}>Ajouter</button>
    <ul>
    
      {liste.map((v,i)=>(
  <li key={i}>{v.id} | {v.designation} | {v.prix}</li>
))}

    </ul>
    </>)




    
}