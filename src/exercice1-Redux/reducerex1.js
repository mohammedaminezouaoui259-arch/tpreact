const initialState={nbre:0}
export default function reducer(state=initialState,action){
    switch(action.type){
        case"Incriment":
            return {...state,nbre:state.nbre+1}
        case"decrement":
            return{...state,nbre:state.nbre-1}
        case"Reinitialiser":
            return{...state,nbre:0};
        default:
        return state;
    }
    
}