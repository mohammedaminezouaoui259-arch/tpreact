import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";

function Appl(){
    const dispatch=useDispatch()
    const nbre=useSelector(data=>data.nbre)
    let[inc,setinc]=useState("")
let onchangeText=(e)=>{
    setinc(e.target.value)
}
let onClickicr=()=>{
  dispatch({type:"Incrimenter",payload:inc})
}
let onClickdec=()=>{
 dispatch({type:"Decrimenter",payload:inc})
}
let onClickreienst=()=>{
 dispatch({type:"reinitialiser",payload:inc})
}
return(<>

<h1>Incrementer</h1><input type="text" onChange={onchangeText}/>

<p>Nombre:{nbre}</p>
<button onClick={onClickicr}>Incrementer</button>
<button onClick={onClickdec}>Décrementer</button>
<button onClick={onClickreienst}>Reinitialiser</button>


</>)

}
export default Appl;