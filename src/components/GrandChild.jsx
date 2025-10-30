function GrandChild({ message }) {
  return (
    <div className="card grandchild">
      <h4>GrandChild Component</h4>
      <p>Received from Child: {message}</p>
    </div>
  );
}

export default GrandChild;
