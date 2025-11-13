import React from 'react'

const title=({children})=> {
    console.log("inside title component");
  return (
    <div style={{height:"80vh"}}>
        <h3>{children}</h3>
    </div>
  )
}

export default React.memo(title);
