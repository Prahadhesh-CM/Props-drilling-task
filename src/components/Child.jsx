import GrandChild from "./GrandChild";

function Child({ message }) {
  return (
    <div className="card child">
      <h3>Child Component</h3>
      <p>Received from Parent: {message}</p>
      <GrandChild message={message} />
    </div>
  );
}

export default Child;
