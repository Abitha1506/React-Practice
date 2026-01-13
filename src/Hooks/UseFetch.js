import { useState, useEffect } from "react";

const UseFetch = ()=> {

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
          .finally(() => { setLoading(false) });
      }, []);

      return [users, error, loading]

}

export default UseFetch;