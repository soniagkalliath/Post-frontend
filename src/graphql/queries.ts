import { gql } from '@apollo/client'

export const GET_POSTS = gql`
  query GetPosts(
    $page: Int!
    $limit: Int!
    $where: Post_where
  ) {
    Posts(
      page: $page
      limit: $limit
      where: $where
    ) {
      docs {
        __typename
        id
        title
        status
        likeCount
      }

      totalDocs
      totalPages
      page
      hasNextPage
      hasPrevPage
    }
  }
`