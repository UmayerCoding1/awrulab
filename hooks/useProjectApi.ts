import axios from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@/provider/toster-provider'
import {
  constructEndpointUrl,
  createInitialApiData,
  interpolateTemplate,
  scrubSecretsFromText,
} from '@/lib/project-api-utils'
import type {
  ApiEndpoint,
  ApiEnvironment,
  ApiModule,
  ApiTestResponse,
} from '@/types/project-api'

interface ProjectApiBucket {
  environments: ApiEnvironment[]
  modules: ApiModule[]
  endpoints: ApiEndpoint[]
}

const apiStore = new Map<string, ProjectApiBucket>()

function getProjectBucket(projectId: string): ProjectApiBucket {
  const key = projectId || 'default-project'
  const existing = apiStore.get(key)
  if (existing) return existing
  const initial = createInitialApiData(key)
  apiStore.set(key, initial)
  return initial
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const projectApiKeys = {
  all: ['project-api'] as const,
  project: (projectId: string) => ['project-api', projectId] as const,
  environments: (projectId: string) =>
    ['project-api', projectId, 'environments'] as const,
  modules: (projectId: string) =>
    ['project-api', projectId, 'modules'] as const,
  endpoints: (projectId: string, moduleId?: string) =>
    moduleId
      ? (['project-api', projectId, 'endpoints', moduleId] as const)
      : (['project-api', projectId, 'endpoints'] as const),
}

export function useProjectEnvironments(projectId: string) {
  return useQuery({
    queryKey: projectApiKeys.environments(projectId),
    queryFn: async (): Promise<ApiEnvironment[]> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      return [...bucket.environments]
    },
    enabled: Boolean(projectId),
  })
}

