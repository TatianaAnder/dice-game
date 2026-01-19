import { Component, ChangeDetectionStrategy } from "@angular/core";
import { HistoryPipe } from "./history-pipe";
import { RollPanel } from "./roll-panel/roll-panel";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HistoryPipe, RollPanel],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  
  currentRoll: number[] = [0, 0];
  history: number[][] = [];
  isWin: boolean = false;

  ngOnInit(): void {
    this.rollDice(); 
  }

  rollDice(){
    const dice1: number = Math.floor((Math.random() * 6) + 1);
    const dice2: number = Math.floor((Math.random() * 6) + 1);

    this.currentRoll = [dice1, dice2];
    this.history = [...this.history, [dice1, dice2]];
    this.isWin = (dice1 + dice2 === 7);
  }
}
