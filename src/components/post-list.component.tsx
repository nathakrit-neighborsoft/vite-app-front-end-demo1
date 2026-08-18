import { useEffect, useState } from 'react';

import type { IPost } from '../types/post.type';

export default function PostListComponent() {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [isError, setIsError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  //for
  //while
  //forech
  //map
  //filter
  //reduce

  //   const buildPostList = (item) => {};

  //   const dataList = posts.map((item) => {
  //     return {
  //       title: item.title,
  //     };
  //   });

  //   let dataList2 = [];
  //   for (let i = 0; i < posts.length; i++) {
  //     const item = posts[i].title;
  //     dataList2.push({
  //       title: item,
  //     });
  //   }

  //   console.log("dataList>>", dataList);
  //   console.log("dataList2>>", dataList2);

  //Fetch API build in javascript to call API from server
  //Axios library to call API from server
  //Tanstack Query library to call API from server and manage state

  useEffect(() => {
    const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

    const fetchPosts = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        const response = await fetch(apiUrl);
        // throw new Error("Failed to fetch posts");
        //console.log("response>>", response);
        const data: IPost[] = await response.json();
        //   setPosts(data);
        setTimeout(() => {
          setPosts(data);
        }, 3000);
      } catch (error) {
        setIsError(true);
        console.error('Error fetching posts>>👹:', error);
      } finally {
        setTimeout(() => {
          setIsLoading(false);
        }, 3000);

        //   setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <>
      <h1>Post List</h1>
      {/* <div>posts : {JSON.stringify(posts)}</div> */}

      {isLoading && <h2 style={{ color: 'orange' }}>Loading posts...</h2>}
      {isError && <h2 style={{ color: 'red' }}>Error fetching posts</h2>}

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
