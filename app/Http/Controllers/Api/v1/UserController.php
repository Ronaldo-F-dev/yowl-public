<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Carbon\Carbon;

class UserController extends Controller
{
    /**
     * @OA\Get(
     *      path="/api/users",
     *      summary="Get a list of users",
     *      @OA\Response(
     *          response=200,
     *          description="Successful operation"
     *      )
     * )
     */
    public function getUsers()
    {
        $users = User::with(['posts', 'commentaires'])->get();

        return response()->json([
            'success' => true,
            'data' => $users
        ]);
    }

    /**
     * Récupérer un utilisateur spécifique
     */
    public function getUser(int $id)
    {
        $user = User::with(['posts', 'commentaires'])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $user
        ]);
    }

    /**
     * Créer un nouvel utilisateur
     */
    public function createUser(Request $request)
    {
        try {
            $validated = $request->validate([
                'name'        => 'required|string|max:255',
                'email'       => 'required|email|unique:users,email',
                'password'    => 'required|string|min:8|confirmed',
                'dateOfBirth' => 'required|date|before:today',
                'work'        => 'nullable|string|max:255',
                'photo'       => 'nullable|url|max:500',
                'telephone' =>'required|string|max:16',
                'bio' =>'nullable|string|max:255',
            ]);

            // Validation de l'âge
            $age = Carbon::parse($validated['dateOfBirth'])->age;
            if ($age < 13 || $age > 35) {
                return response()->json([
                    'success' => false,
                    'message' => "L'âge doit être compris entre 13 et 35 ans."
                ], 422);
            }

            // Création de l'utilisateur
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'dateOfBirth' => $validated['dateOfBirth'],
                'work' => $validated['work'] ?? null,
                'photo' => $validated['photo'] ?? null,
                'is_active' => true,
                'telephone' =>$validated['telephone'],
                'bio' =>$validated['bio'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Utilisateur créé avec succès',
                'data' => $user
            ], 201);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);
        }
    }

    /**
     * Mettre à jour un utilisateur
     */
    public function updateUser(Request $request, int $id)
    {
        try {
            $user = User::findOrFail($id);

            $validated = $request->validate([
                'name'        => 'sometimes|string|max:255',
                'email'       => 'sometimes|email|unique:users,email,' . $user->id,
                'password'    => 'sometimes|string|min:8|confirmed',
                'dateOfBirth' => 'sometimes|date|before:today',
                'isActive'    => 'sometimes|boolean',
                'work'        => 'sometimes|nullable|string|max:255',
                'photo'       => 'sometimes|nullable|url|max:500',
                'role' => 'sometimes|string|max:6',
                'telephone' =>'sometimes|string|max:16',
                'bio' =>'sometimes|string|max:255',
            ]);

            // Validation de l'âge si dateOfBirth est modifié
            if (isset($validated['dateOfBirth'])) {
                $age = Carbon::parse($validated['dateOfBirth'])->age;
                if ($age < 13 || $age > 35) {
                    return response()->json([
                        'success' => false,
                        'message' => "L'âge doit être compris entre 13 et 35 ans."
                    ], 422);
                }
            }


            if (isset($validated['password'])) {
                $validated['password'] = Hash::make($validated['password']);
            }

            $user->update($validated);

            return response()->json([
                'success' => true,
                'message' => 'Utilisateur mis à jour avec succès',
                'data' => $user->fresh()
            ]);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);
        }
    }

    /**
     * Supprimer un utilisateur
     */
    public function deleteUser(int $id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'Utilisateur supprimé avec succès'
        ], 200);
    }
}
