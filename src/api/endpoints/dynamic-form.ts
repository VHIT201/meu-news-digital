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
  DeleteApiV10DynamicFormId200,
  DynamicFormCreate,
  DynamicFormUpdate,
  GetApiV10DynamicForm200,
  GetApiV10DynamicFormId200,
  GetApiV10DynamicFormParams,
  PostApiV10DynamicForm201,
  PutApiV10DynamicFormId200
} from '../models';

import { mainInstance } from '../mutator/custom-instance';
import type { ErrorType , BodyType } from '../mutator/custom-instance';



type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * Retrieve a single dynamic form record by its ID
 * @summary Get dynamic form by ID
 */
export const getApiV10DynamicFormId = (
    id: string,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<GetApiV10DynamicFormId200>(
      {url: `/api/v1.0/dynamicForm/${id}`, method: 'GET', signal
    },
      options);
    }
  



export const getGetApiV10DynamicFormIdInfiniteQueryKey = (id?: string,) => {
    return [
    'infinite', `/api/v1.0/dynamicForm/${id}`
    ] as const;
    }

export const getGetApiV10DynamicFormIdQueryKey = (id?: string,) => {
    return [
    `/api/v1.0/dynamicForm/${id}`
    ] as const;
    }

    
export const getGetApiV10DynamicFormIdInfiniteQueryOptions = <TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>, TError = ErrorType<void>>(id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormIdInfiniteQueryKey(id);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicFormId>>> = ({ signal }) => getApiV10DynamicFormId(id, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(id), ...queryOptions} as UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormIdInfiniteQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>
export type GetApiV10DynamicFormIdInfiniteQueryError = ErrorType<void>


export function useGetApiV10DynamicFormIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>, TError = ErrorType<void>>(
 id: string, options: { query:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get dynamic form by ID
 */

export function useGetApiV10DynamicFormIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormIdInfiniteQueryOptions(id,options)

  const query = useInfiniteQuery(queryOptions, queryClient) as  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




export const getGetApiV10DynamicFormIdQueryOptions = <TData = Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError = ErrorType<void>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormIdQueryKey(id);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicFormId>>> = ({ signal }) => getApiV10DynamicFormId(id, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(id), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormIdQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicFormId>>>
export type GetApiV10DynamicFormIdQueryError = ErrorType<void>


export function useGetApiV10DynamicFormId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError = ErrorType<void>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get dynamic form by ID
 */

export function useGetApiV10DynamicFormId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormIdQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Update a single dynamic form record by its ID
 * @summary Update dynamic form by ID
 */
export const putApiV10DynamicFormId = (
    id: string,
    dynamicFormUpdate: BodyType<DynamicFormUpdate>,
 options?: SecondParameter<typeof mainInstance>,) => {
      
      
      return mainInstance<PutApiV10DynamicFormId200>(
      {url: `/api/v1.0/dynamicForm/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: dynamicFormUpdate
    },
      options);
    }
  


export const getPutApiV10DynamicFormIdMutationOptions = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV10DynamicFormId>>, TError,{id: string;data: BodyType<DynamicFormUpdate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV10DynamicFormId>>, TError,{id: string;data: BodyType<DynamicFormUpdate>}, TContext> => {

const mutationKey = ['putApiV10DynamicFormId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV10DynamicFormId>>, {id: string;data: BodyType<DynamicFormUpdate>}> = (props) => {
          const {id,data} = props ?? {};

          return  putApiV10DynamicFormId(id,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PutApiV10DynamicFormIdMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV10DynamicFormId>>>
    export type PutApiV10DynamicFormIdMutationBody = BodyType<DynamicFormUpdate>
    export type PutApiV10DynamicFormIdMutationError = ErrorType<void>

    /**
 * @summary Update dynamic form by ID
 */
export const usePutApiV10DynamicFormId = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV10DynamicFormId>>, TError,{id: string;data: BodyType<DynamicFormUpdate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV10DynamicFormId>>,
        TError,
        {id: string;data: BodyType<DynamicFormUpdate>},
        TContext
      > => {

      const mutationOptions = getPutApiV10DynamicFormIdMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    /**
 * Delete a single dynamic form record by its ID
 * @summary Delete dynamic form by ID
 */
export const deleteApiV10DynamicFormId = (
    id: string,
 options?: SecondParameter<typeof mainInstance>,) => {
      
      
      return mainInstance<DeleteApiV10DynamicFormId200>(
      {url: `/api/v1.0/dynamicForm/${id}`, method: 'DELETE'
    },
      options);
    }
  


export const getDeleteApiV10DynamicFormIdMutationOptions = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10DynamicFormId>>, TError,{id: string}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10DynamicFormId>>, TError,{id: string}, TContext> => {

const mutationKey = ['deleteApiV10DynamicFormId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteApiV10DynamicFormId>>, {id: string}> = (props) => {
          const {id} = props ?? {};

          return  deleteApiV10DynamicFormId(id,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type DeleteApiV10DynamicFormIdMutationResult = NonNullable<Awaited<ReturnType<typeof deleteApiV10DynamicFormId>>>
    
    export type DeleteApiV10DynamicFormIdMutationError = ErrorType<void>

    /**
 * @summary Delete dynamic form by ID
 */
export const useDeleteApiV10DynamicFormId = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10DynamicFormId>>, TError,{id: string}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof deleteApiV10DynamicFormId>>,
        TError,
        {id: string},
        TContext
      > => {

      const mutationOptions = getDeleteApiV10DynamicFormIdMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    /**
 * Retrieve a list of dynamic forms with pagination, filtering and sorting
 * @summary Get all dynamic forms
 */
export const getApiV10DynamicForm = (
    params?: GetApiV10DynamicFormParams,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<GetApiV10DynamicForm200>(
      {url: `/api/v1.0/dynamicForm`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getGetApiV10DynamicFormInfiniteQueryKey = (params?: GetApiV10DynamicFormParams,) => {
    return [
    'infinite', `/api/v1.0/dynamicForm`, ...(params ? [params]: [])
    ] as const;
    }

export const getGetApiV10DynamicFormQueryKey = (params?: GetApiV10DynamicFormParams,) => {
    return [
    `/api/v1.0/dynamicForm`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getGetApiV10DynamicFormInfiniteQueryOptions = <TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicForm>>, GetApiV10DynamicFormParams['page']>, TError = ErrorType<unknown>>(params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData, QueryKey, GetApiV10DynamicFormParams['page']>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormInfiniteQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicForm>>, QueryKey, GetApiV10DynamicFormParams['page']> = ({ signal, pageParam }) => getApiV10DynamicForm({...params, 'page': pageParam || params?.['page']}, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData, QueryKey, GetApiV10DynamicFormParams['page']> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormInfiniteQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicForm>>>
export type GetApiV10DynamicFormInfiniteQueryError = ErrorType<unknown>


export function useGetApiV10DynamicFormInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicForm>>, GetApiV10DynamicFormParams['page']>, TError = ErrorType<unknown>>(
 params: undefined |  GetApiV10DynamicFormParams, options: { query:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData, QueryKey, GetApiV10DynamicFormParams['page']>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicForm>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicForm>>, QueryKey
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicForm>>, GetApiV10DynamicFormParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData, QueryKey, GetApiV10DynamicFormParams['page']>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicForm>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicForm>>, QueryKey
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicForm>>, GetApiV10DynamicFormParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData, QueryKey, GetApiV10DynamicFormParams['page']>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get all dynamic forms
 */

export function useGetApiV10DynamicFormInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicForm>>, GetApiV10DynamicFormParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData, QueryKey, GetApiV10DynamicFormParams['page']>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormInfiniteQueryOptions(params,options)

  const query = useInfiniteQuery(queryOptions, queryClient) as  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




export const getGetApiV10DynamicFormQueryOptions = <TData = Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError = ErrorType<unknown>>(params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicForm>>> = ({ signal }) => getApiV10DynamicForm(params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicForm>>>
export type GetApiV10DynamicFormQueryError = ErrorType<unknown>


export function useGetApiV10DynamicForm<TData = Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError = ErrorType<unknown>>(
 params: undefined |  GetApiV10DynamicFormParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicForm>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicForm>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicForm<TData = Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicForm>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicForm>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicForm<TData = Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get all dynamic forms
 */

export function useGetApiV10DynamicForm<TData = Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicForm>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Create a new dynamic form record
 * @summary Create a dynamic form
 */
export const postApiV10DynamicForm = (
    dynamicFormCreate: BodyType<DynamicFormCreate>,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<PostApiV10DynamicForm201>(
      {url: `/api/v1.0/dynamicForm`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: dynamicFormCreate, signal
    },
      options);
    }
  


export const getPostApiV10DynamicFormMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV10DynamicForm>>, TError,{data: BodyType<DynamicFormCreate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV10DynamicForm>>, TError,{data: BodyType<DynamicFormCreate>}, TContext> => {

const mutationKey = ['postApiV10DynamicForm'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV10DynamicForm>>, {data: BodyType<DynamicFormCreate>}> = (props) => {
          const {data} = props ?? {};

          return  postApiV10DynamicForm(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PostApiV10DynamicFormMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV10DynamicForm>>>
    export type PostApiV10DynamicFormMutationBody = BodyType<DynamicFormCreate>
    export type PostApiV10DynamicFormMutationError = ErrorType<unknown>

    /**
 * @summary Create a dynamic form
 */
export const usePostApiV10DynamicForm = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV10DynamicForm>>, TError,{data: BodyType<DynamicFormCreate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV10DynamicForm>>,
        TError,
        {data: BodyType<DynamicFormCreate>},
        TContext
      > => {

      const mutationOptions = getPostApiV10DynamicFormMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    