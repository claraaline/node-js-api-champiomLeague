import { PlayerModels } from "../models/player-model";

const database: PlayerModels[] = [
    { id: 1, name: "Ronaldo", position: "Forward", team: "Manchester United" },
    { id: 2, name: "Messi", position: "Forward", team: "Paris Saint-Germain" }, 

];

export const findAllPlayers = async (): Promise<PlayerModels[]> => {
    return database;
};

export const findPlayerById = async (): Promise<PlayerModels | null> => {
    return database.find(player => player.id === 1) || null;                
}