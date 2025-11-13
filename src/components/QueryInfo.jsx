import React from 'react'
import { useSearchParams } from 'react-router-dom'

function QueryInfo() {
    const [searchParams, setSearchParam]=useSearchParams(); 
    const[info, setInfo]=useState("");
    const setQuery = () => {
        setSearchParam({q: info});
    }
    const QueryHandling = () => {
        switch(searchParams.get("q")){
            case "java": {
                return (
                    <h1>this is java</h1>
                )
            }
            case "python": {
                return (
                    <h1>this is python</h1>
                )
            }
            default : {
                return (
                    <h1>this is not valid!</h1>
                )
            }
        }
    }
  return (
    <div style={{height: "80vh"}}>
      <div>
        <input type="text" value={info} onChange={(e)=>setInfo(e.target.value)}/>
      </div>
    </div>
  )
}

export default QueryInfo
