import { useState,useRef } from "react";
import Buttom from "./Button/Buttun";

function StateVsRef(){
    const [show,setShow] = useState(false)
    const input = useRef()

    function handKeyDown(event) {
        if (event.key === 'Enter') {
            setShow(true)
        }
    }
    
    return(
        <>
        <h2>Input value:{show && input.current.value}</h2>
        <input
        ref={input}
        type="text"
        onKeyDown={handKeyDown}
        className="control"></input>
        </>
    )
}

export default function FeedBackSaction(){
    const [form,setForm] = useState({
        name:'',
        error:false,
        reason:'help'
    })
    // const [name,setName] = useState('')
    // const [error,setError] = useState(false)
    // const [reason,setReason] = useState("styding")

    function handleNameChange(event){
    //    setName(event.target.value)
    //    setError(event.target.value.trim().length === 0)
    setForm(prev => ({...prev, 
        name:event.target.value,
        error:event.target.value.trim().length === 0,
    }))
        }
    // function toggleError (){
    //     // setError((prev) => !prev)

    // }
    return(
        <section>

           {/* <Buttom onClick={toggleError}>Toggle Error</Buttom> */}

            <form style={{ marginBottom:'1rem'}}>
                <label htmlFor="name">Ваше имя</label>
                <input 
                type="text" 
                className="control"
                value={form.name} 
                style={{
                border: form.error ? '1px solid red' : null
                }}
                onChange={handleNameChange}
                />
                <select id="reason" className="control" value={form.reason}
                onChange={(event) => setForm({...prev,reason:event.target.value})}>
                    <option value="styding">Узнать как бенитто пришел к власти</option>
                    <option value="action">Подружиться с ним/обидеть его</option>
                    <option value="Power">Узнать что такое большой фашистский совет</option>
                </select>

                {/* <pre>
                 {JSON.stringify(form,null,2)}
                </pre> */}

                <Buttom disabled = {form.error} isActive={!form.error}>Отправить</Buttom>
            </form>
            <hr></hr>
            <StateVsRef/>
        </section>
    )
}