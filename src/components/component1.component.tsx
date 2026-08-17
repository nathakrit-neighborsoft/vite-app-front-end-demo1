type Component1Props = {
  count: number;
  setCount: (count: number) => void;
};

const Component1 = ({ count, setCount }: Component1Props) => {
  const handleAdd = () => {
    setCount(count + 2);
  };

  return (
    <div>
      <h1>AppComponent1</h1>

      <br />
      <span style={{ color: "red" }}>Count: {count}</span>
      <br />
      <button onClick={handleAdd}>Add double</button>
      <hr />
    </div>
  );
};

export default Component1;
