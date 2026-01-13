// import { useState, useRef, } from "react";
// const { useRef, useState } = require("react");

// function UseRef(){

//     const [count, setCount] = useState(0);
//     let refCount = useRef(0);

//     function inc(){
//        // setCount(count+1);
//         refCount.current ++;
//         console.log('count:'+count);
//         console.log('refCount:'+refCount.current);
//     }

//     return (
//         <>
//         <h2>{refCount.current}</h2>
//         <button onClick={inc} >Increase</button>
//         <button onClick={()=>{setCount(refCount.current)}} >Update</button> 
//         </>
//     );
// }

// export default UseRef;



        // Store previous value (NO re-render)

// import { useState, useRef, useEffect } from "react";

// function UseRef() {
//   const [count, setCount] = useState(0);
//   const prevCount = useRef(0);

//   useEffect(() => {
//     prevCount.current = count;
//   }, [count]);

//   return (
//     <>
//       <h2>Now: {count}</h2>
//       <h2>Before: {prevCount.current}</h2>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </>
//   );
// }


// export default UseRef;



      // Access input value
      
import { useRef } from "react";

function UseRef() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} placeholder="Type something" />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}

export default UseRef;
