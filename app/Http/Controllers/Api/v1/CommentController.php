<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Commentaire;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{
    public function createComment(Request $request, int $postId)
    {
//        $user = Auth::user();
//        if(!$user){
//            return response(status: 401,content: "Access denied");
//        }
        $validated = $request->validate([
            'contenu' => 'required|string',
            'user_id' => 'required|exists:users,id',

        ]);


        $comment = new Commentaire();
        $comment->contenu = $validated['contenu'];
        $comment->post_id = $postId;
        $comment->user_id = $validated['user_id'];
        $comment->status = 'active';
        //dd($comment);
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
