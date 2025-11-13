import React ,{useContext}from 'react'
import { NameContext } from './Color'
const RedGreen = () => {
    const colors=useContext(NameContext)
  return (
    <div>
      <h2 style={{color: colors.red}}>This is Red color</h2>
      <h2 style={{color: colors.green}}>This is green color</h2>
    </div>
  )
}

export default RedGreen
