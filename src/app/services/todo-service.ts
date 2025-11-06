import { Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { supabase } from './supabaseClient';
import { from, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  constructor() {}

  add(todo: Partial<Todo>) {
    return from(
      supabase.from('todos').insert([
        {
          title: todo.title,
          description: todo.description,
          isCompleted: false,
        },
      ])
    ).pipe(
      map(({ error }) => {
        if (error) throw error;
        return;
      })
    );
  }

  update(id: string, todo: Partial<Todo>) {
    return from(supabase.from('todos').update({...todo}).eq('id', id)).pipe(
      map(({ error }) => {
        if (error) throw error;
        return;
      })
    );
  }

  getAll() {
    return from(supabase.from('todos').select('*').order('created_at', { ascending: false })).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return (
          data?.map((t) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            isCompleted: t.isCompleted,
            createdAt: t.created_at,
          })) || []
        );
      })
    );
  }
}
