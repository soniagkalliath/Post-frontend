import { gql } from '@apollo/client'

export const POST_SUMMARY_FIELDS = gql`
  fragment PostSummaryFields on Post {
    id
    title
    status
    likeCount
  }
`