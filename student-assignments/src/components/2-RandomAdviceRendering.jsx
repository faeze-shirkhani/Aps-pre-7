import { useState, useEffect } from "react";

function RandomAdvice() {
  const [advice, setAdvice] = useState("");

  const getAdvicce = async () => {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    setAdvice(data.slip.advice);
  };

  useEffect(() => {
    getAdvicce();
  }, []);

  return (
    <>
      <p>{advice}</p>
      <button onClick={getAdvicce}>new advice</button>
    </>
  );
}

export default RandomAdvice;