export function useCreateEnvironment(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (
      input: Omit<ApiEnvironment, 'id' | 'projectId' | 'createdAt' | 'updatedAt'>
    ): Promise<ApiEnvironment> => {
      await delay(150)
      const bucket = getProjectBucket(projectId)
      const now = new Date().toISOString()
      const created: ApiEnvironment = {
        ...input,
        id: `${projectId}-env-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        projectId,
        createdAt: now,
        updatedAt: now,
      }
      bucket.environments = [...bucket.environments, created]
      return created
    },
    onSuccess: (env) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.environments(projectId),
      })
      showToast({
        title: 'Environment created',
        subTitle: `"${env.name}" is ready.`,
        variant: 'success',
        duration: 2000,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Failed to create environment',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useUpdateEnvironment(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (
      input: Partial<Omit<ApiEnvironment, 'id' | 'projectId' | 'createdAt'>> & {
        id: string
      }
    ): Promise<ApiEnvironment> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      const existing = bucket.environments.find((item) => item.id === input.id)
      if (!existing) throw new Error('Environment not found')
      const updated: ApiEnvironment = {
        ...existing,
        ...input,
        updatedAt: new Date().toISOString(),
      }
      bucket.environments = bucket.environments.map((item) =>
        item.id === input.id ? updated : item
      )
      return updated
    },
    onSuccess: (env) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.environments(projectId),
      })
      showToast({
        title: 'Environment updated',
        subTitle: `"${env.name}" saved.`,
        variant: 'success',
        duration: 1800,
      })
    },
    onError: (error: Error) => {
      showToast({
        title: 'Failed to update environment',
        subTitle: error.message,
        variant: 'error',
        duration: 2500,
      })
    },
  })
}

export function useDuplicateEnvironment(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (environmentId: string): Promise<ApiEnvironment> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      const source = bucket.environments.find((item) => item.id === environmentId)
      if (!source) throw new Error('Environment not found')
      const now = new Date().toISOString()
      const copy: ApiEnvironment = {
        ...source,
        id: `${projectId}-env-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: `${source.name} Copy`,
        defaultHeaders: source.defaultHeaders.map((row) => ({ ...row })),
        variables: source.variables.map((v) => ({ ...v })),
        auth: { ...source.auth },
        createdAt: now,
        updatedAt: now,
      }
      bucket.environments = [...bucket.environments, copy]
      return copy
    },
    onSuccess: (env) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.environments(projectId),
      })
      showToast({
        title: 'Environment duplicated',
        subTitle: `Created "${env.name}".`,
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useDeleteEnvironment(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (environmentId: string): Promise<void> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      bucket.environments = bucket.environments.filter(
        (item) => item.id !== environmentId
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.environments(projectId),
      })
      showToast({
        title: 'Environment deleted',
        subTitle: 'The environment configuration was removed.',
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useProjectModules(projectId: string) {
  return useQuery({
    queryKey: projectApiKeys.modules(projectId),
    queryFn: async (): Promise<ApiModule[]> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      return [...bucket.modules].sort((a, b) => a.sortOrder - b.sortOrder)
    },
    enabled: Boolean(projectId),
  })
}

export function useCreateModule(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (
      input: Omit<
        ApiModule,
        'id' | 'projectId' | 'sortOrder' | 'createdAt' | 'updatedAt'
      >
    ): Promise<ApiModule> => {
      await delay(140)
      const bucket = getProjectBucket(projectId)
      const now = new Date().toISOString()
      const maxOrder = bucket.modules.reduce(
        (max, item) => Math.max(max, item.sortOrder),
        -1
      )
      const created: ApiModule = {
        ...input,
        id: `${projectId}-mod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        projectId,
        sortOrder: maxOrder + 1,
        createdAt: now,
        updatedAt: now,
      }
      bucket.modules = [...bucket.modules, created]
      return created
    },
    onSuccess: (mod) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.modules(projectId),
      })
      showToast({
        title: 'Module created',
        subTitle: `"${mod.name}" module added.`,
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useUpdateModule(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (
      input: Partial<Omit<ApiModule, 'id' | 'projectId' | 'createdAt'>> & {
        id: string
      }
    ): Promise<ApiModule> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      const existing = bucket.modules.find((item) => item.id === input.id)
      if (!existing) throw new Error('Module not found')
      const updated: ApiModule = {
        ...existing,
        ...input,
        updatedAt: new Date().toISOString(),
      }
      bucket.modules = bucket.modules.map((item) =>
        item.id === input.id ? updated : item
      )
      return updated
    },
    onSuccess: (mod) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.modules(projectId),
      })
      showToast({
        title: 'Module updated',
        subTitle: `"${mod.name}" saved.`,
        variant: 'success',
        duration: 1800,
      })
    },
  })
}

export function useDuplicateModule(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (moduleId: string): Promise<ApiModule> => {
      await delay(140)
      const bucket = getProjectBucket(projectId)
      const source = bucket.modules.find((item) => item.id === moduleId)
      if (!source) throw new Error('Module not found')
      const now = new Date().toISOString()
      const newModId = `${projectId}-mod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      const maxOrder = bucket.modules.reduce(
        (max, item) => Math.max(max, item.sortOrder),
        -1
      )
      const copy: ApiModule = {
        ...source,
        id: newModId,
        name: `${source.name} Copy`,
        sortOrder: maxOrder + 1,
        createdAt: now,
        updatedAt: now,
      }
      const sourceEndpoints = bucket.endpoints.filter(
        (ep) => ep.moduleId === moduleId
      )
      const clonedEndpoints = sourceEndpoints.map((ep, idx) => ({
        ...ep,
        id: `${projectId}-ep-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        moduleId: newModId,
        createdAt: now,
        updatedAt: now,
      }))
      bucket.modules = [...bucket.modules, copy]
      bucket.endpoints = [...bucket.endpoints, ...clonedEndpoints]
      return copy
    },
    onSuccess: (mod) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
      showToast({
        title: 'Module duplicated',
        subTitle: `Created "${mod.name}".`,
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useReorderModules(projectId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (orderedIds: string[]): Promise<void> => {
      const bucket = getProjectBucket(projectId)
      const rank = new Map(orderedIds.map((id, idx) => [id, idx]))
      bucket.modules = bucket.modules.map((mod) => ({
        ...mod,
        sortOrder: rank.get(mod.id) ?? mod.sortOrder,
      }))
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.modules(projectId),
      })
    },
  })
}

export function useDeleteModule(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (moduleId: string): Promise<void> => {
      await delay(140)
      const bucket = getProjectBucket(projectId)
      bucket.modules = bucket.modules.filter((item) => item.id !== moduleId)
      bucket.endpoints = bucket.endpoints.filter(
        (item) => item.moduleId !== moduleId
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
      showToast({
        title: 'Module deleted',
        subTitle: 'Module and its endpoints were removed.',
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useProjectEndpoints(projectId: string, moduleId?: string) {
  return useQuery({
    queryKey: projectApiKeys.endpoints(projectId, moduleId),
    queryFn: async (): Promise<ApiEndpoint[]> => {
      await delay(100)
      const bucket = getProjectBucket(projectId)
      const filtered = moduleId
        ? bucket.endpoints.filter((ep) => ep.moduleId === moduleId)
        : bucket.endpoints
      return [...filtered].sort((a, b) => a.sortOrder - b.sortOrder)
    },
    enabled: Boolean(projectId),
  })
}

export function useCreateEndpoint(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (input: {
      moduleId: string
      name: string
      method: ApiEndpoint['method']
      path: string
      description: string
      auth: ApiEndpoint['auth']
    }): Promise<ApiEndpoint> => {
      await delay(130)
      const bucket = getProjectBucket(projectId)
      const now = new Date().toISOString()
      const siblings = bucket.endpoints.filter(
        (ep) => ep.moduleId === input.moduleId
      )
      const maxOrder = siblings.reduce(
        (max, item) => Math.max(max, item.sortOrder),
        -1
      )
      const normalizedPath = input.path.trim().startsWith('/')
        ? input.path.trim()
        : `/${input.path.trim()}`

      const created: ApiEndpoint = {
        id: `${projectId}-ep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        projectId,
        moduleId: input.moduleId,
        name: input.name.trim(),
        method: input.method,
        path: normalizedPath,
        description: input.description.trim(),
        sortOrder: maxOrder + 1,
        headers: [],
        pathParams: [],
        queryParams: [],
        body: {
          type:
            input.method === 'POST' ||
            input.method === 'PUT' ||
            input.method === 'PATCH'
              ? 'json'
              : 'none',
          description: '',
          jsonExample:
            input.method === 'POST' ||
            input.method === 'PUT' ||
            input.method === 'PATCH'
              ? '{\n  \n}'
              : '',
          rawExample: '',
          formFields: [],
        },
        auth: input.auth,
        responses: [
          {
            id: `res-${Date.now()}`,
            statusCode: 200,
            statusText: 'OK',
            description: 'Successful response',
            contentType: 'application/json',
            exampleJson: '{\n  "success": true,\n  "data": {}\n}',
          },
        ],
        examples: [],
        createdAt: now,
        updatedAt: now,
      }
      bucket.endpoints = [...bucket.endpoints, created]
      return created
    },
    onSuccess: (ep) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
      showToast({
        title: 'Endpoint created',
        subTitle: `${ep.method} ${ep.path} added.`,
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useUpdateEndpoint(projectId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (
      input: Partial<Omit<ApiEndpoint, 'id' | 'projectId' | 'createdAt'>> & {
        id: string
      }
    ): Promise<ApiEndpoint> => {
      const bucket = getProjectBucket(projectId)
      const existing = bucket.endpoints.find((item) => item.id === input.id)
      if (!existing) throw new Error('Endpoint not found')
      const updated: ApiEndpoint = {
        ...existing,
        ...input,
        updatedAt: new Date().toISOString(),
      }
      bucket.endpoints = bucket.endpoints.map((item) =>
        item.id === input.id ? updated : item
      )
      return updated
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
    },
  })
}

export function useDuplicateEndpoint(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (endpointId: string): Promise<ApiEndpoint> => {
      await delay(100)
      const bucket = getProjectBucket(projectId)
      const source = bucket.endpoints.find((item) => item.id === endpointId)
      if (!source) throw new Error('Endpoint not found')
      const now = new Date().toISOString()
      const maxOrder = bucket.endpoints
        .filter((ep) => ep.moduleId === source.moduleId)
        .reduce((max, item) => Math.max(max, item.sortOrder), -1)
      const copy: ApiEndpoint = {
        ...source,
        id: `${projectId}-ep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: `${source.name} Copy`,
        sortOrder: maxOrder + 1,
        headers: source.headers.map((h) => ({ ...h })),
        pathParams: source.pathParams.map((p) => ({ ...p })),
        queryParams: source.queryParams.map((q) => ({ ...q })),
        responses: source.responses.map((r) => ({ ...r })),
        examples: source.examples.map((ex) => ({ ...ex })),
        createdAt: now,
        updatedAt: now,
      }
      bucket.endpoints = [...bucket.endpoints, copy]
      return copy
    },
    onSuccess: (ep) => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
      showToast({
        title: 'Endpoint duplicated',
        subTitle: `Created "${ep.name}".`,
        variant: 'success',
        duration: 1800,
      })
    },
  })
}

export function useReorderEndpoints(projectId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (orderedIds: string[]): Promise<void> => {
      const bucket = getProjectBucket(projectId)
      const rank = new Map(orderedIds.map((id, idx) => [id, idx]))
      bucket.endpoints = bucket.endpoints.map((ep) => ({
        ...ep,
        sortOrder: rank.get(ep.id) ?? ep.sortOrder,
      }))
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
    },
  })
}

export function useDeleteEndpoint(projectId: string) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  return useMutation({
    mutationFn: async (endpointId: string): Promise<void> => {
      await delay(120)
      const bucket = getProjectBucket(projectId)
      bucket.endpoints = bucket.endpoints.filter(
        (item) => item.id !== endpointId
      )
    },
    onMutate: async (endpointId) => {
      await queryClient.cancelQueries({
        queryKey: projectApiKeys.project(projectId),
      })
      const prevAll = queryClient.getQueryData<ApiEndpoint[]>(
        projectApiKeys.endpoints(projectId)
      )
      if (prevAll) {
        queryClient.setQueryData<ApiEndpoint[]>(
          projectApiKeys.endpoints(projectId),
          prevAll.filter((ep) => ep.id !== endpointId)
        )
      }
      return { prevAll }
    },
    onError: (error: Error, _id, context) => {
      if (context?.prevAll) {
        queryClient.setQueryData(
          projectApiKeys.endpoints(projectId),
          context.prevAll
        )
      }
      showToast({
        title: 'Failed to delete endpoint',
        subTitle: error.message,
        variant: 'error',
        duration: 2400,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectApiKeys.project(projectId),
      })
      showToast({
        title: 'Endpoint deleted',
        subTitle: 'The endpoint was removed from this module.',
        variant: 'success',
        duration: 2000,
      })
    },
  })
}

export function useSendApiRequest() {
  return useMutation({
    mutationFn: async (input: {
      endpoint: ApiEndpoint
      environment: ApiEnvironment | null
    }): Promise<ApiTestResponse> => {
      const { endpoint, environment } = input
      const resolvedUrl = constructEndpointUrl(environment, endpoint, {
        maskSecrets: false,
        includeQuery: true,
      })
      const displayUrl = constructEndpointUrl(environment, endpoint, {
        maskSecrets: true,
        includeQuery: true,
      })

      try {
        new URL(resolvedUrl)
      } catch {
        return {
          status: 0,
          statusText: 'Invalid URL',
          durationMs: 0,
          sizeBytes: 0,
          headers: {},
          body: '',
          resolvedUrl: displayUrl,
          error:
            'Resolved URL is invalid. Check the active environment Base URL and endpoint path.',
        }
      }

      const headers: Record<string, string> = {}
      if (environment) {
        for (const row of environment.defaultHeaders) {
          if (row.enabled && row.key.trim()) {
            headers[row.key.trim()] = interpolateTemplate(
              row.value,
              environment
            )
          }
        }
      }
      for (const row of endpoint.headers) {
        if (row.enabled && row.key.trim()) {
          headers[row.key.trim()] = interpolateTemplate(row.value, environment)
        }
      }

      let finalUrl = resolvedUrl
      const activeAuth =
        endpoint.auth.type !== 'none'
          ? endpoint.auth
          : environment?.auth ?? { type: 'none' }

      if (activeAuth.type === 'bearer' && activeAuth.bearerToken) {
        const token = interpolateTemplate(activeAuth.bearerToken, environment)
        headers['Authorization'] = `Bearer ${token}`
      } else if (
        activeAuth.type === 'api_key' &&
        activeAuth.apiKeyName &&
        activeAuth.apiKeyValue
      ) {
        const keyVal = interpolateTemplate(activeAuth.apiKeyValue, environment)
        if (activeAuth.apiKeyIn === 'query') {
          const parsed = new URL(finalUrl)
          parsed.searchParams.set(activeAuth.apiKeyName, keyVal)
          finalUrl = parsed.toString()
        } else {
          headers[activeAuth.apiKeyName] = keyVal
        }
      } else if (
        activeAuth.type === 'basic' &&
        (activeAuth.basicUsername || activeAuth.basicPassword)
      ) {
        const user = interpolateTemplate(
          activeAuth.basicUsername ?? '',
          environment
        )
        const pass = interpolateTemplate(
          activeAuth.basicPassword ?? '',
          environment
        )
        headers['Authorization'] = `Basic ${btoa(`${user}:${pass}`)}`
      }

      let data: unknown = undefined
      if (endpoint.method !== 'GET' && endpoint.method !== 'HEAD') {
        if (endpoint.body.type === 'json' && endpoint.body.jsonExample.trim()) {
          const interpolated = interpolateTemplate(
            endpoint.body.jsonExample,
            environment
          )
          try {
            data = JSON.parse(interpolated)
          } catch {
            data = interpolated
          }
          if (!headers['Content-Type']) {
            headers['Content-Type'] = 'application/json'
          }
        } else if (endpoint.body.type === 'raw') {
          data = interpolateTemplate(endpoint.body.rawExample, environment)
        } else if (endpoint.body.type === 'url_encoded') {
          const params = new URLSearchParams()
          for (const field of endpoint.body.formFields) {
            if (field.enabled && field.key.trim()) {
              params.set(
                field.key.trim(),
                interpolateTemplate(field.value, environment)
              )
            }
          }
          data = params.toString()
          headers['Content-Type'] = 'application/x-www-form-urlencoded'
        } else if (endpoint.body.type === 'form_data') {
          const form = new FormData()
          for (const field of endpoint.body.formFields) {
            if (field.enabled && field.key.trim()) {
              form.append(
                field.key.trim(),
                interpolateTemplate(field.value, environment)
              )
            }
          }
          data = form
        }
      }

      const start = performance.now()
      try {
        const response = await axios.request({
          url: finalUrl,
          method: endpoint.method,
          headers,
          data,
          timeout: environment?.timeoutMs ?? 30000,
          validateStatus: () => true,
        })
        const durationMs = Math.round(performance.now() - start)
        const rawBody =
          typeof response.data === 'string'
            ? response.data
            : JSON.stringify(response.data, null, 2)
        const safeBody = scrubSecretsFromText(rawBody ?? '', environment)
        const responseHeaders: Record<string, string> = {}
        Object.entries(response.headers ?? {}).forEach(([k, v]) => {
          responseHeaders[k] = scrubSecretsFromText(String(v), environment)
        })

        return {
          status: response.status,
          statusText: response.statusText || 'OK',
          durationMs,
          sizeBytes: new Blob([safeBody]).size,
          headers: responseHeaders,
          body: safeBody,
          resolvedUrl: displayUrl,
        }
      } catch (err) {
        const durationMs = Math.round(performance.now() - start)
        const message = axios.isAxiosError(err)
          ? err.code === 'ECONNABORTED'
            ? `Request timed out after ${environment?.timeoutMs ?? 30000}ms`
            : err.message
          : 'Network error while sending request'
        return {
          status: 0,
          statusText: 'Network Error',
          durationMs,
          sizeBytes: 0,
          headers: {},
          body: '',
          resolvedUrl: displayUrl,
          error: scrubSecretsFromText(message, environment),
        }
      }
    },
  })
}
