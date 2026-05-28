"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Organisation } from "@/entities/organisation/model/types";

import type { SelectedOrganisationEditorReferences } from "./options";
import { organisationEditorDraftSchema, type OrganisationEditorFormValues } from "./schema";

export type OrganisationEditorDraft = {
  id: number;
  mode: "create" | "edit";
  references: SelectedOrganisationEditorReferences;
  source?: Organisation | undefined;
  updatedAt: number;
  values: OrganisationEditorFormValues;
};

type SaveOrganisationDraftArgs = {
  mode: "create" | "edit";
  organisation?: Organisation | undefined;
  references: SelectedOrganisationEditorReferences;
  values: OrganisationEditorFormValues;
};

type OrganisationEditorStore = {
  drafts: OrganisationEditorDraft[];
  saveDraft: (args: SaveOrganisationDraftArgs) => OrganisationEditorDraft;
};

const LOCAL_DRAFTS_STORAGE_KEY = "front-test:organisation-editor-drafts";

const OrganisationEditorStoreContext = createContext<OrganisationEditorStore | null>(null);

export function OrganisationEditorProvider({ children }: { children: ReactNode }) {
  const [drafts, setDrafts] = useState<OrganisationEditorDraft[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDrafts(readStoredDrafts());
      setIsHydrated(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      window.localStorage.setItem(LOCAL_DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    }
  }, [drafts, isHydrated]);

  const saveDraft = useCallback(
    ({ mode, organisation, references, values }: SaveOrganisationDraftArgs) => {
      const draft: OrganisationEditorDraft = {
        id: organisation?.id ?? getNextLocalOrganisationId(drafts),
        mode,
        references,
        source: organisation,
        updatedAt: Date.now(),
        values,
      };

      setDrafts((currentDrafts) => upsertDraft(currentDrafts, draft));

      return draft;
    },
    [drafts],
  );

  const value = useMemo(
    () => ({
      drafts,
      saveDraft,
    }),
    [drafts, saveDraft],
  );

  return (
    <OrganisationEditorStoreContext.Provider value={value}>
      {children}
    </OrganisationEditorStoreContext.Provider>
  );
}

export function useOrganisationEditorStore() {
  const store = useContext(OrganisationEditorStoreContext);

  if (!store) {
    throw new Error("useOrganisationEditorStore must be used inside OrganisationEditorProvider");
  }

  return store;
}

export function isLocalOrganisationId(organisationId: number) {
  return organisationId < 0;
}

function upsertDraft(
  drafts: OrganisationEditorDraft[],
  nextDraft: OrganisationEditorDraft,
): OrganisationEditorDraft[] {
  const hasDraft = drafts.some((draft) => draft.id === nextDraft.id);

  if (!hasDraft) {
    return [nextDraft, ...drafts];
  }

  return drafts.map((draft) => (draft.id === nextDraft.id ? nextDraft : draft));
}

function getNextLocalOrganisationId(drafts: OrganisationEditorDraft[]) {
  const minId = drafts.reduce((currentMinId, draft) => Math.min(currentMinId, draft.id), 0);

  return minId - 1;
}

function readStoredDrafts(): OrganisationEditorDraft[] {
  try {
    const rawDrafts = window.localStorage.getItem(LOCAL_DRAFTS_STORAGE_KEY);
    const drafts = rawDrafts ? JSON.parse(rawDrafts) : [];

    return Array.isArray(drafts)
      ? drafts.flatMap((draft) => {
          const result = organisationEditorDraftSchema.safeParse(draft);

          return result.success ? [result.data] : [];
        })
      : [];
  } catch {
    return [];
  }
}
