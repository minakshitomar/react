import React from 'react'
import title from './title'
const UseCallback=()=> {
    console.log("inside callback component");
    const[coloe,setColor]=useState("#000000");
    const[size,setSize]=useState("30px");
     const changecolor=useCallback(()=>{
              let color="#"+Math.floor(Math.random()*167772).toString(16);
              setColor(color);      
        },[color]);
    const changeSize=useCallback(()=>{
        let size=Math.floor(Math.random()*60)+30+"px";
        setSize(size);
    },[color]);
  return (
    <div style={{height:"80vh"}}>
        <title>use callback example</title>
        <h3 style={{color:color, fontsize:size}}>welcome to callback hook</h3>
        <div className='m-2'>
        <MyButton myClick={changeColor}>change color</MyButton>
        </div>
        <div className='m-2'>
        <MyButton myClick={changesize}>change size</MyButton>
        </div>
        
    </div>
  )
}

export default UseCallback