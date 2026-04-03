// src/UserList.js
import { useState, useEffect } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((response) => {
      setListOfUser(response.data);
    });
  }, []);

  return (
    <div>
      <h1>Liste des utilisateurs</h1>
      {listOfUser.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>Email : {user.email}</p>
          <p>Ville : {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;