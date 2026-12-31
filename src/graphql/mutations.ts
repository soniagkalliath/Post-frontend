import { gql } from '@apollo/client'
import type { TypedDocumentNode } from
  '@graphql-typed-document-node/core'

import type { LikePostResponse,LikePostVariables } from "../types/post.types";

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