import React, {useState} from 'react'


function Home() {
       const [isLogin , setIsLogin] = useState(true);
  return (
   <div className='container'> 
        <div className='form-container'>
         <div className='form-toggle'>
         <button className={isLogin ? 'active':"" }onClick ={()=> setIsLogin(true)} >Login</button>
         <button className={!isLogin ? 'active':""} onClick = {() => setIsLogin(false)}>SignUp</button>
        
        </div>
        {isLogin?<>
        <div className='form'>
            <h2>Login Form</h2>
            <input type='email' placeholder='Email'></input>
            <input type='password' placeholder='Password'></input>
            <a href='#'>Forget Password</a>
             <button>Login</button>
             <p>
  Not a member? 
  <span 
    onClick={() => setIsLogin(false)} 
    style={{ color: "blue", cursor: "pointer" }}
  >
    SignUp
  </span>
</p>
            </div>
           
               </>   :<><div className='form'>
                  <h2>SignUpForm</h2>
                  <input type='text' placeholder='Name'></input>
                  <input type='email' placeholder='Email'></input>
            <input type='password' placeholder='Password'></input>
            <input type='password' placeholder='Confirm Password'></input>
            <button>SignUp</button>
            
            
              </div> </>}
      </div>


    </div>
  )
}

export default Home