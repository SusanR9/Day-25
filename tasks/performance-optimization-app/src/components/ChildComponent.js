import React from "react";

const ChildComponent = React.memo(({ name }) => {
  console.log("Child Rendered");

  return <h3>Hello {name}</h3>;
});

export default ChildComponent;