import React from "react";

const App = () => {

  const changeUser = () => {
    console.log("User Change Request Initiated!")
  }

  const onInputChange = (elem) => {
    console.log("User is Typing!")

    console.log("Input is: ", elem.target.value)
  }

  return (
    <div className="min-h-screen w-full bg-white text-black font-sans flex flex-col gap-0.5">
      <h1 className="m-auto">Hello, Raman</h1>
      <button onClick={changeUser} className="border-black border-2 rounded-md bg-blue-400 p-2 m-auto">Change User</button>
      <button onClick={() => console.log('User Viewed!')} className="border-black border-2 rounded-md bg-blue-400 p-2 m-auto">View User</button>

      <input type="text" placeholder="Enter your college name" className="border-black border-2 rounded-md p-2 m-auto" onChange={onInputChange} />

      <div className="h-50 w-50 bg-red-500 m-auto" onMouseMove={(elem) => console.log(elem.clientX)}></div>
    </div>
  );
};

export default App;