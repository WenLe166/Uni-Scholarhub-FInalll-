import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hqzihsuwfnpjkxpjnhiq.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhxemloc3V3Zm5wamt4cGpuaGlxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTM3NDksImV4cCI6MjA5NjQ4OTc0OX0.G21Epf7gE6_fJ4nrJkgOuBnaPOeH7K0B2G9DSIjldM0'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function clearDB() {
  console.log("Attempting to delete all materials...");
  const { data, error } = await supabase
    .from('materials')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete everything
    
  if (error) {
    console.error("Error deleting:", error);
  } else {
    console.log("Successfully deleted materials from the database.");
  }
}

clearDB();
