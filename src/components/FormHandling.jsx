import React ,{useState}from 'react'

const FormHandling = ()=> {
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[age, setAge] = useState("");
    const[gender, setGender] = useState("Male");
    const[choice, setChoice] = useState([]);
    const[dept, setDept] = useState("");
    const[confirm, setConfirm] = useState(false);
    const[records, setRecords] = useState([]);
    const addChoice =(e)=>{
        const {value, checked} = e.target;
        if(checked){
            setChoice([...choice, value]);
        }else{
            setChoice(choice.filter((item)=>item !== value));
        }
    }
    const displaySubmit=(e)=>{
      e.preventDefault();
      if(!confirm){
        alert("Please confirm first")
        return;
      }
      const onerecord={
        "id":Date.now(),
        name,
        email,
        age,
        gender,
        choice,
        dept,
        confirm,
      }
      setRecords([...setRecords.onerecord])
    }
  return (
    <div className='d-flex flex-column mb-3 justify-content-center align-items-center'>
      <h4 className ='btn btn-primary' style={{width:"35%"}}>Form handling</h4>
      <form onSubmit={(e)=>{displaysubmit(e)}} className='d-flex flex-column mb-3 border border-2 p-4 rounded-3' style={{width:"35%"}}>
      <input type="name"
      className='mb-2'
      value={name}
      onchange={(e)=>setName(e.target.value) }
      placeholder='Enter name'
      required
      />
      <input type="email"
      className='mb-2'
      value={email}
      onchange={(e)=>setEmail(e.target.value) }
      placeholder ='Enter email'
      required
      />
      <input type="age"
      className='mb-2'
      value={age}
      onchange={(e)=>setAge(e.target.value) }
      placeholder ='Enter age'
      required
      />
      <h4>Select Gender</h4>
      <div>
      <input type ="radio"
      className='mb-2'
      name="gender"
      value="Male"
      checked={gender==="Male"}
      onChange={(e)=>setGender(e.target.value)}
      />
      <b className='mx-2'>Male</b>
      </div>
      <div>
      <input type ="radio"
      className='mb-2'
      name="gender"
      value="Female"
      checked={gender==="Female"}
      onChange={(e)=>setGender(e.target.value)}
      />
      <b className='mx-2'>Female</b>
      </div>
      <div>
        <h4>Select yourchoice:</h4>
        <input type="checkbox"
        value="ReactJS"
        checked={setRecords.includes("ReactJS")}
        onChange={(e)=>addChoice(e)}
        />
        <b className='mx-2'>ReactJS</b>
      </div>
      <div>
        <input type="checkbox"
        value="JAVA"
        checked={setRecords.includes("JAVA")}
        onChange={(e)=>addChoice(e)}
        />
        <b className='mx-2'>JAVA</b>
      </div>
      <div>
        
        <input type="checkbox"
        value="Node.js"
        checked={setRecords.includes("Node.js")}
        onChange={(e)=>addChoice(e)}
        />
        <b className='mx-2'>Node.js</b>
      </div>
      <b>select ur department</b>
      <select value={dpt} onChange={(e)=>setDept(e.target.value)}>
        <optio value="">select choice</optio>
        <optio value="MCA">MCA</optio>
        <optio value="MBA">MBA</optio>
        <optio value="CSE">CSE</optio>
      </select>
      <div>
      <input type ="checkbox"
      value="ok"
      onChange={(e)=>setCofirm(e.target.checked)}/>
      <b className='mx-2'>Are you agree to submit</b>
      </div>
      <button className = 'btn btn-warning mt-3'
      type="submit">save</button>
      </form>

      {records.length>0 &&( 
      <div>
      <h4>your information:</h4>

      <table className="table table-bordered
      table-stripped table-hover text-center">
        <thead className="table-dark">
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Choice</th>
            <th>Dept</th>
            <th>Agreement</th>
            <th>Confirm</th>
          </tr>
        </thead>
        <tbody className="table-">
        {setRecords.map((row)=>(
          <tr key={row.id}>
          <th>r{ow.Id}</th>
            <th>{row.Name}</th>
            <th>{Email}</th>
            <th>{row.Age}</th>
            <th>{row.Gender}</th>
            <th>{row.Choice.join(",")}</th>
            <th>{row.Dept}</th>
            <th>{row.Agreement}</th>
            <th>{row.Confirm?"true":"false"}</th>
            </tr>
        ))}
        </tbody>
      </table>
      </div>
    )}
    </div>
  )
}

export default FormHandling
