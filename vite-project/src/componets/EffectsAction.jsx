import { useEffect, useState,useCallback } from "react";
import Buttom from "./Button/Buttun";
import Modal from "./Modal/Modal";
import useInput from "../Hooks/useInput";

export default function Effectsection() {
    const input = useInput() 
    const [modal,setModal] = useState(false)
    const [loading,setLoading] = useState(false)
    const [users,setUsers] = useState([])

    const fetchUsers = useCallback( async () => {
     setLoading(true)
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await response.json()
    setUsers(users)
    setLoading(false)
    },[])

    useEffect(()=>{
        fetchUsers()
    },[fetchUsers])

    function openModal() {
          setModal(true)
    }
    function closeModal() {
        setModal(false)
    }
    return(
        <section>
            <h3>Effects</h3>
            <Buttom onClick={openModal}>Открыть информацию</Buttom>
           <Modal open={modal}>
            <h3>Hello from Modal!</h3>
            <p>Lorem ipsum dolor sit amet consectetur
             adipisicing elit. Assumenda aut 
             aliquam, sapiente fugiat placeat 
             blanditiis beatae debitis ab. Optio 
             mollitia maiores est itaque qui 
             dolores ea, explicabo eaque ad tenetur!</p>
            <Buttom onClick={()=>{closeModal()}}>Закрыть информацию</Buttom>
           </Modal>
           
           {loading && <p>Loading...</p>}
           {!loading &&
            <>
            <input type="text" className="control" {...input}/>
            <h6>{input.value}</h6>
             <ul> 
               {users.
               filter((user) => user.name.toLowerCase().includes(input.value.toLowerCase()))
                .map(user => (
                <li key={user.id}>{user.name}</li>
                ))}
            </ul>
             </>
      }
        </section>
    )
}