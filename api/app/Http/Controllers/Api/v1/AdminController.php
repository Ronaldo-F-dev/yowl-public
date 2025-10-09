<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Commentaire;
use App\Models\Post;
use App\Models\Relation;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class AdminController extends Controller
{
    public function getAdminUsers()
    {
        $user = Auth::user();
        if($user->role !== 'admin'){
            return response(content: "Access denied" ,status: 401);
        }
        $users = User::all();
        return response()->json($users);
    }
    public function getAdminPosts()
    {
        $user = Auth::user();
        if($user->role !== 'admin'){
            return response(content: "Access denied" ,status: 401);
        }
        $posts = Post::all();
        return response()->json($posts);
    }

    public function getAdminStats()
    {
        $user = Auth::user();
        if($user->role !== 'admin'){
            return response(content: "Access denied" ,status: 401);
        }

        $users = User::all();
        $posts = Post::all();
        $comments = Commentaire::all();
        $relation = Relation::all();

        return response()->json(compact('users','posts','comments','relation'));
    }

}
