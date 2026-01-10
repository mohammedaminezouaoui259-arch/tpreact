import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function App5(){
    const dispatch=useDispatch()
    const num=useSelector(data=>data.num)
    let [text,settext]=useState()
    let onchangtext=(e)=>{
        settext(e.target.value)
    }
    let Incrimenter=()=>{dispatch({type:"Incrimenter",payload:{n:Number(text)}})}
    let Décrimenter=()=>{dispatch({type:"Décrimenter",payload:{n:Number(text)}})}
    return(
        <>
        <h1>Compteur:{num}</h1>
        resultat atendu:<input type='text' value={text} onChange={onchangtext}/>
        <button onClick={Incrimenter}>Incrimenter</button>
        <button onClick={Décrimenter}>Décrimenter</button>
        
        
        </>
    )

}