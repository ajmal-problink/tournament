import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TournamentRound } from "./tournament.round.entity";

@Entity()
export class MatchPlayers {
    @PrimaryGeneratedColumn()
    id: number

    @Column({name:'round_id'})
    roundId: number

    @Column({name:'match_id'})
    matchId: number

    @Column({name:'player1'})
    player1: string
    
    @Column({name:'player2'})
    player2: string

    @ManyToOne(() => TournamentRound, (round) => round.matchPlayers)
    @JoinColumn({ name: 'round_id' })
    round: TournamentRound
}