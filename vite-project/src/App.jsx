import Header from './componets/Header/Header'
import TeachingSection from './componets/TeachingSection'
import DiferensSecction from './componets/DifferenceSection'
import IntroSequli from './componets/introSequli'
import TabsSection from './componets/TabsSelection'
import FeedBackSaction from './componets/FeedBackSection'
import { useState } from 'react'
import Effectsection from './componets/EffectsAction'


function App() {
  // const [visible,setVisible] = useState(true) 
 const [tab,setTab] = useState('effect')

//  setTimeout(() => {
//   setVisible(false)
//  },3000)

 return (
  <>
   <Header/>
    <main>
    <IntroSequli/> 
    <TabsSection active={tab} onChange={(current) => setTab(current)}></TabsSection>
    {tab === 'main' && (
    <> 
      <TeachingSection/>
      <DiferensSecction/>
      
      </>
    )}
    {tab === 'feedback' && 
    <FeedBackSaction></FeedBackSaction>}
    {tab === 'effect' && 
    <Effectsection/>}
    </main>
    <br></br>
 </>
 )
}
export default App