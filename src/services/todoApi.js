import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const todoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/' }),
  tagTypes: ['Todo'],
  endpoints: (builder) => ({
    
    getTodos: builder.query({
      query: () => 'todos',
      providesTags: ['Todo'],
    }),

    addTodo: builder.mutation({
      query: (newTodo) => ({ 
        url: 'todos',
        method: 'POST',
        body: newTodo,
      }),
      // Optimistic update for the cache
      invalidatesTags: ['Todo'],
    }),

    updateTodo: builder.mutation({
      query: (updatedTodo) => ({
        url: `todos/${updatedTodo.id}`,
        method: 'PUT',
        body: updatedTodo,
      }),
      invalidatesTags: ['Todo'],
    }),
    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todo'],
    }),
    
  }),
});

export const { useGetTodosQuery, useAddTodoMutation, useUpdateTodoMutation, useDeleteTodoMutation } = todoApi;