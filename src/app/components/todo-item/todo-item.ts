import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { Todo } from '../../models/todo';
import { TodoService } from '../../services/todo-service';
import { MatIcon } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { supabase } from '../../services/supabaseClient';
import { from } from 'rxjs';
import { TodoDialog } from '../todo-dialog/todo-dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-todo-item',
  imports: [
    CommonModule,
    MatIcon,
    MatListModule,
    MatCheckboxModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem implements OnInit{
  @Input() todo!: Todo;
  @Output() refresh = new EventEmitter<void>();
  
  isConfirmingDelete = false;
  private todoService: TodoService = inject(TodoService);
  private dialog = inject(MatDialog);
  
  ngOnInit(): void {
    console.log(this.todo)
  }

  toggle() {
    this.todoService.update(this.todo.id, { isCompleted: !this.todo.isCompleted }).subscribe({
      next: () => this.refresh.emit(),
    });
  }

  askRemove() {
    this.isConfirmingDelete = true;
  }

  cancelRemove() {
    this.isConfirmingDelete = false;
  }

  confirmRemove() {
    from(supabase.from('todos').delete().eq('id', this.todo.id)).subscribe({
      next: () => this.refresh.emit(),
    });
  }

  remove() {
    if (!confirm('Are you sure you want to delete this todo?')) return;
    from(supabase.from('todos').delete().eq('id', this.todo.id)).subscribe({
      next: () => this.refresh.emit(),
    });
  }

  openEdit() {
    const dialogRef = this.dialog.open(TodoDialog, {
      width: '500px',
      data: { mode: 'edit', todo: this.todo },
    });

    dialogRef.afterClosed().subscribe((shouldRefresh) => {
      if (shouldRefresh) this.refresh.emit();
    });
  }

  openDetail() {
    const dialogRef = this.dialog.open(TodoDialog, {
      width: '500px',
      data: { mode: 'detail', todo: this.todo },
    });

    dialogRef.afterClosed().subscribe((shouldRefresh) => {
      if (shouldRefresh) this.refresh.emit();
    });
  }
}
