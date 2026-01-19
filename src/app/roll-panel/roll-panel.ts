import { Component, EventEmitter, Input, Output,  ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-roll-panel',
  imports: [ ],
  templateUrl: './roll-panel.html',
  styleUrl: './roll-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RollPanel {
  @Input() isWin: boolean = false;
  @Output() roll: EventEmitter<void> = new EventEmitter();

  onRollClick(){
    this.roll.emit();
  }
}
