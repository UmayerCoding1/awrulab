import type {
  ApiAuthConfig,
  ApiEndpoint,
  ApiEnvironment,
  ApiModule,
  EnvironmentVariable,
  HttpMethod,
} from '@/types/project-api'

export const HTTP_METHODS: HttpMethod[] = [
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'HEAD',
  'OPTIONS',
]

export const METHOD_BADGE_CLASSES: Record<HttpMethod, string> = {
  GET: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800/60',
  POST: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800/60',
  PUT: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800/60',
  PATCH: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-400 dark:border-violet-800/60',
  DELETE: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-400 dark:border-rose-800/60',
  HEAD: 'bg-neutral-100 text-neutral-700 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700',
  OPTIONS: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-400 dark:border-sky-800/60',
}

export function buildVariableMap(
  environment: ApiEnvironment | null
): Record<string, EnvironmentVariable> {
  if (!environment) return {}
  const map: Record<string, EnvironmentVariable> = {
    baseUrl: {
      id: 'builtin-base-url',
      key: 'baseUrl',
      value: environment.baseUrl,
      description: 'Active environment base URL',
      isSecret: false,
    },
    timeout: {
      id: 'builtin-timeout',
      key: 'timeout',
      value: String(environment.timeoutMs),
      description: 'Active environment request timeout (ms)',
      isSecret: false,
    },
  }
  for (const variable of environment.variables) {
    if (variable.key.trim()) {
      map[variable.key.trim()] = variable
    }
  }
  return map
}

export function interpolateTemplate(
  template: string,
  environment: ApiEnvironment | null,
  options?: { maskSecrets?: boolean }
): string {
  if (!template) return ''
  const vars = buildVariableMap(environment)
  return template.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (match, key) => {
    const entry = vars[key]
    if (!entry) return match
    if (options?.maskSecrets && entry.isSecret) {
      return '••••••••'
    }
    return entry.value
  })
}

export function scrubSecretsFromText(
  text: string,
  environment: ApiEnvironment | null
): string {
  if (!text || !environment) return text
  let output = text
  for (const variable of environment.variables) {
    if (variable.isSecret && variable.value && variable.value.length >= 3) {
      output = output.split(variable.value).join('••••••••')
    }
  }
  return output
}

export function constructEndpointUrl(
  environment: ApiEnvironment | null,
  endpoint: Pick<ApiEndpoint, 'path' | 'pathParams' | 'queryParams'>,
  options?: { maskSecrets?: boolean; includeQuery?: boolean }
): string {
  const rawBase = environment ? environment.baseUrl.trim() : '{{baseUrl}}'
  const resolvedBase = interpolateTemplate(rawBase, environment, {
    maskSecrets: options?.maskSecrets,
  }).replace(/\/+$/, '')

  let normalizedPath = endpoint.path.trim()
  if (!normalizedPath.startsWith('/')) {
    normalizedPath = `/${normalizedPath}`
  }

  for (const param of endpoint.pathParams) {
    if (param.name && param.example) {
      const resolvedExample = interpolateTemplate(param.example, environment, {
        maskSecrets: options?.maskSecrets,
      })
      normalizedPath = normalizedPath.replace(
        `:${param.name}`,
        encodeURIComponent(resolvedExample)
      )
    }
  }

  const baseAndPath = `${resolvedBase}${normalizedPath}`

  if (!options?.includeQuery) {
    return baseAndPath
  }

  const activeQuery = endpoint.queryParams.filter(
    (param) => param.enabled && param.name.trim()
  )
  if (activeQuery.length === 0) {
    return baseAndPath
  }

  const search = new URLSearchParams()
  for (const param of activeQuery) {
    const resolvedVal = interpolateTemplate(param.example, environment, {
      maskSecrets: options?.maskSecrets,
    })
    search.set(param.name.trim(), resolvedVal)
  }
  const qs = search.toString()
  return qs ? `${baseAndPath}?${qs}` : baseAndPath
}

export function formatAuthLabel(auth: ApiAuthConfig): string {
  switch (auth.type) {
    case 'bearer':
      return 'Bearer Token'
    case 'api_key':
      return 'API Key'
    case 'basic':
      return 'Basic Auth'
    default:
      return 'No Auth'
  }
}

