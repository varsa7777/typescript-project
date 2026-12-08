export interface Post {
  id: number;
  title: string;
  content: string;
  userId: number;
}

export function getPost(id: number): Post | undefined {
  return undefined;
}

export function createPost(post: Post): Post {
  return post;
}