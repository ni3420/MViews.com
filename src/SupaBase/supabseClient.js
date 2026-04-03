import {createClient} from "@supabase/supabase-js"
import { confi } from "../confi/confi"
export const SupaBase=createClient(confi.Base_URl,confi.Public_key)