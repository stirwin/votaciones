<?php
namespace App\Models;

use App\Models\Organ;
use App\Models\Role;
use App\Models\Vote;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Candidate extends Model {
    use HasFactory;

    protected $fillable = ['first_name', 'last_name', 'photo', 'program', 'lema', 'organ_id', 'role_id'];

    public function organ() {
        return $this->belongsTo(Organ::class);
    }

    public function role() {
        return $this->belongsTo(Role::class);
    }

    public function votes() {
        return $this->hasMany(Vote::class);
    }
}
