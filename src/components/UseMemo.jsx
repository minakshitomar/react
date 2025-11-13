import React from 'react'

const UseMemo = () => {
    const[num, setNum]=useState(2);
    const[color,setColor]=useState("#000000");
    const changeColor=()=>{
        let rColor = "#" + Math.floor(Math.random()*16777215).toString(16);
    }
  return (
    <div className="d-flex flex-column"style={{height:"80vh"}}>
        <h2>UseMemo example</h2>
        <p>UseMemo is a React hook that is used to optimize the performance of a React application by memoizing the result of a function. It is used to prevent unnecessary re-renders of a component by caching the result of a function and returning the cached result when the same inputs are provided.</p>
        <p>It takes two arguments: a function that returns a value, and an array of dependencies. The function is only re-evaluated when one of the dependencies has changed. If none of the dependencies have changed, the cached result is returned.</p>
        <p>UseMemo is particularly useful when dealing with expensive computations or when rendering large lists of data. By memoizing the result of a function, you can avoid unnecessary re-renders and improve the performance of your application.</p>  

        <div>
            <input type="text" value={num} onChange={(e)=>setNum(e.target.value)}/>
            <button classNAme='btn btn-primary' onClick={changeColor}>Change Color</button>
        </div>
        <div style={{color:color}}>
            <Tableof num={num}/>
        </div>

        
    </div>
  )
}

export default React.memo(Tableof);


// used for optimum rendering
