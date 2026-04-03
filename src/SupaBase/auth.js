import { SupaBase } from "./supabseClient";
import ProfileService from "./profiles";

class Auth{
    SupaBase;
    constructor(){
        this.SupaBase=SupaBase
    }

    async SignUp({ email, password, username }) {
    try {
        const { data, error } = await this.SupaBase.auth.signUp({
            email,
            password,
        });

        if (error) throw error;

        if (data?.user) {
            const profileCreated = await ProfileService.CreateProfile({
                id: data.user.id,
                name: username,
                email: email
            });

            if (profileCreated) {
                return await this.SignIn({ email, password });
            }
        }
        
        return data;
    } catch (err) {
        console.error("Signup page error:", err.message);
        throw err;
    }
}


    async SignIn(info)
    {
        try {
            const user= await this.SupaBase.auth.signInWithPassword(info)
            
            return user
        
        } catch (err) {
            console.log("SignIN error",err)
            
        }
    }


    async getCurrentUser()
    {
        try {
            return await this.SupaBase.auth.getSession()
        
        } catch (err) {
            console.log("getCurrent error",err)
            
        }
    }


    async SignOut()
    {
        try {
            return await this.SupaBase.auth.signOut()
        
        } catch (err) {
            console.log("SignOut error",err)
            
        }
    }

    async UpdatePassword(newPassword){
        try {
            return await this.SupaBase.auth.updateUser({password:newPassword})
        } catch (error) {
            console.error("Error updating password:", error);
        }
    }

    async DeleteAccount(){
        try {
            return await this.SupaBase.auth.deleteUser()
        } catch (error) {
            console.error("Error deleting account:", error);
        }
    }
}
 const authservice=new Auth()
export default authservice