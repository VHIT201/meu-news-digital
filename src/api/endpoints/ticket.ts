/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import {
  useInfiniteQuery,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseInfiniteQueryResult,
  DefinedUseQueryResult,
  InfiniteData,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseInfiniteQueryOptions,
  UseInfiniteQueryResult,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult
} from '@tanstack/react-query';

import type {
  DeleteApiV10TicketId200,
  GetApiV10TicketId200,
  GetApiV10TicketParams,
  PostApiV10Ticket200,
  PutApiV10TicketId200,
  ResponseGetAllData,
  TicketMutate
} from '../models';

import { mainInstance } from '../mutator/custom-instance';
import type { ErrorType , BodyType } from '../mutator/custom-instance';



type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * Retrieve a single ticket record by its ID
 * @summary Get ticket by ID
 */
export const getApiV10TicketId = (
    id: string,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<GetApiV10TicketId200>(
      {url: `/api/v1.0/ticket/${id}`, method: 'GET', signal
    },
      options);
    }
  



export const getGetApiV10TicketIdInfiniteQueryKey = (id?: string,) => {
    return [
    'infinite', `/api/v1.0/ticket/${id}`
    ] as const;
    }

export const getGetApiV10TicketIdQueryKey = (id?: string,) => {
    return [
    `/api/v1.0/ticket/${id}`
    ] as const;
    }

    
