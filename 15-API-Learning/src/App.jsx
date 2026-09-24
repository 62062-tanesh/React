import React from 'react'

const App = () => {


 async function getdata(){
  const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  console.log(response)
 }
  return (
    <div>App


      <div>
        <button onClick={getdata}>Get Data</button>
      </div>
    </div>
    
  )
}

export default App