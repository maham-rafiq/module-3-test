import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://ywxyeeydjicykacxhakq.supabase.co";
const supabaseKey = "sb_publishable_ua2MDGjUYLtVzjNtF5AbQA_DjonW8L1";

export const supabase = createClient(supabaseUrl, supabaseKey);