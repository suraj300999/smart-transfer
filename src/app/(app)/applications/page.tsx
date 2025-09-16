import { applications, students } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ArrowUpDown, CheckCircle, Download, MoreHorizontal, SlidersHorizontal, UserCircle } from 'lucide-react';
import Link from 'next/link';

export default function ApplicationsPage() {
  const applicationData = applications.map(app => {
    const student = students.find(s => s.id === app.studentId);
    return { 
      ...app, 
      studentName: student?.name || 'Unknown',
      firstName: student?.name.split(' ')[0] || '',
      lastName: student?.name.split(' ')[1] || '',
      gpa: student?.gpa,
      act: student?.act,
      counselor: student?.counselor,
    };
  });

  return (
    <div className="space-y-4">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold tracking-tight">Incoming Application Page</h1>
        <div className="flex items-center gap-2">
            <UserCircle className="h-8 w-8 text-muted-foreground" />
        </div>
      </header>

      <Card>
        <div className="p-4 border-b">
            <div className="flex items-center justify-between gap-4">
                <div className='flex items-center gap-4 flex-1'>
                    <Select defaultValue="social-work">
                        <SelectTrigger className="w-[200px]">
                            <SelectValue placeholder="Select Department" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="social-work">Education and Social Work</SelectItem>
                            <SelectItem value="engineering">Engineering</SelectItem>
                            <SelectItem value="arts-sciences">Arts & Sciences</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="flex items-center space-x-2">
                        <Switch id="test-optional" defaultChecked />
                        <Label htmlFor="test-optional" className="whitespace-nowrap">Test Optional</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <Switch id="test-mandatory" />
                        <Label htmlFor="test-mandatory" className="whitespace-nowrap">Test Mandatory</Label>
                    </div>
                    <div className="relative flex-1">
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
              {applicationData.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-medium">
                    <Link href={`/applications/${app.studentId}`} className="text-primary hover:underline">
                        {app.id.replace('app_', '')}
                    </Link>
                  </TableCell>
                  <TableCell>{app.firstName}</TableCell>
                  <TableCell>{app.lastName}</TableCell>
                  <TableCell>{app.act || '-'}</TableCell>
                  <TableCell>{app.gpa || '-'}</TableCell>
                  <TableCell>
                    {app.status === 'Reviewed' ? (
                       <Badge variant="accent" className="bg-accent/10 text-accent-foreground border-accent/20">
                         <CheckCircle className="mr-2 h-4 w-4 text-accent" />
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
                        <DropdownMenuItem>Approve</DropdownMenuItem>
                        <DropdownMenuItem>Reject</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <div className="flex items-center justify-end space-x-2 p-4 text-sm text-muted-foreground">
            <span>1 - {applicationData.length} of {applicationData.length}</span>
            <div className="flex items-center space-x-1">
                <Button variant="outline" size="icon" className="h-8 w-8">
                    &lt;
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                    &gt;
                </Button>
            </div>
        </div>
      </Card>
    </div>
  );
}
