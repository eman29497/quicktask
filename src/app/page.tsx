'use client';
import { useState } from "react";
export default function Home(){
const [text,setText] = useState<string>('');
const [tasks,setTasks] = useState<string[]>([]);
const addTask = () =>{
  if(text.trim() !== ''){
    setTasks([...tasks,text])
      setText('');
    }
  }

const deleteTask = (index:any) =>{
  const updatedTasks = tasks.filter((_,i)=> i !== index);
  setTasks(updatedTasks);
}
return(
<div className="bg-gray-100 min-h-screen">
<div className="justify-center items-center text-center">
<div className="bg-white mt-30 w-full h-50 max-w-md mx-auto   rounded-3xl shadow-lg">
<input
value={text}
onChange={(e)=>setText(e.target.value)}
placeholder="Type Here..."
className="bg-gray-200 mt-10 text-black text-2xl p-3 w-80 rounded-lg"
/>
<button
onClick={addTask}
 className="bg-sky-400 hover:bg-sky-500 mt-5  p-3 text-white text-2xl rounded-lg w-80">Add</button>
  <div className="mt-18 w-full max-w-md">
  {tasks.map((t,index) => (
    <div key={index} className="bg-white p-4 mb-2 rounded-lg shadow-smflex justify-between items-center border-l-4 border-sky-400 ">
      <span className="text-gray-700 font-medium">{t}</span>
      <button 
      onClick={()=>deleteTask(index)}
      className="text-red-400 hover:text-red-600 text-sm">Delete</button>
    </div>
  ))}
 </div>
</div>
</div>
</div>
)
}