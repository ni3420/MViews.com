import {SupaBase} from "./supabseClient"


class watchlist{
    SupaBase;
    constructor()
    {
        this.SupaBase=SupaBase
    }

    async CreateWatchlist(info,user_id){
        try {
            return await this.SupaBase.from('watchlist').insert({movie_id:info.id,title:info.title,poster_path:info.poster_path,user_id:user_id})
            
        
        } catch (err) {
            console.log("createWatchlist error",err)
            
        }
    }


      async DeleteWatchlist(id){
        try {
            return await this.SupaBase.from('watchlist').delete().eq('movie_id',id)
        } catch (err) {
            console.log("Delete_Watchlist error",err)
            
        }
    }

    async getWatchlist(user_id)
    {
        try {
            return await this.SupaBase.from('watchlist').select().eq("user_id",user_id)
        } catch (error) {
            console.log("getwatchlist error",error)
            
        }
    }

    

}

 const WatchlistService=new watchlist()
export default WatchlistService