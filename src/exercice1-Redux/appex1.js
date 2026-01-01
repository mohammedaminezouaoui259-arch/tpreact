import { useDispatch,useSelector } from "react-redux";
function App(){
    const nbre=useSelector(data=>data.nbre)
    const dispatch=useDispatch();
    return(<>
    <p>Nombre:{nbre}</p>
    <p><button onClick={()=>dispatch({type:"Incriment"})}>Incrementer</button></p>
    <p><button onClick={()=>dispatch({type:"decrement"})}>Decrementer</button></p>
    <p><button onClick={()=>dispatch({type:"Reinitialiser"})}>Réinitialiser</button></p>
    
    
    
    
    </>)
}
export default App