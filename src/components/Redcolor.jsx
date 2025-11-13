import React,{useContext} from 'react'
import RedGreen from './RedGreen'
import { NameContext } from './Color'
const Redcolor = () => {
    const colors = useContext(NameContext)
  return (
    <div style={{color: color.red}}> this is Redcolor</div>
  )
}

export default Redcolor