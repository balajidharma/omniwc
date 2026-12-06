declare module 'next/navigation' {
  export function usePathname(): string;
  export function useSearchParams(): URLSearchParams | null;
}

export {};
