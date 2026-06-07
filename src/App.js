import React, { useState } from "react"
import TopicProps from "./pages/TopicProps"
import Counter from "./pages/Counter"



const App = ()=>{
  const [val , setVal] = useState()
  

  return(
    <>
    <h1>Hello is react starting</h1>
    <TopicProps initialVal={val} updatedVal={setVal} />

    <Counter/>
    </>

  )
}

export default App