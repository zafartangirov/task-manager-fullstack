package com.pm.taskmanagementapp.service;

import com.pm.taskmanagementapp.dto.TaskRequest;
import com.pm.taskmanagementapp.dto.TaskResponse;
import com.pm.taskmanagementapp.entity.Task;

import java.util.List;

public interface TaskService {
    List<TaskResponse> getAllTasks();
    TaskResponse getTaskById(Long id);
    TaskResponse createTask(TaskRequest request);
    TaskResponse updateTask(Long id, TaskRequest request);
    void deleteTask(Long id);
}
