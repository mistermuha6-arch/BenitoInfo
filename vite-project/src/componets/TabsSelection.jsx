
import Buttom from "./Button/Buttun";

function TabsSection({active,onChange}){
    return(
        <section style={{marginBottom:'1rem'}}>
            <Buttom isActive={active === 'main'} onClick={()=>onChange('main')}>Главная</Buttom>
            <Buttom isActive={active === 'feedback'} onClick={()=>onChange('feedback')}>Обратная связь</Buttom>
              <Buttom isActive={active === 'effect'} onClick={()=>onChange('effect')}>Effects</Buttom>
        </section>
    )
}

export default TabsSection