import { use, useActionState, useState } from 'react'
import './App.css'
import Header from './Header'
import User from './User'
import Skill from './Skill'
import Clock from './Clock'
import useToggle from './useToggle'

function App() {
  const colors = JSON.parse(localStorage.getItem("color"))
  const [count, setCount] = useState(0)
  const [display, setdisplay] = useState(false)
  const [val, setval] = useState("")
  const [gender, setgender] = useState("male")
  const [city, setcity] = useState("surat")
  const [color, setcolor] = useState("yellow")
  const [newvalue, newtoggleValue] = useToggle(true)
  const [r,setR]=useState(colors && colors.r?colors.r:0)
  const [g,setG]=useState(colors && colors.g?colors.g:0)
  const [b,setB]=useState(colors && colors.b?colors.b:0)

  const save=()=>{
    localStorage.setItem("color",JSON.stringify({r,g,b}))

  }

  const handleSubmit = async (previousData, formData) => {
    let name = formData.get("name")
    let password = formData.get("password")
    await new Promise(res => setTimeout(res, 2000))
    console.log("called", name, password)
    if (name && password) {
      return { message: "Data Submitted Successfully", name, password }
    } else {
      return { error: "Enter Valid Data", name, password }
    }
  }

  // ✅ Uncomment this line to fix reference errors:
  const [data, action, pending] = useActionState(handleSubmit, undefined)

  return (
    <div>
      <hr />
      <h1>Counter is : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase Counter</button><br />
      {
        count === 0 ? <h1>Condition 0</h1>
          : count === 1 ? <h1>Condition 1</h1>
            : count === 2 ? <h1>Condition 2</h1>
              : count === 3 ? <h1>Condition 3</h1>
                : count === 4 ? <h1>Condition 4</h1>
                  : <h1>Other condition</h1>
      }

      <hr />
      {display ? <h1>Dhruvin</h1> : <h1>No member</h1>}
      <button onClick={() => setdisplay(!display)}>Toggle content</button>
      <hr />

      <Header />
      <hr />
      <User name="Dhruvin" />
      <hr />

      <input type="text" value={val} onChange={(e) => setval(e.target.value)} placeholder="Enter Text" />
      <h1>{val}</h1>
      <button onClick={() => setval("")}>Clear Text</button>
      <hr />

      <Skill />
      <hr />

      <h1>Select Gender</h1>
      <input type="radio" onChange={(e) => setgender(e.target.value)} checked={gender === 'male'} value="male" name="gender" id="male" />
      <label htmlFor="male">Male</label>
      <input type="radio" onChange={(e) => setgender(e.target.value)} checked={gender === 'female'} value="female" name="gender" id="female" />
      <label htmlFor="female">Female</label>
      <h1>Selected Gender: {gender}</h1>
      <hr />

      <h1>Select City</h1>
      <select onChange={(e) => setcity(e.target.value)} defaultValue="surat">
        <option value="delhi">Delhi</option>
        <option value="ahmedabad">Ahmedabad</option>
        <option value="surat">Surat</option>
      </select>
      <h1>Selected City: {city}</h1>
      <hr />

      <h1>Select color for Clock</h1>
      <select onChange={(e) => setcolor(e.target.value)}>
        <option value="red">Red</option>
        <option value="yellow">Yellow</option>
        <option value="green">Green</option>
      </select>
      <Clock color={color} />
      <hr />

      <h1>useActionHook Example</h1>
      <form action={action}>
        Username: <input type="text" defaultValue={data?.name} name="name" placeholder="Enter Your Name" /><br /><br />
        Password: <input type="password" defaultValue={data?.password} name="password" placeholder="Enter Password" /><br /><br />
        <button disabled={pending}>Submit</button><br /><br />

        {data?.error && <span style={{ color: "red" }}>{data.error}</span>}
        {data?.message && <span style={{ color: "green" }}>{data.message}</span>}

        <h3>Name: {data?.name}</h3>
        <h3>Password: {data?.password}</h3>
      </form>

      <hr />
      <h1>Custom Hooks</h1>
      <button onClick={newtoggleValue}>Toggle value</button>
      <button onClick={() => newtoggleValue(false)}>Hide value</button>
      <button onClick={() => newtoggleValue(true)}>Show value</button>
      {newvalue ? <h1>Custom hooks in React JS</h1> : null}

      <hr/>
      <h1>Color Mixer</h1>
      <div style={{backgroundColor:'rgb('+r+','+g+','+b+')', height:"200px", width:"200px"}}></div>
      <label htmlFor="Red">Red</label>
      <input type="range" value={r} onChange={(event)=>setR(event.target.value)} min={0} max={255} id="Red"/>
      <br />
      <br />
      <label htmlFor="Green">Green</label>
      <input type="range" value={g} onChange={(event)=>setR(event.target.value)}min={0} max={255} id="Green"/>
      <br />
      <br />
      <label htmlFor="Blue">Blue</label>
      <input type="range" value={b} onChange={(event)=>setR(event.target.value)}min={0} max={255} id="Blue"/>
      <button onClick={save}>Save Color Combination</button>
    </div>
  )
}

export default App
