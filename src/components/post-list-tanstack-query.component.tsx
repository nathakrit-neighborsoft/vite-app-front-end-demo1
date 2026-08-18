import { useQuery } from '@tanstack/react-query';

import type { IPost } from '../types/post.type';

export default function PostListTanstackQueryComponent() {
  const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  const fetchPosts = async (): Promise<IPost[]> => {
    const response = await fetch(apiUrl);
    const data: IPost[] = await response.json();
    return data;
  };

  const query = useQuery({ queryKey: ['posts'], queryFn: fetchPosts });

  // console.log("query>>", query);

  return (
    <>
      <h1 style={{ color: 'blue' }}>Post List Tanstack Query</h1>

      {query.isLoading && <h2 style={{ color: 'orange' }}>Loading posts...</h2>}
      {query.isError && <h2 style={{ color: 'red' }}>Error fetching posts</h2>}

      {query.data?.map((item) => {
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
