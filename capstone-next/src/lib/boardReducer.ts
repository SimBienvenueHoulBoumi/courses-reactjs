export type Task = { id: number; title: string; done: boolean };
export type Filter = "all" | "todo" | "done";
export type BoardState = { tasks: Task[]; filter: Filter };

export type BoardAction =
  | { type: "loaded"; tasks: Task[] }
  | { type: "added"; task: Task }
  | { type: "toggled"; id: number }
  | { type: "filterChanged"; filter: Filter };

export const initialBoardState: BoardState = { tasks: [], filter: "all" };

/**
 * Reducer : fonction pure (état + action → nouvel état), sans effet de bord.
 * C'est pour ça qu'on peut la tester sans React, sans navigateur, sans réseau.
 * Règle : ne jamais modifier `state` ; renvoyer un objet nouveau.
 */
export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "loaded":
      return { ...state, tasks: action.tasks };
    case "added":
      return { ...state, tasks: [...state.tasks, action.task] };
    case "toggled":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),
      };
    case "filterChanged":
      return { ...state, filter: action.filter };
    default: {
      // Si on ajoute une action sans la gérer ici, TypeScript signale l'oubli.
      const unreachable: never = action;
      return unreachable;
    }
  }
}
