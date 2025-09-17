
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { HydratedApplication, ApplicationStatus, ApiApplication } from '@/lib/definitions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal } from '@/components/ui/dropdown-menu';
import { ArrowUpDown, CheckCircle, Download, MoreHorizontal } from 'lucide-react';
import { MoveStudentDialog } from '../modals/move-student-dialog';
import { AdmissionsCard } from '../modals/admissions-card';
import { useToast } from '@/hooks/use-toast';
import { updateApplicationStatus } from '@/lib/actions';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { setCollegeStream } from '@/lib/redux/features/filter-slice';
import { useLazySearchStudentApplicationsQuery, useLazyCountStudentApplicationsQuery } from '@/services/applications.api';

type ApplicationsTableProps = {
  title: string;
  applications: ApiApplication[];
  status: ApplicationStatus;
  isLoading: boolean;
  apiStatus: string;
};

type DialogState = {
  isOpen: boolean;
  studentName: string;
  studentId: string;
  destination: ApplicationStatus;
};

const ITEMS_PER_PAGE = 10;

const statusMapping: { [key: string]: ApplicationStatus } = {
    "Incoming Applications": "Pending",
    "Mapped Applications": "Reviewed",
    "Registrar Review": "Registrar Review",
    "Faculty's Review": "Faculty Review",
    "Finalized Applications": "Approved",
    "Waitlist": "Waitlisted",
    "Denied": "Rejected"
};

const collegeStreamMapping: { [key: string]: string } = {
    "arts-sciences": "Business Administration",
    "education-social-work": "Communication",
    "health-sciences": "Nursing",
};

const reverseCollegeStreamMapping: { [key: string]: string } = {
    "Business Administration": "arts-sciences",
    "Communication": "education-social-work",
    "Nursing": "health-sciences",
}

const transformData = (data: ApiApplication[] = [], status: ApplicationStatus): HydratedApplication[] => {
  return data.map(app => ({
    id: app.id,
    studentId: app.applicationId,
    status: status,
    studentName: `${app.firstName} ${app.lastName}`,
    firstName: app.firstName,
    lastName: app.lastName,
    gpa: app.gpa,
    act: app.act,
    counselor: app.counselorName,
    studentData: {
        id: app.applicationId,
        name: `${app.firstName} ${app.lastName}`,
        email: '', // Not available in API response
        gpa: app.gpa,
        act: app.act,
        sat: app.sat,
        courseApplied: app.collegeStream,
        faculty: '', // Not available
        isLegacy: app.additionalFlags?.isLegacy || false,
        isAthlete: app.additionalFlags?.isAthlete || false,
        isFirstGeneration: app.additionalFlags?.isFirstGeneration || false,
        isTwin: app.additionalFlags?.isTwin || false,
    }
  }));
};

function SortableHeader({ label }: { label: string }) {
    return (
        <div className="flex items-center gap-2 cursor-pointer">
            {label}
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
        </div>
    )
}

