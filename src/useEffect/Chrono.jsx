import { useEffect, useState } from "react"
function Chrono() {
    const [seconde,setSeconde] = useState(0)
    useEffect(()=>{
         //traitement de useEffect
         const interval = setInterval(()=>{
            setSeconde(s=>s+1)
         },1000)
         //partie nottoyage
         return () => {
            clearInterval(interval)
         }
    },[])
  return (
    <div>
        seconde : {seconde}
    </div>
  )
}
export default Chrono