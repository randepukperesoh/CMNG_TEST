"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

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

type OrganisationEditorStoreState = {
  drafts: OrganisationEditorDraft[];
  saveDraft: (args: SaveOrganisationDraftArgs) => OrganisationEditorDraft;
};

const LOCAL_DRAFTS_STORAGE_KEY = "front-test:organisation-editor-drafts";

export const useOrganisationEditorStore = create<OrganisationEditorStoreState>()(
  persist(
    (set, get) => ({
      drafts: [],
      saveDraft: ({ mode, organisation, references, values }) => {
        const draft: OrganisationEditorDraft = {
          id: organisation?.id ?? getNextLocalOrganisationId(get().drafts),
          mode,
          references,
          source: organisation,
          updatedAt: Date.now(),
          values,
        };

        set((state) => ({
          drafts: upsertDraft(state.drafts, draft),
        }));

        return draft;
      },
    }),
    {
      merge: (persistedState, currentState) => ({
        ...currentState,
        drafts: getStoredDrafts(persistedState),
      }),
      name: LOCAL_DRAFTS_STORAGE_KEY,
      partialize: (state) => ({
        drafts: state.drafts,
      }),
      storage: createJSONStorage(() => window.localStorage),
    },
  ),
);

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

function getStoredDrafts(persistedState: unknown): OrganisationEditorDraft[] {
  if (!persistedState || typeof persistedState !== "object") {
    return [];
  }

  const { drafts } = persistedState as {
    drafts?: unknown;
  };

  if (!Array.isArray(drafts)) {
    return [];
  }

  return drafts.flatMap((draft) => {
    const result = organisationEditorDraftSchema.safeParse(draft);

    return result.success ? [result.data] : [];
  });
}
