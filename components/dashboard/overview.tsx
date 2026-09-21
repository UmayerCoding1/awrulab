'use client'
import AwrulabOverview from '@/components/dashboard/awrulab-overview'
import { useWorkspaceStore } from '@/store/Workspace.store';
import React from 'react';
import { CareerosOverview } from './careeros-overview';

export default function Overview() {
    const { storeCurrentWorkspace } = useWorkspaceStore();
    return (
        <>
            {storeCurrentWorkspace === 'careeros' ? <CareerosOverview /> : <AwrulabOverview />}
        </>
    )
}