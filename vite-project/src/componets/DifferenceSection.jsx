import Buttom from "./Button/Buttun"
import { useState } from 'react'
import { actions } from "../data"

function DiferensSecction() {

     const [ content , setContent ] = useState(null)

  function handClick(tip) {
    setContent(tip)
   console.log(content)
  }

    return (
         <section>
        <h2>Подружиться с Дуче</h2>
            <Buttom
            isActive={content === 'ToStroke'}
            onClick={() => handClick('ToStroke')}> Погладить Дученьку</Buttom>
            <Buttom
             isActive={content === 'ToPurr'}
            onClick={() =>handClick('ToPurr')}> Помурлыкать Дуче</Buttom>
             <Buttom
             isActive={content === 'Insalt'}
             onClick={() =>handClick('Insalt')}>Сказать что тупой грек лучше чем Дуче</Buttom> 
            {!content && <p>Дуче пока что занят</p> }
           { content && <p>{actions[content]}</p> } 
     </section>
    )
}
export default DiferensSecction