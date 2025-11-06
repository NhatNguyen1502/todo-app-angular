import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Todo } from '../../models/todo';
import { TodoService } from '../../services/todo-service';
import { MatCard } from '@angular/material/card';
import { MatList } from '@angular/material/list';
import { TodoItem } from '../todo-item/todo-item';
import { AsyncPipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { TodoDialog } from '../todo-dialog/todo-dialog';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-list-todo',
  imports: [AsyncPipe, MatCard, MatList, TodoItem, MatIcon],
  templateUrl: './list-todo.html',
  styleUrl: './list-todo.css',
})
export class ListTodo {
  private todoService = inject(TodoService);
  private dialog: MatDialog = inject(MatDialog);

  todos$: Observable<Todo[]> = this.todoService.getAll();

  openCreateDialog() {
    const dialogRef = this.dialog.open(TodoDialog, {
      width: '500px',
      data: { mode: 'create' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.refresh();
      }
    });
  }

  refresh() {
    this.todos$ = this.todoService.getAll();
  }
}
