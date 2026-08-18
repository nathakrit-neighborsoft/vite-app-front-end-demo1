// import { useState } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// import Component1 from "./components/component1.component";
// import Component2 from "./components/component2.component";
// import PostListComponent from "./components/post-list.component";
import PostListTanstackQueryComponent from './components/post-list-tanstack-query.component';

// import UiEx1Component from "./components/ui-ex1.component";

// Create a client
const queryClient = new QueryClient();

export default function App() {
  // const [count, setCount] = useState(0);

  // const data = { id: 1, name: "Nathakrit" };

  // const handleLog = () => {
  //   const { name, id } = data;
  //   const newName = name.toUpperCase();

  //   console.log("Log data>>", data);
  //   console.log("Log data.name>>", data.name);
  //   console.log("Log name>>", name);
  //   console.log("Log newName>>", newName);
  //   console.log("Log id>>", id);
  // };

  // const handleDecrement = () => setCount(count - 1);

  return (
    <QueryClientProvider client={queryClient}>
      <div>
        {/* <h1>Count {count}</h1>
      <br />
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleLog}>Log</button>
      <hr />
      <br />
      <Component1 count={count} setCount={setCount} />
      <Component2 count={count} />
      <hr /> */}
        <PostListTanstackQueryComponent />
        {/* <UiEx1Component /> */}
      </div>
    </QueryClientProvider>
  );
}
