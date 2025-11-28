import { Component, signal } from '@angular/core';
import { StudentsComponent } from './students/students.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentsComponent],
  template: `<app-students></app-students>`,
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('students-crud');
}
