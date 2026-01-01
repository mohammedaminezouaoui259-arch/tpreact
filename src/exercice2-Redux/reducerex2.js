const initialState={nbre:0}

export default function reducer(state=initialState,action){
    switch(action.type){
        case"Incrimenter":
            return{...state,nbre:state.nbre+parseInt(action.payload)}
        case "Decrimenter":
            return{...state,nbre:state.nbre-parseInt(action.payload)}
        case "reinitialiser":
            return {state,nbre:0}
        default:
            return state
    }

}