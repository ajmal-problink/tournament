import { Injectable } from '@nestjs/common';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Tournament } from './entities/tournament.entity';
import { Repository } from 'typeorm';
import { TournamentRound } from './entities/tournament.round.entity';
import { MatchPlayers } from './entities/match.players.entity';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TournamentService {
  constructor(
    @InjectRepository(Tournament)
    private readonly tournamentRepository: Repository<Tournament>,
    @InjectRepository(TournamentRound)
    private readonly tournamentRoundRepository: Repository<TournamentRound>,
    @InjectRepository(MatchPlayers)
    private readonly matchPlayersRepository: Repository<MatchPlayers>,

    private httpservice: HttpService

  ) { }

  private async getTournament(): Promise<Tournament> {
    let tournament = await this.tournamentRepository.findOne({
      where: {},
      order: { id: 'ASC' },
    });

    if (!tournament) {
      tournament = this.tournamentRepository.create({
        players: 0,
        courts: 1,
        matchDuration: 0,
      });

      await this.tournamentRepository.save(tournament);
    }

    return tournament;
  }

  async setPlayers(dto: any) {
    const tournament = await this.getTournament();
    const players = dto.players ?? dto.playerCount ?? dto.count;
    if (players !== undefined) {
      tournament.players = Number(players);
    }
    await this.tournamentRepository.save(tournament);
    await this.generateTournamentRoundsAndMatches(tournament);
    return tournament;
  }

  async setCourts(dto: any) {
    const tournament = await this.getTournament();
    const courts = dto.courts ?? dto.courtCount;
    if (courts !== undefined) {
      tournament.courts = Number(courts);
    }
    await this.tournamentRepository.save(tournament);
    await this.generateTournamentRoundsAndMatches(tournament);
    return tournament;
  }

  async setMatchDuration(dto: any) {
    const tournament = await this.getTournament();
    const duration = dto.matchDuration ?? dto['match-duration'] ?? dto.duration ?? dto.match_duration;
    if (duration !== undefined) {
      tournament.matchDuration = Number(duration);
    }
    await this.tournamentRepository.save(tournament);
    await this.generateTournamentRoundsAndMatches(tournament);
    return tournament;
  }

  private calculateTournament(
    players: number,
    courts: number,
    matchDuration: number,
  ) {
    if (players <= 1 || courts <= 0 || matchDuration <= 0) {
      return {
        totalMatches: 0,
        totalRounds: 0,
        totalDuration: 0,
      };
    }

    let remainingPlayers = players;
    let totalMatches = 0;
    let totalDuration = 0;
    let roundNumber = 0;

    while (remainingPlayers > 1) {
      const matches = Math.floor(remainingPlayers / 2);
      totalMatches += matches;
      totalDuration += Math.ceil(matches / courts) * matchDuration;
      remainingPlayers = matches + (remainingPlayers % 2);
      roundNumber++;
    }

    return {
      totalMatches,
      totalRounds: roundNumber,
      totalDuration,
    };
  }

  private async generateTournamentRoundsAndMatches(tournament: Tournament) {
     await this.matchPlayersRepository.query('DELETE FROM match_players');
  await this.tournamentRoundRepository.query('DELETE FROM tournament_round');

    let remainingPlayers = tournament.players;
    let roundNumber = 1;

    while (remainingPlayers > 1) {
      const matches = Math.floor(remainingPlayers / 2);

      const round = await this.tournamentRoundRepository.save({
        roundNumber,
        matches,
      });

      for (let i = 1; i <= matches; i++) {
        const player1 = await firstValueFrom(
          this.httpservice.get('https://randomuser.me/api/'),
        );

        const player2 = await firstValueFrom(
          this.httpservice.get('https://randomuser.me/api/'),
        );

        await this.matchPlayersRepository.save({
          roundId: round.id,
          matchId: i,
          player1: player1.data.results[0].login.username,
          player2: player2.data.results[0].login.username,
        });
      }

      remainingPlayers = matches + (remainingPlayers % 2);
      roundNumber++;
    }
  }

  async summary() {
    const tournament = await this.getTournament();

    return this.calculateTournament(
      tournament.players,
      tournament.courts,
      tournament.matchDuration,
    );
  }

  async rounds() {
    return this.tournamentRoundRepository.find({
      where: {},
      relations: {
        matchPlayers: true,
      },
      order: {
        roundNumber: 'ASC',
        matchPlayers: {
          matchId: 'ASC',
        },
      },
    });
  }

  async matches() {
    return this.matchPlayersRepository.find({
      where: {},
      order: {
        roundId: 'ASC',
        matchId: 'ASC',
      },
    });
  }
}
