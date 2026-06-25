import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Tournament {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    players: number
    
    @Column()
    courts: number
    
    @Column({name:'match_duration'})
    matchDuration: number

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}
