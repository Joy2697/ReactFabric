import { useEffect, useState } from "react"

const  useFabricComp =(fabric)=>{
    const[ resinfo,setResinfo]= useState()
    // fetch data
    useEffect(()=>{
        fetchData()
    },[])


    const  fetchData = async()=>{
     const  fethdata=   fetch('')
     const data =  await JSON.Data()
     setResinfo(data)
    }
    return resinfo
}

export default useFabricComp;