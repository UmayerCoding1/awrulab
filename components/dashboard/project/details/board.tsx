'use client'

import React from 'react'
import { ITask } from '@/store/project.store'
import { Board as ProjectBoard } from './board/board'

const Board = ({ tasks }: { tasks: ITask[] }) => {
  return <ProjectBoard tasks={tasks} />
}

export default Board
