<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Traits\ApiResponse;

class AuthController extends Controller
{
    use ApiResponse;

    public function login(LoginRequest $request)
    {
        $credentials = $request->only('email', 'password');

        if (!$token = auth()->attempt($credentials)) {
            return $this->errorResponse('Invalid credentials', 401);
        }

        return $this->successResponse([
            'token' => $token,
            'user' => auth()->user(),
        ], 'Login successful');
    }

    public function logout()
    {
        auth()->logout();
        return $this->successResponse(null, 'Logged out successfully');
    }

    public function me()
    {
        return $this->successResponse(auth()->user());
    }
}
