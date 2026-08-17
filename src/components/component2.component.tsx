import { useEffect, useState } from "react";

interface Props {
  count: number;
}

export default function Component2({ count }: Props) {
  const [item1, setItem1] = useState<string>("item1");
  const [item2, setItem2] = useState<number>(2);

  useEffect(() => {
    console.log("useEffect component2 count>>", count);

    const handleUpdate = () => {
      if (count === 0) return;
 
      if (count % 2 === 0) {
        setItem1("item count is even");
      }

      if (count === 3) {
        setItem1("item3 update");
      }

      if (count === 5) {
        setItem2(5);
      }
    };

    handleUpdate();

    return () => {
      if (count === 3) {
        console.log("useEffect return event>>>");
      }

      if (count === 0) {
        console.log("no data");
      }
    };
  }, [count, item2]);

  useEffect(() => {
    console.log("item2>>", item2);
  }, [item2]);

  return (
    <>
      <h1>Post List</h1>
      <br />
      <h2 style={{ color: "orange" }}>Count: {count}</h2>
      <h2 style={{ color: "green" }}>Item Value: {item1}</h2>
    </>
  );
}
