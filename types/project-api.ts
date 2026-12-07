export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE'
  | 'HEAD'
  | 'OPTIONS'

export type AuthType = 'none' | 'bearer' | 'api_key' | 'basic'

export type RequestBodyType =
  | 'none'
  | 'json'
  | 'form_data'
  | 'url_encoded'
  | 'raw'

export type ParamValueType = 'string' | 'number' | 'boolean' | 'array' | 'object'

export type ModuleIconName =
  | 'shield'
  | 'users'
  | 'folder'
  | 'check-square'
  | 'briefcase'
  | 'calendar'
  | 'bell'
  | 'webhook'
  | 'database'
  | 'layers'

export interface EnvironmentVariable {
  id: string
  key: string
  value: string
  description: string
  isSecret: boolean
}

export interface ApiKeyValueRow {
  id: string
  key: string
  value: string
  description: string
  enabled: boolean
}

export interface ApiAuthConfig {
  type: AuthType
  bearerToken?: string
  apiKeyName?: string
  apiKeyValue?: string
  apiKeyIn?: 'header' | 'query'
  basicUsername?: string
  basicPassword?: string
}

export interface ApiEnvironment {
  id: string
  projectId: string
  name: string
  description: string
  baseUrl: string
  timeoutMs: number
  defaultHeaders: ApiKeyValueRow[]
  auth: ApiAuthConfig
  variables: EnvironmentVariable[]
  createdAt: string
  updatedAt: string
}

export interface ApiModule {
  id: string
  projectId: string
  name: string
  description: string
  icon: ModuleIconName
  color?: string
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface ApiParamDefinition {
  id: string
  name: string
  type: ParamValueType
  required: boolean
  description: string
  example: string
  enabled: boolean
}

export interface ApiRequestBodyConfig {
  type: RequestBodyType
  description: string
  jsonExample: string
  rawExample: string
  formFields: ApiKeyValueRow[]
}

export interface ApiResponseDefinition {
  id: string
  statusCode: number
  statusText: string
  description: string
  contentType: string
  exampleJson: string
}

export interface ApiEndpointExample {
  id: string
  title: string
  description: string
  requestHeaders: string
  requestBody: string
  statusCode: number
  responseBody: string
}

export interface ApiEndpoint {
  id: string
  projectId: string
  moduleId: string
  name: string
  method: HttpMethod
  path: string
  description: string
  sortOrder: number
  headers: ApiKeyValueRow[]
  pathParams: ApiParamDefinition[]
  queryParams: ApiParamDefinition[]
  body: ApiRequestBodyConfig
  auth: ApiAuthConfig
  responses: ApiResponseDefinition[]
  examples: ApiEndpointExample[]
  createdAt: string
  updatedAt: string
}

export interface ApiTestResponse {
  status: number
  statusText: string
  durationMs: number
  sizeBytes: number
  headers: Record<string, string>
  body: string
  resolvedUrl: string
  error?: string
}
