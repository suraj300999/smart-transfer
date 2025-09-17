
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type MoveStudentDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  studentName: string;
  destination: string;
};

export function MoveStudentDialog({
  isOpen,
  onClose,
  onConfirm,
  studentName,
  destination,
}: MoveStudentDialogProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Move</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to move the application for{" "}
            <span className="font-semibold text-foreground">{studentName}</span> to{" "}
            <span className="font-semibold text-foreground">{destination}</span>?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>No</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Yes</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
