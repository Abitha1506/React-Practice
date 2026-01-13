import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function DynamicPath() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>User Details</h1>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Gender: {user.gender}</p>
    </div>
  );
}

export default DynamicPath ;



// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";

// function DynamicPath() {
//   const { id } = useParams();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     fetch(`http://localhost:5000/users/${id}`)
//       .then(res => res.json())
//       .then(data => setUser(data))
//       .catch(err => console.log(err));
//   }, [id]);

//   return (
//     <div>
//       <h1>User Page</h1>
//       <h2>User ID: {id}</h2>

//       {user && (
//         <>
//           <p>Name: {user.name}</p>
//           <p>Age: {user.age}</p>
//           <p>Gender: {user.gender}</p>
//         </>
//       )}
//     </div>
//   );
// }

// export default DynamicPath;