import { Component, EventEmitter, inject, Output } from '@angular/core';
import { MatCard } from "@angular/material/card";
import { MatFormField, MatLabel, MatError } from "@angular/material/form-field";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Todo } from '../../models/todo';
import { MatInput } from '@angular/material/input';
import { TodoService } from '../../services/todo-service';

@Component({
  selector: 'app-create-todo',
  imports: [
    ReactiveFormsModule,
    MatCard,
    MatFormField,
    MatLabel,
    MatInput,
    MatError
],
  templateUrl: './create-todo.html',
  styleUrl: './create-todo.css',
})
export class CreateTodo {
  private todoService = inject(TodoService);
  
  isLoading = false;

  createTodoForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(null, [Validators.minLength(6)]),
  });

  add() {
  if (this.createTodoForm.invalid) return;

  this.isLoading = true;

  this.todoService.add(this.createTodoForm.value as Todo).subscribe({
    next: () => {
      this.createTodoForm.reset();
      console.log('✅ Todo created successfully!');
    },
    error: (err) => {
      console.error('❌ Failed to create todo:', err);
    },
    complete: () => {
      this.isLoading = false;
    },
  });
}
}
