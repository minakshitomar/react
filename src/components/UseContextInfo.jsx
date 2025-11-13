import React from 'react'
import A from './A'
export const NameContext = React.createContext();
const UseContextInfo = () => {
  const[numbers, setNumbers]=useState([12, 34, 56, 78, 90]);
  const NameContext = React.createContext();
  return (
    <div style={{height:"80vh"}}>
      <h2>use context example</h2>
      <NameContext.Provider value={numbers}>
      <A/>
      </NameContext.Provider>
    </div>
  )
}

export default UseContextInfo


