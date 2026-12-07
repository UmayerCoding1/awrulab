import { TaskDetailsPage } from '@/components/dashboard/project/details/board/task-details-page'

export default async function page({
  params,
}: {
  params: Promise<{ id: string; taskId: string }>
}) {
  const { id, taskId } = await params

  if (!id || !taskId) {
    return <div>Task not found</div>
  }

  return <TaskDetailsPage projectId={id} taskId={taskId} />
}
