import client from '../apollo'

import {
  GET_POSTS,
 
} from '../graphql/queries'

import {
  LIKE_POST,
} from '../graphql/mutations'

import type {
   PostsData,
  PostsVariables,
  PostsQueryVariables,
  LikePostResponse,
  LikePostVariables,
} from '../types/post.types'

export const postService = {

  // Get all posts
  getPosts: async ({
    page,
    limit,
    status,
  }: PostsVariables) => {

    const where = status
      ? {
          status: {
            equals: status,
          },
        }
      : undefined

    const response =
      await client.query<
        PostsData,
        PostsQueryVariables
      >({
        query: GET_POSTS,

        variables: {
          page,
          limit,
          where,
        },

        fetchPolicy: 'network-only',
      })

    return response.data!.Posts
  },

  // Get a single post
//   getPostById: async (id: string) => {

//     const response =
//       await client.query<PostData>({
//         query: GET_POST,
//         variables: { id },
//       })

//     return response.data!.Post
//   },


  // Update post like count
  likePost: async (
    id: string,
    likeCount: number
  ) => {

    const response =
      await client.mutate<
        LikePostResponse,
        LikePostVariables
      >({
        mutation: LIKE_POST,

        variables: {
          id,
          likeCount,
        },

        optimisticResponse: {
          updatePost: {
            __typename: 'Post',
            id,
            likeCount,
          },
        },
      })

    return response.data!.updatePost
  },
}