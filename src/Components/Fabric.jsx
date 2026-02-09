import { useRef, useEffect, useState } from "react";
import * as fabric from "fabric";
import { Route, Router } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";
 
export default function FabricCanvas() {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null); 
  const activeObjectRef= useRef(null);
  const[count,setCount]=useState(0)
  const onlineStatus= useOnlineStatus();

  console.log("test",onlineStatus)
  if(onlineStatus===false)
  {
    <h1>your offline please check your connection</h1>
  }

  useEffect(() => {
    console.log("useEffect Mounted")
    console.log(canvasRef.current,"ref.current")
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 600,
      height: 400,
      backgroundColor: "#f5f5f5",
      fill:"#09090"
    });

    fabricRef.current = canvas;

    canvas.on('selection:created',(e)=>{
      console.log(e.selected)
      activeObjectRef.current = e.selected[0];
    })

      canvas.on("selection:updated", (e) => {
      console.log(e.selected,"test")
      activeObjectRef.current = e.selected[0];
    });

      canvas.on("selection:cleared", () => {
        console.log("OO")
      activeObjectRef.current = null;
    });


    const rect = new fabric.Rect({
      left: 100,
      top: 80, 
      width: 120,
      height: 80,
      fill: "blue",
    });

    canvas.add(rect);

    fabric.FabricImage.fromURL("https://via.placeholder.com/150",
      (img) => {
    img.set({
      left: 100,
      top: 100,
      scaleX: 0.5,
      scaleY: 0.5,
    });

    fabricRef.current.add(img);
  },
    )

    return () =>{
      console.log("ummounted ")
canvas.dispose();
    } 
  }, [count]);

  const handleText = () => {
    if (!fabricRef.current) return;

    const text = new fabric.Textbox("Hello world", {
      left: 120,
      top: 200,
      fontSize: 24,
      fill: "red",

    });

    fabricRef.current.add(text);
    text.addColorStop(0,"red")
text.addColorStop(1,"white")
    fabricRef.current.renderAll();
  };

  const handleColorChange =()=>{
const obj= activeObjectRef.current;
console.log(obj.fill)
if(obj.fill==="red"){
obj.set('fill', 'blue')
}else{
  obj.set('fill',"red")
}


fabricRef.current.renderAll();
  }

const handleRoute =()=>{

}
  return (
    <>
    {console.log("OOOOOOOOOO")}
    <button onClick={()=>setCount(prev=>prev + 1)}>FabricUpdate</button>
      <button onClick={handleText}>Add Text</button>
      <button onClick={handleColorChange}>ChangeColor</button>
      <button onClick={handleRoute}>Fabric Test2</button>
      <canvas ref={canvasRef} />
    </>
  );
}

 