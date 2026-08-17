import { useEffect, useState } from "react";
import type { IPost } from "../types/post.type";

export default function PostListTanstackQueryComponent() {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [isError, setIsError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const apiUrl = "https://jsonplaceholder.typicode.com/posts";

    const fetchPosts = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        const response = await fetch(apiUrl);
        const data: IPost[] = await response.json();
        setTimeout(() => {
          setPosts(data);
        }, 3000);
      } catch (error) {
        setIsError(true);
        console.error("Error fetching posts>>👹:", error);
      } finally {
        setTimeout(() => {
          setIsLoading(false);
        }, 3000);
      }
    };

    fetchPosts();
  }, []);

  return (
    <>
      <h1>Post List</h1>

      {isLoading && <h2 style={{ color: "orange" }}>Loading posts...</h2>}
      {isError && <h2 style={{ color: "red" }}>Error fetching posts</h2>}

      {posts.map((item) => {
        return (
          <>
            <h2 key={item.id}>
              {item.id}: {item.title}
            </h2>
          </>
        );
      })}
    </>
  );
}
