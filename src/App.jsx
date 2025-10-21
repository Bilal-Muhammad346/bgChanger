import { useState } from 'react'
import './App.css'
function App() {
  const  [color, setcolor]=useState("olive") 
  return (
   <div className="w-full h-screen duration-200" 
   style={{backgroundColor :color}}>
    <div className="fixed flex flex-wrap bottom-12 inset-x-0 justify-center px-2">
<div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
<button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
 style={{backgroundColor :"red"}}
 onClick={()=>setcolor("red")}>red</button>
<br />
<button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
 style={{backgroundColor :"green"}}
 onClick={()=>setcolor("green")}>green</button>
<br />
<button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
 style={{backgroundColor :"blue"}}
 onClick={()=>setcolor("blue")}>blue</button>
<br />
<button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
 style={{backgroundColor :"yellow"}}
 onClick={()=>setcolor("yellow")}>yellow</button>
<br />
<button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
 style={{backgroundColor :"brown"}}
 onClick={()=>setcolor("brown")}>brown</button>
</div>
    </div>

   </div>
  )
}

export default App
