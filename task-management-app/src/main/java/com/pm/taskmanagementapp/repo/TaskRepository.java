package com.pm.taskmanagementapp.repo;

import com.pm.taskmanagementapp.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
}