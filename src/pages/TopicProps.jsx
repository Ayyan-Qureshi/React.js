import React, { useState } from "react";

const TopicProps = () => {
  const [val, setVal] = useState("");

  const getVal = (e) => {
    let result = e.target.value;
    setVal(result);
  };

  const Remove = () => {
    setVal("");
  };

  return (
    <>
      <h1>{val}</h1>
      <input
        type="text"
        placeholder="Enter Value"
        value={val}
        onChange={getVal}
      />
      <button onClick={Remove}>Remove</button>
    </>
  );
};

export default TopicProps;
