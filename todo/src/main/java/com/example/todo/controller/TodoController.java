package com.example.todo.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.todo.model.Todo;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class TodoController {

    private List<Todo> todos = new ArrayList<>();
    private int currentId = 1;

    @GetMapping("/todo/{id}")
    public Todo getTodo(@PathVariable int id) {
        return todos.stream()
                .filter(t -> t.getId() == id)
                .findFirst()
                .orElse(null);
    }

    @GetMapping("/todos")
    public List<Todo> getAllTodos() {
        return todos;
    }

    @PostMapping("/todos")
    public Todo createTodo(@RequestBody Todo todo) {
        todo.setId(currentId++);
        todos.add(todo);
        return todo;
    }

    @PutMapping("/todos/{id}")
    public Todo updateTodo(@PathVariable int id, @RequestBody Todo updatedTodo) {
        for (Todo t : todos) {
            if (t.getId() == id) {
                t.setTitle(updatedTodo.getTitle());
                t.setDescription(updatedTodo.getDescription());
                t.setStatus(updatedTodo.isStatus());
                return t;
            }
        }
        return null;
    }

    @DeleteMapping("/todos/{id}")
    public String deleteTodo(@PathVariable int id) {
        todos.removeIf(t -> t.getId() == id);
        return "Deleted";
    }
}