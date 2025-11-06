import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { TodoService } from '../../services/todo-service';
import { Todo } from '../../models/todo';
import { CommonModule } from '@angular/common';

export interface TodoDialogData {
  mode: 'create' | 'update' | 'detail';
  todo?: Todo;
}

@Component({
  selector: 'app-todo-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule
  ],
  templateUrl: './todo-dialog.html',
})
export class TodoDialog {
  private dialogRef = inject(MatDialogRef<TodoDialog>);
  private todoService = inject(TodoService);
  readonly data = inject<TodoDialogData>(MAT_DIALOG_DATA);

  isLoading = false;
  isDetailMode = this.data.mode === 'detail';

  form = new FormGroup({
    title: new FormControl(this.data.todo?.title ?? '', [Validators.required]),
    description: new FormControl(this.data.todo?.description ?? ''),
  });

  getTitle() {
    switch (this.data.mode) {
      case 'create':
        return 'Create New Todo';
      case 'update':
        return 'Update Todo';
      default:
        return 'Todo Details';
    }
  }

  onSubmit() {
    if (this.isDetailMode || this.form.invalid) return;

    const todo = this.form.value as Todo;
    this.isLoading = true;

    const request$ =
      this.data.mode === 'create'
        ? this.todoService.add(todo)
        : this.todoService.update(this.data.todo!.id, todo);

    request$.subscribe({
      next: () => {
        console.log('Success!');
        this.dialogRef.close(true);
      },
      error: (err: any) => {
        console.error('Failed:', err);
      },
      complete: () => {
        this.isLoading = false;
      },
    });
  }

  close() {
    this.dialogRef.close();
  }
}
