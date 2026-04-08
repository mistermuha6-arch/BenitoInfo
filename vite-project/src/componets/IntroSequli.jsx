import React from "react"
// function IntroSequli() {
//  return(  <section>
//         <h1 className="centered">Бенитто Муссолини</h1>
//         <h2 className="centered" style={{color:"#666"}}>Дуче</h2>
//     </section>) 
// }

// export default IntroSequli

function IntroSequli() {
 return React.createElement(
    'section',
    null,
[React.createElement('h1',{className:"centered" ,key: "h1"},'Бенитто Муссолини'),
 React.createElement('h2',{className:"centered" ,style:{color:"#666"},key: "h2"},'Дуче')
])
}

export default IntroSequli