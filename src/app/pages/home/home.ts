import { Component } from '@angular/core';
import { CreateTodo } from "../../components/create-todo/create-todo";
import { MatToolbarModule } from '@angular/material/toolbar';
import { ListTodo } from "../../components/list-todo/list-todo";

@Component({
  selector: 'app-home',
  imports: [
    MatToolbarModule,
    ListTodo
],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
}
