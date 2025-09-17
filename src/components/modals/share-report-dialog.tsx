
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '../ui/input';
import { Share2, X } from 'lucide-react';
import { Separator } from '../ui/separator';

type ShareReportDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ShareReportDialog({ isOpen, onClose }: ShareReportDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex-row items-center gap-4 space-y-0">
          <div className="bg-primary/10 p-2 rounded-md">
            <Share2 className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-lg">Share Report</DialogTitle>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        <Separator />
        <div className="py-4 space-y-4">
            <p className="text-sm text-muted-foreground">
                Enter one or more email addresses, separated by semicolons (:).
            </p>
            <Input 
                type="email" 
                placeholder="e.g. john@example.com; jane@example.com" 
            />
        </div>
        <div className="flex justify-end gap-2">
            <Button variant="outline">Copy Secure Link</Button>
            <Button>Send</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
