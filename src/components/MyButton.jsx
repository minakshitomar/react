import React from 'react'

const MyButton = ({myClick,children}) => {
    console.log("inside callback component");
  return (
    <div>
      <button className='btn btn-danger'>{children}</button>
    </div>
  )
}

export default REact.memo(MyButton);
