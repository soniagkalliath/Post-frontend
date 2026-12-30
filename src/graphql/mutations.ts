import { gql } from '@apollo/client'
import type { TypedDocumentNode } from
  '@graphql-typed-document-node/core'

interface LikePostResponse {
  updatePost: {
    __typename: 'Post'
    id: string
    likeCount: number
  }
}

interface LikePostVariables {
  id: string
  likeCount: number
}

export const LIKE_POST: TypedDocumentNode<
  LikePostResponse,
  LikePostVariables
> = gql`
 mutation LikePost($id:String!, $likeCount: Float!) {
  updatePost(id: $id, data: { likeCount: $likeCount }) {
    id
    title
    likeCount
  }
}
`