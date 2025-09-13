import Home from "./components/Home"
import { Routes , Router, Route } from "react-router-dom"
import Users from "./components/Users"
import UserDetails from "./components/UserDetails"
function App(){
  return (
    <>
    <Routes>
    <Route path="/" element = {<Home/>}/>
    <Route path="/users" element = {<Users/>}/>
    <Route path="/users/:id" element = {<UserDetails/>}/>
    </Routes>
    </>
  )
}

export default App