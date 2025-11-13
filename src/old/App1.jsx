// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// import './App.css'
// import React from 'react'


// function App() {
//   // const [count, setCount] = useState(0)

//   // //array
//   // let langs=[
//   //   "c","c++","java","js"];

//   //object
//   let langs=[
//     {id: 1,lang:"c",book:"let us c"},
//     {id: 2,lang:"c++"},
//     {id: 3,lang:"java"},
//     {id: 4,lang:"js"}
//   ];
//   return (
    
//       <h1>welcome to react js</h1>


//       // //for map
//       // {langs.map((item, index) => <li key={index}>{item}</li>)} 
       
      
//       //object use karne ke liye ha ye 
//       // {langs.map((obj) => (<li key={obj.id}>{obj.book?`Lang:${obj.lang} and Book:${obj.book}`:`Lang:${obj.lang}`}</li>))}
    
//       {langs.map((obj) => (
//         <li key={obj.id}>
//           {`${obj.langs} ${obj?.book || ""}`}
//         </li>
//       ))}
//   )
  

//   // //return returns only one component in one time 
//   // return <h1>welcome to react js</h1>

//   // //to return multiple tags below is used andis done in 3 ways 
//   // return(<React.Fragment>
//   //   <h1>welcome to react js</h1>
//   //   <h2>hello</h2>
//   // </React.Fragment>)

//   // return(<>
//   //   <h1>welcome to react js</h1>
//   //   <h2>hello</h2>
//   // </>);

//   // return(<div>
//   //   <h1>welcome to react js</h1>
//   //   <h2>hello</h2>
//   // </div>);



//     // <>
//     //   <div>
//     //     <a href="https://vite.dev" target="_blank">
//     //       <img src={viteLogo} className="logo" alt="Vite logo" />
//     //     </a>
//     //     <a href="https://react.dev" target="_blank">
//     //       <img src={reactLogo} className="logo react" alt="React logo" />
//     //     </a>
//     //   </div>
//     //   <h1>Vite + React</h1>
//     //   <div className="card">
//     //     <button onClick={() => setCount((count) => count + 1)}>
//     //       count is {count}
//     //     </button>
//     //     <p>
//     //       Edit <code>src/App.jsx</code> and save to test HMR
//     //     </p>
//     //   </div>
//     //   <p className="read-the-docs">
//     //     Click on the Vite and React logos to learn more
//     //   </p>
//     // </>
  
// };

// export default App


import Header from '../components/Header'
import Footer from '../components/Footer'
import Body from '../components/body'
import Name from '../components/Name'
import Food from '../components/Food'

import React from 'react'

const App = () => {
  return (
    <div>
      {/* <Header/> */}
      <Food/>
      <Body info="this is my first react website" msg="OK"/>
      <Body info="this is second line"/>
      {/* <h1>welcome to js</h1> */}
      
      {/* <Footer/> */}
      <Name/>
    </div>
  )
}

export default App

