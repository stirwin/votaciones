import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CalendarArrowDownIcon } from 'lucide-react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import toast from 'react-hot-toast';

export default function ExcelDownloader() {
  const [loading, setLoading] = useState(false);

  const fetchDataAndExport = async () => {
    setLoading(true);
    try {
        const response = await axios.get('/api/cronogramas/export');
        const result = response.data;

        const worksheet = XLSX.utils.json_to_sheet(result);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Cronogramas');

        XLSX.writeFile(workbook, 'Cronogramas.xlsx');
        toast.success('Archivo exportado correctamente.');
    } catch (error) {
        console.error('Error al exportar los datos:', error);
        toast.error('Hubo un error al exportar los datos.');
    } finally {
        setLoading(false);
    }
};

  return (
    <Button onClick={fetchDataAndExport} variant={'outline'} className='flex items-center justify-center gap-3' disabled={loading}>
      <CalendarArrowDownIcon className='h-4 w-4' />
      {loading ? 'Descargando...' : 'Descargar'}
    </Button>
  );
}
