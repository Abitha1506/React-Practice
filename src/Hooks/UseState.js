      // Basic Counter Example
     
// import { useState } from "react";

// function UseState() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </div>
//   );
// }
//  export default UseState;     
     
     
       //  useState With Strings

// import { useState } from "react";

//    function UseState() {       
//         const [name, setName] = useState("Abi");

//     return (
//         <div>
//            <h2>{name}</h2>
//            <button onClick={() => setName("Fazil")}>Change Name</button>
//         </div>
//     );
// }

// export default useState;   

         //  useState With Objects

// import { useState } from "react";

//     function UseState() {         
//         const [user, setUser] = useState({
//             name: "Abi",
//             age: 21,
//         });

//     return (
//         <div>
//             <h2>{user.name} - {user.age}</h2>

//             <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
//             Increase Age
//             </button>
//             <button onClick={() => setUser({ ...user, age: user.age - 1 })}>
//             Decrease Age
//             </button>
//         </div>  
//         );
// }

// export default UseState;   
     
     //  useState with Arrays
   
// import { useState } from "react";

//     function UseState(){
//         const [items, setItems] = useState(["apple", "mango"]);

//         const addItem = () => {
//         setItems([...items, "banana"]);
//         };

//     return (
//     <>
//         {items.map((i, index) => <p key={index}>{i}</p>)}
//         <button onClick={addItem}>Add Item</button>
//     </>
//     );

// }

// export default useState;   

    // useState for Show / Hide (Toggle)

// import { useState } from "react";

//     function UseState() {        
//         const [show, setShow] = useState(true);

//     return (
//      <div>
//         <button onClick={() => setShow(!show)}>Toggle</button>

//         {show && <h3>This is visible</h3>}
//      </div>
//     );
// }

// export default UseState;

         // Show / Hide Array Items

import { useState } from "react";
import { Link } from "react-router-dom";

  function UseState() {
    const [fruits, setFruits] = useState(["Apple", "Mango", "Orange"]);
    const [show, setShow] = useState(true);   // controls visibility

  return (
    <>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Fruits" : "Show Fruits"}
      </button>

      {show && (
        <div>
          {fruits.map((fruit, index) => (<p key={index}>{fruit}</p>))}
        </div>
      )}
    </>  
  );
}

export default UseState;