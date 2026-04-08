 import { useEffect,useState } from 'react'
import Duce from '../../assets/Duce.jpg'
import './Header.css'
import { styled } from 'styled-components'

const HeaderCoteiner = styled.header`
  display: flex;
  padding: 0 2rem;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ccc;
  background: #fafafa; 
`

function Header() {
  const [now,SetNow] = useState(new Date())

useEffect(()=>{
  const Interval = setInterval(() => SetNow(new Date()),1000)


  return () => {
    console.log('clening')
  }
},[])

 
  return(
  <HeaderCoteiner>
  <span>Время сейчас:{now.toLocaleTimeString()}</span>
  <img src={Duce} alt="lol" width={"200"} className='cart'/>
  </HeaderCoteiner>
  )
}
export default Header