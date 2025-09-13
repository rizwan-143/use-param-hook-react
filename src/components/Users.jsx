import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
function Users() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        const fetchUsers = async () => {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
                .then((res) => res.json())
            console.log(response);
            setUsers(response)

        }
        fetchUsers()
    }, [])

    return (
        <>

            {
                users.map((user) => {
                    const { name, id, email, phone } = user
                    return (
                       <Link to = {`/users/${user.id}`}>
                        <div className="border border-black p-5">
                            <p>{name}</p>
                            <p>{id}</p>
                            <p>{email}</p>
                            <p>{phone}</p>
                        </div>
                       </Link>
                    )
                })
            }

        </>
    )
}
export default Users