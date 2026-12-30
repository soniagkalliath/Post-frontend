import { useState } from 'react'

import { useQuery } from
  '@apollo/client/react'

import { GET_POSTS } from
  '../graphql/queries'

import { LikeButton } from './LikeButton'

type PostStatus = 'published' | 'draft'

interface Post {
  id: string
  title: string
  status: PostStatus
  likeCount: number
}

interface PostsData {
  Posts: {
    docs: Post[]
    totalDocs: number
    totalPages: number
    page: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

interface PostsVariables {
  page: number
  limit: number
  where: {
    status: {
      equals: PostStatus
    }
  }
}

function PostsList() {
  const [page, setPage] = useState(1)

  const [status, setStatus] =
    useState<PostStatus>('published')

  const { data, loading, error } =
    useQuery<PostsData, PostsVariables>(
      GET_POSTS,
      {
        variables: {
          page,
          limit: 5,
          where: {
            status: {
              equals: status,
            },
          },
        },
      }
    )

  if (loading) {
    return <p>Loading posts...</p>
  }

  if (error) {
    return <p>GraphQL Error: {error.message}</p>
  }

  const posts = data?.Posts.docs ?? []

  return (
    <div>
      <h2>Posts Management</h2>

      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value as PostStatus)
          setPage(1)
        }}
      >
        <option value="published">
          Published
        </option>

        <option value="draft">
          Draft
        </option>
      </select>

      {posts.length === 0 && (
        <p>No posts found.</p>
      )}

      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>

          <p>Status: {post.status}</p>

          <LikeButton
            id={post.id}
            likeCount={post.likeCount}
          />
        </div>
      ))}

      <button
        disabled={!data?.Posts.hasPrevPage}
        onClick={() => setPage((p) => p - 1)}
      >
        Previous
      </button>

      <span>
        Page {data?.Posts.page} of{' '}
        {data?.Posts.totalPages}
      </span>

      <button
        disabled={!data?.Posts.hasNextPage}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  )
}

export default PostsList