export function ApplicationsTable({ title, applications, status, isLoading, apiStatus }: ApplicationsTableProps) {
  const [dialogState, setDialogState] = useState<DialogState | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<HydratedApplication | null>(null);
  const { toast } = useToast();
  const pathname = usePathname();
  const [isTestOptional, setIsTestOptional] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const collegeStream = useAppSelector((state) => state.filter.collegeStream);
  const totalApplications = useAppSelector((state) => state.applications.total[status]) ?? 0;
  const [triggerSearch, { isFetching: isSearching }] = useLazySearchStudentApplicationsQuery();
  const [triggerCount, { isFetching: isCounting }] = useLazyCountStudentApplicationsQuery();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (user) {
      const payload = {
        organisation: { organisationId: "4c6e0de8-b80c-4548-8bb3-5a32deb14fc0", name: "Marquette University" },
        admissionStatus: apiStatus,
        collegeStream: collegeStream,
      };
      triggerSearch({
        ...payload,
        pagination: { pageNo: currentPage, totalSize: ITEMS_PER_PAGE },
      });
      triggerCount(payload);
    }
  }, [collegeStream, currentPage, apiStatus, user, triggerSearch, triggerCount]);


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

  const handleDepartmentChange = (value: string) => {
    const stream = collegeStreamMapping[value];
    if (stream) {
        setCurrentPage(0);
        dispatch(setCollegeStream(stream));
    }
  };
  
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };
  
  const handleNextPage = () => {
     if ((currentPage + 1) * ITEMS_PER_PAGE < totalApplications) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const isDataLoading = isLoading || isSearching || isCounting;
  const transformedApplications = transformData(applications, status);

  const pageStart = totalApplications > 0 ? currentPage * ITEMS_PER_PAGE + 1 : 0;
  const pageEnd = Math.min((currentPage + 1) * ITEMS_PER_PAGE, totalApplications);

  const totalPages = Math.ceil(totalApplications / ITEMS_PER_PAGE);

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    const halfPagesToShow = Math.floor(maxPagesToShow / 2);

    if (totalPages <= maxPagesToShow) {
      for (let i = 0; i < totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(0);
      if (currentPage > halfPagesToShow + 1) {
        pageNumbers.push(-1); // Ellipsis
      }

      let start = Math.max(1, currentPage - halfPagesToShow);
      let end = Math.min(totalPages - 2, currentPage + halfPagesToShow);

      if (currentPage < halfPagesToShow + 1) {
        end = maxPagesToShow - 2;
      }

      if (currentPage > totalPages - halfPagesToShow - 2) {
        start = totalPages - maxPagesToShow + 1;
      }
      
      for (let i = start; i <= end; i++) {
        pageNumbers.push(i);
      }

      if (currentPage < totalPages - halfPagesToShow - 2) {
        pageNumbers.push(-1); // Ellipsis
      }
      pageNumbers.push(totalPages - 1);
    }
    
    return pageNumbers;
  };


  return (
    <>
      <div className="space-y-4">
        <header className="flex justify-between items-center border-b pb-4">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
           <div className="flex items-center gap-4">
              <Select value={reverseCollegeStreamMapping[collegeStream] || ''} onValueChange={handleDepartmentChange}>
                  <SelectTrigger className="w-auto min-w-[200px] border-0 border-b-2 rounded-none focus:ring-0 focus:ring-offset-0 bg-transparent">
                      <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="arts-sciences">Liberal Arts and Business</SelectItem>
                      <SelectItem value="education-social-work">Education and Social Work</SelectItem>
                      <SelectItem value="health-sciences">Health and Sciences</SelectItem>
                  </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                  <Label htmlFor="test-policy" className={!isTestOptional ? 'text-muted-foreground' : ''}>Test Optional</Label>
                  <Switch id="test-policy" checked={!isTestOptional} onCheckedChange={(checked) => setIsTestOptional(!checked)} />
                  <Label htmlFor="test-policy" className={isTestOptional ? 'text-muted-foreground' : ''}>Test Mandatory</Label>
              </div>
              <Input placeholder="Search" className="w-48 border-0 border-b-2 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent" />
              <Button variant="ghost" size="icon">
                  <Download className="h-5 w-5" />
              </Button>
          </div>
        </header>

        <div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead><SortableHeader label="Application Id" /></TableHead>
                    <TableHead><SortableHeader label="First Name" /></TableHead>
                    <TableHead><SortableHeader label="Last Name" /></TableHead>
                    <TableHead><SortableHeader label="ACT" /></TableHead>
                    <TableHead><SortableHeader label="GPA" /></TableHead>
                    <TableHead><SortableHeader label="Map" /></TableHead>
                    <TableHead><SortableHeader label="Admission Counselor" /></TableHead>
                    <TableHead className="text-center"><SortableHeader label="Action" /></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isDataLoading ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-24 text-center">
                        Loading applications...
                      </TableCell>
                    </TableRow>
                  ) : transformedApplications.length > 0 ? (
                    transformedApplications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium text-primary">
                          <Button variant="link" className="p-0 h-auto" onClick={() => setSelectedApplication(app)}>
                              {app.studentId}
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
                            <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Mapped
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
            <div className="flex items-center justify-end space-x-2 p-4 text-sm text-muted-foreground">
                {totalApplications > 0 && (
                    <div className="flex-1 text-muted-foreground">
                        Showing {pageStart}-{pageEnd} of {totalApplications}
                    </div>
                )}
                <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handlePreviousPage} disabled={currentPage === 0 || isDataLoading}>
                        &lt;
                    </Button>
                    {totalPages > 1 && renderPageNumbers().map((page, index) =>
                        page === -1 ? (
                            <span key={`ellipsis-${index}`} className="px-2">...</span>
                        ) : (
                            <Button
                                key={page}
                                variant={currentPage === page ? 'default' : 'ghost'}
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handlePageChange(page)}
                                disabled={isDataLoading}
                            >
                                {page + 1}
                            </Button>
                        )
                    )}
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleNextPage} disabled={(currentPage + 1) * ITEMS_PER_PAGE >= totalApplications || isDataLoading}>
                        &gt;
                    </Button>
                </div>
            </div>
        </div>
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