export function createInitialApiData(projectId: string): {
  environments: ApiEnvironment[]
  modules: ApiModule[]
  endpoints: ApiEndpoint[]
} {
  const now = '2026-12-06T10:00:00.000Z'

  const environments: ApiEnvironment[] = [
    {
      id: `${projectId}-env-dev`,
      projectId,
      name: 'Development',
      description: 'Local development Express server and test credentials',
      baseUrl: 'http://localhost:7000/api/v1',
      timeoutMs: 30000,
      defaultHeaders: [
        {
          id: 'dh-1',
          key: 'Content-Type',
          value: 'application/json',
          description: 'Default JSON request payload type',
          enabled: true,
        },
        {
          id: 'dh-2',
          key: 'X-Client-Origin',
          value: '{{frontendUrl}}',
          description: 'Frontend origin identifier',
          enabled: true,
        },
      ],
      auth: {
        type: 'bearer',
        bearerToken: '{{accessToken}}',
      },
      variables: [
        {
          id: 'var-1',
          key: 'frontendUrl',
          value: 'http://localhost:3000',
          description: 'Next.js local app URL',
          isSecret: false,
        },
        {
          id: 'var-2',
          key: 'accessToken',
          value: 'dev_access_token_sample_9f8a7b6c',
          description: 'JWT access token for authenticated requests',
          isSecret: true,
        },
        {
          id: 'var-3',
          key: 'refreshToken',
          value: 'dev_refresh_token_sample_1a2b3c4d',
          description: 'Refresh token used for session rotation',
          isSecret: true,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-env-staging`,
      projectId,
      name: 'Staging',
      description: 'Pre-production QA environment for integration checks',
      baseUrl: 'https://staging-api.awrulab.com/api/v1',
      timeoutMs: 25000,
      defaultHeaders: [
        {
          id: 'dh-s1',
          key: 'Content-Type',
          value: 'application/json',
          description: 'Default JSON request payload type',
          enabled: true,
        },
      ],
      auth: {
        type: 'bearer',
        bearerToken: '{{accessToken}}',
      },
      variables: [
        {
          id: 'var-s1',
          key: 'frontendUrl',
          value: 'https://staging.awrulab.com',
          description: 'Staging frontend URL',
          isSecret: false,
        },
        {
          id: 'var-s2',
          key: 'accessToken',
          value: 'stg_access_token_sample_5d6e7f8a',
          description: 'Staging JWT token',
          isSecret: true,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-env-prod`,
      projectId,
      name: 'Production',
      description: 'Live production cluster (use read-only verification carefully)',
      baseUrl: 'https://api.awrulab.com/api/v1',
      timeoutMs: 15000,
      defaultHeaders: [
        {
          id: 'dh-p1',
          key: 'Content-Type',
          value: 'application/json',
          description: 'Default JSON request payload type',
          enabled: true,
        },
      ],
      auth: {
        type: 'bearer',
        bearerToken: '{{accessToken}}',
      },
      variables: [
        {
          id: 'var-p1',
          key: 'frontendUrl',
          value: 'https://awrulab.com',
          description: 'Production domain',
          isSecret: false,
        },
        {
          id: 'var-p2',
          key: 'accessToken',
          value: 'prod_access_token_redacted_0011',
          description: 'Production bearer token',
          isSecret: true,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
  ]

  const modules: ApiModule[] = [
    {
      id: `${projectId}-mod-auth`,
      projectId,
      name: 'Authentication',
      description: 'Magic-link sign-in, session refresh, and current user identity endpoints.',
      icon: 'shield',
      color: 'blue',
      sortOrder: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-mod-users`,
      projectId,
      name: 'Users',
      description: 'User directory, profile lookup, and workspace role assignments.',
      icon: 'users',
      color: 'emerald',
      sortOrder: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-mod-projects`,
      projectId,
      name: 'Projects',
      description: 'Project lifecycle, summary metrics, and board metadata endpoints.',
      icon: 'folder',
      color: 'violet',
      sortOrder: 2,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-mod-tasks`,
      projectId,
      name: 'Tasks',
      description: 'Kanban task creation, status transitions, and branch metadata.',
      icon: 'check-square',
      color: 'amber',
      sortOrder: 3,
      createdAt: now,
      updatedAt: now,
    },
  ]

  const endpoints: ApiEndpoint[] = [
    {
      id: `${projectId}-ep-login`,
      projectId,
      moduleId: `${projectId}-mod-auth`,
      name: 'Send Magic Link',
      method: 'POST',
      path: '/auth/magic-link',
      description: 'Dispatches a passwordless login link to the user email address.',
      sortOrder: 0,
      headers: [
        {
          id: 'h-1',
          key: 'Content-Type',
          value: 'application/json',
          description: 'JSON payload',
          enabled: true,
        },
      ],
      pathParams: [],
      queryParams: [],
      body: {
        type: 'json',
        description: 'Email address for magic link authentication',
        jsonExample: JSON.stringify(
          {
            email: 'founder@awrulab.com',
            redirectUrl: '{{frontendUrl}}/dashboard',
          },
          null,
          2
        ),
        rawExample: '',
        formFields: [],
      },
      auth: { type: 'none' },
      responses: [
        {
          id: 'res-200',
          statusCode: 200,
          statusText: 'OK',
          description: 'Magic link dispatched to the user inbox',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            {
              success: true,
              statusCode: 200,
              message: 'Verification email sent',
              data: { sent: true, expiresInSeconds: 900 },
            },
            null,
            2
          ),
        },
        {
          id: 'res-400',
          statusCode: 400,
          statusText: 'Bad Request',
          description: 'Invalid email address format',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            {
              success: false,
              statusCode: 400,
              message: 'Valid email is required',
              data: null,
            },
            null,
            2
          ),
        },
      ],
      examples: [
        {
          id: 'ex-1',
          title: 'Admin Login Request',
          description: 'Standard admin workspace sign-in flow',
          requestHeaders: 'Content-Type: application/json',
          requestBody: JSON.stringify({ email: 'admin@awrulab.com' }, null, 2),
          statusCode: 200,
          responseBody: JSON.stringify(
            { success: true, message: 'Verification email sent' },
            null,
            2
          ),
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-ep-me`,
      projectId,
      moduleId: `${projectId}-mod-auth`,
      name: 'Get Current Session',
      method: 'GET',
      path: '/auth/me',
      description: 'Returns the authenticated user profile and active workspace permissions.',
      sortOrder: 1,
      headers: [],
      pathParams: [],
      queryParams: [],
      body: {
        type: 'none',
        description: '',
        jsonExample: '',
        rawExample: '',
        formFields: [],
      },
      auth: { type: 'bearer', bearerToken: '{{accessToken}}' },
      responses: [
        {
          id: 'res-me-200',
          statusCode: 200,
          statusText: 'OK',
          description: 'Authenticated user object',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            {
              success: true,
              statusCode: 200,
              data: {
                id: 'usr_01J9X2',
                email: 'founder@awrulab.com',
                role: 'ADMIN',
              },
            },
            null,
            2
          ),
        },
        {
          id: 'res-me-401',
          statusCode: 401,
          statusText: 'Unauthorized',
          description: 'Missing or expired bearer token',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            { success: false, statusCode: 401, message: 'Unauthorized' },
            null,
            2
          ),
        },
      ],
      examples: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-ep-users-list`,
      projectId,
      moduleId: `${projectId}-mod-users`,
      name: 'List Users',
      method: 'GET',
      path: '/users',
      description: 'Paginated list of workspace members and client accounts.',
      sortOrder: 0,
      headers: [],
      pathParams: [],
      queryParams: [
        {
          id: 'qp-1',
          name: 'page',
          type: 'number',
          required: false,
          description: 'Page number (1-indexed)',
          example: '1',
          enabled: true,
        },
        {
          id: 'qp-2',
          name: 'limit',
          type: 'number',
          required: false,
          description: 'Items per page (max 100)',
          example: '10',
          enabled: true,
        },
        {
          id: 'qp-3',
          name: 'role',
          type: 'string',
          required: false,
          description: 'Filter by ADMIN or CLIENT',
          example: 'CLIENT',
          enabled: false,
        },
      ],
      body: {
        type: 'none',
        description: '',
        jsonExample: '',
        rawExample: '',
        formFields: [],
      },
      auth: { type: 'bearer', bearerToken: '{{accessToken}}' },
      responses: [
        {
          id: 'res-u-200',
          statusCode: 200,
          statusText: 'OK',
          description: 'Paginated user results',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            {
              success: true,
              data: { items: [{ id: 'usr_1', name: 'Sarah Chen', role: 'ADMIN' }], total: 1 },
            },
            null,
            2
          ),
        },
      ],
      examples: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-ep-user-by-id`,
      projectId,
      moduleId: `${projectId}-mod-users`,
      name: 'Get User by ID',
      method: 'GET',
      path: '/users/:userId',
      description: 'Fetch detailed profile information for a single user.',
      sortOrder: 1,
      headers: [],
      pathParams: [
        {
          id: 'pp-1',
          name: 'userId',
          type: 'string',
          required: true,
          description: 'Unique user identifier',
          example: 'usr_01J9X2',
          enabled: true,
        },
      ],
      queryParams: [],
      body: {
        type: 'none',
        description: '',
        jsonExample: '',
        rawExample: '',
        formFields: [],
      },
      auth: { type: 'bearer', bearerToken: '{{accessToken}}' },
      responses: [
        {
          id: 'res-u1-200',
          statusCode: 200,
          statusText: 'OK',
          description: 'User record found',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            { success: true, data: { id: 'usr_01J9X2', name: 'Sarah Chen' } },
            null,
            2
          ),
        },
        {
          id: 'res-u1-404',
          statusCode: 404,
          statusText: 'Not Found',
          description: 'User ID does not exist',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            { success: false, statusCode: 404, message: 'User not found' },
            null,
            2
          ),
        },
      ],
      examples: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-ep-proj-get`,
      projectId,
      moduleId: `${projectId}-mod-projects`,
      name: 'Get Project Summary',
      method: 'GET',
      path: '/project/:projectId',
      description: 'Retrieves full project details, task breakdown, and activity timeline.',
      sortOrder: 0,
      headers: [],
      pathParams: [
        {
          id: 'pp-proj-1',
          name: 'projectId',
          type: 'string',
          required: true,
          description: 'Target project UUID',
          example: projectId,
          enabled: true,
        },
      ],
      queryParams: [],
      body: {
        type: 'none',
        description: '',
        jsonExample: '',
        rawExample: '',
        formFields: [],
      },
      auth: { type: 'bearer', bearerToken: '{{accessToken}}' },
      responses: [
        {
          id: 'res-p-200',
          statusCode: 200,
          statusText: 'OK',
          description: 'Project and summary object',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            {
              success: true,
              data: {
                project: { id: projectId, name: 'AwruLab Platform', status: 'active' },
                summary: { statistics: { totalTasks: 12, completedTasks: 8 } },
              },
            },
            null,
            2
          ),
        },
      ],
      examples: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `${projectId}-ep-task-status`,
      projectId,
      moduleId: `${projectId}-mod-tasks`,
      name: 'Update Task Status',
      method: 'PUT',
      path: '/project/task/:taskId/status',
      description: 'Moves a Kanban task card between board columns.',
      sortOrder: 0,
      headers: [],
      pathParams: [
        {
          id: 'pp-t1',
          name: 'taskId',
          type: 'string',
          required: true,
          description: 'Task identifier',
          example: 'tsk_402',
          enabled: true,
        },
      ],
      queryParams: [],
      body: {
        type: 'json',
        description: 'Target column status',
        jsonExample: JSON.stringify({ status: 'in_review' }, null, 2),
        rawExample: '',
        formFields: [],
      },
      auth: { type: 'bearer', bearerToken: '{{accessToken}}' },
      responses: [
        {
          id: 'res-t-200',
          statusCode: 200,
          statusText: 'OK',
          description: 'Task status updated',
          contentType: 'application/json',
          exampleJson: JSON.stringify(
            { success: true, message: 'Task status updated successfully' },
            null,
            2
          ),
        },
      ],
      examples: [],
      createdAt: now,
      updatedAt: now,
    },
  ]

  return { environments, modules, endpoints }
}
