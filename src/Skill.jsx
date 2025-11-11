import { useState } from "react"
function Skill() {
    const [skills, setskills] = useState([])
    const handleskills = (event) => {
        console.log(event.target.value,event.target.checked)
        if(event.target.checked){
            setskills([...skills,event.target.value])
        }
        else{
            setskills([...skills.filter((item)=>item!=event.target.value)])
        }
    }
    return (
        <div>
            <h1>Select Your Skill</h1>
            <input type="checkbox" onChange={handleskills}id="php" value="php" />
            <label htmlFor="php">PHP</label>
            <br />

            <input type="checkbox" onChange={handleskills} id="React" value="react" />
            <label htmlFor="React">React</label>
            <br />

            <input type="checkbox"onChange={handleskills} id="dotNet" value="dotNet" />
            <label htmlFor="dotNet">.Net</label>
            <br />

            <input type="checkbox" onChange={handleskills} id="Js" value="Js" />
            <label htmlFor="Js">JS</label>
            <br />
            <h1>{skills.toString(",")}</h1>
        </div>
    )
}
export default Skill