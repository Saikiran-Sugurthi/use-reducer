import React from 'react'
import {useReducer} from 'react'

const initialState={
    count:0
}

type CounterState={
    count:number
}

type CounterAction={
    type:string;
    payload:number;

}

function reducer(state:CounterState,action:CounterAction){

    switch(action.type){
        case "increment":
            return{count:state.count+action.payload}
        case "decrement":
            return {count:state.count -action.payload}
        case "reset":
            return initialState;
    }


}


function Counter() {

    const [state,dispatch]=useReducer(reducer,initialState);

  return (
    <div>
        {state.count}
        <br />
      
    <button onClick={()=>dispatch({type:"increment",payload:1})}>Increment</button>
    <br />
    <button onClick={()=>dispatch({type:"decrement",payload:1})}>Decrement</button>
    <br />
    <button onClick={()=>dispatch({type:"reset",payload:0})}>Reset</button>


    </div>
  )
}

export default Counter
