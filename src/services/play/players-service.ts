import e from "express";
import { noContent, ok } from "../../utils/http-helper";
import { findAllPlayers } from "../../repositories/players-repository";





export const getPlayersService = async () => {   
    const data = await findAllPlayers();
let response = null;
if (data)   {   
    response  = await ok (data); 
} else {{
    response = await noContent();
    


      
 }
return response;    

};}


  
