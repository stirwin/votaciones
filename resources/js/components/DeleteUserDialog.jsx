import React, { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader, Trash2 } from 'lucide-react';

function DeleteUserDialog({ showDelete, setShowDelete, user, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = async () => {
      setIsDeleting(true);
      try {
          await onDelete(user.id);
          setShowDelete(false);
      } finally {
          setIsDeleting(false);
      }
  };

  return (
      <Dialog open={showDelete} onOpenChange={setShowDelete}>
          <DialogContent className="max-w-md w-full bg-white p-6 rounded-md shadow-lg">
              <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-gray-800">Eliminar Usuario</DialogTitle>
              </DialogHeader>
              <div className="py-4">
                  <p className="text-gray-700">
                      ¿Estás seguro de que deseas eliminar al usuario <strong>{user.first_name} {user.last_name}</strong>?
                  </p>
              </div>
              <DialogFooter>
                  <DialogClose asChild>
                      <Button type="button" variant="outline" disabled={isDeleting}>
                          Cancelar
                      </Button>
                  </DialogClose>
                  <Button 
                      variant="destructive" 
                      type="button" 
                      onClick={handleConfirmDelete}
                      disabled={isDeleting}
                  >
                      {isDeleting ? (
                          <Loader className="h-4 w-4 mr-1 animate-spin" />
                      ) : (
                          <Trash2 className="h-4 w-4 mr-1" />
                      )}
                      Eliminar
                  </Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>
  );
}
export default DeleteUserDialog;
