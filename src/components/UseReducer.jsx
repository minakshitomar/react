import React from 'react'

const UseReducer = ()=> {
    const intialState={
        color:"#000000",
        size:"30px"
    };
    const reducer=(state, action)=>{
        const key = `${action.color}_${action.size}`;
        switch(key){
            case "red_32px":
                return {color:"#ff0000",size:action.size};
            case "green_32px":
                return {color:"#00ff00",size:action.size};
            case "blue_32px":
                return {color:"#0000ff",size:action.size};
            case "#0000ff+40px":
                return {...state, size:"40px"};
            case "#00ff00+40px":
                return {...state, size:"40px"};
            case "#ff0000+40px":
                return {...state, size:"40px"};
            case "#000000+40px":
                return {...state, size:"40px"};
            default:
                return state;
           
        }
    }
    const [state, dispatch]=useReducer(reducer, initialState);
  return (
    <div style={{height:"80vh"}}>
        <h2 style={{color:state.color,fontsize:state.size}}>UseReducer example</h2>
        <button className='btn bt-primary m-2' onClick={()=>dispatch()}>RED</button>
         <button className='btn bt-primary m-2'onClick={()=>dispatch("green")}>GREEN</button>
          <button className='btn bt-primary m-2'onClick={()=>dispatch("color")}>BLUE</button>
          <button className='btn bt-primary m-2'onClick={()=>dispatch("40px")}></button>
    </div>
  )
}

export default UseReducer


// reducer will the change the state based on the action
// function reducer(state, action){
//     switch(action.type)
// dispatch here tells about the required state
// this ... these dots is known as spread operator
// useState, useeffect, usecontext, usereducer these are the 4 main hooks of the react