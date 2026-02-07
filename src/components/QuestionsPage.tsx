import React from 'react'

import '../css/questions.css'
import QuestionPallete from './QuestionPallete'

export default function QuestionsPage() {
  return (
    <div>
<QuestionPallete />
<div className='questionDesign'>


<div  className='qtitle'>1. Who invented Java Programming?</div>
<div><input type="checkbox" />     a) Guido van Rossum</div>
<div><input type="checkbox" /> b) James Gosling</div>
<div><input type="checkbox" /> c) Dennis Ritchie</div>
<div><input type="checkbox" />  d) Bjarne Stroustrup</div>


    </div>

    </div>
    
  )
}
