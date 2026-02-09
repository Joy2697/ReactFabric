import { useEffect,useState } from "react"

const useOnlineStatus=()=>{

    const[onlineStatus,setOnlineStatus] = useState(true);
    // window object method 
    useEffect(()=>{
        window.addEventListener('offline',()=>{
setOnlineStatus(false)
        })
        window.addEventListener('online',()=>{
            setOnlineStatus(false)
        })
    },[])

    //boolean 
    return onlineStatus
}

export default useOnlineStatus