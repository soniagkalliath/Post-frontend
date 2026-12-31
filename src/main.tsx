import React from 'react'
import ReactDOM from 'react-dom/client'
import { ApolloProvider } from '@apollo/client/react'

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

import App from './App'
import client from './apollo'

const queryClient = new QueryClient()

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </ApolloProvider>
  </React.StrictMode>
)