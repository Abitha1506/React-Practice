import { Link } from "react-router-dom";

function Navbar(){
    return (
        // <nav>
        //     <h1>Code</h1>
        //     <button>Login</button>
        // </nav>

        <nav>
         <Link to='/Footer'>Home</Link><br></br>
         <Link to='/DynamicContent'>DC</Link><br></br>
         <Link to='/DynamicPath' >Dynamic Path</Link>
         </nav>
    );
}

export default Navbar;