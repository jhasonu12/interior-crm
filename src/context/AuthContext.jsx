import AuthProvider, { useAuth as useAuthInternal } from '../auth/AuthProvider';

// Re-export for compatibility with code expecting `context/AuthContext` path
export function useAuth() {
  return useAuthInternal();
}

export default AuthProvider;
