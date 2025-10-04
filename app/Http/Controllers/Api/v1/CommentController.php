<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Commentaire;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function createComment(Request $request, int $postId)
    {
        $validated = $request->validate([
            'contenu' => 'required|string',
            'user_id' => 'required|exists:users,id',
        ]);

        $comment = new Commentaire();
        $comment->contenu = $validated['contenu'];
        $comment->user_id = $validated['user_id'];
        $comment->post_id = $postId;
        $comment->status = 'active';
        $comment->save();

        return response()->json([
            "message" => "Commentaire ajouté avec succès",
            "comment" => $comment
        ], 201);
    }

    public function deleteComment(int $id)
    {
        $comment = Commentaire::findOrFail($id);
        $comment->delete();

        return response()->json([
            "message" => "Commentaire supprimé avec succès"
        ]);
    }
}
