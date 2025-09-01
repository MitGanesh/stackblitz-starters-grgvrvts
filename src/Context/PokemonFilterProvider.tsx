'use client';

import { useSearchParams } from 'next/navigation';
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from 'react';

type PokemonFilterContextType = {
  nameFilter: string;
  typeFilter: string;
  setNameFilter: Dispatch<SetStateAction<string>>;
  setTypeFilter: Dispatch<SetStateAction<string>>;
};

const PokemonFilterContext = createContext<PokemonFilterContextType>({
  nameFilter: '',
  typeFilter: '',
  setNameFilter: () => {},
  setTypeFilter: () => {},
});

export function usePokemonFilter() {
  const context = useContext(PokemonFilterContext);
  if (context === undefined) {
    throw new Error(
      'usePokemonFilter must be used within a PokemonFilterProvider'
    );
  }
  return context;
}

export default function PokemonFilterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const params = useSearchParams();
  const initialType = params?.get('type') || '';
  const initialName = params?.get('name') || '';

  const [nameFilter, setNameFilter] = useState(initialName);
  const [typeFilter, setTypeFilter] = useState(initialType);

  return (
    <PokemonFilterContext.Provider
      value={{ nameFilter, typeFilter, setNameFilter, setTypeFilter }}
    >
      {children}
    </PokemonFilterContext.Provider>
  );
}
