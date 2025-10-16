import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../firebase/firebase.init";

const Login = () => {
  const provider = new GoogleAuthProvider();
  const [user, setUser] = useState(null);
  const handleGoogleSingIn = () => {
    console.log("click Sing in Button");

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const hangleSingOut = () => {
    signOut(auth)
      .then(() => {
        console.log("singout completed");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <h1>Please Login</h1>
      {/* <button onClick={handleGoogleSingIn}>Sing in With Google</button>
      <button onClick={hangleSingOut}>Sing Out</button> */}
      {user ? (
        <button onClick={hangleSingOut}>Sing Out</button>
      ) : (
        <button onClick={handleGoogleSingIn}>Sing in With Google</button>
      )}
      {user && (
        <div>
          <h1>{user.displayName}</h1>
          <h2>{user.email}</h2>
          <img src={user.photoURL} alt="" />
        </div>
      )}
    </div>
  );
};

export default Login;
