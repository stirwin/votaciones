<?php

namespace App\Exports;

use App\Models\Organ;
use App\Models\Vote;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

abstract class VotesBaseExport implements FromCollection, WithStyles, WithEvents,WithTitle
{
    protected $roleFilter = null;

    public function collection()
    {
        $organs = Organ::with(['candidates' => function($query) {
            $query->when($this->roleFilter, function($q) {
                $q->where('role_id', $this->roleFilter->id);
            })->withCount('votes');
        }])->get();

        return $organs->flatMap(function ($organ) {
            $blankVotes = Vote::where('organ_id', $organ->id)
                ->when($this->roleFilter, function($q) {
                    $q->whereHas('user', function($query) {
                        $query->where('role_id', $this->roleFilter->id);
                    });
                })
                ->whereNull('candidate_id')
                ->count();

            $totalVotes = $organ->candidates->sum('votes_count') + $blankVotes;

            $rows = collect([
                ["Consejo: {$organ->name}"],
                ['Candidato', 'Votos', 'Porcentaje']
            ]);

            $organ->candidates->each(function ($candidate) use ($totalVotes, &$rows) {
                $percentage = $totalVotes > 0 ? round(($candidate->votes_count / $totalVotes) * 100, 2) : 0;
                $rows->push([
                    $candidate->first_name . ' ' . $candidate->last_name,
                    $candidate->votes_count,
                    "{$percentage}%"
                ]);
            });

            if ($blankVotes > 0) {
                $percentage = $totalVotes > 0 ? round(($blankVotes / $totalVotes) * 100, 2) : 0;
                $rows->push(['Votos en Blanco', $blankVotes, "{$percentage}%"]);
            }

            $rows->push([]); // Separador
            return $rows;
        });
    }

    public function styles(Worksheet $sheet)
    {
        return [
            1 => ['font' => ['bold' => true]],
            2 => ['font' => ['bold' => true]],
        ];
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function(AfterSheet $event) {
                $sheet = $event->sheet;
                 // Estilo para encabezados de consejo (filas que contienen "Consejo:")
            foreach ($sheet->getRowIterator() as $row) {
                $cellValue = $sheet->getCell('A'.$row->getRowIndex())->getValue();
                if (str_contains($cellValue, 'Consejo:')) {
                    // Aplicar estilo azul
                    $sheet->getStyle('A'.$row->getRowIndex().':C'.$row->getRowIndex())->applyFromArray([
                        'font' => [
                            'bold' => true,
                            'color' => ['rgb' => 'FFFFFF'], // Texto blanco
                        ],
                        'fill' => [
                            'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                            'startColor' => ['rgb' => '4472C4'], // Azul corporativo
                        ],
                    ]);
                    
                    // Combinar celdas del título del consejo
                    $sheet->mergeCells('A'.$row->getRowIndex().':C'.$row->getRowIndex());
                }
            }
            
            // Autoajustar columnas
            foreach (range('A', 'C') as $column) {
                $sheet->getColumnDimension($column)->setAutoSize(true);
            }
        }
        ];
    }
}