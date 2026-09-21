import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WorkspaceStore {
    storeCurrentWorkspace: "awrulab" | "careeros";
    setStoreCurrentWorkspace: (workspace: "awrulab" | "careeros") => void;
}

export const useWorkspaceStore = create<WorkspaceStore>()(
    persist(
        (set) => ({
            storeCurrentWorkspace: "awrulab",

            setStoreCurrentWorkspace: (workspace) =>
                set({ storeCurrentWorkspace: workspace }),
        }),
        {
            name: "workspace-storage",
        }
    )
);