import { useParams } from "react-router-dom"
import Users from "./Users"

function UserDetails(){
    const {id} = useParams()
    return (
        <>
         <p>user details</p>
         <p>{`user name : ${id} `}</p>
        </>
    )
}

export default UserDetails