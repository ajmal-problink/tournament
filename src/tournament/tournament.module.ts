import { Module } from '@nestjs/common';
import { TournamentService } from './tournament.service';
import { TournamentController } from './tournament.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tournament } from './entities/tournament.entity';
import { MatchPlayers } from './entities/match.players.entity';
import { TournamentRound } from './entities/tournament.round.entity';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports:[TypeOrmModule.forFeature([Tournament,MatchPlayers,TournamentRound]),HttpModule],
  controllers: [TournamentController],
  providers: [TournamentService],
})
export class TournamentModule {}
