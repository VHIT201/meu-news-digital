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
  ApiResponse,
  DynamicFormDataCreate,
  DynamicFormDataUpdate,
  GetApiV10DynamicFormData200,
  GetApiV10DynamicFormDataId200,
  GetApiV10DynamicFormDataParams,
  PostApiV10DynamicFormData201,
  PutApiV10DynamicFormDataId200
} from '../models';

import { mainInstance } from '../mutator/custom-instance';
import type { ErrorType , BodyType } from '../mutator/custom-instance';



type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * Retrieve a single dynamic form data record by its ID
 * @summary Get dynamic form data by ID
 */
export const getApiV10DynamicFormDataId = (
    id: string,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<GetApiV10DynamicFormDataId200>(
      {url: `/api/v1.0/dynamicFormData/${id}`, method: 'GET', signal
    },
      options);
    }
  



export const getGetApiV10DynamicFormDataIdInfiniteQueryKey = (id?: string,) => {
    return [
    'infinite', `/api/v1.0/dynamicFormData/${id}`
    ] as const;
    }

export const getGetApiV10DynamicFormDataIdQueryKey = (id?: string,) => {
    return [
    `/api/v1.0/dynamicFormData/${id}`
    ] as const;
    }

    
export const getGetApiV10DynamicFormDataIdInfiniteQueryOptions = <TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>, TError = ErrorType<void>>(id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormDataIdInfiniteQueryKey(id);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>> = ({ signal }) => getApiV10DynamicFormDataId(id, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(id), ...queryOptions} as UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormDataIdInfiniteQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>
export type GetApiV10DynamicFormDataIdInfiniteQueryError = ErrorType<void>


export function useGetApiV10DynamicFormDataIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>, TError = ErrorType<void>>(
 id: string, options: { query:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormDataIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormDataIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get dynamic form data by ID
 */

export function useGetApiV10DynamicFormDataIdInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormDataIdInfiniteQueryOptions(id,options)

  const query = useInfiniteQuery(queryOptions, queryClient) as  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




export const getGetApiV10DynamicFormDataIdQueryOptions = <TData = Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError = ErrorType<void>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormDataIdQueryKey(id);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>> = ({ signal }) => getApiV10DynamicFormDataId(id, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(id), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormDataIdQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>>
export type GetApiV10DynamicFormDataIdQueryError = ErrorType<void>


export function useGetApiV10DynamicFormDataId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError = ErrorType<void>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormDataId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormDataId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get dynamic form data by ID
 */

export function useGetApiV10DynamicFormDataId<TData = Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError = ErrorType<void>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormDataId>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormDataIdQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Update a single dynamic form data record by its ID
 * @summary Update dynamic form data by ID
 */
export const putApiV10DynamicFormDataId = (
    id: string,
    dynamicFormDataUpdate: BodyType<DynamicFormDataUpdate>,
 options?: SecondParameter<typeof mainInstance>,) => {
      
      
      return mainInstance<PutApiV10DynamicFormDataId200>(
      {url: `/api/v1.0/dynamicFormData/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: dynamicFormDataUpdate
    },
      options);
    }
  


export const getPutApiV10DynamicFormDataIdMutationOptions = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV10DynamicFormDataId>>, TError,{id: string;data: BodyType<DynamicFormDataUpdate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV10DynamicFormDataId>>, TError,{id: string;data: BodyType<DynamicFormDataUpdate>}, TContext> => {

const mutationKey = ['putApiV10DynamicFormDataId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV10DynamicFormDataId>>, {id: string;data: BodyType<DynamicFormDataUpdate>}> = (props) => {
          const {id,data} = props ?? {};

          return  putApiV10DynamicFormDataId(id,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PutApiV10DynamicFormDataIdMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV10DynamicFormDataId>>>
    export type PutApiV10DynamicFormDataIdMutationBody = BodyType<DynamicFormDataUpdate>
    export type PutApiV10DynamicFormDataIdMutationError = ErrorType<void>

    /**
 * @summary Update dynamic form data by ID
 */
export const usePutApiV10DynamicFormDataId = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV10DynamicFormDataId>>, TError,{id: string;data: BodyType<DynamicFormDataUpdate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV10DynamicFormDataId>>,
        TError,
        {id: string;data: BodyType<DynamicFormDataUpdate>},
        TContext
      > => {

      const mutationOptions = getPutApiV10DynamicFormDataIdMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    /**
 * Delete a single dynamic form data record by its ID
 * @summary Delete dynamic form data by ID
 */
export const deleteApiV10DynamicFormDataId = (
    id: string,
 options?: SecondParameter<typeof mainInstance>,) => {
      
      
      return mainInstance<ApiResponse>(
      {url: `/api/v1.0/dynamicFormData/${id}`, method: 'DELETE'
    },
      options);
    }
  


export const getDeleteApiV10DynamicFormDataIdMutationOptions = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10DynamicFormDataId>>, TError,{id: string}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10DynamicFormDataId>>, TError,{id: string}, TContext> => {

const mutationKey = ['deleteApiV10DynamicFormDataId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteApiV10DynamicFormDataId>>, {id: string}> = (props) => {
          const {id} = props ?? {};

          return  deleteApiV10DynamicFormDataId(id,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type DeleteApiV10DynamicFormDataIdMutationResult = NonNullable<Awaited<ReturnType<typeof deleteApiV10DynamicFormDataId>>>
    
    export type DeleteApiV10DynamicFormDataIdMutationError = ErrorType<void>

    /**
 * @summary Delete dynamic form data by ID
 */
export const useDeleteApiV10DynamicFormDataId = <TError = ErrorType<void>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV10DynamicFormDataId>>, TError,{id: string}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof deleteApiV10DynamicFormDataId>>,
        TError,
        {id: string},
        TContext
      > => {

      const mutationOptions = getDeleteApiV10DynamicFormDataIdMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    /**
 * Retrieve a list of dynamic form data with pagination, filtering and sorting
 * @summary Get all dynamic form data
 */
export const getApiV10DynamicFormData = (
    params?: GetApiV10DynamicFormDataParams,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<GetApiV10DynamicFormData200>(
      {url: `/api/v1.0/dynamicFormData`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getGetApiV10DynamicFormDataInfiniteQueryKey = (params?: GetApiV10DynamicFormDataParams,) => {
    return [
    'infinite', `/api/v1.0/dynamicFormData`, ...(params ? [params]: [])
    ] as const;
    }

export const getGetApiV10DynamicFormDataQueryKey = (params?: GetApiV10DynamicFormDataParams,) => {
    return [
    `/api/v1.0/dynamicFormData`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getGetApiV10DynamicFormDataInfiniteQueryOptions = <TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, GetApiV10DynamicFormDataParams['page']>, TError = ErrorType<unknown>>(params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData, QueryKey, GetApiV10DynamicFormDataParams['page']>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormDataInfiniteQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, QueryKey, GetApiV10DynamicFormDataParams['page']> = ({ signal, pageParam }) => getApiV10DynamicFormData({...params, 'page': pageParam || params?.['page']}, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData, QueryKey, GetApiV10DynamicFormDataParams['page']> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormDataInfiniteQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicFormData>>>
export type GetApiV10DynamicFormDataInfiniteQueryError = ErrorType<unknown>


export function useGetApiV10DynamicFormDataInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, GetApiV10DynamicFormDataParams['page']>, TError = ErrorType<unknown>>(
 params: undefined |  GetApiV10DynamicFormDataParams, options: { query:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData, QueryKey, GetApiV10DynamicFormDataParams['page']>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>, QueryKey
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormDataInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, GetApiV10DynamicFormDataParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData, QueryKey, GetApiV10DynamicFormDataParams['page']>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>, QueryKey
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormDataInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, GetApiV10DynamicFormDataParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData, QueryKey, GetApiV10DynamicFormDataParams['page']>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get all dynamic form data
 */

export function useGetApiV10DynamicFormDataInfinite<TData = InfiniteData<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, GetApiV10DynamicFormDataParams['page']>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseInfiniteQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData, QueryKey, GetApiV10DynamicFormDataParams['page']>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormDataInfiniteQueryOptions(params,options)

  const query = useInfiniteQuery(queryOptions, queryClient) as  UseInfiniteQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




export const getGetApiV10DynamicFormDataQueryOptions = <TData = Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError = ErrorType<unknown>>(params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV10DynamicFormDataQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV10DynamicFormData>>> = ({ signal }) => getApiV10DynamicFormData(params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV10DynamicFormDataQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV10DynamicFormData>>>
export type GetApiV10DynamicFormDataQueryError = ErrorType<unknown>


export function useGetApiV10DynamicFormData<TData = Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError = ErrorType<unknown>>(
 params: undefined |  GetApiV10DynamicFormDataParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormData<TData = Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>,
          TError,
          Awaited<ReturnType<typeof getApiV10DynamicFormData>>
        > , 'initialData'
      >, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV10DynamicFormData<TData = Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary Get all dynamic form data
 */

export function useGetApiV10DynamicFormData<TData = Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError = ErrorType<unknown>>(
 params?: GetApiV10DynamicFormDataParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV10DynamicFormData>>, TError, TData>>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient 
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV10DynamicFormDataQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Create a new dynamic form data entry
 * @summary Create dynamic form data
 */
export const postApiV10DynamicFormData = (
    dynamicFormDataCreate: BodyType<DynamicFormDataCreate>,
 options?: SecondParameter<typeof mainInstance>,signal?: AbortSignal
) => {
      
      
      return mainInstance<PostApiV10DynamicFormData201>(
      {url: `/api/v1.0/dynamicFormData`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: dynamicFormDataCreate, signal
    },
      options);
    }
  


export const getPostApiV10DynamicFormDataMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV10DynamicFormData>>, TError,{data: BodyType<DynamicFormDataCreate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV10DynamicFormData>>, TError,{data: BodyType<DynamicFormDataCreate>}, TContext> => {

const mutationKey = ['postApiV10DynamicFormData'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV10DynamicFormData>>, {data: BodyType<DynamicFormDataCreate>}> = (props) => {
          const {data} = props ?? {};

          return  postApiV10DynamicFormData(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PostApiV10DynamicFormDataMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV10DynamicFormData>>>
    export type PostApiV10DynamicFormDataMutationBody = BodyType<DynamicFormDataCreate>
    export type PostApiV10DynamicFormDataMutationError = ErrorType<unknown>

    /**
 * @summary Create dynamic form data
 */
export const usePostApiV10DynamicFormData = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV10DynamicFormData>>, TError,{data: BodyType<DynamicFormDataCreate>}, TContext>, request?: SecondParameter<typeof mainInstance>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV10DynamicFormData>>,
        TError,
        {data: BodyType<DynamicFormDataCreate>},
        TContext
      > => {

      const mutationOptions = getPostApiV10DynamicFormDataMutationOptions(options);

      return useMutation(mutationOptions, queryClient);
    }
    