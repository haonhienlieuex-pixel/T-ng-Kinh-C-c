import React, { createContext, useContext, useEffect, useState } from 'react';

export interface StudyNote {
  id: string;
  targetType: 'lesson' | 'formula' | 'general';
  targetId?: string;
  title: string;
  content: string;
  updatedAt: string;
}

interface StudySpaceState {
  savedLessonIds: string[];
  savedFormulaIds: string[];
  completedLessonIds: string[];
  recentLessonIds: string[];
  notes: StudyNote[];
}

interface StudySpaceContextValue extends StudySpaceState {
  toggleSaveLesson: (lessonId: string) => void;
  toggleSaveFormula: (formulaId: string) => void;
  toggleCompleteLesson: (lessonId: string) => void;
  recordRecentLesson: (lessonId: string) => void;
  saveNote: (note: Omit<StudyNote, 'id' | 'updatedAt'>) => void;
  deleteNote: (noteId: string) => void;
  isLessonSaved: (lessonId: string) => boolean;
  isFormulaSaved: (formulaId: string) => boolean;
  isLessonCompleted: (lessonId: string) => boolean;
}

const STORAGE_KEY = 'tkc_study_space_v1';

const DEFAULT_STATE: StudySpaceState = {
  savedLessonIds: [],
  savedFormulaIds: [],
  completedLessonIds: [],
  recentLessonIds: [],
  notes: [],
};

const StudySpaceContext = createContext<StudySpaceContextValue | undefined>(undefined);

export const StudySpaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudySpaceState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StudySpaceState>;
        return {
          savedLessonIds: Array.isArray(parsed.savedLessonIds) ? parsed.savedLessonIds : [],
          savedFormulaIds: Array.isArray(parsed.savedFormulaIds) ? parsed.savedFormulaIds : [],
          completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
          recentLessonIds: Array.isArray(parsed.recentLessonIds) ? parsed.recentLessonIds : [],
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const toggleId = (list: string[], id: string) =>
    list.includes(id) ? list.filter((item) => item !== id) : [id, ...list];

  const toggleSaveLesson = (lessonId: string) => {
    setState((prev) => ({
      ...prev,
      savedLessonIds: toggleId(prev.savedLessonIds, lessonId),
    }));
  };

  const toggleSaveFormula = (formulaId: string) => {
    setState((prev) => ({
      ...prev,
      savedFormulaIds: toggleId(prev.savedFormulaIds, formulaId),
    }));
  };

  const toggleCompleteLesson = (lessonId: string) => {
    setState((prev) => ({
      ...prev,
      completedLessonIds: toggleId(prev.completedLessonIds, lessonId),
    }));
  };

  const recordRecentLesson = (lessonId: string) => {
    setState((prev) => {
      const filtered = prev.recentLessonIds.filter((id) => id !== lessonId);
      return {
        ...prev,
        recentLessonIds: [lessonId, ...filtered].slice(0, 8),
      };
    });
  };

  const saveNote = (note: Omit<StudyNote, 'id' | 'updatedAt'>) => {
    const newNote: StudyNote = {
      ...note,
      id: `note-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      notes: [newNote, ...prev.notes],
    }));
  };

  const deleteNote = (noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  };

  return (
    <StudySpaceContext.Provider
      value={{
        ...state,
        toggleSaveLesson,
        toggleSaveFormula,
        toggleCompleteLesson,
        recordRecentLesson,
        saveNote,
        deleteNote,
        isLessonSaved: (id) => state.savedLessonIds.includes(id),
        isFormulaSaved: (id) => state.savedFormulaIds.includes(id),
        isLessonCompleted: (id) => state.completedLessonIds.includes(id),
      }}
    >
      {children}
    </StudySpaceContext.Provider>
  );
};

export function useStudySpace(): StudySpaceContextValue {
  const ctx = useContext(StudySpaceContext);
  if (!ctx) {
    throw new Error('useStudySpace must be used within StudySpaceProvider');
  }
  return ctx;
}
