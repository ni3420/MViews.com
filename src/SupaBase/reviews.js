import {createClient} from "@supabase/supabase-js"
import {confi} from "../confi/confi.js"

class reviews{
    SupaBase
    constructor()
    {
        this.SupaBase=createClient(confi.Base_URl,confi.Public_key)
    }
    async CreateReview(info)
    {
        try {
            return await this.SupaBase.from('review').insert(info)
        } catch (err) {
            console.log("CreateReview error",err)
            
        }
    }

}

const reviewservice=new reviews()
export default reviewservice