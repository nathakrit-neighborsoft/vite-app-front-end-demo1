import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { IPost } from '../types/post.type';

export default function PostListTanstackQueryComponent() {
  const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  const fetchPosts = async (): Promise<IPost[]> => {
    const response = await fetch(apiUrl);
    const data: IPost[] = await response.json();
    return data;
  };

  const query = useQuery({ queryKey: ['posts'], queryFn: fetchPosts });

  const queryClient = useQueryClient();

  const deletePost = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    },
    onSuccess: (_data, id) => {
      queryClient.setQueryData<IPost[]>(['posts'], (old) => old?.filter((post) => post.id !== id));
    },
  });

  // console.log("query>>", query);

  return (
    <div className="mx-auto max-w-md py-8">
      <h1 className="text-xl font-semibold text-foreground">Post List Tanstack Query</h1>

      {query.isLoading && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="size-3 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
          Loading posts...
        </p>
      )}
      {query.isError && <p className="mt-4 text-sm text-destructive">Error fetching posts</p>}

      {query.data?.map((item) => {
        return (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 border-b border-border py-3 hover:bg-muted/50"
          >
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="text-xs text-muted-foreground">{item.id}</span>
              <h2 className="text-sm text-foreground">{item.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => deletePost.mutate(item.id)}
              disabled={deletePost.isPending && deletePost.variables === item.id}
              className="shrink-0 rounded px-2 py-1 text-xs text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
            >
              {deletePost.isPending && deletePost.variables === item.id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        );
      })}
    </div>
  );
}
