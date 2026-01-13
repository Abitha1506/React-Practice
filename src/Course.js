  const course1 = "CSS"

  function Course({name, age, gender, remove, id}){   

        return (
            
                     //BASIC
        //   <div className="card">
        //       <img src="" alt=""></img>
        //       <h3>HTML</h3>
        //       <h2>{course1}</h2>  {/*-->to call a variables use{}  */}
        //       <p>This is a React Project</p> 
        //   </div>

          

                   //for DYNAMIC CONTENT
         <div>
            <h1>Name : {name}</h1>
            <h2>Age : {age}</h2>
            <h3>Gender : {gender}</h3>
            <button onClick={()=>remove(id)}>Delete</button>
         </div>
        );
}

export default Course;