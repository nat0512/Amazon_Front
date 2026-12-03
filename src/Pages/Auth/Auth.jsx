import React, { useState, useContext } from "react";
import classes from "./Signup.module.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth } from "../../Utility/Firebase";
import { Type } from "../../Utility/action.type";
import {ClipLoader} from 'react-spinners'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {
  DataContext,
  DataProvider,
} from "../../Components/DataProvider/DataProvider";
function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [{ user }, dispatch] = useContext(DataContext);
  const [Loading, setLoading] = useState({
    SignIn: false,
    SignUp:false
    
 });
 const navigate = useNavigate()
  // console.log(user);
  const navStateData = useLocation();
  console.log(navStateData);
  // console.log(email,password);
  const authHandler = async (e) => {
    e.preventDefault();
    // console.log(e.target.name);  
    if (e.target.name == "signin") {
      setLoading({...Loading,SignIn:true})
      signInWithEmailAndPassword(auth, email, password)
        .then((userinfo) => {
          // console.log(userinfo);
          dispatch({
            type: Type.SET_USER,
            user: userinfo.user,
          });
          setLoading({ ...Loading, SignIn: false });
          navigate(navStateData?.state?.redirect || "/");
        })
        .catch((err) => {
           
          setError(err.message);
          setLoading({ ...Loading, SignIn: false });
        });
    } else {
      setLoading({ ...Loading, SignUp: true });
      createUserWithEmailAndPassword(auth, email, password)
        .then((userinfo) => {
        
          dispatch({
            type: Type.SET_USER,
            user: userinfo.user,
          });
          setLoading({ ...Loading, SignUp: false});
          navigate(navStateData?.state?.redirect|| "/");
          // console.log(userinfo);
        })
        .catch((err) => {
         
          setError(err.message);
          setLoading({ ...Loading, SignUp: false });
        });
    }
  };
  return (
    <section className={classes.login}>
      <Link to='/'>
        <img
          src="https://pngimg.com/uploads/amazon/amazon_PNG2.png"
          alt="amazon logo"
        />
      </Link>
      <div className={classes.login_container}>
        <h1>Sign in</h1>
        {navStateData?.state?.msg && (
          <small style={{ paddingTop: "5px", textAlign: "center", color: "red", fontWeight: "bold" }}>{ navStateData?.state?.msg}</small>
        )}
        <form action="">
          <div>
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
            />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              id="password"
            />
          </div>
          <button
            name="signin"
            type="submit"
            onClick={authHandler}
            className={classes.login_button}
          >
            {Loading.SignIn ? <ClipLoader color="#000" size={15} /> : "Sign in"}
          </button>
        </form>
        <p>
          By signing in, you agree to the AMAZON FAKE CLONE Conditions of Use &
          Sale. Please see our Privacy Notice, our Cookies Notice and our
          Interest-Based Ads Notice.
        </p>
        <button
          name="signup"
          type="submit"
          onClick={authHandler}
          className={classes.login_register}
        >
          {Loading.SignUp ? (
            <ClipLoader size={15} />
          ) : (
            "Create your amazon account"
          )}
        </button>
        {error && (
          <small style={{ paddingTop: "5px", color: "red" }}> {error} </small>
        )}
      </div>
    </section>
  );
}

export default Auth;
