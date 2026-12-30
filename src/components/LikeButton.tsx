import { useMutation } from '@apollo/client/react'
import { LIKE_POST } from '../graphql/mutations'

interface LikeButtonProps {
  id: string
  likeCount: number
}

export function LikeButton({
  id,
  likeCount,
}: LikeButtonProps) {

  const [likePost, { loading, error }] =
    useMutation(LIKE_POST)

  const handleLike = async () => {
    const newCount = likeCount + 1

    try {
      await likePost({
        variables: {
          id,
          likeCount: newCount,
        },

        optimisticResponse: {
          updatePost: {
            __typename: 'Post',
            id,
            likeCount: newCount,
          },
        },
      })

    } catch (err) {
  console.error('Like failed:', err)

  if (err instanceof Error) {
    alert(err.message)
  }
}
  }

  return (
    <div>
      <button
        onClick={handleLike}
        disabled={loading}
      >
        Like ({likeCount})
      </button>

     {error && (
  <p style={{ color: 'red' }}>
    {error.message}
  </p>
)}
    </div>
  )
}