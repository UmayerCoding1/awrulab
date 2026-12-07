'use client'

import React, { useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import {
  AlertTriangle,
  Globe,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  useCreateEndpoint,
  useCreateEnvironment,
  useCreateModule,
  useDeleteEndpoint,
  useDeleteEnvironment,
  useDeleteModule,
  useDuplicateEndpoint,
  useDuplicateEnvironment,
  useDuplicateModule,
  useProjectEndpoints,
  useProjectEnvironments,
  useProjectModules,
  useReorderEndpoints,
  useReorderModules,
  useUpdateEndpoint,
  useUpdateEnvironment,
  useUpdateModule,
} from '@/hooks/useProjectApi'
import { ApiHeader } from './api-header'
import { EnvironmentDialog } from './environment-dialog'
import { ModuleGrid } from './module-grid'
import { ModuleDialog } from './module-dialog'
import { ModuleWorkspace } from './module-workspace'
import { EndpointDialog } from './endpoint-dialog'
import type {
  ApiEndpoint,
  ApiEnvironment,
  ApiModule,
} from '@/types/project-api'

interface ApiProps {
  projectId?: string
}

type DeleteTarget =
  | { kind: 'environment'; item: ApiEnvironment }
  | { kind: 'module'; item: ApiModule }
  | { kind: 'endpoint'; item: ApiEndpoint }

const EMPTY_ENVIRONMENTS: ApiEnvironment[] = []
const EMPTY_MODULES: ApiModule[] = []
const EMPTY_ENDPOINTS: ApiEndpoint[] = []

export function Api({ projectId: propProjectId }: ApiProps) {
  const params = useParams()
  const projectId = propProjectId || (params?.id as string) || 'default-project'

  const [activeEnvironmentId, setActiveEnvironmentId] = useState<string | null>(
    null
  )
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null)
  const [selectedEndpointId, setSelectedEndpointId] = useState<string | null>(
    null
  )
  const [moduleSearch, setModuleSearch] = useState('')
  const [endpointSearch, setEndpointSearch] = useState('')

  const [envDialogOpen, setEnvDialogOpen] = useState(false)
  const [editingEnv, setEditingEnv] = useState<ApiEnvironment | null>(null)

  const [moduleDialogOpen, setModuleDialogOpen] = useState(false)
  const [editingModule, setEditingModule] = useState<ApiModule | null>(null)

  const [endpointDialogOpen, setEndpointDialogOpen] = useState(false)
  const [editingEndpoint, setEditingEndpoint] = useState<ApiEndpoint | null>(
    null
  )

  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null)

  const environmentsQuery = useProjectEnvironments(projectId)
  const modulesQuery = useProjectModules(projectId)
  const endpointsQuery = useProjectEndpoints(projectId)

  const createEnv = useCreateEnvironment(projectId)
  const updateEnv = useUpdateEnvironment(projectId)
  const duplicateEnv = useDuplicateEnvironment(projectId)
  const deleteEnv = useDeleteEnvironment(projectId)

  const createModule = useCreateModule(projectId)
  const updateModule = useUpdateModule(projectId)
  const duplicateModule = useDuplicateModule(projectId)
  const reorderModules = useReorderModules(projectId)
  const deleteModule = useDeleteModule(projectId)

  const createEndpoint = useCreateEndpoint(projectId)
  const updateEndpoint = useUpdateEndpoint(projectId)
  const duplicateEndpoint = useDuplicateEndpoint(projectId)
  const reorderEndpoints = useReorderEndpoints(projectId)
  const deleteEndpoint = useDeleteEndpoint(projectId)

  const environments = environmentsQuery.data ?? EMPTY_ENVIRONMENTS
  const modules = modulesQuery.data ?? EMPTY_MODULES
  const endpoints = endpointsQuery.data ?? EMPTY_ENDPOINTS

  const activeEnvironment = useMemo(() => {
    if (environments.length === 0) return null
    return (
      environments.find((env) => env.id === activeEnvironmentId) ??
      environments[0]
    )
  }, [environments, activeEnvironmentId])

  const selectedModule = useMemo(
    () => modules.find((mod) => mod.id === selectedModuleId) ?? null,
    [modules, selectedModuleId]
  )

  const moduleEndpoints = useMemo(() => {
    if (!selectedModule) return EMPTY_ENDPOINTS
    return endpoints.filter((ep) => ep.moduleId === selectedModule.id)
  }, [endpoints, selectedModule])

  const selectedEndpoint = useMemo(() => {
    if (!selectedModule || moduleEndpoints.length === 0) return null
    return (
      moduleEndpoints.find((ep) => ep.id === selectedEndpointId) ??
      moduleEndpoints[0]
    )
  }, [moduleEndpoints, selectedEndpointId, selectedModule])

  const handleReorderModule = (moduleId: string, direction: 'up' | 'down') => {
    const idx = modules.findIndex((m) => m.id === moduleId)
    if (idx === -1) return
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1
    if (targetIdx < 0 || targetIdx >= modules.length) return
    const nextOrder = modules.map((m) => m.id)
    const [moved] = nextOrder.splice(idx, 1)
    nextOrder.splice(targetIdx, 0, moved)
    reorderModules.mutate(nextOrder)
  }

  const handleReorderEndpoint = (
    endpointId: string,
    direction: 'up' | 'down'
  ) => {
    const idx = moduleEndpoints.findIndex((ep) => ep.id === endpointId)
    if (idx === -1) return
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1
    if (targetIdx < 0 || targetIdx >= moduleEndpoints.length) return
    const nextOrder = moduleEndpoints.map((ep) => ep.id)
    const [moved] = nextOrder.splice(idx, 1)
    nextOrder.splice(targetIdx, 0, moved)
    reorderEndpoints.mutate(nextOrder)
  }

  const isLoading =
    environmentsQuery.isLoading ||
    modulesQuery.isLoading ||
    endpointsQuery.isLoading

  const isError =
    environmentsQuery.isError ||
    modulesQuery.isError ||
    endpointsQuery.isError

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <ApiHeader
        environments={environments}
        activeEnvironment={activeEnvironment}
        selectedModule={selectedModule}
        selectedEndpoint={selectedEndpoint}
        onBackToModules={() => {
          setSelectedModuleId(null)
          setSelectedEndpointId(null)
          setEndpointSearch('')
        }}
        onSelectEnvironment={setActiveEnvironmentId}
        onCreateEnvironment={() => {
          setEditingEnv(null)
          setEnvDialogOpen(true)
        }}
        onEditEnvironment={(env) => {
          setEditingEnv(env)
          setEnvDialogOpen(true)
        }}
        onDuplicateEnvironment={(env) => {
          duplicateEnv.mutate(env.id, {
            onSuccess: (created) => setActiveEnvironmentId(created.id),
          })
        }}
        onDeleteEnvironment={(env) =>
          setDeleteTarget({ kind: 'environment', item: env })
        }
        onCreateModule={() => {
          setEditingModule(null)
          setModuleDialogOpen(true)
        }}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 space-y-3 animate-pulse"
            >
              <div className="h-9 w-9 rounded-lg bg-neutral-200/70 dark:bg-neutral-800" />
              <div className="h-4 w-2/3 rounded bg-neutral-200/70 dark:bg-neutral-800" />
              <div className="h-3 w-full rounded bg-neutral-100 dark:bg-neutral-800" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <Card className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
          <CardContent className="flex flex-col items-center justify-center text-center py-14 px-4">
            <div className="w-11 h-11 rounded-full bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center mb-3 ring-1 ring-rose-200/70 dark:ring-rose-800/60">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Unable to load API workspace
            </h3>
            <p className="mt-1 text-xs text-muted-foreground max-w-72">
              An error occurred while fetching environments, modules, and endpoints.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                environmentsQuery.refetch()
                modulesQuery.refetch()
                endpointsQuery.refetch()
              }}
              className="mt-4 cursor-pointer"
            >
              <RefreshCw className="size-3.5" />
              <span>Retry</span>
            </Button>
          </CardContent>
        </Card>
      ) : environments.length === 0 ? (
        <Card className="border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-xs gap-0 py-0">
          <CardContent className="flex flex-col items-center justify-center text-center py-16 px-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-3 ring-1 ring-blue-200/70 dark:ring-blue-800/60">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Configure your first environment
            </h3>
            <p className="mt-1 text-xs text-muted-foreground max-w-sm">
              Set a Base URL, default headers, and environment variables before organizing your API modules and endpoints.
            </p>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setEditingEnv(null)
                setEnvDialogOpen(true)
              }}
              className="mt-4 cursor-pointer"
            >
              <Plus className="size-3.5" />
              <span>Create Environment</span>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <AnimatePresence mode="wait">
          {selectedModule ? (
            <motion.div
              key={`workspace-${selectedModule.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <ModuleWorkspace
                module={selectedModule}
                endpoints={moduleEndpoints}
                selectedEndpoint={selectedEndpoint}
                environments={environments}
                activeEnvironment={activeEnvironment}
                endpointSearch={endpointSearch}
                onEndpointSearchChange={setEndpointSearch}
                onSelectEnvironment={setActiveEnvironmentId}
                onSelectEndpoint={(ep) => setSelectedEndpointId(ep.id)}
                onAddEndpoint={() => {
                  setEditingEndpoint(null)
                  setEndpointDialogOpen(true)
                }}
                onEditEndpoint={(ep) => {
                  setEditingEndpoint(ep)
                  setEndpointDialogOpen(true)
                }}
                onDuplicateEndpoint={(ep) =>
                  duplicateEndpoint.mutate(ep.id, {
                    onSuccess: (created) => setSelectedEndpointId(created.id),
                  })
                }
                onDeleteEndpoint={(ep) =>
                  setDeleteTarget({ kind: 'endpoint', item: ep })
                }
                onReorderEndpoint={handleReorderEndpoint}
                onUpdateEndpoint={(patch) => {
                  if (!selectedEndpoint) return
                  updateEndpoint.mutate({
                    id: selectedEndpoint.id,
                    ...patch,
                  })
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="module-grid"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <ModuleGrid
                modules={modules}
                endpoints={endpoints}
                searchQuery={moduleSearch}
                onSearchChange={setModuleSearch}
                onSelectModule={(mod) => {
                  setSelectedModuleId(mod.id)
                  const firstEp = endpoints.find((ep) => ep.moduleId === mod.id)
                  setSelectedEndpointId(firstEp?.id ?? null)
                }}
                onCreateModule={() => {
                  setEditingModule(null)
                  setModuleDialogOpen(true)
                }}
                onEditModule={(mod) => {
                  setEditingModule(mod)
                  setModuleDialogOpen(true)
                }}
                onDuplicateModule={(mod) => duplicateModule.mutate(mod.id)}
                onDeleteModule={(mod) =>
                  setDeleteTarget({ kind: 'module', item: mod })
                }
                onReorderModule={handleReorderModule}
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {envDialogOpen && (
        <EnvironmentDialog
          key={editingEnv?.id ?? 'new-env'}
          open={envDialogOpen}
          onOpenChange={(open) => {
            setEnvDialogOpen(open)
            if (!open) setEditingEnv(null)
          }}
          initialEnvironment={editingEnv}
          isSubmitting={createEnv.isPending || updateEnv.isPending}
          onSubmit={async (data) => {
            if (editingEnv) {
              await updateEnv.mutateAsync({ id: editingEnv.id, ...data })
            } else {
              const created = await createEnv.mutateAsync(data)
              setActiveEnvironmentId(created.id)
            }
          }}
        />
      )}

      {moduleDialogOpen && (
        <ModuleDialog
          key={editingModule?.id ?? 'new-module'}
          open={moduleDialogOpen}
          onOpenChange={(open) => {
            setModuleDialogOpen(open)
            if (!open) setEditingModule(null)
          }}
          initialModule={editingModule}
          isSubmitting={createModule.isPending || updateModule.isPending}
          onSubmit={async (data) => {
            if (editingModule) {
              await updateModule.mutateAsync({ id: editingModule.id, ...data })
            } else {
              await createModule.mutateAsync(data)
            }
          }}
        />
      )}

      {endpointDialogOpen && selectedModule && (
        <EndpointDialog
          key={editingEndpoint?.id ?? 'new-endpoint'}
          open={endpointDialogOpen}
          onOpenChange={(open) => {
            setEndpointDialogOpen(open)
            if (!open) setEditingEndpoint(null)
          }}
          activeEnvironment={activeEnvironment}
          initialEndpoint={editingEndpoint}
          isSubmitting={createEndpoint.isPending || updateEndpoint.isPending}
          onSubmit={async (data) => {
            if (editingEndpoint) {
              await updateEndpoint.mutateAsync({
                id: editingEndpoint.id,
                ...data,
              })
            } else {
              const created = await createEndpoint.mutateAsync({
                moduleId: selectedModule.id,
                ...data,
              })
              setSelectedEndpointId(created.id)
            }
          }}
        />
      )}

      {deleteTarget && (
        <Dialog
          open={Boolean(deleteTarget)}
          onOpenChange={(open) => {
            if (!open) setDeleteTarget(null)
          }}
        >
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base text-destructive">
                <Trash2 className="size-4" />
                <span>
                  Delete{' '}
                  {deleteTarget.kind === 'environment'
                    ? 'Environment'
                    : deleteTarget.kind === 'module'
                      ? 'Module'
                      : 'Endpoint'}
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs leading-relaxed">
                Are you sure you want to delete{' '}
                <span className="font-medium text-foreground">
                  {deleteTarget.item.name}
                </span>
                ?{' '}
                {deleteTarget.kind === 'module'
                  ? 'All endpoints inside this module will also be removed.'
                  : 'This action cannot be undone.'}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setDeleteTarget(null)}
                className="cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                disabled={
                  deleteEnv.isPending ||
                  deleteModule.isPending ||
                  deleteEndpoint.isPending
                }
                onClick={async () => {
                  if (deleteTarget.kind === 'environment') {
                    await deleteEnv.mutateAsync(deleteTarget.item.id)
                    if (activeEnvironmentId === deleteTarget.item.id) {
                      setActiveEnvironmentId(null)
                    }
                  } else if (deleteTarget.kind === 'module') {
                    await deleteModule.mutateAsync(deleteTarget.item.id)
                    if (selectedModuleId === deleteTarget.item.id) {
                      setSelectedModuleId(null)
                      setSelectedEndpointId(null)
                    }
                  } else {
                    await deleteEndpoint.mutateAsync(deleteTarget.item.id)
                    if (selectedEndpointId === deleteTarget.item.id) {
                      setSelectedEndpointId(null)
                    }
                  }
                  setDeleteTarget(null)
                }}
                className="cursor-pointer"
              >
                {(deleteEnv.isPending ||
                  deleteModule.isPending ||
                  deleteEndpoint.isPending) && (
                  <Loader2 className="size-3.5 animate-spin" />
                )}
                <span>Delete</span>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

export default Api
