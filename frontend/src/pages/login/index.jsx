import UserLayout from '@/layout/UserLayout'
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from "./styles.module.css"
import { loginUser, registerUser } from '@/config/redux/action/authAction';
import { emptyMessage } from '@/config/redux/reducer/authReducer';

function LoginComponent() {

  const authState = useSelector((state) => state.auth);

  const router = useRouter();

  const dispatch = useDispatch();

  const [userLoginMethod, setUserLoginMethod] = useState(false);

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  useEffect(() => {
    if(authState.loggedIn){
      router.push("/dashboard")
    }
  }, [authState.loggedIn]);

  useEffect(() => {
    if(localStorage.getItem("token")){
      router.push("/dashboard");
    }
  }, []);

  useEffect(() => {
    dispatch(emptyMessage());
  }, [userLoginMethod]);
  
  const handleRegister = () => {
    dispatch(registerUser({ name, username, email, password }));
  };

  const handleLogin = () => {
    dispatch(loginUser({email, password}));
  };


  return (
    <UserLayout>

      <div className={styles.container}>

        <div className={styles.cardContainer}>

          <div className={styles.cardContainer_left}>
            <p className={styles.cardleft_heading}>{userLoginMethod ? "Sign In" : "Sign Up"} </p>
            <p style={{color: authState.isError ? "red" : "green"}}>{authState.message.message}</p>

            <div className={styles.inputContainers}>

              {!userLoginMethod && (
                <>
                  <input value={name} onChange={(e) => setName(e.target.value)} className={styles.inputField} type="text" placeholder='Name'/>
                  <input value={username} onChange={(e) => setUsername(e.target.value)} className={styles.inputField} type="text" placeholder='Username'/> 
                </>
              )}
              <input value={email} onChange={(e) => setEmail(e.target.value)} className={styles.inputField} type="email" placeholder="Email"/>
              <input value={password} onChange={(e) => setPassword(e.target.value)} className={styles.inputField} type="password" placeholder="Password"/>

              <div onClick={() => {
                if(userLoginMethod){
                  handleLogin();
                }else{
                  handleRegister();
                }
              }}className={styles.buttonWithOutline}>
                <p>{userLoginMethod ? "Sign In" : "Sign Up"}</p>
              </div>

            </div>
            
          </div>
          
          <div className={styles.cardContainer_right}>
              <div>
                {userLoginMethod ? <p>Don't have an Account</p> : <p>Already have an Account</p>}
                <div onClick={() => {
                  setUserLoginMethod(!userLoginMethod)
                  }} style={{background: "white", color: "black"}} className={styles.buttonWithOutline}>
                    <p>{userLoginMethod ? "Sign Up" : "Sign In"}</p>
                </div>
              </div>
          </div>

        </div>

      </div>
        
    </UserLayout>
  )
}

export default LoginComponent
