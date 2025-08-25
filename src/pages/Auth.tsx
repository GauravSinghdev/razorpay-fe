import React, { useState } from 'react'
import SignupComp from '../components/SignupComp';
import LoginComp from '../components/LoginComp';

const Auth = () => {
    const [isLogin, setIsLogin] = useState<boolean>(false);
  return (
    <div>
      {
        !isLogin ? <SignupComp setIsLogin={setIsLogin}/> : <LoginComp setIsLogin={setIsLogin}/>
      }
    </div>
  )
}

export default Auth
