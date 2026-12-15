import { useState } from "react";
const MyButton = () => {
  const [count,setCount]=useState(1);
  const handleClick = () => {
    setCount(count +1);
    console.log("Count:", count);
  };
  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <>
      <h2 className="">Button Clicked {count} times</h2>
      <button
        onClick={handleClick}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Click
      </button>
      <button
        onClick={handleDecrement}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Decrement
      </button>
    </>
  );
};

export default MyButton;