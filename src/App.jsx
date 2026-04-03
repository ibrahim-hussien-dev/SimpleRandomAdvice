import { useEffect, useState } from "react";
const App = () => {
  const [advice, setAdvice] = useState("");
  const [count, setCount] = useState(0);
  async function getAdvice() {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setAdvice(data.slip.advice);
    setCount((c) => c + 1);
  }
  useEffect(() => {
    getAdvice();
  }, []);
  return (
    <div className="dark:bg-gray-800 dark:text-amber-50 h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-7xl font-extrabold font-mono">{advice}</h1>
      <button onClick={getAdvice} className="bg-blue-500 text-amber-50 border border-blue-950 p-2 hover:cursor-pointer hover:bg-blue-900 rounded-3xl">Give Me New Advice</button>
      <Message count={count} />
    </div>
  );
};
export default App;
function Message({ count }) {
  return (
    <p className="font-extrabold font-mono">
      You have read <strong>{--count}</strong> advice
    </p>
  );
}