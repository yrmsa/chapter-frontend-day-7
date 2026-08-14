import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'empId',
  standalone: true
})
export class EmpIdPipe implements PipeTransform {

  transform(value: string): string {
    const paddedId = value.padStart(3, '0');
    return `EMP-${paddedId}`;
  }

}
