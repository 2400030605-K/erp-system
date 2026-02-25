import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  ADMINISTRATOR: 'administrator',
};

const DEMO_USERS = [
  { id: 1, name: 'Dr. Sarah Chen', email: 'admin@edu.com', password: 'admin123', role: ROLES.ADMIN, avatar: 'SC', avatarColor: '#4f8ef7' },
  { id: 2, name: 'Prof. James Wilson', email: 'teacher@edu.com', password: 'teacher123', role: ROLES.TEACHER, avatar: 'JW', avatarColor: '#7c3aed' },
  { id: 3, name: 'Alex Thompson', email: 'student@edu.com', password: 'student123', role: ROLES.STUDENT, avatar: 'AT', avatarColor: '#10b981' },
  { id: 4, name: 'Maria Rodriguez', email: 'mgr@edu.com', password: 'mgr123', role: ROLES.ADMINISTRATOR, avatar: 'MR', avatarColor: '#f59e0b' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      return { success: true, user: found };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);