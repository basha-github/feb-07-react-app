import React from 'react'

export default function Test() {


const numbers = [100,200,"DRK","HYD",500.678,true,'A'];




  return (
    <div>
        {numbers.map(
          (k)=>(
            <div>{k}</div>
          )  
        )}
    </div>
  )
}
