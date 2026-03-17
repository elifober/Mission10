import './App.css'
import Bowlers from "./Bowlers";

function Heading() {

  return (
    <>
      <h1>Marlins and Sharks</h1>
      <h2>See each team member from the Marlins and Sharks bowling teams below</h2>
    </>
  )
}

function App() {
  return (
    <div style={{ textAlign: "center"}}>
      <Heading/>
      <Bowlers/>
    </div>
  )
}

export default App
