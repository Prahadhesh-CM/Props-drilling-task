import Child from "./Child";

function Parent({ message }) {
  return (
    <div className="card parent">
      <h2>Parent Component</h2>
      <p>Received from App: {message}</p>
      <Child message={message} />
    </div>
  );
}

export default Parent;
