const inistialState={num:0}
export default function reducer (state=inistialState,action){
    switch(action.type){
       case"Incrimenter":
       return{...state,num:state.num+action.payload.n}
       case"Décrimenter":
       return{...state,num:state.num-action.payload.n}
       default:
        return state
    }
}