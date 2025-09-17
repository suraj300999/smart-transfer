
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Student, StudentApplication, ApplicationStatus } from '@/lib/definitions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal } from '@/components/ui/dropdown-menu';
import { ArrowUpDown, CheckCircle, Download, MoreHorizontal, SlidersHorizontal, UserCircle } from 'lucide-react';
import { MoveStudentDialog } from '../modals/move-student-dialog';
import { AdmissionsCard } from '../modals/admissions-card';
import { useToast } from '@/hooks/use-toast';
import { updateApplicationStatus } from '@/lib/actions';


type ApplicationData = StudentApplication & {
  studentName: string;
  firstName: string;
  lastName: string;
  gpa: number | null;
  act: number | null;
  counselor: string;
  studentData?: Student;
};

type ApplicationsTableProps = {
  title: string;
  applications: ApplicationData[];
};

type DialogState = {
  isOpen: boolean;
  studentName: string;
  studentId: string;
  destination: ApplicationStatus;
};

const statusMapping: { [key: string]: ApplicationStatus } = {
    "Incoming Applications": "Pending",
    "Mapped Applications": "Reviewed",
    "Registrar Review": "Registrar Review",
    "Faculty's Review": "Faculty Review",
    "Finalized Applications": "Approved",
    "Waitlist": "Waitlisted",
    "Denied": "Rejected"
};

export function ApplicationsTable({ title, applications }: ApplicationsTableProps) {
  const [dialogState, setDialogState] = useState<DialogState | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<ApplicationData | null>(null);
  const { toast } = useToast();
  const pathname = usePathname();

  const handleMoveClick = (studentName: string, studentId: string, destination: string) => {
    const destinationStatus = statusMapping[destination];
    if (destinationStatus) {
        setDialogState({ isOpen: true, studentName, studentId, destination: destinationStatus });
    }
  };

  const handleConfirmMove = async () => {
    if (!dialogState) return;

    const result = await updateApplicationStatus(dialogState.studentId, dialogState.destination, pathname);

    if (result.success) {
        toast({
            title: 'Student Moved',
            description: `${dialogState.studentName} has been moved to ${dialogState.destination}.`,
        });
    } else {
        toast({
            title: 'Error',
            description: result.message,
            variant: 'destructive',
        });
    }
    
    setDialogState(null);
  };
  
  const moveOptions = [
    "Incoming Applications",
    "Mapped Applications",
    "Registrar Review",
    "Faculty's Review",
    "Finalized Applications",
    "Waitlist",
    "Denied"
  ];

  const hasApplications = applications.length > 0;

  return (
    <>
      <div className="space-y-4">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <div className="flex items-center gap-2">
              <UserCircle className="h-8 w-8 text-muted-foreground" />
          </div>
        </header>

        <Card>
          <div className="p-4 border-b">
              <div className="flex items-center justify-between gap-4">
                  <div className='flex items-center gap-4 flex-1'>
                      <Select defaultValue="social-work">
                          <SelectTrigger className="w-full max-w-xs xl:max-w-sm">
                              <SelectValue placeholder="Select Department" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="social-work">Education and Social Work</SelectItem>
                              <SelectItem value="engineering">Engineering</SelectItem>
                              <SelectItem value="arts-sciences">Arts & Sciences</SelectItem>
                          </SelectContent>
                      </Select>
                      <div className="hidden md:flex items-center space-x-2">
                          <Switch id="test-optional" defaultChecked />
                          <Label htmlFor="test-optional" className="whitespace-nowrap">Test Optional</Label>
                      </div>
                      <div className="hidden md:flex items-center space-x-2">
                          <Switch id="test-mandatory" />
                          <Label htmlFor="test-mandatory" className="whitespace-nowrap">Test Mandatory</Label>
                      </div>
                      <div className="relative flex-1 hidden sm:block">
                          <Input placeholder="Search" className="pl-8" />
                          <SlidersHorizontal className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      </div>
                  </div>
                  <Button variant="ghost" size="icon">
                      <Download className="h-5 w-5" />
                  </Button>
              </div>
          </div>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                        <Button variant="ghost" size="sm">Application Id <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" size="sm">First Name <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" size="sm">Last Name <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" size="sm">ACT <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" size="sm">GPA <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" size="sm">Map <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" size="sm">Admission Counselor <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                    <TableHead className="text-center">
                        <Button variant="ghost" size="sm">Action <ArrowUpDown className="ml-2 h-4 w-4" /></Button>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hasApplications ? (
                    applications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">
                          <Button variant="link" className="p-0 h-auto" onClick={() => setSelectedApplication(app)}>
                              {app.id.replace('app_', '')}
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Link href={`/applications/${app.studentId}`} className="text-primary hover:underline">
                            {app.firstName}
                          </Link>
                        </TableCell>
                        <TableCell>{app.lastName}</TableCell>
                        <TableCell>{app.act || '-'}</TableCell>
                        <TableCell>{app.gpa || '-'}</TableCell>
                        <TableCell>
                          {app.status === 'Reviewed' ? (
                            <Badge variant="accent" className="bg-accent/10 text-accent-foreground border-accent/20">
                              <Link href={`/applications/${app.studentId}/mapped`}>
                                <CheckCircle className="mr-2 h-4 w-4 text-accent" />
                                Mapped
                              </Link>
                            </Badge>
                          ) : (
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/applications/${app.studentId}/upload`}>Map</Link>
                            </Button>
                          )}
                        </TableCell>
                        <TableCell>{app.counselor}</TableCell>
                        <TableCell className="text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                  <Link href={`/applications/${app.studentId}`}>View Student</Link>
                              </DropdownMenuItem>
                              <DropdownMenuSub>
                                  <DropdownMenuSubTrigger>Move to...</DropdownMenuSubTrigger>
                                  <DropdownMenuPortal>
                                      <DropdownMenuSubContent>
                                          {moveOptions.map(option => (
                                              <DropdownMenuItem key={option} onClick={() => handleMoveClick(app.studentName, app.studentId, option)}>
                                                  {option}
                                              </DropdownMenuItem>
                                          ))}
                                      </DropdownMenuSubContent>
                                  </DropdownMenuPortal>
                              </DropdownMenuSub>
                              <DropdownMenuItem>Approve</DropdownMenuItem>
                              <DropdownMenuItem>Reject</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                        <TableCell colSpan={8} className="h-24 text-center">
                            No applications found.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <div className="flex items-center justify-end space-x-2 p-4 text-sm text-muted-foreground">
              <span>{hasApplications ? `1 - ${applications.length}`: '0'} of {applications.length}</span>
              <div className="flex items-center space-x-1">
                  <Button variant="outline" size="icon" className="h-8 w-8" disabled={!hasApplications}>
                      &lt;
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8" disabled={!hasApplications}>
                      &gt;
                  </Button>
              </div>
          </div>
        </Card>
      </div>

      <MoveStudentDialog
        isOpen={dialogState?.isOpen || false}
        onClose={() => setDialogState(null)}
        onConfirm={handleConfirmMove}
        studentName={dialogState?.studentName || ''}
        destination={dialogState?.destination || ''}
      />

      <AdmissionsCard 
        isOpen={!!selectedApplication}
        onClose={() => setSelectedApplication(null)}
        application={selectedApplication}
      />
    </>
  );
}
