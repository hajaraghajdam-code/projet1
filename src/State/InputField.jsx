import React, {useState} from 'react'
function InputField() {
    const [text, setText] = useState('ok')
  return (
    <div>
        saisir du text : <input type="text" onChange={(e)=>setText(e.target.value)} value={text}></input>
        <br />
        {text}
    </div>
  )
}
export default InputField