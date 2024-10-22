// resources/js/Components/Modals/DeleteRoleModal.tsx

import React, { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useForm } from '@inertiajs/react';

export default function DeleteRoleModal({ role }) {
  const [open, setOpen] = useState(false);
  const { delete: destroy, processing } = useForm();

  const submit = (e) => {
    e.preventDefault();
    destroy(route('roles.destroy', role.id), {
      onSuccess: () => {
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="btn btn-danger">Eliminar</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Eliminar Rol</DialogTitle>
        </DialogHeader>
        <div className="mb-4">
          <p>¿Estás seguro de que deseas eliminar el rol <strong>{role.name}</strong>?</p>
        </div>
        <DialogFooter>
          <button
            onClick={() => setOpen(false)}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
          <button
            onClick={submit}
            disabled={processing}
            className="btn btn-danger"
          >
            {processing ? 'Eliminando...' : 'Eliminar'}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
