const { createClient } = require('@supabase/supabase-js');
const { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } = require('./env');

let supabase = null;
let supabaseAdmin = null;

if (SUPABASE_URL && (SUPABASE_ANON_KEY || SUPABASE_SERVICE_ROLE_KEY)) {
  try {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY || SUPABASE_SERVICE_ROLE_KEY);
    if (SUPABASE_SERVICE_ROLE_KEY) {
      supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    }
    console.log('🌲 Supabase client initialized successfully.');
  } catch (error) {
    console.warn('⚠️ Could not connect to Supabase. Running in offline/mock mode:', error.message);
  }
} else {
  console.log('ℹ️ No SUPABASE_URL / KEYS provided. Backend running with robust seed data store.');
}

module.exports = {
  supabase,
  supabaseAdmin,
  isLiveSupabase: Boolean(supabase),
};
