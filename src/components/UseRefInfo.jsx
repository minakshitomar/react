import React, { useEffect } from 'react'

const UseRefInfo = () => {
    const[info,setInfo]=useState("");
    const[count,setCount]=useState(0);
    const infoRef=useRef();
    const countRef=useRef();
    useEffect(()=>{
        infoRef.current.focus();
        countRef.current=setInterval(()=>{
            setCount(count++);
        },1000);
        return()=>{
            clearInterval(countRef.current);
        }
        // infoRef.current.value=info;
    },[]);
    const doClear=()=>{
        infoRef.current.value="";
        infoRef.current.focus();
        infoRef.current.style.backgroundColor="yellow";
        infoRef.current.style.color="#ff0000";
    }
  return (
    <div style={{height:"80vh"}} className='d-flex flex-column'>
      <h2>useRef Example</h2>
    <div>
        <input type="text " value={info} onChange={(e)=>setInfo(e.target.value)}/>
        <button className="btn btn-primary m-2" onClick={(doClear)}>Clear</button>
    </div>
    <h3>Counter:{count}</h3>
    <button className="btn btn-primary m-2" 
    onClick >Stop</button>
    </div>
  )
}

export default UseRefInfo
