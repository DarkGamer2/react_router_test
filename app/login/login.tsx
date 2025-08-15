const LoginForm=()=>{
return (
    <div>
        <h1 className="text-4xl text-red-500 font-bold text-center">React Router Login</h1>
        <h3 className=" text-center font-bold">Login</h3>
      <div className="flex justify-center">
          <form className="">
            <div>
                <label htmlFor="username" className="block text-center">Username</label>
                <input type="text" id="username" className="rounded-md py-2" name="username" required />
            </div>
            <div>
                <label htmlFor="password" className="block text-center">Password</label>
                <input type="password" id="password" className="rounded-md py-2" name="password" required />
            </div>
           <div className="text-center mt-4 ">
             <button type="submit" className="bg-red-500 text-white w-full rounded-md py-1.5 cursor-pointer">Login</button>
           </div>
        </form>
      </div>
    </div>
)
}

export default LoginForm;