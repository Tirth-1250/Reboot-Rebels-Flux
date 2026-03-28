import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabase.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Auto-sync function from the old main.js
  const handleAuthState = async (sessionUser) => {
    if (sessionUser) {
      try {
        let { data: userDoc, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', sessionUser.id)
          .single();

        // Auto-create public profile if missing
        if (error && error.code === 'PGRST116') {
          const newProfile = {
            id: sessionUser.id,
            email: sessionUser.email,
            full_name: sessionUser.user_metadata?.full_name || sessionUser.user_metadata?.name || '',
            role: 'user',
            profile_completed: false
          };
          const { data: insertedDoc } = await supabase
            .from('users')
            .insert(newProfile)
            .select()
            .single();
            
          if (insertedDoc) userDoc = insertedDoc;
        }

        if (userDoc) {
          setUser({ ...sessionUser, ...userDoc });
        } else {
          setUser({ ...sessionUser, role: 'user', profile_completed: false });
        }
      } catch (err) {
        console.error("Auth sync error:", err);
        setUser(sessionUser);
      }
    } else {
      setUser(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleAuthState(session?.user || null);
    });

    // 2. Listen for changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      // Handle password recovery clicks from email
      if (event === 'PASSWORD_RECOVERY') {
        window.location.href = '/update-password';
      }
      setLoading(true);
      handleAuthState(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};
