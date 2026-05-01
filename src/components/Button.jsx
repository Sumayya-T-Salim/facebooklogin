function Button({handleLogin}){
    return(
        <div className="flex flex-col">
        <button onClick={handleLogin} className="bg-blue-500 text-amber-50 rounded-md p-2 m-2 w-2xs active:bg-blue-400">LOGIN</button>
        <button className="bg-green-600 text-amber-50 rounded-md p-2 m-2 w-2xs active:bg-green-400">CREATE NEW ACCOUNT</button>
    </div>
    )
}
export default Button