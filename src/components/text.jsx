import React from 'react'

const text=({children})=> {
    console.log("inside text component");
  return (
    <div style={{height:"80vh"}}>
        <h3>{children}</h3>
    </div>
  )
}

export default React.memo(text);
