import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TournamentService } from './tournament.service';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';

@Controller('tournament')
export class TournamentController {
  constructor(private readonly tournamentService: TournamentService) {}

  @Get('summary')
  summary() {
    return this.tournamentService.summary();
  }

  @Post('players')
  storePlayer(@Body() createTournamentDto: CreateTournamentDto) {
    return this.tournamentService.setPlayers(createTournamentDto);
  }

  @Post('courts')
  storeCourts(@Body() createTournamentDto: CreateTournamentDto) {
    return this.tournamentService.setCourts(createTournamentDto);
  }

  @Post('match-duration')
  storeMatchDuration(@Body() createTournamentDto: CreateTournamentDto) {
    return this.tournamentService.setMatchDuration(createTournamentDto);
  }

  @Get('rounds')
  rounds(){
    return this.tournamentService.rounds();
  }

  @Get('matches')
  matches(){
    return this.tournamentService.matches();
  }
}
