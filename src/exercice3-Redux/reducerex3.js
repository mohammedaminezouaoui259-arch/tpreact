const initialState={
    id:"",
    designation:"",
    prix:"",
    liste:[]

}
export default function reducer(state=initialState,action){
    switch(action.type){
        case"INPUT":
             return {...state,[action.payload.name]:action.payload.value}
        case"ajoute":
             return{...state,liste:[...state.liste,{id:state.id,designation:state.designation,prix:state.prix}],
            id:"",
            designation:"",
            prix:""
            
            };
    default:
            return state;
    }
}