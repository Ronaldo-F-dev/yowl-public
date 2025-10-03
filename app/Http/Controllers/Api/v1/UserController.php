<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class UserController extends Controller
{
    public function getUsers()
    {
        $users = User::all();
        return response()->json($users);
    }

    public function getUser(int $id)
    {
        $user = User::findOrFail($id);
        return response()->json($user);
    }

    public function createUser(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'email'       => 'required|email|unique:users,email',
            'password'    => 'required|string|min:8',
            'dateOfBirth' => 'required|date',
        ]);

        $age = Carbon::parse($validated['dateOfBirth'])->age;
        if ($age < 13 || $age > 35) {
            return response()->json([
                "message" => "L'âge doit être compris entre 13 et 35 ans."
            ], 403);
        }

        $user = new User();
        $user->name = $validated['name'];
        $user->email = $validated['email'];
        $user->password = Hash::make($validated['password']);
        $user->dateOfBirth = $validated['dateOfBirth'];
        $user->isActive = true;
        $user->save();

        return response()->json([
            "message" => "Utilisateur créé avec succès",
            "user" => $user
        ], 201);
    }

    public function updateUser(Request $request, int $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name'        => 'sometimes|string|max:255',
            'email'       => 'sometimes|email|unique:users,email,' . $user->id,
            'password'    => 'sometimes|string|min:8',
            'dateOfBirth' => 'sometimes|date',
            'isActive'    => 'sometimes|boolean',
        ]);

        if (isset($validated['dateOfBirth'])) {
            $age = Carbon::parse($validated['dateOfBirth'])->age;
            if ($age < 13 || $age > 35) {
                return response()->json([
                    "message" => "L'âge doit être compris entre 13 et 35 ans."
                ], 403);
            }
            $user->dateOfBirth = $validated['dateOfBirth'];
        }

        if (isset($validated['name'])) $user->name = $validated['name'];
        if (isset($validated['email'])) $user->email = $validated['email'];
        if (isset($validated['password'])) $user->password = Hash::make($validated['password']);
        if (isset($validated['isActive'])) $user->isActive = $validated['isActive'];

        $user->save();

        return response()->json([
            "message" => "Utilisateur mis à jour avec succès",
            "user" => $user
        ]);
    }

    public function deleteUser(int $id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            "message" => "Utilisateur supprimé avec succès"
        ]);
    }
}
