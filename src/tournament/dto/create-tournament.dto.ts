import { IsNumber } from "class-validator";

export class CreateTournamentDto {
    @IsNumber()
    players: number
    
    @IsNumber()
    courts: number
    
    @IsNumber()
    matchDuration: number
}
