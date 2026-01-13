// function ChildProp(props){

//     return(
//        <div>
//             <h1>Name : {props.name}</h1>
//             <h2>Age : {props.age}</h2>
//          </div>

//     );
// }

// export default ChildProp;



          //Conditional Rendering
import PropTypes from 'prop-types'

function ChildProp(props){

        if (props.show == true){    //showing or hiding UI elements based on a condition (true/false).

    return(
       <div>
            <h1>Name : {props.name}</h1>
            <h2>Age : {props.age}</h2>
         </div>

    );
}
else{
        return(
            <div>
                <h1>Invalid input</h1>
            </div>
        );
    }
}

ChildProp.propTypes = {
    name : PropTypes.string,
    age : PropTypes.number,
    show: PropTypes.bool
}

export default ChildProp;