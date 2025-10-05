<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\ConsultationMessage;
use App\Models\Doctor;
use App\Models\Patient;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ConsultationMessageController extends Controller
{
    /**
     * Get all messages for a consultation
     */
    public function index(Consultation $consultation)
    {
        $messages = $consultation->messages()
            ->with('sender')
            ->orderBy('created_at', 'asc')
            ->get()
            ->map(function ($message) {
                return [
                    'id' => $message->id,
                    'sender_id' => $message->sender_id,
                    'sender_name' => $message->sender->name,
                    'sender_type' => $message->sender_type,
                    'message' => $message->message,
                    'timestamp' => $message->created_at->toISOString(),
                    'is_read' => $message->is_read,
                ];
            });

        return response()->json($messages);
    }

    /**
     * Store a new message
     */
    public function store(Request $request, Consultation $consultation)
    {
        $request->validate([
            'message' => 'required|string|max:1000',
        ]);

        $user = Auth::user();

        // Tentukan sender_type berdasarkan user yang login
        $senderType = null;
        if (Doctor::where('user_id', $user->id)->exists()) {
            $senderType = 'doctor';
        } elseif (Patient::where('user_id', $user->id)->exists()) {
            $senderType = 'patient';
        }

        if (!$senderType) {
            return response()->json(['error' => 'User is not a doctor or patient'], 403);
        }

        $message = $consultation->messages()->create([
            'sender_id' => $user->id,
            'sender_type' => $senderType,
            'message' => $request->message,
            'is_read' => false,
        ]);

        $message->load('sender');

        return response()->json([
            'id' => $message->id,
            'sender_id' => $message->sender_id,
            'sender_name' => $message->sender->name,
            'sender_type' => $message->sender_type,
            'message' => $message->message,
            'timestamp' => $message->created_at->toISOString(),
            'is_read' => $message->is_read,
        ], 201);
    }

    /**
     * Mark messages as read
     */
    public function markAsRead(Consultation $consultation)
    {
        $user = Auth::user();

        $consultation->messages()
            ->where('sender_id', '!=', $user->id)
            ->where('is_read', false)
            ->update(['is_read' => true]);

        return response()->json(['success' => true]);
    }
}
