<?php

use App\Http\Controllers\Api\v1\HomeController;
use App\Http\Controllers\Api\v1\PostController;
use App\Http\Controllers\Api\v1\UserController;

Route::get('/v1',HomeController::class);
Route::get('/v1/users',[UserController::class,'getUsers']);
Route::get('/v1/user',[UserController::class,'getUser']);
Route::post('/v1/user',[UserController::class,'createUser']);
Route::delete('/v1/user',[UserController::class,'deleteUser']);
Route::put('/v1/user',[UserController::class,'updateUser']);

Route::get('/v1/posts',[PostController::class,'getPosts']);
