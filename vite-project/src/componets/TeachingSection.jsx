
import { ways } from '../data'
import { WayToTeach } from './WayToTeach'

function TeachingSection() {
  return (
    <section>
          
         <h3>Марш на Рим и первые годы у власти</h3>
          <ul>
            {ways.map((way) => (
              <WayToTeach key={way.title}{...way}/>
              ))}
          </ul>
          </section>
  )
}

export default TeachingSection