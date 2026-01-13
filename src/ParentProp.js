import React from 'react'
import ChildProp from './ChildProp'

function ParentProp() {
  return (
    <div>
         <ChildProp name="abitha" age={21} />
         <ChildProp name="fazil" age="21" show={true} />
         <ChildProp name="pooja" age={21} show={true} />
    </div>
         
  )
}

export default ParentProp