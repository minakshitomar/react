import React ,{createContext}from 'react'
import Redcolor from './Redcolor'
export const NameContext = React.createContext();
const Color = () => {
    const Colors={
        red: "#ff0000",
        green:" #00ff00"
    }
    const color = React.createColor();
  return (
    <div>
    <NameContext.Provider value={colors}>
    <RedColor />
    </NameContext.Provider>
    </div>
  )
}

export default Color