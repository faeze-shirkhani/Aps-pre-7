import React, { useState } from "react";

function CounterLike() {
  const [like, setlike] = useState(6);
  const [choise, setchoise] = useState(null);

  function handlerLike() {
    if (choise === "like") {
      setlike((like) => like - 1);
      setchoise(() => null);
    } else if (choise === "dislike") {
      setlike((like) => like + 2);
      setchoise(() => "like");
    } else {
      setlike((like) => like + 1);
      setchoise(() => "like");
    }
  }
  function handlerDislike() {
    if (choise === "dislike") {
      setlike((like) => like + 1);
      setchoise(() => null);
    } else if (choise === "like") {
      setlike((like) => like - 2);
      setchoise(() => "dislike");
    } else {
      setlike((like) => like - 1);
      setchoise(() => "dislike");
    }
  }

  return (
    <>
      <p>like: {like}</p>
      <button
        onClick={handlerLike}
        style={{
          background: choise === "like" ? "green" : "lightgray",
          color: choise === "like" ? "white" : "black",
          width: "60px",
          borderRadius: 5,
          marginRight: 1,
        }}
      >
        like
      </button>
      <button
        onClick={handlerDislike}
        style={{
          background: choise === "dislike" ? "red" : "lightgray",
          color: choise === "dislike" ? "white" : "black",
          width: "60px",
          borderRadius: 5,
        }}
      >
        dislike
      </button>
    </>
  );
}

export default CounterLike;
