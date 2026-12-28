
import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://evuujuofahbolspbuzza.supabase.co';

const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2dXVqdW9mYWhib2xzcGJ1enphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0MTIxODcsImV4cCI6MjExMzk4ODE4N30.MZdsOdKSsRbP3OLl_GoJwtTg38EZXjD4YuyewdB6YAA';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
