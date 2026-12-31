export type PostStatus = 'published' | 'draft'

export interface Post {
  id: string
  title: string
  status: PostStatus
  likeCount: number
}

export interface PostsData {
  Posts: {
    docs: Post[]
    totalDocs: number
    totalPages: number
    page: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

export type PostFilter =
  | 'all'
  | PostStatus

// React component → Service
export interface PostsVariables {
  page: number
  limit: number
  status?: PostStatus
}

// Service → GraphQL API
export interface PostsQueryVariables {
  page: number
  limit: number
  where?: {
    status: {
      equals: PostStatus
    }
  }
}

export interface PostData {
  Post: Post
}

export interface LikePostResponse {
  updatePost: {
    __typename: 'Post'
    id: string
    likeCount: number
  }
}

export interface LikePostVariables {
  id: string
  likeCount: number
}