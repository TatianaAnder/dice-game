import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'history',
  standalone: true,
  pure: true
})
export class HistoryPipe implements PipeTransform {

  transform(value: number[][]): string {
    return value.map (roll => `[${roll[0]}, ${roll[1]}]`).join(', ');
  }
}
