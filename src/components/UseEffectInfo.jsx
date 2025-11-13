import React from 'react'

function UseEffectInfo() {
    const [count, setCount]= useState(0);
    const onIncrement = ()=>{
        setCount(count++);
    }
    useEffect(()=>{
        console.log(`Counter=${count}`);
    },[count]);
    
  return (
    
    <div className='d-flex flex-column'>
        <h2>UseEfeect example</h2>
<h3>count:{count}</h3>
<button className = 'btn=btn-primary w-25' onClick ={onIncrement}>Increment</button>
    </div>
  )
}

export default UseEffectInfo



// uses of use effect hook:-
// 1. automatically sabse phele call hone wala method
// 2. when we need to rander only when there is a special variable change
// 3. we can declare this use effect multiple times but with the different variables
// 4. useeffect ek call backfunction ha 
// 5. ek component ke mount hone se phele , ye function humesha excute hota ha one time
// 6. ye haar baar execute hoga when WebGL2RenderingContext
// 7. we can use it multiple times with different variables
// 8. use effect is a higher order function
// 9. mount and umount ex- do u want to logout? are u sure ??

// 10. life cycles padhni ha for the mount and umount details as well 



// mse 1 pattern
// 5 section 1 4marks 1 2 marks
// 1 section 3marks ke 2 question
// 2 section 2 marks ke 3 question
// 3 section
// 4 section
// 6 section 6 marks ke 1 question


// 2 marks 1 para ....5-6 lines
// 3 marks 10 lines
// 4 marks 1.5 Page
// 6 marks 2.5 page

