// import { useState } from "react";

//     const [details, setDetails] = useState([
//          { id : 1,name : "Abitha", age : 21, gender : "Female" },
//          { id : 2,name : "Fazil", age : 22, gender : "Male" },
//          { id : 3,name : "Pooja", age : 23, gender : "Female" }
//     ]);

//               Sorting
//     details.sort((x,y) => y.age - x.age)  //-->Sorting it gives ascending/decending order.

//              Filter
//     const vfmdetails = details.filter((detail)=> detail.age>21)  //-->Filtering.

//     function handleDetail(id){
//         const newDetail = details.filter((detail)=> detail.id !=id)
//         setDetails(newDetail);
//     }

//     return(
//         <>
//             {details.map((detail, index) => (
//                 <Course
//                     key={detail.id}
//                     Name={detail.name}
//                     Age={detail.age}
//                     Gender={detail.gender}
//                     remove={handleDetail}
//                     id={detail.id}
//                 />
//             ))}
//         </>
//     );
// }

// export default DynamicContent;


import Course from "./Course";

function DynamicContent(){

    const users = [
        { id : 1, name : "Abitha", age : 21, gender : "Female" },
        { id : 2, name : "Fazil", age : 22, gender : "Male" },
        { id : 3, name : "Pooja", age : 23, gender : "Female" }
    ]

    const userslist = users.map((user) =>
            <Course key={user.id} name={user.name} age={user.age} gender={user.gender} />)

     return(
        <>
         {userslist}
        </>
    );
}

export default DynamicContent;