import React from 'react'

const error = () => {
    const navigator= useNavigator();
  return (
    <div style={{height:"80vh"}} className='d-flex justify-content-center align-items-center'>
      <h1 className='text danger'>error 404: page not found!</h1>
      <button className='btn-btn-warning' onclick={()=>navigate("/",{replace:true})}>Go to Home</button>
    </div>
  )
}

export default error
