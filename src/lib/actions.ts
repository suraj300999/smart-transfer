'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { intelligentTranscriptTagging } from '@/ai/flows/intelligent-transcript-tagging';
import type { IntelligentTranscriptTaggingOutput } from '@/ai/flows/intelligent-transcript-tagging';
import type { ApplicationStatus } from './definitions';
import { updateApplicationStatus as updateStatus } from './data';

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export type LoginState = {
  errors?: {
    email?: string[];
    password?: string[];
    server?: string[];
  };
  message?: string | null;
};

export async function login(prevState: LoginState, formData: FormData): Promise<LoginState> {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Failed to login.',
    };
  }
  
  // Mock authentication logic
  await new Promise((resolve) => setTimeout(resolve, 1000));

  cookies().set('auth_session', 'authenticated_user', { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 24 * 7 });
  
  redirect('/');
}

export async function logout() {
  cookies().delete('auth_session');
  redirect('/lyon/login');
}

export async function tagTranscript(studentName: string, studentEmail: string, applicationId: string, transcriptDataUri: string): Promise<IntelligentTranscriptTaggingOutput> {
  try {
    const result = await intelligentTranscriptTagging({
      studentName,
      studentEmail,
      applicationId,
      transcriptDataUri,
    });
    return result;
  } catch (error) {
    console.error('Error in transcript tagging AI flow:', error);
    throw new Error('Failed to tag transcript. Please try again.');
  }
}

export async function updateApplicationStatus(studentId: string, status: ApplicationStatus, currentPath: string) {
  try {
    updateStatus(studentId, status);
    revalidatePath(currentPath); // Revalidate the current page
    revalidatePath('/applications'); // Also revalidate other pages just in case
    revalidatePath('/registrar-review');
    revalidatePath('/faculty-review');
    revalidatePath('/finalized-applications');
    revalidatePath('/waitlist');
    revalidatePath('/denied');
    revalidatePath('/mapped-applications');
    return { success: true, message: `Student status updated to ${status}` };
  } catch (error) {
    console.error('Failed to update application status:', error);
    return { success: false, message: 'Failed to update status.' };
  }
}
