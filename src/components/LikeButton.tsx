import { useState } from 'react'

import { postService } from
  '../services/postService'

interface LikeButtonProps {
  id: string
  likeCount: number
}

export function LikeButton({
  id,
  likeCount,
}: LikeButtonProps) {

  const [count, setCount] =
    useState(likeCount)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  const handleLike = async () => {

    const previousCount = count

    const newCount = count + 1

    try {

      setLoading(true)
      setError('')

      // Optimistic UI update
      setCount(newCount)

      // API call through service
      const result =
        await postService.likePost(
          id,
          newCount
        )

      // Actual server response
      setCount(result.likeCount)

    } catch  {

      // Rollback
      setCount(previousCount)

      setError('Failed to update like')

    } finally {

      setLoading(false)

    }
  }

  return (
    <div>

      <button
        onClick={handleLike}
        disabled={loading}
      >
        Like ({count})
      </button>

      {error && (
        <p style={{ color: 'red' }}>
          {error}
        </p>
      )}

    </div>
  )
}