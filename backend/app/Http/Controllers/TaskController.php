<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use App\Traits\ApiResponse;

class TaskController extends Controller
{
    use ApiResponse;

    public function index()
    {
        $tasks = auth()->user()->tasks()
            ->orderBy('created_at', 'desc')
            ->get();

        return $this->successResponse($tasks);
    }

    public function store(StoreTaskRequest $request)
    {
        $task = auth()->user()->tasks()->create([
            'title' => $request->title,
            'completed' => false,
        ]);

        return $this->successResponse($task, 'Task created successfully', 201);
    }

    public function update(UpdateTaskRequest $request, Task $task)
    {
        if ($task->user_id !== auth()->id()) {
            return $this->errorResponse('Unauthorized', 403);
        }

        $task->update($request->validated());

        return $this->successResponse($task, 'Task updated successfully');
    }

    public function destroy(Task $task)
    {
        if ($task->user_id !== auth()->id()) {
            return $this->errorResponse('Unauthorized', 403);
        }

        $task->delete();

        return $this->successResponse(null, 'Task deleted successfully');
    }
}
