import React from 'react'

import '../css/questions.css'

export default function QuestionPallete() {

const qnames = ["1","2","3","4","5","6","7","8","9","10"];

  return (
    <div>

{qnames.map(
    (k)=>(
        
            <button type="button" className="btn btn-primary qbutton">{k}</button>
            
    )
)}

    </div>
  )
}