export const getGetApiV10TicketIdInfiniteQueryOptions = <TData = InfiniteData<Awaited<ReturnType<typeof getApiV10TicketId>>>, TError = ErrorType<void>>(id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10TicketIdInfiniteQueryKey(id);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10TicketId>>> = ({ signal }) => getApiV10TicketId(id, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(id), ...queryOptions} as UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10TicketIdInfiniteQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10TicketId>>>
export type GetApiV10TicketIdInfiniteQueryError = ErrorType<void>


export function useGetApiV10TicketIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10TicketId>>>, TError = ErrorType<void>>(
 id: string, options: { query:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10TicketId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10TicketId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10TicketIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10TicketId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10TicketId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10TicketId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10TicketIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10TicketId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get ticket by ID
 */

export function useGetApiV10TicketIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10TicketId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10TicketIdInfiniteQueryOptions(id,options)

  const query = useInfiniteQuery(queryOptions, queryClient) as  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




export const getGetApiV10TicketIdQueryOptions = <TData = Awaited<ReturnType<typeof getApiV10TicketId>>, TError = ErrorType<void>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10TicketIdQueryKey(id);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10TicketId>>> = ({ signal }) => getApiV10TicketId(id, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(id), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10TicketIdQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10TicketId>>>
export type GetApiV10TicketIdQueryError = ErrorType<void>


export function useGetApiV10TicketId<TData = Awaited<ReturnType<typeof getApiV10TicketId>>, TError = ErrorType<void>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10TicketId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10TicketId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10TicketId<TData = Awaited<ReturnType<typeof getApiV10TicketId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10TicketId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10TicketId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10TicketId<TData = Awaited<ReturnType<typeof getApiV10TicketId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get ticket by ID
 */

export function useGetApiV10TicketId<TData = Awaited<ReturnType<typeof getApiV10TicketId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10TicketId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10TicketIdQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Update a single ticket record by its ID (e.g., change status to Processing, Completed, etc.)
 * @summary Update ticket by ID
 */
export const putApiV10TicketId = (
    id: string,
    ticketMutate: BodyType<TicketMutate>,
 options?: SecondParameter<typeof mainInstance>,) => {
      
      
      return mainInstance<PutApiV10TicketId200>(
      {url: `/api/v1.0/ticket/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: ticketMutate
    },
      options);
    }
  


export const getPutApiV10TicketIdMutationOptions = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV10TicketId>>, TError,{id: string;data: BodyType<TicketMutate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV10TicketId>>, TError,{id: string;data: BodyType<TicketMutate>}, TContext> => {

const mutationKey = ['putApiV10TicketId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV10TicketId>>, {id: string;data: BodyType<TicketMutate>}> = (props) => {
          const {id,data} = props ?? {};

          return  putApiV10TicketId(id,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PutApiV10TicketIdMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV10TicketId>>>
    export type PutApiV10TicketIdMutationBody = BodyType<TicketMutate>
    export type PutApiV10TicketIdMutationError = ErrorType<void>

    /**
 * @summary Update ticket by ID
 */
export const usePutApiV10TicketId = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV10TicketId>>, TError,{id: string;data: BodyType<TicketMutate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV10TicketId>>,
        TError,
        {id: string;data: BodyType<TicketMutate>},
        TContext
      > => {

      const mutationOptions = getPutApiV10TicketIdMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    /**
 * Delete a single ticket record by its ID
 * @summary Delete ticket by ID
 */
export const deleteApiV10TicketId = (
    id: string,
 options?: SecondParameter<typeof mainInstance>,) => {
      
      
      return mainInstance<DeleteApiV10TicketId200>(
      {url: `/api/v1.0/ticket/${id}`, method: 'DELETE'
    },
      options);
    }
  


export const getDeleteApiV10TicketIdMutationOptions = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10TicketId>>, TError,{id: string}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10TicketId>>, TError,{id: string}, TContext> => {

const mutationKey = ['deleteApiV10TicketId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteApiV10TicketId>>, {id: string}> = (props) => {
          const {id} = props ?? {};

          return  deleteApiV10TicketId(id,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type DeleteApiV10TicketIdMutationResult = NonNullable<Awaited<ReturnType<typeof deleteApiV10TicketId>>>
    
    export type DeleteApiV10TicketIdMutationError = ErrorType<void>

    /**
 * @summary Delete ticket by ID
 */
export const useDeleteApiV10TicketId = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10TicketId>>, TError,{id: string}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof deleteApiV10TicketId>>,
        TError,
        {id: string},
        TContext
      > => {

      const mutationOptions = getDeleteApiV10TicketIdMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    /**
 * Retrieve a list of tickets with pagination, filtering and sorting. Filter by website to distinguish between landing pages.
 * @summary Get all tickets
 */
export const getApiV10Ticket = (
    params?: GetApiV10TicketParams,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<ResponseGetAllData>(
      {url: `/api/v1.0/ticket`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getGetApiV10TicketInfiniteQueryKey = (params?: GetApiV10TicketParams,) => {
    return [
    'infinite', `/api/v1.0/ticket`, ...(params ? [params]: [])
    ] as const;
    }

export const getGetApiV10TicketQueryKey = (params?: GetApiV10TicketParams,) => {
    return [
    `/api/v1.0/ticket`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getGetApiV10TicketInfiniteQueryOptions = <TData = InfiniteData<Awaited<ReturnType<typeof getApiV10Ticket>>, GetApiV10TicketParams['page']>, TError = ErrorType<unknown>>(params?: GetApiV10TicketParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData, QueryKey, GetApiV10TicketParams['page']>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10TicketInfiniteQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10Ticket>>, QueryKey, GetApiV10TicketParams['page']> = ({ signal, pageParam }) => getApiV10Ticket({...params, 'page': pageParam || params?.['page']}, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData, QueryKey, GetApiV10TicketParams['page']> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10TicketInfiniteQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10Ticket>>>
export type GetApiV10TicketInfiniteQueryError = ErrorType<unknown>


export function useGetApiV10TicketInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10Ticket>>, GetApiV10TicketParams['page']>, TError = ErrorType<unknown>>(
 params: undefined |  GetApiV10TicketParams, options: { query:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData, QueryKey, GetApiV10TicketParams['page']>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10Ticket>>,
          TError,
          Awaited<ReturnType<typeof getApiV10Ticket>>, QueryKey
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10TicketInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10Ticket>>, GetApiV10TicketParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10TicketParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData, QueryKey, GetApiV10TicketParams['page']>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10Ticket>>,
          TError,
          Awaited<ReturnType<typeof getApiV10Ticket>>, QueryKey
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10TicketInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10Ticket>>, GetApiV10TicketParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10TicketParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData, QueryKey, GetApiV10TicketParams['page']>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get all tickets
 */

export function useGetApiV10TicketInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10Ticket>>, GetApiV10TicketParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10TicketParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData, QueryKey, GetApiV10TicketParams['page']>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10TicketInfiniteQueryOptions(params,options)

  const query = useInfiniteQuery(queryOptions, queryClient) as  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




export const getGetApiV10TicketQueryOptions = <TData = Awaited<ReturnType<typeof getApiV10Ticket>>, TError = ErrorType<unknown>>(params?: GetApiV10TicketParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10TicketQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10Ticket>>> = ({ signal }) => getApiV10Ticket(params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10TicketQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10Ticket>>>
export type GetApiV10TicketQueryError = ErrorType<unknown>


export function useGetApiV10Ticket<TData = Awaited<ReturnType<typeof getApiV10Ticket>>, TError = ErrorType<unknown>>(
 params: undefined |  GetApiV10TicketParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10Ticket>>,
          TError,
          Awaited<ReturnType<typeof getApiV10Ticket>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10Ticket<TData = Awaited<ReturnType<typeof getApiV10Ticket>>, TError = ErrorType<unknown>>(
 params?: GetApiV10TicketParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10Ticket>>,
          TError,
          Awaited<ReturnType<typeof getApiV10Ticket>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10Ticket<TData = Awaited<ReturnType<typeof getApiV10Ticket>>, TError = ErrorType<unknown>>(
 params?: GetApiV10TicketParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get all tickets
 */

export function useGetApiV10Ticket<TData = Awaited<ReturnType<typeof getApiV10Ticket>>, TError = ErrorType<unknown>>(
 params?: GetApiV10TicketParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10Ticket>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10TicketQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Create a new ticket from landing page contact form
 * @summary Create a ticket
 */
export const postApiV10Ticket = (
    ticketMutate: BodyType<TicketMutate>,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<PostApiV10Ticket200>(
      {url: `/api/v1.0/ticket`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: ticketMutate, signal
    },
      options);
    }
  


export const getPostApiV10TicketMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV10Ticket>>, TError,{data: BodyType<TicketMutate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV10Ticket>>, TError,{data: BodyType<TicketMutate>}, TContext> => {

const mutationKey = ['postApiV10Ticket'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV10Ticket>>, {data: BodyType<TicketMutate>}> = (props) => {
          const {data} = props ?? {};

          return  postApiV10Ticket(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PostApiV10TicketMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV10Ticket>>>
    export type PostApiV10TicketMutationBody = BodyType<TicketMutate>
    export type PostApiV10TicketMutationError = ErrorType<unknown>

    /**
 * @summary Create a ticket
 */
export const usePostApiV10Ticket = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV10Ticket>>, TError,{data: BodyType<TicketMutate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV10Ticket>>,
        TError,
        {data: BodyType<TicketMutate>},
        TContext
      > => {

      const mutationOptions = getPostApiV10TicketMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    