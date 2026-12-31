import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { postService } from '../services/postService'

import type { PostFilter } from '../types/post.types'
import { LikeButton } from './LikeButton'

function PostsList() {
  const [page, setPage] = useState(1)

  const [status, setStatus] =
    useState<PostFilter>('all')

  const {
    data,
    isLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: ['posts', page, status],

    queryFn: () =>
      postService.getPosts({
        page,
        limit: 5,

        status:
          status === 'all'
            ? undefined
            : status,
      }),
  })

  if (isLoading) {
    return <p>Loading posts...</p>
  }

  if (error) {
    return <p>Failed to fetch posts</p>
  }

  const posts = data?.docs ?? []

  return (
    <div>
      <h2>Posts Management</h2>

      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value as PostFilter)
          setPage(1)
        }}
      >
        <option value="all">All Posts</option>

        <option value="published">
          Published
        </option>

        <option value="draft">
          Draft
        </option>
      </select>

      {isFetching && <p>Refreshing...</p>}

      <p>Total Posts: {data?.totalDocs ?? 0}</p>

      {posts.length === 0 && (
        <p>No posts found</p>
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
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
      >
        Previous
      </button>

      <span>
        Page {page} of {data?.totalPages ?? 1}
      </span>

      <button
        disabled={page >= (data?.totalPages ?? 1)}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  )
}

export default PostsList