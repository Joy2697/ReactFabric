import useOnlineStatus from "./utils/useOnlineStatus";
const FabricTest=()=>{
 const onlineStatus= useOnlineStatus();

  console.log("test",onlineStatus)
  if(onlineStatus===false)
  {
    <h1>your offline please check your connection</h1>
  }

    
    return(
<h1>test</h1>
    )
}

export   default FabricTest