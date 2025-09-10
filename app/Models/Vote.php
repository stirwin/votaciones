<?php
namespace App\Models;

use App\Models\Organ;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vote extends Model {
    use HasFactory;

    protected $fillable = ['user_id', 'organ_id', 'candidate_id', 'timestamp'];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function organ() {
        return $this->belongsTo(Organ::class);
    }

    public function candidate() {
        return $this->belongsTo(Candidate::class);
    }
}
