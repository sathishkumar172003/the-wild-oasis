import { createClient } from '@supabase/supabase-js'
export const supabaseUrl = 'https://orrhlcteoqeaymepsgiw.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ycmhsY3Rlb3FlYXltZXBzZ2l3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQxOTY2NzMsImV4cCI6MjA1OTc3MjY3M30.4Ptv6BsRSS1Yj9aw13YTQC4WdWatCNKtnuJEYhDcZa8"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;