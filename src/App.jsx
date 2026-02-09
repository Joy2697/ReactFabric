import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Fabric from './Components/Fabric'
import FabricTest from './Components/Parent'
import useOnlineStatus from './Components/utils/useOnlineStatus'
function App() {
  const onlineStatus= useOnlineStatus();

  console.log("test",onlineStatus)
  if(onlineStatus===false)
  {
    <h1>your offline please check your connection</h1>
  }
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Fabric/>
      <FabricTest/>
    </>
  )
}

export default App
