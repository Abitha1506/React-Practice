// import { useEffect } from "react";

// function UseEffect() {

//   useEffect(() => {
//     console.log("Component loaded!");
//   },[]);

//   return (
//    <h1>Hello</h1>
//   );
// }

// export default UseEffect;

// import { useState, useEffect } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Count is now:", count);
//   },[count]);

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </>
//   );
// }

// export default Counter;



     //To Fetch API

// import { useState, useEffect } from "react";

// function UseEffect() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/users")
//       .then(response => {
//         return response.json();
//       })
//       .then(data => setUsers(data))
//   }, []);

//   return (
//     <>
//       <h1>Users List</h1>

//       {users.map(user => (
//         <div key={user.id}>
//           <h1>Name: {user.name}</h1>
//           <h2>Age: {user.age}</h2>
//           <h3>Gender: {user.gender}</h3>
//         </div>
//       ))}
//     </>
//   );
// }

// export default UseEffect;

// npx json-server --watch data/dummyData.json --port 5000 --static ./data


    // Fetch API with Error Handling

import { useState, useEffect } from "react";
import UseFetch from "./UseFetch"

function UseEffect() {

             //For UseFetch
 // const [users, error, loading] = UseFetch("http://localhost:5000/users");

  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((response) => {
        if (!response.ok) {
          throw Error("Couldn't retrieve data");  // This WILL show
        }
        return response.json();
      })
      .then((data) => { setUsers(data);
      })
      .catch((err) => { console.log(err.message);
        setError(err.message);  // <-- Correct place to set error
      })
      .finally(() => { setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      <h1>Users List</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h1>Name: {user.name}</h1>
          <h2>Age: {user.age}</h2>
          <h3>Gender: {user.gender}</h3>
        </div>
      ))}
    </>
  );
}

export default UseEffect;



  