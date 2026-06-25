import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { MatchPlayers } from "./match.players.entity";

@Entity()
export class TournamentRound {
    @PrimaryGeneratedColumn()
    id: number

    @Column({name:'round_number'})
    roundNumber: number

    @Column()
    matches: number
    
    @OneToMany(() => MatchPlayers, (matchPlayers) => matchPlayers.round)
    matchPlayers: MatchPlayers[]
}
