import { useRef } from "react";

const App = () => {
  const inputRef = useRef(null);
  const list=useRef([])

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      list.push(inputRef.current)
      console.log(inputRef.current  , list)
    }
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Enter text" />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
};

export default App;