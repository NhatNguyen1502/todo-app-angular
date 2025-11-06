import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ListTodo } from '../../components/list-todo/list-todo';

@Component({
  selector: 'app-home',
  imports: [ListTodo],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
